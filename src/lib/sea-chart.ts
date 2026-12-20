import { Popup, Map, NavigationControl, ScaleControl, Marker, setWorkerUrl } from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
import 'maplibre-gl/dist/maplibre-gl.css';

const wms=(host:string,layers:string)=>'https://'+host+'?SERVICE=WMS&VERSION=1.1.1&REQUEST=GetMap&LAYERS='+layers+'&STYLES=&SRS=EPSG:3857&BBOX={bbox-epsg-3857}&WIDTH=512&HEIGHT=512&FORMAT=image/png&TRANSPARENT=TRUE';
export function mountChart(root:HTMLElement){
  setWorkerUrl(workerUrl);
  const center:[number,number]=[Number(root.dataset.chartLon),Number(root.dataset.chartLat)];
  const us=root.dataset.enc==='yes', eu=root.dataset.eu==='yes';
  const zoom=us?14:eu?12.5:12.15;
  const [depth,marks]=root.querySelectorAll('input');
  const map=new Map({container:root.querySelector<HTMLElement>('.sea-window')!,center,zoom,minZoom:5,maxZoom:17,
    style:'https://tiles.openfreemap.org/styles/positron',scrollZoom:false,cooperativeGestures:true,dragRotate:false});
  map.addControl(new NavigationControl({showCompass:false}));
  map.addControl(new ScaleControl({unit:'nautical'}));
  new Marker({color:'#b63c09',scale:.78}).setLngLat(center).addTo(map);
  root.querySelector<HTMLButtonElement>('.tools button')!.onclick=()=>map.jumpTo({center,zoom});
  if(!us) enableDepthReadout(map,root,eu,depth);
  map.on('error',()=>{root.querySelector<HTMLElement>('[data-error]')!.hidden=false});
  map.once('load',()=>{
    const layer=(id:string,url:string,limit:number,opacity:number,control:HTMLInputElement,before?:string)=>{
      map.addSource(id,{type:'raster',tiles:[url],tileSize:id==='marks'?256:512,maxzoom:limit});
      map.addLayer({id,type:'raster',source:id,layout:{visibility:control.checked?'visible':'none'},
        paint:{'raster-opacity':opacity},maxzoom:us||id==='marks'?19:eu?13.5:12.5},before);
      control.addEventListener('change',()=>map.setLayoutProperty(id,'visibility',control.checked?'visible':'none'));
    };
    if(us)layer('enc','https://gis.charttools.noaa.gov/arcgis/rest/services/MCS/ENCOnline/MapServer/exts/MaritimeChartService/MapServer/export?bbox={bbox-epsg-3857}&bboxSR=3857&imageSR=3857&size=512,512&format=png32&transparent=true&f=image',16,1,depth);
    else {
      const first=map.getStyle().layers.find(l=>l.id==='water' && l.type==='fill')?.id;
      layer('ocean',wms('wms.gebco.net/mapserv','GEBCO_LATEST'),8,.68,depth,first);
      if(first){
        const water=()=>map.setPaintProperty(first,'fill-opacity',depth.checked&&map.getZoom()<(eu?13.5:12.5) ? .24 : 1);
        water();
        map.on('zoomend',water);
        depth.addEventListener('change',water);
      }
      if(eu)layer('contours',wms('ows.emodnet-bathymetry.eu/wms','emodnet:mean,emodnet:contours'),11,.83,depth,map.getStyle().layers.find(l=>l.type==='symbol')?.id);
      const note=()=>{root.querySelector<HTMLElement>('[data-close]')!.hidden=!depth.checked||map.getZoom()<(eu?13.5:12.5)};
      map.on('zoomend',note);depth.addEventListener('change',note);
    }
    layer('marks','https://tiles.openseamap.org/seamark/{z}/{x}/{y}.png',18,1,marks);
  });
}

// Overview samples from WMS GetFeatureInfo. These are cell averages, never berth soundings.
const samples:Record<string,number[][]>={
  barcelona:[[2.205,41.384,17],[2.202,41.380,20],[2.211,41.389,15],[2.213,41.384,29]],
  'eden-island-marina':[[55.48125,-4.63125,7],[55.489583,-4.6354167,10],[55.49375,-4.64375,14]]
};

function enableDepthReadout(map:Map,root:HTMLElement,eu:boolean,depth:HTMLInputElement){
  const unit=root.dataset.unit;
  const popup=new Popup({closeButton:true,offset:8});
  const label=(n:number)=>'≈ '+Math.round(n)+' '+unit;
  const marks=(samples[location.pathname.split('/').filter(Boolean).at(-1)!]??[]).map(([lon,lat,n])=>{
    const el=document.createElement('span');
    el.className='model-depth';
    el.textContent=label(n);
    return new Marker({element:el}).setLngLat([lon,lat]).addTo(map);
  });
  let active:AbortController|undefined;
  const clear=()=>{active?.abort();popup.remove()};
  function refresh(){
    const z=map.getZoom();
    for(const mark of marks)mark.getElement().hidden=!depth.checked||z<(eu?12:11)||z>=(eu?13.5:12.5);
    clear();
  }
  refresh();
  depth.addEventListener('change',refresh);
  map.on('zoomend',refresh);
  map.on('click',async({lngLat})=>{
    clear();
    if(!depth.checked||map.getZoom()>=(eu?13.5:12.5))return;
    const {lng:x,lat:y}=lngLat.wrap();
    const layer=eu?'emodnet:mean':'GEBCO_LATEST_2';
    const url=new URL(eu?'https://ows.emodnet-bathymetry.eu/wms':'https://wms.gebco.net/mapserv');
    url.search=new URLSearchParams({SERVICE:'WMS',VERSION:'1.1.1',REQUEST:'GetFeatureInfo',
      LAYERS:layer,QUERY_LAYERS:layer,INFO_FORMAT:eu?'application/json':'text/plain',STYLES:'',
      SRS:'EPSG:4326',BBOX:[x-.005,y-.005,x+.005,y+.005].join(','),WIDTH:'101',HEIGHT:'101',X:'50',Y:'50',FORMAT:'image/png'}).toString();
    active=new AbortController();
    const {signal}=active;
    popup.setLngLat(lngLat).setText('…').addTo(map);
    let value=NaN;
    try{
      const response=await fetch(url,{signal,referrerPolicy:'no-referrer'});
      if(response.ok)value=eu?(await response.json()).features?.[0]?.properties?.Depth:
        Number((await response.text()).match(/value_list\s*=\s*'(-?[\d.]+)'/)?.[1]);
    }catch{ /* Missing data is distinct from shallow water. */ }
    if(!signal.aborted)popup.setText(Number.isFinite(value)&&value<0&&value>=-11000&&value!==-9999?
      (eu?'EMODnet · LAT':'GEBCO')+' · '+(value> -1?'< 1 '+unit:label(-value)):root.dataset.empty!);
  });
}
