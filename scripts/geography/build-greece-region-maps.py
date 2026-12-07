"""Generate offline overview maps from the pinned OpenFreeMap water tiles.

Run from repository root with:
uv run --with shapely --with mapbox-vector-tile scripts/geography/build-greece-region-maps.py
"""

import gzip
import json
import math
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.request import Request, urlopen

from mapbox_vector_tile import decode
from shapely import make_valid, unary_union
from shapely.geometry import Polygon, box, shape
from shapely.ops import transform


DATA = Path("src/data/geography")
INPUTS = json.loads((DATA / "greece-region-map-inputs.json").read_text())
SOURCE = INPUTS["source"]
CACHE = Path.home() / ".cache" / "navi-geography" / SOURCE


def project_lat(latitude):
    return math.asinh(math.tan(math.radians(latitude)))


def water_tile(tile):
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
    water = decode(data, default_options={"y_coord_down": True}).get("water", {})
    extent = water.get("extent", 4096)

    def lon(column):
        return column * 360 / world - 180

    def lat(row):
        return math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * row / world))))

    def unproject(columns, rows):
        return [lon(x + column / extent) for column in columns], [lat(y + row / extent) for row in rows]

    tile_bounds = box(lon(x), lat(y + 1), lon(x + 1), lat(y))
    return [
        make_valid(transform(unproject, shape(feature["geometry"]))).intersection(tile_bounds)
        for feature in water.get("features", [])
        if feature["properties"].get("class") == "ocean"
    ]


def render_map(region, pool):
    west, south, east, north = region["bounds"]
    zoom = region["zoom"]
    world = 2 ** zoom
    columns = range(int((west + 180) * world / 360), int((east + 180) * world / 360) + 1)
    rows = range(
        int((1 - project_lat(north) / math.pi) * world / 2),
        int((1 - project_lat(south) / math.pi) * world / 2) + 1,
    )
    polygons = [
        polygon for result in pool.map(water_tile, [(zoom, x, y) for x in columns for y in rows])
        for polygon in result
    ]
    extent = box(west, south, east, north)
    water = unary_union(polygons).intersection(extent).simplify(.00022, preserve_topology=True)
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

    return {"width": width, "height": height, "bounds": region["bounds"], "water": path, "points": points}


CACHE.mkdir(parents=True, exist_ok=True)
with ThreadPoolExecutor(max_workers=8) as pool:
    maps = {}
    for slug, region in INPUTS["regions"].items():
        maps[slug] = render_map(region, pool)
        print(slug, len(maps[slug]["water"]), flush=True)
(DATA / "greece-region-maps.json").write_text(json.dumps(maps, ensure_ascii=False, indent=2) + "\n")
