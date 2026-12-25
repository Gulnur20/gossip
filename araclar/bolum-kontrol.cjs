// Her bölümü tüm denemelerle oynar, bölüm listesini, ilerlemeyi ve günlük bulmacaları denetler.
// Zorluk = rastgele bir denemenin tutma ihtimali (bit): 1 bit → 1/2, 5 bit → 1/32.
const D = require('../www/logic.js');
let hata = 0;
const sorun = (kosul, mesaj) => { if (kosul) { hata++; console.log(`   !! ${mesaj}`); } };

// Hem elle yazılan hem günlük bölümlerde geçerli kurallar.
function ortakDenetim(b, z, cozum) {
  sorun(!z.dogru, 'çözümü yok');
  sorun(z.dogru === z.toplam && b.tur !== 'sira', 'her deneme doğru');
  sorun(D.esit(b.bas, b.hedef), 'hedef başlangıçla aynı');
  sorun(b.hedef.sayi > 9999, 'hedef sayı çok büyük');
  sorun(Object.values(b.kurallar).some(k => /undefined/.test(k)), 'sözlükte eksik kelime');
  sorun(b.kosullar.some(k => /undefined/.test(D.kosulMetni(k))), 'koşul metni bozuk');
  sorun(['fazla', 'kayip'].includes(b.tur) !== (b.kisiler.length > b.yer), 'fazla kişi sayısı yanlış');
  sorun((b.tur === 'kayip') !== !!b.sabit, 'yeri belli kişiler eksik ya da fazla');
  sorun((b.tur === 'kural') !== (b.kosullar.length > 0), 'koşul eksik ya da fazla');
  if (b.tur === 'ters') {
    sorun(b.secenek.sayi.length < 4, 'sayı seçeneği az');
    sorun(Object.values(b.secenek).flat().includes(undefined), 'boş seçenek');
  }
  const adaylar = b.kisiler.slice(0, b.aday);
  // İki kişilik ilk bölümde iki sıradan biri zaten doğru.
  sorun(b.tur !== 'ters' && !b.meydan && b.yer > 2 && [adaylar, adaylar.slice().reverse()].some(l => D.esit(D.fisilda(b.bas, D.yerlestir(b.sabit, l).slice(0, b.yer)).at(-1), b.hedef)), 'listeye sırayla basınca çözülüyor');
  if (cozum) sorun(b.kosullar.some(k => D.kosulBozuk(k, cozum, b.yer)), 'yazılı çözüm koşula uymuyor');
}

let onceki = null;
const zorluklar = {}, turler = {};
D.BOLUMLER.forEach((ham, i) => {
  const b = D.bolum(i);
  const z = D.zorluk(b);
  if (ham.sinif !== D.BOLUMLER[i - 1]?.sinif) { console.log(`\n${b.sinif?.ad} — ${b.sinif?.yer}`); onceki = null; }
  console.log(`${String(b.no).padStart(2)}. ${b.baslik.padEnd(24)} ${D.turEtiketi(ham).padEnd(5)} ${D.yazi(b.bas).padEnd(26)} → ${D.yazi(b.hedef).padEnd(30)} çözüm ${z.dogru}/${z.toplam}, zorluk ${z.bit.toFixed(1)}`);
  turler[b.tur] = (turler[b.tur] || 0) + 1;
  ortakDenetim(b, z, ham.cozum);
  sorun(!b.sinif, `bilinmeyen sınıf: ${ham.sinif}`);
  sorun(!ham.id || !b.baslik || !b.hikaye || !b.son, 'kimlik ya da hikâye metni eksik');
  sorun(b.yeniler.length > (ham.sinif === 'kolay' ? 2 : 1), `aynı anda ${b.yeniler.length} yeni karakter`);
  sorun(z.dogru === z.toplam, 'hangi sıra olursa olsun kazanılıyor');
  for (const [k, K] of Object.entries(D.KARAKTERLER)) {
    sorun([b.hikaye, b.ipucu].some(m => m.includes(K.ad)) && !b.kisiler.includes(k), `hikâyede adı geçen ${K.ad} kadroda yok`);
  }
  // Tersine bölümün zorluğu aynı ölçekte değil, sıralamaya katılmaz.
  if (b.tur === 'ters') {
    sorun(b.secenek.sayi.length !== { kolay: 5, orta: 8, zor: 12, cokzor: 12 }[ham.sinif], 'sayı seçeneği sınıfa uymuyor');
    sorun(z.dogru !== 1, 'birden çok doğru cümle var');
    return;
  }
  // Kayıp kişi bölümünde deneme sayısı baştan az; kendi alt sınırı var.
  if (b.tur === 'kayip') {
    sorun(z.bit < { orta: 5.5, zor: 8, cokzor: 9 }[ham.sinif], 'kayıp kişi bölümü fazla kolay');
    sorun(new Set(b.kisiler).size !== b.kisiler.length, 'aynı kişi iki kez var');
    sorun(ham.kayip.some(s => !(s in ham.cozum)), 'kayıp yer sıranın dışında');
    return;
  }
  sorun(i > 1 && z.bit < 4.5, 'fazla kolay'); // ilk iki bölüm öğretici
  (zorluklar[ham.sinif] ||= []).push(z.bit);
  sorun(onceki && b.kisiler.length < onceki.kisi, 'öncekinden daha az kişi');
  sorun(onceki && b.kisiler.length === onceki.kisi && z.bit < onceki.bit - 1e-9, 'öncekinden daha kolay');
  onceki = { kisi: b.kisiler.length, bit: z.bit };
});

