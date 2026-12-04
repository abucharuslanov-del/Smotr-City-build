const fs = require('fs');
const path = require('path');
const out = path.join(process.cwd(), 'www');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
for (const file of ['index.html', 'style.css', 'script.js']) {
  fs.copyFileSync(file, path.join(out, file));
}
fs.copyFileSync(path.join('node_modules', 'three', 'build', 'three.min.js'), path.join(out, 'three.min.js'));
fs.cpSync('assets', path.join(out, 'assets'), { recursive: true });
console.log('Samary City Build web app copied to www.');
