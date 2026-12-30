const {spawnSync} = require('node:child_process');
const path = require('node:path');

for (const suite of ['exam','sync','web','review','release']) {
  const run = spawnSync(process.execPath, [path.join(__dirname, suite + '.cjs')], {
    cwd: path.dirname(__dirname), stdio: 'inherit'
  });
  if (run.error) throw run.error;
  if (run.status !== 0) process.exit(run.status || 1);
}
console.log('PASS · 5 bộ kiểm thử hoàn tất');
