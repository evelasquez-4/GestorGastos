import base from './playwright.config.js';
import { defineConfig } from '@playwright/test';
export default defineConfig({...base, projects:[{name:'chromium',use:{browserName:'chromium'}},{name:'firefox',use:{browserName:'firefox'}},{name:'webkit',use:{browserName:'webkit'}}]});
