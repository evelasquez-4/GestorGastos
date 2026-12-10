import { discover, report } from './browser-manager.mjs';
const mode=process.argv[2]||'doctor';
console.log(`GGE Browser ${mode}: ${process.platform} ${process.arch}`);
process.exitCode=report(discover(['chromium','firefox','webkit'],{persist:mode!=='status'}))?0:1;
