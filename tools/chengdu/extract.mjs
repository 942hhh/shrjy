// Read a CDR1 database from a source module or the self-contained game.
// Run only this checkout's trusted decoder. The input is never evaluated.
import { readFileSync, writeFileSync } from 'node:fs';
import { Script } from 'node:vm';
import { unpack } from '../../build.mjs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export function mapSource(input) {
  const text=readFileSync(input,'utf8');
  if(!text.includes('/*chengdu-gzip-'))return text;
  return unpack(text,{maxOutputLength:64<<20});
}

// Read just the published run lengths. Do not evaluate any JS from a page.
function surfaces(source){
  const encoded=/const urbanGround='([A-Za-z0-9+/=]+)'/.exec(source)?.[1];
  if (!encoded) return;
  const stream=Buffer.from(encoded,'base64');
  const frames=[[-36864,-47104,72],[-16384,-30720,32],[-8960,-21120,16]];
  const count=1024*1024;
  let i=0;
  const grids=frames.map(([x,z,cellMetres])=>{
    const data=Buffer.alloc(count);
    let n=0;
    while(n<count){
      const code=stream[i++],category=code>>5;
      let length=code&31;
      if(length===31){
        let scale=1,b;
        do{
          b=stream[i++];
          if(b===undefined||scale>count)throw Error('Invalid city ground length');
          length+=scale*(b&127);scale*=128
        }while(b&128)
      }
      if(!length||category>6||n+length>count)throw Error('Invalid city ground grid');
      data.fill(category,n,n+length);
      n+=length
    }
    return {x,z,cellMetres,width:1024,height:1024,cells:Array.from(data)}
  });
  if(i!==stream.length)throw Error('Unexpected city ground data');
  return {attribution:'© OpenStreetMap contributors, Shi et al. via Overture Maps, CMAB v2 and CBMF v2. Modified for the game.',
    codes:['open','reserved lawn','field','wood','concrete','brick','stone'],grids}
}

export async function extract(input) {
  const source=mapSource(input);
  const extra = /const extension='([A-Za-z0-9+/=]+)'/.exec(source)?.[1];
  const main = /const payload='([A-Za-z0-9+/=]+)'/.exec(source)?.[1];
  const pidu = /const piduData='([A-Za-z0-9+/=]+)'/.exec(source)?.[1];
  const outer = /const outerData='([A-Za-z0-9+/=]+)'/.exec(source)?.[1];
  const payload = main || extra || pidu || outer, extension = main && extra;
  // The uncompressed shoreline table is an array literal. Decode only
  // its numeric arrays and quoted names, without running any input code.
  const mesh = /const southLakeGeometry=(\[[^;]+\]);/.exec(source)?.[1];
  const lakes = mesh ? JSON.parse(mesh.replace(/,\s*]/g, ']')).map(
    ([name, bounds, vertices, rings, water, land]) => ({name, bounds, vertices, rings, water, land})
  ) : [];
  const campus = /const qingshuiWater=(\[[^;]+\]);/.exec(source)?.[1];
  if (campus) {
    const [name,bounds,vertices,rings,water,land]=JSON.parse(campus);
    lakes.push({name,bounds,vertices,rings,water,land});
  }
  const cover = /const piduGround='([A-Za-z0-9+/=]+)'/.exec(source)?.[1];
  let ground;
  if (cover) {
    const bytes = Buffer.from(cover,'base64'), cells = Buffer.alloc(1024*1024);
    let n=0;
    for (let i=0;i<bytes.length;i++) {
      const key = bytes[i], count = (key&15) || 16+bytes[++i];
      if (key>>4>12 || !count || n+count>cells.length) throw Error('Invalid ground cover');
      cells.fill(key>>4,n,n+count);
      n+=count;
    }
    if (n!==cells.length) throw Error('Incomplete ground cover');
    ground = {x:-24576,z:-32768,cellMetres:16,width:1024,height:1024,
      attribution:'© OpenStreetMap contributors, Shi et al. via Overture Maps, CMAB v2 and CBMF v2. Modified for the game. See tools/chengdu/footprints.md.',
      codes:['unchanged','fields','grass','parks','construction','residential','school',
        'low-rise','commercial','apartments','industrial','office or retail roof','factory roof'],
      cells:Array.from(cells)};
  }
  const urban=surfaces(source);
  if (!payload && !lakes.length && !ground && !urban) throw new Error('Missing CDR1 stream, ground grid or lake table');
  const decoder = readFileSync(new URL('../../src/cddata.js', import.meta.url), 'utf8');
  const map = new Script(decoder + '\nCDData').runInNewContext({
    // The standalone decoder omits all @includes. Empty collections and a
    // missing individual lake must not register any procedural shorelines.
    payload, extension, piduData: main && pidu, outerData: main && outer,
    wangjiangWater: [], jianganWater: [], xinchuanWater: null, yixinWater: null,
    atob, Blob, DecompressionStream, Response, TextDecoder
  });
  if (payload) await map.load();
  // On combined exports keep the original row ID and add the runtime
  // address. Each extra stream numbers its own rows from zero.
  if(main){
    for(const river of [false,true]){
      const key=river?'rivers':'roads',base=river?map.baseRivers:map.baseRoads;
      for(const r of map[key])r.gameId=r.id<base?r.id:(river?60000:40000)+r.id-base;
      for(const r of map.pidu[key])r.gameId=(river?74000:70000)+r.id;
      for(const r of map.outer[key])r.gameId=(river?200000:80000)+r.id
    }
  }
  return {
    attribution: '© OpenStreetMap contributors, https://www.openstreetmap.org/copyright',
    license: 'ODbL 1.0, https://opendatacommons.org/licenses/odbl/1-0/',
    coordinates: 'x=(WGS84.lon-104.073)*95540, z=(30.5425-WGS84.lat)*109600. Metres. Roads [x,z,model height], rivers [x,z,full width].',
    roads: map.roads.concat(map.pidu.roads,map.outer.roads), rivers: map.rivers.concat(map.pidu.rivers,map.outer.rivers), lakes, ...(ground?{ground}:{}), ...(urban?{urban}:{})
  };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv.length !== 4) throw new Error('Usage: node tools/chengdu/extract.mjs INPUT OUTPUT.json');
  const map = await extract(process.argv[2]);
  writeFileSync(process.argv[3], JSON.stringify(map) + '\n', { flag: 'wx' });
  console.log(`Exported ${map.roads.length} roads and paths, ${map.rivers.length} waterways, ${map.lakes.length} lake groups.`);
}
