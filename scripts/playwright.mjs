import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
import { root, shared, discover, report } from './browser-manager.mjs';
const cli=resolve(root,'node_modules/@playwright/test/cli.js');
const args=process.argv.slice(2);
function run(a,path){const r=spawnSync(process.execPath,[cli,...a],{cwd:root,stdio:'inherit',env:{...process.env,PLAYWRIGHT_BROWSERS_PATH:path,PLAYWRIGHT_HTML_OPEN:'never'}});if(r.error)console.error(r.error.message);return r.status??1;}
if(args[0]!=='test'||args.includes('--list')||args.includes('--help')){process.exitCode=run(args,shared);}else{
  const cross=args.some(a=>a.includes('playwright.cross.config.js'));
  const selected=args.filter(a=>a.startsWith('--project=')).map(a=>a.split('=')[1]);
  const separate=args.indexOf('--project');if(separate>=0)selected.push(args[separate+1]);
  const engines=cross?(selected.length?selected:['chromium','firefox','webkit']):['chromium'];
  if(engines.some(e=>!['chromium','firefox','webkit'].includes(e)))throw Error('Proyecto de navegador desconocido');
  const results=discover(engines);
  if(!report(results)){console.error('Infraestructura bloqueada. Ejecuta npm run browser:doctor; no se iniciaron pruebas.');process.exitCode=1;}else{
    const clean=args.filter((a,i)=>!a.startsWith('--project=')&&a!=='--project'&&args[i-1]!=='--project');
    const safe=clean.some(a=>a.startsWith('--max-failures')||a==='-x')?clean:[...clean,'--max-failures=1'];
    let status=0;
    for(const e of engines){status=run(cross?[...safe,`--project=${e}`]:safe,results[e].path);if(status)break;}
    process.exitCode=status;
  }
}
