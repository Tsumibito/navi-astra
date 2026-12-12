import { addProtocol, LngLatBounds, Map as MapLibre, Marker, NavigationControl, ScaleControl, setWorkerUrl, type ErrorEvent, type GeoJSONSource, type RasterSourceSpecification } from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';

setWorkerUrl(workerUrl);

// IGN sends opaque white tiles outside some coverage areas. Let the layers below show through those tiles.
const emptyImageryTile = Uint8Array.from(atob('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAC0lEQVR4nGNgAAIAAAUAAXpeqz8AAAAASUVORK5CYII='), char => char.charCodeAt(0)).buffer;
let tileContext: CanvasRenderingContext2D | null;
addProtocol('ign-ortho', async ({ url }, controller) => {
  const query = new URL(url).search;
  const response = await fetch(`https://data.geopf.fr/wmts${query}`, { signal: controller.signal });
  if (response.status === 404) return { data: emptyImageryTile.slice(0) };
  if (!response.ok) throw new Error(`IGN imagery returned HTTP ${response.status}`);
  const image = await response.blob();
  tileContext ??= document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const data = await image.arrayBuffer();
  if (!tileContext) return { data };
  const bitmap = await createImageBitmap(image);
  const { width, height } = bitmap;
  tileContext.canvas.width = width;
  tileContext.canvas.height = height;
  tileContext.drawImage(bitmap, 0, 0);
  bitmap.close();
  const blank = tileContext.getImageData(0, 0, width, height).data.every(channel => channel === 255);
  return { data: blank ? emptyImageryTile.slice(0) : data };
});

export type SailingMapKind = 'harbour' | 'buoy' | 'anchorage' | 'sight' | 'airport' | 'train' | 'bus';

export type SailingMapPoint = {
  kind?: SailingMapKind;
  kindLabel?: string;
  title: string;
  lon: number;
  lat: number;
  href: string;
  detailBounds?: [number, number, number, number];
  detailMap?: string;
};

type MapOptions = { nearbyUrl?: string; overview?: boolean; acrossDateLine?: boolean; onSelect?: (index: number | null) => void };

type NearbyPlace = Pick<SailingMapPoint, 'title' | 'lon' | 'lat' | 'href' | 'kind'>;
const nearbyRequests = new Map<string, Promise<NearbyPlace[]>>();
const pnoaTiles = 'https://www.ign.es/wmts/pnoa-ma?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=OI.OrthoimageCoverage&STYLE=default&FORMAT=image%2Fjpeg&TILEMATRIXSET=GoogleMapsCompatible&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}';
const imagery: { id: string; source: RasterSourceSpecification; minzoom?: number }[] = [
  {
    id: 'sailing-satellite',
    source: {
      type: 'raster',
      tiles: ['https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/{z}/{y}/{x}.jpg'],
      tileSize: 256,
      maxzoom: 14,
    },
  },
  {
    id: 'sailing-pnoa',
    minzoom: 13,
    source: { type: 'raster', tiles: [pnoaTiles], tileSize: 256, maxzoom: 20, bounds: [-9.6, 35.8, 4.5, 43.9] },
  },
  {
    id: 'sailing-pnoa-canaries',
    minzoom: 13,
    source: { type: 'raster', tiles: [pnoaTiles], tileSize: 256, maxzoom: 20, bounds: [-18.4, 27.5, -13.2, 29.6] },
  },
  {
    id: 'sailing-ign-ortho',
    minzoom: 13,
    source: {
      type: 'raster',
      tiles: ['ign-ortho://wmts?SERVICE=WMTS&VERSION=1.0.0&REQUEST=GetTile&LAYER=HR.ORTHOIMAGERY.ORTHOPHOTOS&STYLE=normal&FORMAT=image%2Fjpeg&TILEMATRIXSET=PM_6_19&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}'],
      tileSize: 256,
      maxzoom: 19,
      bounds: [-5.8, 41.1, 10.1, 51.3],
    },
  },
  {
    id: 'sailing-pdok-ortho',
    minzoom: 13,
    source: {
      type: 'raster',
      tiles: ['https://service.pdok.nl/hwh/luchtfotorgb/wmts/v1_0/Actueel_orthoHR/EPSG:3857/{z}/{x}/{y}.jpeg'],
      tileSize: 256,
      maxzoom: 21,
      bounds: [3.15, 50.72, 7.31, 53.62],
    },
  },
];

