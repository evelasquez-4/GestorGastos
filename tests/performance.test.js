import test from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { performance } from 'node:perf_hooks';
import { initial } from '../js/domain/catalogs.js';
import { validator, contextValidator } from '../js/domain/validation.js';
import { overview, filterRows } from '../js/domain/overview.js';
import { statistics } from '../js/domain/reports.js';
import { StorageAdapter } from '../js/infrastructure/storage.js';
test('5000 transactions: validation, persistence, filtering and totals', () => {
  const start = performance.now();
  const s = initial();
  const day = '2026-12-08';
  for (let i = 0; i < 5000; i++) {
    const income = i % 2 === 0;
    s.transactions.push({id:randomUUID(),type:income?'income':'expense',concept:`Record ${i}`,amountCents:income?200:100,categoryId:income?'CAT-I01':'CAT-G01',paymentMethodId:'MP-001',date:day,isOpening:false,createdAt:s.updatedAt,updatedAt:s.updatedAt});
  }
  const dir = new URL('../schemas/', import.meta.url);
  const valid = contextValidator(validator(readdirSync(dir).map(n=>JSON.parse(readFileSync(new URL(n,dir))))));
  const memory = new Map();
  const adapter = new StorageAdapter({getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v)});
  adapter.save(s,0,valid);
  const rows=adapter.load('real').transactions;
  const range={start:day,end:day};
  assert.equal(rows.length,5000);
  assert.equal(overview(rows,range,day,day).available,250000);
  assert.equal(filterRows(rows,{type:'expense'}).length,2500);
  assert.equal(statistics(rows,range,day).expenses[0].amount,250000);
  console.log(`5000 records: ${(performance.now()-start).toFixed(2)} ms; simulated storage, not browser`);
});
