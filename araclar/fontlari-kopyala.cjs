// Oyunun yazı tiplerini (Türkçe karakterli latin + latin-ext) www/fonts içine kopyalar,
// böylece uygulama internet olmadan da aynı görünür.
const fs = require('fs');
const path = require('path');
const kok = path.join(__dirname, '..');
const hedef = path.join(kok, 'www', 'fonts');
fs.mkdirSync(hedef, { recursive: true });
const istenen = { 'baloo-2': [600, 800], nunito: [500, 700, 800] };
let css = '';
for (const [aile, kalinliklar] of Object.entries(istenen)) {
  const klasor = path.join(kok, 'node_modules', '@fontsource', aile);
  for (const k of kalinliklar) for (const alt of ['latin', 'latin-ext']) {
    let parca = fs.readFileSync(path.join(klasor, `${alt}-${k}.css`), 'utf8');
    parca = parca.replace(/, url\([^)]*\.woff\) format\('woff'\)/g, '');
    parca = parca.replace(/url\(\.\/files\/([^)]+\.woff2)\)/g, (_, dosya) => {
      fs.copyFileSync(path.join(klasor, 'files', dosya), path.join(hedef, dosya));
      return `url(./${dosya})`;
    });
    css += parca + '\n';
  }
}
fs.writeFileSync(path.join(hedef, 'fonts.css'), css);
console.log('Yazı tipleri kopyalandı:', fs.readdirSync(hedef).length, 'dosya');
