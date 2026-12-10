import test from 'node:test';import assert from 'node:assert/strict';import {translate} from '../js/presentation/i18n.js';import {routes,route} from '../js/core/router.js';import {readFileSync} from 'node:fs';
test('translation preserves unknown strings',()=>{assert.equal(translate('Guardar','en'),'Save');assert.equal(translate('Guardar','es'),'Guardar');assert.equal(translate('Custom user text','en'),'Custom user text')});
test('all twelve routes resolve',()=>{assert.equal(routes.length,12);for(const r of routes)assert.equal(route('#/'+r),r)});
test('mobile controls and skip link exist in markup',()=>{const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');for(const id of ['mobile-nav','quick','more','main','nav'])assert.ok(html.includes(`id="${id}"`));assert.ok(html.includes('aria-controls="nav"'));assert.ok(html.includes('href="#main"'))});

test('literal application errors have English translations', async()=>{
 const {translate}=await import('../js/presentation/i18n.js');
 const {readdirSync,readFileSync}=await import('node:fs');
 for(const dir of ['application','domain','infrastructure','core','presentation']){
  const root=new URL('../js/'+dir+'/',import.meta.url);
  for(const file of readdirSync(root).filter(x=>x.endsWith('.js'))){
   const source=readFileSync(new URL(file,root),'utf8');
   for(const match of source.matchAll(/throw (?:new )?Error\(\s*'([^']+)'/g))assert.notEqual(translate(match[1],'en'),match[1],file+': '+match[1]);
  }
 }
});
