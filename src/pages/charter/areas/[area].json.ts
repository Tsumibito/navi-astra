import { packs } from '~/lib/charter/widget-data.mjs';
export const getStaticPaths = () => Array.from(packs.keys(),area=>({params:{area}}));
export function GET({params}:{params:{area:string}}){
  const {boats,deals,crew}=packs.get(params.area);
  return Response.json({boats,deals,crew});
}
