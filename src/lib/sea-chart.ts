import { Map, NavigationControl, ScaleControl, Marker, setWorkerUrl } from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
import 'maplibre-gl/dist/maplibre-gl.css';

const wms=(host:string,layers:string)=>'https://'+host+'?SERVICE=WMS&VERSION=1.1.1&REQUEST=GetMap&LAYERS='+layers+'&STYLES=&SRS=EPSG:3857&BBOX={bbox-epsg-3857}&WIDTH=512&HEIGHT=512&FORMAT=image/png&TRANSPARENT=TRUE';
export function mountChart(root:HTMLDetailsElement){
  setWorkerUrl(workerUrl);
  const center:[number,number]=[Number(root.dataset.chartLon),Number(root.dataset.chartLat)];
  const us=root.dataset.enc==='yes', eu=root.dataset.eu==='yes';
  const zoom=us?13:eu?11:9;
  const [depth,marks]=root.querySelectorAll('input');
  const map=new Map({container:root.querySelector<HTMLElement>('.sea-window')!,center,zoom,minZoom:5,maxZoom:17,
    style:'https://tiles.openfreemap.org/styles/positron',scrollZoom:false,cooperativeGestures:true,dragRotate:false});
  map.addControl(new NavigationControl({showCompass:false}));
  map.addControl(new ScaleControl({unit:'nautical'}));
  new Marker({color:'#b63c09',scale:.78}).setLngLat(center).addTo(map);
  root.querySelector('button')!.onclick=()=>map.jumpTo({center,zoom});
  root.ontoggle=()=>{if(root.open)map.resize()};
  map.on('error',()=>{root.querySelector<HTMLElement>('[data-error]')!.hidden=false});
  map.once('load',()=>{
    const layer=(id:string,url:string,limit:number,opacity:number,control:HTMLInputElement,before?:string)=>{
      map.addSource(id,{type:'raster',tiles:[url],tileSize:id==='marks'?256:512,maxzoom:limit});
      map.addLayer({id,type:'raster',source:id,layout:{visibility:control.checked?'visible':'none'},
        paint:{'raster-opacity':opacity},maxzoom:us||id==='marks'?19:eu?13:12},before);
      control.addEventListener('change',()=>map.setLayoutProperty(id,'visibility',control.checked?'visible':'none'));
    };
    if(us)layer('enc','https://gis.charttools.noaa.gov/arcgis/rest/services/MCS/ENCOnline/MapServer/exts/MaritimeChartService/MapServer/export?bbox={bbox-epsg-3857}&bboxSR=3857&imageSR=3857&size=512,512&format=png32&transparent=true&f=image',16,1,depth);
    else {
      const first=map.getStyle().layers.find(l=>l.id==='water')?.id;
      layer('ocean',wms('wms.gebco.net/mapserv','GEBCO_LATEST'),8,.68,depth,first);
      if(first){
        const water=()=>map.setPaintProperty(first,'fill-opacity',depth.checked&&map.getZoom()<(eu?13:12) ? .24 : 1);
        water();
        map.on('zoomend',water);
        depth.addEventListener('change',water);
      }
      if(eu)layer('contours',wms('ows.emodnet-bathymetry.eu/wms','emodnet:mean,emodnet:contours'),11,.83,depth,map.getStyle().layers.find(l=>l.type==='symbol')?.id);
      const note=()=>{root.querySelector<HTMLElement>('[data-close]')!.hidden=!depth.checked||map.getZoom()<(eu?13:12)};
      map.on('zoomend',note);depth.addEventListener('change',note);
    }
    layer('marks','https://tiles.openseamap.org/seamark/{z}/{x}/{y}.png',18,1,marks);
  });
}
