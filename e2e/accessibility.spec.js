import {test,expect} from '@playwright/test';
import {fileURLToPath} from 'node:url';
const routes=['dashboard','expenses','income','categories','payment-methods','history','statistics','reports','backup','settings','demo','maintenance'];
const headings={es:['Inicio','Gastos','Ingresos','Categorías','Métodos de pago','Historial','Estadísticas','Reportes','Respaldos','Configuración','Demostración','Mantenimiento'],en:['Home','Expenses','Income','Categories','Payment methods','History','Statistics','Reports','Backup','Settings','Demo','Maintenance']};
for(const language of ['es','en'])for(const theme of ['light','dark'])for(const [i,route] of routes.entries())test(`${language} ${theme} ${route} accessibility`,async({page})=>{
 await page.goto('/#/settings');
 await page.locator('main select').nth(0).selectOption(language);
 await page.locator('main select').nth(1).selectOption(theme);
 await page.goto('/#/'+route);
 await expect(page.locator('html')).toHaveAttribute('lang',language);
 await expect(page.locator('html')).toHaveAttribute('data-theme',theme);
 await expect(page.locator('main h1')).toHaveText(headings[language][i]);
 await page.addScriptTag({path:fileURLToPath(new URL('../vendor/axe.min.js',import.meta.url))});
 const result=await page.evaluate(async()=>await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}}));
 expect(result.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}))).toEqual([]);
});
for(const width of [375,1366])test(`keyboard skip link ${width}`,async({page})=>{
 await page.setViewportSize({width,height:812});await page.goto('/#/dashboard');await expect(page.locator('main h1')).toBeVisible();await page.keyboard.press('Tab');await expect(page.locator('.skip')).toBeFocused();await page.keyboard.press('Enter');await expect(page.locator('main')).toBeFocused();
});
