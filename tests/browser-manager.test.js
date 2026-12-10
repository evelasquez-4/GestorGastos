import test from 'node:test';
import assert from 'node:assert/strict';
import { candidates, selectCandidate } from '../scripts/browser-manager.mjs';
import { resolve } from 'node:path';
test('browser paths deduplicate and prioritize saved configuration',()=>{const p=resolve('example-cache');const a=candidates({stored:[p,p],override:''});assert.equal(a[0],p);assert.equal(a.filter(x=>x===p).length,1);});
test('browser discovery skips failed launches',()=>{assert.equal(selectCandidate(['a','b'],p=>({ok:p==='b'})),'b');});
test('browser discovery fails safely when all launches fail',()=>{assert.equal(selectCandidate(['a'],()=>({ok:false})),undefined);});
test('browser override local installation resolves correctly',()=>{assert.equal(candidates({project:resolve('example'),override:'0'})[0],resolve('example/node_modules/playwright-core/.local-browsers'));});
