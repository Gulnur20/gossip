// Her bölümü tüm sıralamalarla dener ve bölüm listesini denetler.
// Zorluk = rastgele bir sıranın tutma ihtimali (bit): 1 bit → 1/2, 5 bit → 1/32.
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
const sorun = (kosul, mesaj) => { if (kosul) { hata++; console.log(`   !! ${mesaj}`); } };

let onceki = null;
const ortalama = {};
D.BOLUMLER.forEach((ham, i) => {
  const b = D.bolum(i);
  let toplam = 0, dogru = 0;
  for (const p of perms(b.kisiler)) {
    toplam++;
    if (D.esit(D.fisilda(b.bas, p).at(-1), b.hedef)) dogru++;
  }
  const bit = Math.log2(toplam / dogru);
  (ortalama[ham.sinif] ||= []).push(bit);
  if (ham.sinif !== onceki?.sinif) console.log(`\n${b.sinif?.ad} — ${b.sinif?.yer}`);
  console.log(`${String(b.no).padStart(2)}. ${b.baslik.padEnd(24)} ${D.yazi(b.bas).padEnd(26)} → ${D.yazi(b.hedef).padEnd(30)} çözüm ${dogru}/${toplam}, zorluk ${bit.toFixed(1)}`);

  sorun(D.esit(b.bas, b.hedef), 'hedef başlangıçla aynı');
  sorun(!b.sinif, `bilinmeyen sınıf: ${ham.sinif}`);
  sorun(!ham.id || !b.baslik || !b.hikaye || !b.son, 'kimlik ya da hikâye metni eksik');
  sorun(b.hedef.sayi > 9999, 'hedef sayı çok büyük');
  sorun(b.yeniler.length > 2, `aynı anda ${b.yeniler.length} yeni karakter`);
  sorun(Object.values(b.kurallar).some(k => /undefined/.test(k)), 'sözlükte eksik kelime');
  const ayni = onceki && onceki.sinif === ham.sinif && onceki.kisi === b.kisiler.length;
  sorun(ayni && i > 1 && bit < onceki.bit - 1e-9, 'öncekinden daha kolay');
  sorun(onceki && onceki.sinif === ham.sinif && b.kisiler.length < onceki.kisi, 'öncekinden daha az kişi');
  onceki = { sinif: ham.sinif, bit, kisi: b.kisiler.length };
});

console.log('\nGenel');
const idler = D.BOLUMLER.map(b => b.id);
sorun(new Set(idler).size !== idler.length, 'tekrar eden kimlik var');
const siniflar = D.BOLUMLER.map(b => D.SINIFLAR.findIndex(s => s.id === b.sinif));
sorun(siniflar.some((s, i) => i && s < siniflar[i - 1]), 'sınıflar sıralı değil');
const ort = D.SINIFLAR.map(s => ortalama[s.id].reduce((a, b) => a + b) / ortalama[s.id].length);
sorun(ort.some((o, i) => i && o <= ort[i - 1]), 'sınıf ortalamaları artmıyor');
const kullanilan = new Set(D.BOLUMLER.flatMap(b => b.cozum));
for (const k of Object.keys(D.KARAKTERLER)) sorun(!kullanilan.has(k), `hiç kullanılmayan karakter: ${k}`);

// İlerleme: baştan sona oynanabiliyor mu, eski kayıt bozulmadan taşınıyor mu?
const yildiz = {};
D.BOLUMLER.forEach((b, i) => {
  sorun(!D.bolumAcik(i, yildiz), `${i + 1}. bölüme sırayla ulaşılamıyor`);
  yildiz[b.id] = 1;
});
const ilk = n => Object.fromEntries(idler.slice(0, n).map(id => [id, 1]));
const ortaBas = siniflar.indexOf(1);
sorun(D.bolumAcik(ortaBas, ilk(D.GEREKEN - 1)), 'Orta erken açılıyor');
sorun(!D.bolumAcik(ortaBas, ilk(D.GEREKEN)), 'Orta açılmıyor');
const eski = D.kayitYukselt({ yildiz: { 0: 3, 4: 2, 11: 1 } }).yildiz;
sorun(JSON.stringify(eski) !== '{"kedi":3,"balon":2,"salon":1}', 'eski kayıt yanlış taşınıyor');
sorun(JSON.stringify(D.kayitYukselt({ yildiz: eski }).yildiz) !== JSON.stringify(eski), 'yeni kayıt bozuluyor');

console.log(`${idler.length} bölüm, ${kullanilan.size} karakter, ortalama zorluk: ${ort.map(o => o.toFixed(1)).join(' < ')}`);
console.log(hata ? `${hata} sorun var` : 'Sorun yok');
process.exit(hata ? 1 : 0);
