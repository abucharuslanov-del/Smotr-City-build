const fs = require('fs');
const cp = require('child_process');
const sharp = require('sharp');

async function main() {
  const chunks = [1, 2, 3, 4, 5].map(i => {
    const file = 'script.js.gz.part' + i;
    if (!fs.existsSync(file)) throw new Error('Missing compressed game source part: ' + file);
    return fs.readFileSync(file, 'utf8').trim();
  });
  const compressed = Buffer.from(chunks.join(''), 'base64');
  fs.writeFileSync('script.js', cp.execFileSync('gzip', ['-dc'], { input: compressed }));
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