console.log('\nGenel');
const idler = D.BOLUMLER.map(b => b.id);
sorun(new Set(idler).size !== idler.length, 'tekrar eden kimlik var');
const siniflar = D.BOLUMLER.map(b => D.SINIFLAR.findIndex(s => s.id === b.sinif));
sorun(siniflar.some((s, i) => i && s < siniflar[i - 1]), 'sınıflar sıralı değil');
const ort = D.SINIFLAR.map(s => zorluklar[s.id].reduce((a, b) => a + b) / zorluklar[s.id].length);
sorun(ort.some((o, i) => i && o <= ort[i - 1]), 'sınıf ortalamaları artmıyor');
// Bir sınıfın en zoru, sonraki sınıfın ortalamasını geçmesin.
sorun(ort.some((o, i) => i && Math.max(...zorluklar[D.SINIFLAR[i - 1].id]) > o), 'sınıf geçişinde zorluk düşüyor');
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
const acik = y => idler.filter((id, i) => !y[id] && D.bolumAcik(i, y));
sorun(acik({}).join() !== idler.slice(0, D.ACIK_BOLUM).join(), 'başta yanlış bölümler açık');
sorun(acik({ [idler[1]]: 1 }).join() !== [idler[0], idler[2], idler[3]].join(), 'atlanan bölümden sonrası açılmıyor');
const eski = D.kayitYukselt({ yildiz: { 0: 3, 4: 2, 11: 1 } }).yildiz;
sorun(JSON.stringify(eski) !== '{"kedi":3,"balon":2,"salon":1}', 'eski kayıt yanlış taşınıyor');
const guncel = { yildiz: eski, gunluk: { '2026-12-23': 2 } };
sorun(JSON.stringify(D.kayitYukselt(guncel)) !== JSON.stringify(guncel), 'yeni kayıt bozuluyor');
const g = { '2026-12-31': 1, '2027-01-01': 3, '2027-01-02': 1 };
sorun(D.seri(g, '2027-01-02') !== 3 || D.seri(g, '2027-01-03') !== 3 || D.seri(g, '2027-01-04') !== 0, 'gün serisi yanlış');

// Kasaba defteri ve hatırlatmalar
const dolu = D.defter(yildiz);
sorun(dolu.length !== Object.keys(D.KARAKTERLER).length || dolu.some(x => !x.tanidik), 'defter tamamlanmıyor');
sorun(D.defter({}).some(x => x.tanidik), 'defter baştan dolu');
sorun(Object.values(D.KARAKTERLER).some(x => !x.defter), 'defter yazısı eksik');
const hat = (saat, gunler) => D.hatirlatmalar(new Date(2026, 11, 28, 12, 0), saat, gunler).map(x => x.kod);
sorun(hat('19:00', {}).length !== 7 || hat('19:00', {})[6] !== '2027-01-03', 'hatırlatma günleri yanlış');
sorun(hat('09:00', {})[0] !== '2026-12-29', 'geçmiş saate hatırlatma kuruluyor');
sorun(hat('19:00', { '2026-12-28': 3 })[0] !== '2026-12-29', 'çözülmüş güne hatırlatma kuruluyor');

sorun([5, 60, 83, 3600].map(D.sureYazi).join() !== '5 saniye,1 dakika,1 dakika 23 saniye,60 dakika', 'süre yazısı yanlış');