function requestNearby(url: string) {
  let request = nearbyRequests.get(url);
  if (!request) {
    request = fetch(url).then(response => {
      if (!response.ok) throw new Error('Could not load additional harbour markers');
      return response.json() as Promise<NearbyPlace[]>;
    }).catch(error => {
      nearbyRequests.delete(url);
      throw error;
    });
    nearbyRequests.set(url, request);
  }
  return request;
}
export async function mountSailingMap(container: HTMLElement, points: SailingMapPoint[], reset: HTMLButtonElement, language: string, { overview, acrossDateLine, onSelect, nearbyUrl }: MapOptions = {}) {
  const globePoints = acrossDateLine
    ? points.map(point => ({ ...point, lon: point.lon < 0 ? point.lon + 360 : point.lon }))
    : points;
  const bounds = new LngLatBounds();
  for (const { lon, lat } of globePoints) bounds.extend([lon, lat]);
  const localTransport = onSelect && points.some(point => point.kind === 'train');
  const fit = { padding: localTransport ? { top: 70, bottom: 28, left: 28, right: 28 } : 52, maxZoom: overview ? 7 : 12 };
  const labels = {
    ru: { zoom: ['Приблизить', 'Отдалить'], group: 'Приблизить группу' },
    uk: { zoom: ['Наблизити', 'Віддалити'], group: 'Наблизити групу' },
    en: { zoom: ['Zoom in', 'Zoom out'], group: 'Zoom in to the group' },
    fr: { zoom: ['Zoom avant', 'Zoom arrière'], group: 'Agrandir ce groupe' },
    de: { zoom: ['Vergrößern', 'Verkleinern'], group: 'Gruppe vergrößern' },
  }[language] ?? { zoom: ['Zoom in', 'Zoom out'], group: 'Zoom in to the group' };
  const map = new MapLibre({
    container, bounds, fitBoundsOptions: fit,
    style: 'https://tiles.openfreemap.org/styles/positron',
    scrollZoom: false, dragRotate: false, pitchWithRotate: false, renderWorldCopies: !!acrossDateLine,
    attributionControl: false,
    locale: { 'NavigationControl.ZoomIn': labels.zoom[0], 'NavigationControl.ZoomOut': labels.zoom[1] },
  });
  const harbourSource = 'sailing-harbour-detail';
  const showHarbour = (detailMap?: string) => {
    const source = map.getSource<GeoJSONSource>(harbourSource);
    if (source) {
      source.setData(detailMap ?? { type: 'FeatureCollection', features: [] });
      return;
    }
    if (!detailMap) return;
    map.addSource(harbourSource, { type: 'geojson', data: detailMap });
    map.addLayer({
      id: 'sailing-harbour-piers', source: harbourSource, type: 'line', minzoom: 13,
      filter: ['==', ['geometry-type'], 'LineString'],
      paint: { 'line-color': '#516573', 'line-width': 1.6, 'line-opacity': 0.9 },
    });
    map.addLayer({
      id: 'sailing-harbour-basins', source: harbourSource, type: 'symbol', minzoom: 13,
      filter: ['==', ['geometry-type'], 'Point'],
      layout: { 'text-field': ['get', 'name'], 'text-font': ['Noto Sans Regular'], 'text-size': 12, 'text-padding': 3 },
      paint: { 'text-color': '#073746', 'text-halo-color': '#f7faf9', 'text-halo-width': 1.5 },
    });
  };
  const resetView = () => {
    showHarbour();
    onSelect?.(null);
    map.fitBounds(bounds, { ...fit, duration: 0 });
  };
  const groups: Marker[] = [];
  const resize = new ResizeObserver(() => map.resize());
  const nearbyMarkers = new Map<string, Marker>();
  let disposed = false;
  const cleanup = () => {
    disposed = true;
    for (const marker of nearbyMarkers.values()) marker.remove();
    resize.disconnect();
    reset.removeEventListener('click', resetView);
    map.remove();
  };
  try {
    await new Promise<void>((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('Map loading timed out')), 15000);
      const fail = ({ error }: ErrorEvent) => {
        if (map.getStyle()?.layers?.length) return;
        clearTimeout(timer);
        reject(error);
      };
      map.on('error', fail);
      map.once('load', () => {
        map.off('error', fail);
        clearTimeout(timer);
        resolve();
      });
    });
    if (map.getLayer('water')) map.setPaintProperty('water', 'fill-color', '#b9dbe5');
    if (map.getLayer('background')) map.setPaintProperty('background', 'background-color', '#f4eddd');
    const firstLabel = map.getStyle().layers.find(layer => layer.type === 'symbol');
    const setSatellite = (enabled: boolean) => {
      for (const { id, source, minzoom } of imagery) {
        if (map.getLayer(id)) {
          map.setLayoutProperty(id, 'visibility', enabled ? 'visible' : 'none');
        } else if (enabled) {
          map.addSource(id, source);
          map.addLayer({ id, type: 'raster', source: id, minzoom }, firstLabel?.id);
        }
      }
    };
    map.addControl(new NavigationControl({ showCompass: false }), 'top-right');
    map.addControl(new ScaleControl({ unit: 'nautical' }), 'bottom-left');
    const focus = (index: number) => {
      const { lon, lat, detailBounds, detailMap } = globePoints[index];
      showHarbour(detailMap);
      map.stop();
      if (detailBounds) map.fitBounds(detailBounds, { maxZoom: 15, padding: 27, duration: 0 });
      else map.jumpTo({ center: [lon, lat], zoom: 15 });
      onSelect?.(index);
    };
    const marks = globePoints.map(({ title, lon, lat, href, kind, kindLabel }, index) => {
      const pin = document.createElement('a');
      pin.className = 'sailing-map-marker';
      pin.href = href;
      if (kind) pin.dataset.mapKind = kind;
      pin.textContent = String(index + 1);
      pin.title = title;
      pin.setAttribute('aria-label', kindLabel ? `${title} — ${kindLabel}` : title);
      if (onSelect) pin.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
        event.preventDefault();
        focus(index);
      });
      new Marker({ element: pin }).setLngLat([lon, lat]).addTo(map);
      return { pin, position: [lon, lat] as [number, number] };
    });
    const refreshGroups = () => {
      for (const marker of groups.splice(0)) marker.remove();
      for (const { pin } of marks) pin.hidden = false;
      if (map.getZoom() >= (onSelect ? 14 : 10)) return;

      const clusters: { center: ReturnType<typeof map.project>; members: typeof marks }[] = [];
      for (const mark of marks) {
        const center = map.project(mark.position);
        const nearby = clusters.find(group => group.center.dist(center) < (overview ? 46 : 40));
        if (nearby) nearby.members.push(mark);
        else clusters.push({ center, members: [mark] });
      }
      for (const { members } of clusters.filter(group => group.members.length > 1)) {
        const clusterBounds = new LngLatBounds();
        for (const { pin, position } of members) {
          pin.hidden = true;
          clusterBounds.extend(position);
        }
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'sailing-map-marker sailing-map-cluster';
        button.textContent = `+${members.length}`;
        button.setAttribute('aria-label', `${labels.group} (${members.length})`);
        button.addEventListener('click', () =>
          map.fitBounds(clusterBounds, { ...fit, maxZoom: onSelect ? 15 : 12, duration: 0 }));
        groups.push(new Marker({ element: button }).setLngLat(clusterBounds.getCenter()).addTo(map));
      }
    };
    refreshGroups();
    map.on('zoomend', refreshGroups);
    map.on('resize', refreshGroups);
    if (nearbyUrl) {
      const currentPath = window.location.pathname;
      const localPaths = new Set([currentPath, ...points.map(point => new URL(point.href, document.baseURI).pathname)]);
      let nearbyPlaces: NearbyPlace[] | undefined;
      let requested = false;
      const updateNearby = () => {
        if (disposed) return;
        const visible = new Set<string>();
        if (map.getZoom() >= 6.5) {
          if (!requested) {
            requested = true;
            void requestNearby(nearbyUrl).then(places => {
              nearbyPlaces = places.filter(place => !localPaths.has(place.href));
              updateNearby();
            }).catch(() => { /* Keep the original map usable if the extra pins are unavailable. */ });
          }
          if (nearbyPlaces) {
            const frame = map.getCanvas();
            const center = map.getCenter().lng;
            const occupied = globePoints.map(point => map.project([point.lon, point.lat]));
            for (const { href, title, lon, lat, kind } of nearbyPlaces) {
              const wrappedLon = acrossDateLine ? lon + 360 * Math.round((center - lon) / 360) : lon;
              const screen = map.project([wrappedLon, lat]);
              if (screen.x < 14 || screen.y < 14 || screen.x > frame.clientWidth - 14 || screen.y > frame.clientHeight - 14 ||
                  occupied.some(other => other.dist(screen) < 38)) continue;
              occupied.push(screen);
              visible.add(href);
              const existing = nearbyMarkers.get(href);
              if (existing) continue;
              const pin = document.createElement('a');
              pin.className = 'sailing-map-nearby';
              if (kind) pin.dataset.mapKind = kind;
              pin.href = href;
              pin.title = title;
              pin.setAttribute('aria-label', title);
              nearbyMarkers.set(href, new Marker({ element: pin }).setLngLat([wrappedLon, lat]).addTo(map));
            }
          }
        }
        for (const [href, marker] of nearbyMarkers) {
          if (!visible.has(href)) {
            marker.remove();
            nearbyMarkers.delete(href);
          }
        }
      };
      map.on('moveend', updateNearby);
      map.on('resize', updateNearby);
      updateNearby();
    }
    reset.addEventListener('click', resetView);
    resize.observe(container);
    return { cleanup, focus, setSatellite, pins: marks.map(({ pin }) => pin) };
  } catch (error) {
    cleanup();
    throw error;
  }
}
