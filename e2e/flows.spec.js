import { test, expect } from '@playwright/test';
import { fileURLToPath } from 'node:url';

test('create, reload, edit and delete expense with keyboard dialog', async ({page}) => {
  await page.goto('/#/expenses');
  await page.getByRole('button',{name:'Registrar movimiento'}).click();
  await expect(page.locator('[name=concept]')).toBeFocused();
  await page.locator('[name=concept]').fill('RC090 expense');
  await page.locator('[name=amount]').fill('12.50');
  // Seed income first in the same editor to avoid negative-balance warning.
  await page.locator('[name=type]').selectOption('income');
  await page.getByRole('button',{name:'Guardar',exact:true}).click();
  await expect(page.locator('.editor')).toHaveCount(0);
  await page.getByRole('button',{name:'Registrar movimiento'}).click();
  await page.locator('[name=concept]').fill('RC090 purchase');
  await page.locator('[name=amount]').fill('5.00');
  await page.getByRole('button',{name:'Guardar',exact:true}).click();
  await expect(page.getByText('RC090 purchase',{exact:true})).toBeVisible();
  await page.reload();
  await page.getByRole('button',{name:'Editar',exact:true}).click();
  await page.locator('[name=concept]').fill('RC090 edited');
  await page.getByRole('button',{name:'Guardar',exact:true}).click();
  await expect(page.getByText('RC090 edited',{exact:true})).toBeVisible();
  const remove=page.getByRole('button',{name:'Eliminar',exact:true});
  await remove.click();
  await expect(page.getByRole('button',{name:'Cancelar',exact:true})).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(remove).toBeFocused();
  await remove.click();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button',{name:'Confirmar',exact:true})).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByText('RC090 edited',{exact:true})).toHaveCount(0);
});
for(const theme of ['light','dark']) test(`demo populated accessibility ${theme}`,async({page})=>{
  await page.goto('/#/demo');
  await page.getByRole('button',{name:'Activar demostración'}).click();
  await page.goto('/#/settings');
  await page.locator('main select').nth(1).selectOption(theme);
  await page.goto('/#/statistics');
  await expect(page.locator('#demo')).toBeVisible();
  await page.addScriptTag({path:fileURLToPath(new URL('../vendor/axe.min.js',import.meta.url))});
  const violations=await page.evaluate(async()=> (await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}})).violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})));
  expect(violations).toEqual([]);
});
test('demo history search and JSON export',async({page})=>{
  await page.goto('/#/demo');
  await page.getByRole('button',{name:'Activar demostración'}).click();
  await page.goto('/#/history');
  await page.locator('[name=query]').fill('Ingreso ficticio');
  await expect(page.getByText('8 movimientos encontrados',{exact:true})).toBeVisible();
  await page.goto('/#/reports');
  const download=page.waitForEvent('download');
  await page.getByRole('button',{name:'JSON',exact:true}).click();
  expect((await download).suggestedFilename()).toMatch(/\.json$/);
});
