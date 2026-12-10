import { existsSync, readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
export const root = fileURLToPath(new URL('../', import.meta.url));
export const shared = join(homedir(), '.cache', 'gge-playwright');
export const config = join(root,'config','browsers.local.json');
export function candidates({project=root,home=homedir(),platform=process.platform,stored=[],override=process.env.PLAYWRIGHT_BROWSERS_PATH}={}) {
  const standard = platform==='darwin'?join(home,'Library','Caches','ms-playwright'):platform==='win32'?join(process.env.LOCALAPPDATA||join(home,'AppData','Local'),'ms-playwright'):join(process.env.XDG_CACHE_HOME||join(home,'.cache'),'ms-playwright');
  let siblings=[];
  try { siblings=readdirSync(dirname(project.replace(/[\\/]$/,'')),{withFileTypes:true}).filter(x=>x.isDirectory()&&/^GGE|^GestorGastos$/i.test(x.name)).map(x=>join(dirname(project.replace(/[\\/]$/,'')),x.name,'.playwright-browsers')); } catch {}
  return [...new Set([override==='0'?join(project,'node_modules','playwright-core','.local-browsers'):override,...stored,join(home,'.cache','gge-playwright'),join(project,'.playwright-browsers'),standard,...siblings].filter(x=>typeof x==='string'&&x.length).map(x=>resolve(project,x)))];
}
export function selectCandidate(paths,probe) { return paths.find(p=>probe(p).ok); }
export function saved(){try {const x=JSON.parse(readFileSync(config,'utf8'));return x.platform===process.platform&&x.arch===process.arch?x.paths||{}:{};}catch{return {};}}
export function probe(path,browser){
  if(!existsSync(path))return {ok:false,message:'Directorio inexistente'};
  const r=spawnSync(process.execPath,[join(root,'scripts','browser-probe.mjs'),browser],{cwd:root,env:{...process.env,PLAYWRIGHT_BROWSERS_PATH:path},encoding:'utf8',timeout:30000});
  return {ok:r.status===0,message:(r.stderr||r.stdout||r.error?.message||'Error de inicio').trim()};
}
export function discover(browsers,{persist=true}={}){
  const paths=saved(), result={};
  for(const browser of browsers){
    const attempts=[];
    const found=selectCandidate(candidates({stored:[paths[browser]]}),p=>{const r=probe(p,browser);attempts.push({path:p,...r});return r;});
    result[browser]={path:found,attempts};
    if(found)paths[browser]=found;else delete paths[browser];
  }
  if(persist){mkdirSync(dirname(config),{recursive:true});writeFileSync(config,JSON.stringify({platform:process.platform,arch:process.arch,paths},null,2)+'\n');}
  return result;
}
export function report(results){for(const [name,r] of Object.entries(results)){console.log(`${name}: ${r.path||'NO DISPONIBLE'}`);if(!r.path)for(const a of r.attempts)console.error(`  ${a.path}: ${a.message}`);}return Object.values(results).every(r=>r.path);}
