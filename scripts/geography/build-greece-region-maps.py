"""Generate offline overview maps from the pinned OpenFreeMap water tiles.

Run from repository root with:
uv run --with shapely --with mapbox-vector-tile scripts/geography/build-greece-region-maps.py
"""

import argparse
import gzip
import json
import math
from concurrent.futures import ThreadPoolExecutor
from functools import partial
from pathlib import Path
from urllib.request import Request, urlopen

from mapbox_vector_tile import decode
from shapely import make_valid, unary_union
from shapely.geometry import Polygon, box, shape
from shapely.ops import transform


DATA = Path("src/data/geography")
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--collection", default="greece", choices=("greece", "mediterranean"))
collection = parser.parse_args().collection
INPUTS = json.loads((DATA / f"{collection}-region-map-inputs.json").read_text())
SOURCE = INPUTS["source"]
CACHE = Path.home() / ".cache" / "navi-geography" / SOURCE


def project_lat(latitude):
    return math.asinh(math.tan(math.radians(latitude)))


def water_tile(tile, water_classes):
    zoom, x, y = tile
    world = 2 ** zoom
    cached = CACHE / f"{zoom}-{x}-{y}.pbf"
    if not cached.exists():
        url = f"https://tiles.openfreemap.org/planet/{SOURCE}/{zoom}/{x}/{y}.pbf"
        request = Request(url, headers={"User-Agent": "NaviTraining/1.0 (https://navi.training)"})
        with urlopen(request, timeout=30) as response:
            data = response.read()
        if data and not data.startswith(b"<"):
            cached.write_bytes(data)
    else:
        data = cached.read_bytes()

    if data.startswith(b"\x1f\x8b"):
        data = gzip.decompress(data)
    layers = decode(data, default_options={"y_coord_down": True})

    def lon(column):
        return column * 360 / world - 180

    def lat(row):
        return math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * row / world))))

    tile_bounds = box(lon(x), lat(y + 1), lon(x + 1), lat(y))

    def geometries(layer_name, feature_classes):
        layer = layers.get(layer_name, {})
        extent = layer.get("extent", 4096)

        def unproject(columns, rows):
            return [lon(x + column / extent) for column in columns], [lat(y + row / extent) for row in rows]

        return [
            make_valid(transform(unproject, shape(feature["geometry"]))).intersection(tile_bounds)
            for feature in layer.get("features", [])
            if feature["properties"].get("class") in feature_classes
        ]

    return geometries("water", water_classes), geometries("transportation", ("pier",)) if zoom >= 14 else []


def render_map(region, pool):
    west, south, east, north = region["bounds"]
    zoom = region["zoom"]
    world = 2 ** zoom
    columns = range(int((west + 180) * world / 360), int((east + 180) * world / 360) + 1)
    rows = range(
        int((1 - project_lat(north) / math.pi) * world / 2),
        int((1 - project_lat(south) / math.pi) * world / 2) + 1,
    )
    read_tile = partial(water_tile, water_classes=region.get("waterClasses", ("ocean",)))
    tiles = list(pool.map(read_tile, [(zoom, x, y) for x in columns for y in rows]))
    polygons = [polygon for water, _ in tiles for polygon in water]
    extent = box(west, south, east, north)
    tolerance = .000018 if zoom >= 13 else .00022
    water = unary_union(polygons).intersection(extent).simplify(tolerance, preserve_topology=True)
    if water.is_empty or water.area / extent.area > .99:
        raise ValueError(f"No usable coastline for {region['bounds']}")

    mercator_north = project_lat(north)
    mercator_height = mercator_north - project_lat(south)
    width = 720
    height = round(width * mercator_height / math.radians(east - west))

    def xy(lon, lat):
        return [
            round(width * (lon - west) / (east - west), 1),
            round(height * (mercator_north - project_lat(lat)) / mercator_height, 1),
        ]

    def ring_path(ring):
        return "M" + "L".join(",".join(map(str, xy(*point))) for point in ring.coords) + "Z"

    geometry = [water] if isinstance(water, Polygon) else list(water.geoms)
    path = " ".join(
        ring_path(ring) for polygon in geometry if isinstance(polygon, Polygon)
        for ring in [polygon.exterior, *polygon.interiors]
    )
    points = []
    for lon, lat, dx, dy, kind in region["points"]:
        x, y = xy(lon, lat)
        if not (0 < x < width and 0 < y < height):
            raise ValueError(f"Point outside map at {lon}, {lat}")
        points.append({"x": x, "y": y, "lon": lon, "lat": lat, "dx": dx, "dy": dy, "kind": kind})

    output = {"width": width, "height": height, "bounds": region["bounds"], "water": path, "points": points}
    if zoom >= 14:
        piers = unary_union([pier for _, structures in tiles for pier in structures]).intersection(extent)
        output["piers"] = " ".join(
            "M" + "L".join(",".join(map(str, xy(*point))) for point in line.coords)
            for line in line_parts(piers)
        )
    return output


def line_parts(geometry):
    if geometry.is_empty:
        return
    if geometry.geom_type == "LineString":
        yield geometry
    elif geometry.geom_type == "Polygon":
        yield geometry.exterior
    elif hasattr(geometry, "geoms"):
        for part in geometry.geoms:
            yield from line_parts(part)


def harbour_view(region, index):
    lon, lat, _, _, kind = region["points"][index]
    return {
        "bounds": [lon - .018, lat - .012, lon + .018, lat + .012],
        "zoom": 14,
        "waterClasses": region.get("waterClasses", ("ocean",)),
        "points": [[lon, lat, 22, -9, kind]],
    }


CACHE.mkdir(parents=True, exist_ok=True)
with ThreadPoolExecutor(max_workers=4) as pool:
    maps = {}
    harbours = {}
    for slug, region in INPUTS["regions"].items():
        maps[slug] = render_map(region, pool)
        harbours[slug] = {
            str(index): render_map(harbour_view(region, index), pool)
            for index in INPUTS["harbours"][slug]
        }
        print(slug, len(maps[slug]["water"]), len(harbours[slug]), flush=True)
for path, maps_by_slug in [(f"{collection}-region-maps.json", maps), (f"{collection}-harbour-maps.json", harbours)]:
    (DATA / path).write_text(json.dumps(maps_by_slug, ensure_ascii=False, indent=2) + "\n")
