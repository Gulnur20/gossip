// Her bölümü tüm sıralamalarla dener: kaç sıra hedefe ulaşıyor?
const D = require('../www/logic.js');
function* perms(a) {
  if (a.length <= 1) { yield a; return; }
  const seen = new Set();
  for (let i = 0; i < a.length; i++) {
    if (seen.has(a[i])) continue; seen.add(a[i]);
    for (const p of perms([...a.slice(0, i), ...a.slice(i + 1)])) yield [a[i], ...p];
  }
}
let hata = 0;
D.BOLUMLER.forEach((_, i) => {
  const b = D.bolum(i);
  let toplam = 0, dogru = 0; const sonuclar = new Set();
  for (const p of perms(b.kisiler)) {
    toplam++;
    const s = D.fisilda(b.bas, p).at(-1);
    sonuclar.add(D.yazi(s));
    if (D.esit(s, b.hedef)) dogru++;
  }
  const bas = D.esit(b.bas, b.hedef) ? '  !! hedef = başlangıç' : '';
  if (bas) hata++;
  console.log(`${String(b.no).padStart(2)}. ${D.yazi(b.bas).padEnd(24)} → ${D.yazi(b.hedef).padEnd(26)} çözüm ${dogru}/${toplam}, farklı sonuç ${sonuclar.size}${bas}`);
});
process.exit(hata ? 1 : 0);
