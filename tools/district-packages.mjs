// The city keeps its 448 m addresses, masks and ownership bits even when
// the geometry is absent. A group is one immutable, data-only HTTP object.
import {createHash} from 'node:crypto';
import {distant} from '../hosting/district-vista.mjs';
const sha=value=>createHash('sha256').update(value).digest('hex');
const tables=/const (footprint|reclaimed|westBuilding|piduBuilding|outerBuilding)Tiles=(\[[^;]*\]);/g;
const span=8;
export function districtPackages(source){
  const groups=new Map(),names=new Set(),moved=new Set();
  // Rehomed workshops take their real outlines from other address cells.
  // Keep those few source cells resident even if the original district is cold.
  const shops=/const foothillStores=\[([^;]+)\];/.exec(source)?.[1];
  if(!shops)throw Error('Missing relocated shop index');
  for(const [,i,j] of shops.matchAll(/["']l(-?\d+)\.(-?\d+)\.[a-z0-9]{2}["']/g))
    moved.add(Math.floor(i/14)+','+Math.floor(j/14));
  if(!moved.size)throw Error('Missing relocated shop sources');
  const code=source.replace(tables,(raw,name,body)=>{
    if(names.has(name))throw Error('Duplicate district bank '+name);
    names.add(name);
    const rows=JSON.parse(body);
    for(const row of rows){
      const [x,z,,,n,data]=row;
      if(!n||moved.has(x+','+z))continue;
      if(!Number.isInteger(x)||!Number.isInteger(z)||!Number.isInteger(n)||n<1||
         typeof data!=='string'||!data.length||data.length%4||!/^[a-zA-Z0-9+/]+={0,2}$/.test(data))
        throw Error('Invalid district row '+name+' '+x+','+z);
      const i=Math.floor(x/span),j=Math.floor(z/span),key=i+','+j;
      if(!groups.has(key))groups.set(key,{i,j,rows:[]});
      // Positive slots survive the normal overlay and slice passes.
      row[5]=groups.get(key).rows.push(data)
    }
    // Preserve original line breaks and all non-payload fields verbatim.
    let k=0;
    const short=body.replace(/^(\s*)\[(-?\d+),(-?\d+),([^\r\n]*?)\](,?)(?=\r?$)/gm,(line,p,x,z,rest,end)=>{
      const r=rows[k++];
      if(!r||r[0]!==+x||r[1]!==+z)throw Error('District line order changed');
      return p+JSON.stringify(r)+end
    });
    if(k!==rows.length)throw Error('District row framing changed '+name+' '+k+'/'+rows.length);
    return 'const '+name+'Tiles='+short+';'
  });
  if(names.size<4||!groups.size)throw Error('No regional data');
  const regions=[],manifest=[];
  for(const {i,j,rows} of [...groups.values()].sort((a,b)=>a.i-b.i||a.j-b.j)){
    const bytes=Buffer.from(JSON.stringify(rows)),digest=sha(bytes);
    if(bytes.length>1024*1024)throw Error('Split oversized district '+i+','+j);
    regions.push({i,j,file:'city-'+digest.slice(0,16)+'.js',digest,bytes});
    manifest.push([i,j,digest,bytes.length,rows.length])
  }
  const marker='await window.siegePaint();';
  if(!code.includes(marker))throw Error('No district loader anchor');
  const asset=code.replace(marker,()=>marker+'window.parkDistricts=createDistrictPages('+span+','+JSON.stringify(manifest)+','+JSON.stringify(distant)+');');
  return {asset,regions}
}
