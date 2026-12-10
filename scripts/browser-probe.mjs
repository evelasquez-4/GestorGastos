import { chromium, firefox, webkit } from '@playwright/test';
const engine={chromium,firefox,webkit}[process.argv[2]];
let browser;
try {browser=await engine.launch({headless:true,timeout:15000});const page=await browser.newPage();await page.goto('data:text/html,<title>GGE</title>');if(await page.title()!=='GGE')throw Error('Smoke check failed');console.log(browser.version());}catch(e){console.error(e.message);process.exitCode=1;}finally{await browser?.close();}
