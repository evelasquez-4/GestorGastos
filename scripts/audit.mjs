import { spawn } from 'node:child_process';
import { writeFileSync, appendFileSync } from 'node:fs';
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const commands = [['test'],['run','test:vitest'],['run','test:coverage'],['run','lint'],['run','format:check'],['run','test:e2e','--','--workers=1','--reporter=list,html','--max-failures=1']];
const file = 'AUDIT-RESULTS.txt';
writeFileSync(file, `GGE audit ${new Date().toISOString()}\nNode ${process.version} ${process.platform} ${process.arch}\n`);
const log = s => { process.stdout.write(s); appendFileSync(file,s); };
let ok = true;
for (const args of commands) {
  log(`\n=== npm ${args.join(' ')} ===\n`);
  const status = await new Promise(resolve => {
    const child = spawn(npm,args,{shell:process.platform==='win32',stdio:['ignore','pipe','pipe']});
    child.stdout.on('data',log); child.stderr.on('data',log);
    child.on('error',e=>{log(String(e));resolve(1);});
    child.on('close',code=>resolve(code ?? 1));
  });
  log(`\nExit: ${status}\n`); ok &&= status===0;
}
log(`\nAUDIT COMPLETE: ${ok?'PASS':'FAIL'}\n`);
process.exitCode = ok?0:1;
