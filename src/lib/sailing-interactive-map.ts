import { LngLatBounds, Map, Marker, NavigationControl, ScaleControl, setWorkerUrl, type ErrorEvent } from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';

setWorkerUrl(workerUrl);

type Point = { title: string; lon: number; lat: number; href: string };

type MapOptions = { overview?: boolean; acrossDateLine?: boolean };

export async function mountSailingMap(container: HTMLElement, points: Point[], reset: HTMLButtonElement, language: string, { overview, acrossDateLine }: MapOptions = {}) {
  const globePoints = acrossDateLine
    ? points.map(point => ({ ...point, lon: point.lon < 0 ? point.lon + 360 : point.lon }))
    : points;
  const bounds = new LngLatBounds();
  for (const { lon, lat } of globePoints) bounds.extend([lon, lat]);
  const fit = { padding: 52, maxZoom: overview ? 7 : 12 };
  const labels = {
    ru: { zoom: ['Приблизить', 'Отдалить'], group: 'Приблизить группу' },
    uk: { zoom: ['Наблизити', 'Віддалити'], group: 'Наблизити групу' },
    en: { zoom: ['Zoom in', 'Zoom out'], group: 'Zoom in to the group' },
  }[language] ?? { zoom: ['Zoom in', 'Zoom out'], group: 'Zoom in to the group' };
  const map = new Map({
    container, bounds, fitBoundsOptions: fit,
    style: 'https://tiles.openfreemap.org/styles/positron',
    scrollZoom: false, dragRotate: false, pitchWithRotate: false, renderWorldCopies: !!acrossDateLine,
    attributionControl: false,
    locale: { 'NavigationControl.ZoomIn': labels.zoom[0], 'NavigationControl.ZoomOut': labels.zoom[1] },
  });
  const resetView = () => map.fitBounds(bounds, { ...fit, duration: 0 });
  const groups: Marker[] = [];
  const resize = new ResizeObserver(() => map.resize());
  const cleanup = () => {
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
    map.addControl(new NavigationControl({ showCompass: false }), 'top-right');
    map.addControl(new ScaleControl({ unit: 'nautical' }), 'bottom-left');
    const marks = globePoints.map(({ title, lon, lat, href }, index) => {
      const pin = document.createElement('a');
      pin.className = 'sailing-map-marker';
      pin.href = href;
      pin.textContent = String(index + 1);
      pin.title = title;
      pin.setAttribute('aria-label', title);
      new Marker({ element: pin }).setLngLat([lon, lat]).addTo(map);
      return { pin, position: [lon, lat] as [number, number] };
    });
    const refreshGroups = () => {
      for (const marker of groups.splice(0)) marker.remove();
      for (const { pin } of marks) pin.hidden = false;
      if (map.getZoom() >= 10) return;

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
          map.fitBounds(clusterBounds, { ...fit, maxZoom: 12, duration: 0 }));
        groups.push(new Marker({ element: button }).setLngLat(clusterBounds.getCenter()).addTo(map));
      }
    };
    refreshGroups();
    map.on('zoomend', refreshGroups);
    map.on('resize', refreshGroups);
    reset.addEventListener('click', resetView);
    resize.observe(container);
    return cleanup;
  } catch (error) {
    cleanup();
    throw error;
  }
}
