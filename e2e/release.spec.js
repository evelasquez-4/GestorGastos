import { test, expect } from '@playwright/test';

test('5000 records with real LocalStorage and history rendering', async ({page}) => {
  await page.goto('/#/dashboard');
  await expect(page.locator('main h1')).toHaveText('Inicio');
  const result = await page.evaluate(async () => {
    const {initial} = await import('/js/domain/catalogs.js');
    const {StorageAdapter} = await import('/js/infrastructure/storage.js');
    const {validator,contextValidator} = await import('/js/domain/validation.js');
    const {today} = await import('/js/domain/finance.js');
    const names = ['transaction','category','payment-method','settings','data-context','backup-full','backup-partial'];
    const schemas = await Promise.all(names.map(async n => (await fetch(`/schemas/${n}.schema.json`)).json()));
    const s = initial();
    const day = today();
    for(let i=0;i<5000;i++) s.transactions.push({id:crypto.randomUUID(),type:'income',concept:`RC volume ${i}`,amountCents:100,categoryId:'CAT-I01',paymentMethodId:'MP-001',date:day,isOpening:false,createdAt:s.updatedAt,updatedAt:s.updatedAt});
    const start = performance.now();
    const adapter = new StorageAdapter(localStorage);
    adapter.save(s,0,contextValidator(validator(schemas)));
    return {count:adapter.load('real').transactions.length,ms:performance.now()-start};
  });
  expect(result.count).toBe(5000);
  const start=Date.now();
  await page.reload();
  await page.goto('/#/history');
  await expect(page.getByText('5000 movimientos encontrados',{exact:true})).toBeVisible();
  await page.locator('[name=query]').fill('RC volume 4999');
  await expect(page.getByText('1 movimientos encontrados',{exact:true})).toBeVisible();
  console.log(`5000 records: real storage ${result.ms.toFixed(2)} ms; reload/history/filter ${Date.now()-start} ms`);
});

test('merge exported demo backup and reset with confirmation', async ({page}) => {
  await page.goto('/#/demo');
  await page.getByRole('button',{name:'Activar demostración'}).click();
  await page.goto('/#/backup');
  const pending=page.waitForEvent('download');
  await page.getByRole('button',{name:'Descargar respaldo completo'}).click();
  const download=await pending;
  await page.locator('input[type=file]').setInputFiles(await download.path());
  await expect(page.getByRole('button',{name:'Confirmar fusión'})).toBeEnabled();
  await page.getByRole('button',{name:'Confirmar fusión'}).click();
  await page.goto('/#/demo');
  await page.getByRole('button',{name:'Salir de demostración'}).click();
  await page.goto('/#/maintenance');
  await page.getByRole('button',{name:'Restablecer aplicación'}).click();
  await page.getByRole('button',{name:'Cancelar',exact:true}).click();
  await page.getByRole('button',{name:'Restablecer aplicación'}).click();
  await page.getByRole('button',{name:'Confirmar',exact:true}).click();
  await expect.poll(()=>page.evaluate(()=>localStorage.getItem('gge:demo'))).toBeNull();
});
