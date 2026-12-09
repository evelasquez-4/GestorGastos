import {test,expect} from '@playwright/test';
const routes=['dashboard','expenses','income','categories','payment-methods','history','statistics','reports','backup','settings','demo','maintenance'];
for(const [width,height] of [[320,568],[375,812],[390,844],[768,1024],[1024,768],[1366,768],[1920,1080]])for(const route of routes)test(`${route} ${width}x${height}`,async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.setViewportSize({width,height});await page.goto('/#/'+route);await expect(page.locator('#nav a')).toHaveCount(12);await expect(page.locator('main h1')).toBeVisible();await expect(page.locator('main h1')).not.toHaveText('No se pudo iniciar la aplicación');expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);expect(errors).toEqual([]);
});
