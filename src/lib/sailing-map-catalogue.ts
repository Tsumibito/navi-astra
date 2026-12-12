import { LngLatBounds, Marker, Popup, type Map as MapLibre } from 'maplibre-gl';
import type { SailingMapKind, SailingMapPoint } from './sailing-interactive-map';

type CataloguePoint = Pick<SailingMapPoint, 'title' | 'lon' | 'lat' | 'href' | 'kind'>;
type VisiblePoint = { item: CataloguePoint; position: [number, number] };
const catalogueRequests = new Map<string, Promise<CataloguePoint[]>>();

function requestCatalogue(url: string) {
  let request = catalogueRequests.get(url);
  if (!request) {
    request = fetch(url).then(response => {
      if (!response.ok) throw new Error('Could not load the sailing map catalogue');
      return response.json() as Promise<CataloguePoint[]>;
    }).catch(error => {
      catalogueRequests.delete(url);
      throw error;
    });
    catalogueRequests.set(url, request);
  }
  return request;
}

function visibleAtZoom(kind: SailingMapKind | undefined, zoom: number) {
  switch (kind) {
    case 'basin': return zoom < 5;
    case 'region': return zoom >= 3 && zoom < 9;
    case 'airport': return zoom >= 7;
    case 'sight': case 'train': case 'bus': return zoom >= 9;
    default: return zoom >= 6;
  }
}

export function mountMapCatalogue(map: MapLibre, url: string, context: SailingMapPoint[], labels: { group: string; places: string; kind: Partial<Record<SailingMapKind, string>> }) {
  const localPaths = new Set([location.pathname, ...context.map(point => new URL(point.href, document.baseURI).pathname)]);
  const markers = new Map<string, Marker>();
  const popup = new Popup({ className: 'sailing-catalogue-popup', closeOnMove: true, offset: 23 });
  let entries: CataloguePoint[] | undefined;
  let disposed = false;
  let requestedAt = -Infinity;

  function link({ href, title, kind }: CataloguePoint) {
    const anchor = document.createElement('a');
    anchor.href = href;
    anchor.textContent = title;
    anchor.title = title;
    const type = kind && labels.kind[kind];
    anchor.setAttribute('aria-label', type ? `${title} — ${type}` : title);
    if (kind) anchor.dataset.mapKind = kind;
    return anchor;
  }

  const wrap = (lon: number) => lon + 360 * Math.round((map.getCenter().lng - lon) / 360);

  function showGroup(group: VisiblePoint[], button: HTMLElement) {
    const bounds = new LngLatBounds();
    for (const point of group) bounds.extend([wrap(point.item.lon), point.item.lat]);
    const spread = Math.max(bounds.getEast() - bounds.getWest(), bounds.getNorth() - bounds.getSouth());
    if (map.getZoom() < 15 && spread > 0.00005) {
      map.fitBounds(bounds, { padding: 66, maxZoom: Math.min(15, map.getZoom() + 3), duration: 0 });
      return;
    }
    const list = document.createElement('ul');
    list.setAttribute('aria-label', labels.places);
    for (const { item } of group) {
      const row = document.createElement('li');
      row.append(link(item));
      list.append(row);
    }
    popup.remove();
    popup.setLngLat(bounds.getCenter()).setDOMContent(list).addTo(map);
    popup.once('close', () => {
      if (!disposed && button.isConnected) button.focus({ preventScroll: true });
    });
    popup.getElement().onkeydown = event => {
      if (event.key === 'Escape') popup.remove();
    };
  }

  function refresh() {
    if (disposed || !entries) return;
    const zoom = map.getZoom();
    const frame = map.getCanvas();
    const occupied = context.map(({ lon, lat }) => map.project([wrap(lon), lat]));
    const cells = new Map<string, VisiblePoint[]>();
    const cellSize = zoom < 9 ? 54 : 44;
    for (const item of entries) {
      if (!visibleAtZoom(item.kind, zoom)) continue;
      const position: [number, number] = [wrap(item.lon), item.lat];
      const screen = map.project(position);
      if (screen.x < 22 || screen.y < 22 || screen.x > frame.clientWidth - 22 || screen.y > frame.clientHeight - 22 ||
        occupied.some(point => point.dist(screen) < 25)) continue;
      const cell = `${Math.floor(screen.x / cellSize)}:${Math.floor(screen.y / cellSize)}`;
      const group = cells.get(cell);
      if (group) group.push({ item, position });
      else cells.set(cell, [{ item, position }]);
    }

    const visible = new Set<string>();
    for (const group of cells.values()) {
      const key = group.map(point => point.item.href).join('|');
      const [first] = group;
      const position: [number, number] = first.position;
      visible.add(key);
      const existing = markers.get(key);
      if (existing) {
        existing.setLngLat(position);
        continue;
      }
      const pin = group.length === 1 ? link(first.item) : document.createElement('button');
      if (pin instanceof HTMLButtonElement) {
        pin.type = 'button';
        pin.textContent = String(group.length);
        pin.className = 'sailing-catalogue-group';
        pin.setAttribute('aria-label', `${labels.group} (${group.length})`);
        pin.addEventListener('click', event => {
          event.stopPropagation();
          showGroup(group, pin);
        });
      } else {
        pin.className = 'sailing-map-nearby';
        pin.textContent = '';
        pin.addEventListener('click', event => {
          if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
          event.preventDefault();
          event.stopPropagation();
          showGroup(group, pin);
        });
      }
      markers.set(key, new Marker({ element: pin }).setLngLat(position).addTo(map));
    }
    for (const [key, marker] of markers) {
      if (visible.has(key)) continue;
      marker.remove();
      markers.delete(key);
    }
  }

  function update() {
    if (!entries && performance.now() - requestedAt >= 5000) {
      requestedAt = performance.now();
      void requestCatalogue(url).then(points => {
        if (disposed) return;
        entries = points.filter(point => !localPaths.has(point.href));
        refresh();
      }).catch(() => { /* The base map remains usable and a later map move retries the index. */ });
    }
    refresh();
  }
  map.on('moveend', update);
  map.on('resize', update);
  update();
  return () => {
    disposed = true;
    map.off('moveend', update);
    map.off('resize', update);
    popup.remove();
    for (const marker of markers.values()) marker.remove();
  };
}
