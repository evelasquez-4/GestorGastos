import {defineConfig} from '@playwright/test';
export default defineConfig({testDir:'./e2e',reporter:[['list'],['html',{open:'never'}]],maxFailures:1,use:{baseURL:'http://127.0.0.1:8010',browserName:'chromium'},webServer:{command:'python3 -m http.server 8010 --bind 127.0.0.1',url:'http://127.0.0.1:8010',reuseExistingServer:false}});
