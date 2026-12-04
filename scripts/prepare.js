const fs = require('fs');
const cp = require('child_process');
const sharp = require('sharp');

async function main() {
  if (!fs.existsSync('script.js.gz')) throw new Error('Missing compressed game source: script.js.gz');
  fs.writeFileSync('script.js', cp.execFileSync('gzip', ['-dc', 'script.js.gz']));
  for (const [source, target, size] of [
    ['resources/icon.svg', 'resources/icon.png', 1024],
    ['resources/splash.svg', 'resources/splash.png', 2732]
  ]) {
    if (!fs.existsSync(source)) throw new Error('Missing branded artwork: ' + source);
    await sharp(source).resize(size, size, { fit: 'contain' }).png().toFile(target);
  }
  for (const file of ['index.html', 'style.css', 'script.js', 'assets/loading-city.svg']) {
    if (!fs.existsSync(file)) throw new Error('Missing game file: ' + file);
  }
  console.log('Game source and Samary branding prepared.');
}
main().catch(error => { console.error(error); process.exit(1); });