// Paylaşım yazısı çözümü ele vermemeli.
D.BOLUMLER.forEach((ham, i) => {
  const b = D.bolum(i);
  const adimlar = D.fisilda(b.bas, ham.cozum).map((c, s) => ({ c, ad: s ? D.KARAKTERLER[ham.cozum[s - 1]].ad : 'Fısıldanan' }));
  const metin = D.paylasimMetni(b, 'x', { adimlar, kazandi: true, yildiz: 2, deneme: 2, yardim: 1, sure: 83 });
  sorun(/undefined/.test(metin), `${b.id}: paylaşım yazısı bozuk`);
  sorun(ham.cozum.some(k => metin.includes(D.KARAKTERLER[k].ad)), `${b.id}: paylaşım sırayı ele veriyor`);
  sorun(b.tur === 'ters' && metin.includes(D.yazi(b.bas)), `${b.id}: paylaşım ilk cümleyi ele veriyor`);
});

// Geçmişe bakan karakterler: Suna lafı düzeltir, Dursun önündekine bakar, Tolga önündekini tekrarlar.
const son = (...sira) => D.yazi(D.fisilda(D.cumle(['Ali', 5, 'kedi', 'buldu']), sira).at(-1));
sorun(son('tersci', 'dalgin', 'comert', 'ogretmen') !== 'Ali 8 kedi buldu', 'Öğretmen lafı düzeltmiyor');
sorun(son('inatci') !== 'Ali 5 kedi buldu' || son('comert', 'inatci') !== 'Ali 8 kedi kaybetti' || son('comert', 'dalgin', 'inatci') !== 'Veli 8 kedi buldu', 'Kapıcı önündekine bakmıyor');
sorun(son('taklitci') !== 'Ali 5 kedi buldu' || son('comert', 'taklitci') !== 'Ali 11 kedi buldu' || son('comert', 'inatci', 'taklitci') !== 'Ali 8 kedi buldu', 'Çırak önündekini tekrarlamıyor');
// Ara sonuç yalnızca Kolay'da görünür ve son kişinin yaptığını ele vermez.
D.BOLUMLER.forEach((ham, i) => {
  const b = D.bolum(i);
  sorun(D.araSonucVar(b) !== (ham.sinif === 'kolay' && b.tur !== 'ters'), `${b.id}: ara sonuç yanlış bölümde`);
  sorun(D.araSonuc(b, ham.cozum).length !== b.yer || D.araSonuc(b, [ham.cozum[0], null, ...ham.cozum.slice(2)]).length !== 2, `${b.id}: ara sonuç yanlış`);
});

// Kasabalının tepkisi: oyuncunun tanıdığı en çok iki farklı kişi konuşur, metin bozuk çıkmaz.
D.BOLUMLER.forEach((ham, i) => {
  const b = D.bolum(i);
  let n = 0;
  for (const p of b.tur === 'ters' ? D.siralamalar(b.kisiler) : D.siralar(b)) {
    if (++n > 60) break;
    const c = D.fisilda(b.bas, p).at(-1);
    if (D.esit(c, b.hedef)) continue;
    const t = D.tepkiler(b, c, n, []);
    sorun(t.length > 2 || new Set(t.map(x => x.k)).size !== t.length || t.some(x => !b.kisiler.includes(x.k) || /undefined|NaN/.test(x.soz)), `${b.id}: tepki bozuk`);
  }
});
sorun(['kedi', 'davul', 'balon', 'torba', 'kibrit'].map(D.soru).join() !== 'kedi mi,davul mu,balon mu,torba mı,kibrit mi', 'soru eki yanlış');

// Meydan okuma: kurulan her bulmaca koddan aynen geri gelmeli, bozuk kod kabul edilmemeli.
const ayni = (a, b) => D.yazi(a.bas) === D.yazi(b.bas) && D.yazi(a.hedef) === D.yazi(b.hedef) && a.kisiler.join() === b.kisiler.join();
sorun([D.KOD_ADLAR, D.KOD_NESNELER, D.KOD_FIILLER, D.KOD_KISILER].some(l => new Set(l).size !== l.length || l.length > 32), 'kod listesi bozuk');
sorun(Object.keys(D.KARAKTERLER).some(k => !D.KOD_KISILER.includes(k)), 'kod listesinde eksik karakter var');
sorun(D.KOD_NESNELER.some(n => D.meydanFiiller(n).some(f => !D.KOD_FIILLER.includes(f))), 'kod listesinde eksik fiil var');
// Listelerin sırası değişirse eski kodlar başka bulmaca açar; bu kod hep aynı kalmalı.
const eskiKod = D.meydanAc('PNYE-VT2A-TDHL')?.b;
sorun(!eskiKod || D.yazi(eskiKod.bas) !== 'Burak 12 kedi buldu' || D.yazi(eskiKod.hedef) !== 'Buket 911 kedi kaybetti', 'eski meydan okuma kodu bozulmuş');
const al = d => d[Math.floor(Math.random() * d.length)];
let meydan = 0, kacan = 0, bozuk = 0;
for (let i = 0; i < 1500; i++) {
  const nesne = al(D.KOD_NESNELER), havuz = D.meydanKisiler(nesne).slice().sort(() => Math.random() - 0.5);
  const m = D.meydanKur({ bas: [al(D.KOD_ADLAR), 1 + Math.floor(Math.random() * D.MEYDAN_SAYI), nesne, al(D.meydanFiiller(nesne))], cozum: havuz.slice(0, 3 + i % 4) });
  if (m.hata) continue;
  meydan++;
  const { b } = m, kod = b.id, metin = D.meydanMetni(b, m.bit);
  if (meydan < 60) ortakDenetim(b, D.zorluk(b));
  sorun(!/^[2-9A-Z]{4}-[2-9A-Z]{4}-[2-9A-Z]{2,4}(-[2-9A-Z]{1,2})?$/.test(kod), `kod biçimi bozuk: ${kod}`);
  sorun([metin, kod, kod.toLowerCase().replace(/-/g, ' ')].some(x => { const y = D.meydanAc(x)?.b; return !y || !ayni(b, y) || y.id !== kod; }), `${kod} geri çözülemiyor`);
  sorun(b.kisiler.some(k => metin.includes(D.KARAKTERLER[k].ad)), `${kod}: mesaj kişileri ele veriyor`);
  const j = al([0, 1, 2, 3, 5, 6, 7, 8]), h = al([...'23456789ABCDEFGHJKLMNPQRSTUVWXYZ'].filter(x => x !== kod[j]));
  bozuk++;
  if (D.meydanAc(kod.slice(0, j) + h + kod.slice(j + 1))) kacan++;
}
sorun(meydan < 700, 'meydan okuma bulmacası kurulamıyor');
sorun(kacan > bozuk / 100, `yanlış yazılan ${bozuk} kodun ${kacan} tanesi kabul edildi`);
sorun(['', 'merhaba nasılsın', 'ABCD-EFGH-JKLM'].some(D.meydanAc), 'kod olmayan yazı kabul ediliyor');
const dene = (sayi, ...cozum) => D.meydanKur({ bas: ['Ali', sayi, 'kedi', 'buldu'], cozum }).hata;
sorun(![dene(5, 'cimri', 'comert'), dene(1, 'cimri', 'abartan', 'comert'), dene(9, 'tersci', 'dalgin', 'sagir')].every(Boolean), 'geçersiz bulmaca kurulabiliyor');

// Günün dedikodusu: iki yıl boyunca her gün.
let kod = '2028-12-31', enUzun = 0, farkli = new Set(), gunTurleri = new Set(), aralikDisi = 0;
for (let i = 0; i < 740; i++, kod = D.oncekiGun(kod)) {
  const t = performance.now();
  const b = D.gunluk(kod);
  enUzun = Math.max(enUzun, performance.now() - t);
  const once = hata;
  sorun(!b.bas, 'üretilemedi');
  if (b.bas) {
    const z = D.zorluk(b);
    ortakDenetim(b, z);
    if (z.bit < 1) aralikDisi++;
    gunTurleri.add(b.tur);
    farkli.add(D.yazi(b.bas) + D.yazi(b.hedef) + b.kisiler);
  }
  sorun(i % 50 === 0 && JSON.stringify(b) !== JSON.stringify(D.gunluk(kod)), 'aynı gün farklı bulmaca verdi');
  if (hata > once) console.log(`      (gün: ${kod})`);
}
sorun(gunTurleri.size !== Object.keys(D.TURLER).length, 'günlük bulmacada eksik tür var');
sorun(farkli.size < 735, 'günlük bulmacalar tekrar ediyor');
sorun(aralikDisi, `${aralikDisi} günlük bulmaca fazla kolay`);

// Yılbaşı: iki gün de her yıl kendi hikâyesiyle gelmeli, kar yalnızca o hafta yağmalı.
for (let yil = 2026; yil < 2046; yil++) for (const [kod, baslik] of [[`${yil}-12-31`, 'Yılbaşı gecesi'], [`${yil + 1}-01-01`, 'Yılın ilk dedikodusu']]) {
  const b = D.gunluk(kod);
  sorun(b.baslik !== baslik || !b.hikaye || !b.son || !b.bas, `${kod}: yılbaşı bulmacası bozuk`);
  if (b.bas) ortakDenetim(b, D.zorluk(b));
}
sorun(['2026-12-24', '2027-01-03', '2027-06-15'].some(D.karVar) || !['2026-12-25', '2026-12-31', '2027-01-02'].every(D.karVar), 'kar yanlış günde yağıyor');
sorun(D.gunluk('2026-12-30').baslik !== 'Günün dedikodusu', 'sıradan gün yılbaşı sanılıyor');

// İlerleme taşıma: kod gidip gelmeli, bozulan kod reddedilmeli, birleştirme hiçbir şeyi ezmemeli.
{
  const ayni = (a, b) => JSON.stringify(Object.entries(a).sort()) === JSON.stringify(Object.entries(b).sort());
  sorun(new Set(D.BOLUMLER.map(b => D.bolumOzeti(b.id))).size !== D.BOLUMLER.length, 'iki bölümün taşıma özeti aynı');
  const bugun = '2027-12-31';
  let uzun = 0;
  for (let n = 0; n <= 100; n++) {
    const k = { yildiz: {}, gunluk: {}, sure: {} };
    D.BOLUMLER.slice(0, n).forEach(({ id }, i) => { k.yildiz[id] = 1 + (i + n) % 3; if (i % 4) k.sure[id] = 1 + i * 97; });
    for (let g = 0; g < n * 3; g++) if ((g * 7 + n) % 5) k.gunluk[D.gunKodu(new Date(2026, 11, 20 + g, 12))] = 1 + g % 3;
    const kod = D.kayitKodla(k, bugun), gelen = D.kayitCoz(D.kayitMetni(k, bugun));
    uzun = Math.max(uzun, kod.length);
    if (!n) { sorun(gelen !== null, 'boş ilerleme taşınıyor'); continue; }
    sorun(!gelen || !['yildiz', 'gunluk', 'sure'].every(a => ayni(k[a], gelen[a])), `${n} bölümlük ilerleme taşınırken değişti`);
    sorun(!D.kayitCoz(kod), 'yalnız kod açılmıyor');
    for (const bozuk of [kod.slice(0, -1), kod.slice(0, -9), kod.slice(0, 9) + (kod[9] === 'A' ? 'B' : 'A') + kod.slice(10)]) sorun(D.kayitCoz(bozuk), `${n} bölümlük bozuk taşıma kodu açıldı`);
  }
  const a = { yildiz: { kedi: 3, elma: 1 }, gunluk: { '2026-12-25': 1 }, sure: { kedi: 40, elma: 9 }, ses: false };
  const b = D.kayitBirlestir(a, { yildiz: { kedi: 1, elma: 2, simit: 3 }, gunluk: { '2026-12-25': 3, '2026-12-24': 2 }, sure: { kedi: 20, simit: 5 } });
  sorun(!ayni(b.yildiz, { kedi: 3, elma: 2, simit: 3 }) || !ayni(b.gunluk, { '2026-12-25': 3, '2026-12-24': 2 }) || !ayni(b.sure, { kedi: 20, elma: 9, simit: 5 }) || b.ses !== false, 'ilerleme birleştirme bozuk');
  sorun(D.kayitCoz(D.kayitKodla({ yildiz: { kedi: 1 }, gunluk: { '2050-01-01': 3 } }, bugun))?.gunluk['2050-01-01'], 'gelecek gün taşınıyor');
  console.log(`100 ilerleme bağlantısı gidip geldi, en uzun kod ${uzun} harf`);
}

console.log(`${idler.length} bölüm (${Object.entries(turler).map(([t, n]) => `${t} ${n}`).join(', ')}), ${kullanilan.size} karakter, ortalama zorluk: ${ort.map(o => o.toFixed(1)).join(' < ')}`);
console.log(`${meydan} meydan okuma kodu gidip geldi, yanlış yazılan ${bozuk} kodun ${kacan} tanesi fark edilmedi`);
console.log(`740 günlük bulmaca, ${farkli.size} farklı, en uzun üretim ${enUzun.toFixed(0)} ms`);
console.log(hata ? `${hata} sorun var` : 'Sorun yok');
process.exit(hata ? 1 : 0);
