// Dedikodu — oyun kuralları ve bölümler.
// Tarayıcıda <script src="logic.js"> ile, Node'da require ile çalışır.
(function (root) {
  // Cümle: { kim, sayi, nesne, fiil }  →  "Ali 1 kedi buldu"

  const ZIT = {
    buldu: 'kaybetti', kaybetti: 'buldu',
    aldı: 'sattı', sattı: 'aldı',
    yakaladı: 'kaçırdı', kaçırdı: 'yakaladı',
    pişirdi: 'yaktı', yaktı: 'pişirdi',
  };

  const BENZER = {
    kedi: 'keçi', keçi: 'kedi',
    ayı: 'arı', arı: 'ayı',
    simit: 'kibrit', kibrit: 'simit',
    balon: 'salon', salon: 'balon',
    kek: 'kel', kel: 'kek',
    tavuk: 'tavus', tavus: 'tavuk',
  };

  const tersOku = n => parseInt(String(n).split('').reverse().join(''), 10);

  // Her karakter cümleyi kendi huyuna göre bozar.
  const KARAKTERLER = {
    abartan: {
      ad: 'Abartan Ayşe', ad2: 'Abartan Ahmet', kural: 'Sayıyı 10 ile çarpar',
      replik: 'Ay inanmazsın!',
      bozar: c => ({ ...c, sayi: c.sayi * 10 }),
    },
    cimri: {
      ad: 'Cimri Cemil', ad2: 'Cimri Cemile', kural: 'Sayıdan 1 eksiltir',
      replik: 'O kadar da değil…',
      bozar: c => ({ ...c, sayi: Math.max(0, c.sayi - 1) }),
    },
    tersci: {
      ad: 'Tersçi Tarık', kural: 'Fiili tersine çevirir',
      replik: 'Bence tam tersi!',
      bozar: c => ({ ...c, fiil: ZIT[c.fiil] || c.fiil }),
    },
    sagir: {
      ad: 'Sağır Sabri', kural: 'Nesneyi benzer sesli kelimeyle karıştırır',
      replik: 'Ne dedin? Keçi mi?',
      bozar: c => ({ ...c, nesne: BENZER[c.nesne] || c.nesne }),
    },
    yarimci: {
      ad: 'Yarımcı Yasemin', kural: 'Sayıyı yarıya böler (küsurat atılır)',
      replik: 'Yarısı yalan bunun.',
      bozar: c => ({ ...c, sayi: Math.floor(c.sayi / 2) }),
    },
    aynaci: {
      ad: 'Aynacı Tülin', kural: 'Sayıyı tersten okur (12 → 21, 10 → 1)',
      replik: 'Ben öyle okudum!',
      bozar: c => ({ ...c, sayi: tersOku(c.sayi) }),
    },
    kiskanc: {
      ad: 'Kıskanç Kader', kural: 'Sayı 10 veya fazlaysa, olayı kendine mal eder (isim Kader olur)',
      replik: 'Asıl ben buldum!',
      bozar: c => (c.sayi >= 10 ? { ...c, kim: 'Kader' } : c),
    },
  };

  // Her bölümde çözüm sırası yazılı; hedef cümle bu sıradan hesaplanır,
  // böylece her bölümün en az bir çözümü olduğu garantidir.
  const BOLUMLER = [
    { bas: ['Ali', 1, 'kedi', 'buldu'], cozum: ['abartan', 'tersci'],
      ipucu: 'Kişilere dokunup sıraya koy, sonra Fısılda!' },
    { bas: ['Ali', 2, 'kedi', 'buldu'], cozum: ['cimri', 'abartan'],
      ipucu: 'Sıra önemli: önce çıkarmak ile önce çarpmak aynı değil.' },
    { bas: ['Ali', 1, 'kedi', 'buldu'], cozum: ['abartan', 'cimri', 'tersci'] },
    { bas: ['Zeynep', 5, 'simit', 'aldı'], cozum: ['cimri', 'yarimci', 'sagir'],
      ipucu: 'Yasemin küsuratı atar: 5\'in yarısı 2.' },
    { bas: ['Mert', 12, 'balon', 'buldu'], cozum: ['abartan', 'cimri', 'aynaci'] },
    { bas: ['Ali', 3, 'ayı', 'yakaladı'], cozum: ['cimri', 'abartan', 'kiskanc', 'tersci'],
      ipucu: 'Kader sadece büyük sayıları kıskanır.' },
    { bas: ['Elif', 4, 'kek', 'pişirdi'], cozum: ['kiskanc', 'abartan', 'yarimci', 'cimri'],
      ipucu: 'Elif adını korumak istiyor. Kader ne zaman duymalı?' },
    { bas: ['Can', 21, 'tavuk', 'sattı'], cozum: ['aynaci', 'cimri', 'kiskanc', 'abartan'] },
    { bas: ['Ayşe', 6, 'keçi', 'buldu'], cozum: ['cimri', 'kiskanc', 'abartan', 'yarimci', 'aynaci'] },
    { bas: ['Selin', 13, 'kibrit', 'kaçırdı'], cozum: ['aynaci', 'yarimci', 'kiskanc', 'cimri', 'abartan'] },
    { bas: ['Burak', 7, 'arı', 'aldı'], cozum: ['abartan', 'aynaci', 'abartan', 'cimri', 'kiskanc', 'tersci'] },
    { bas: ['Deniz', 2, 'salon', 'buldu'], cozum: ['kiskanc', 'abartan', 'cimri', 'aynaci', 'abartan', 'yarimci'] },
  ];

  const cumle = ([kim, sayi, nesne, fiil]) => ({ kim, sayi, nesne, fiil });
  const yazi = c => `${c.kim} ${c.sayi} ${c.nesne} ${c.fiil}`;
  const esit = (a, b) => yazi(a) === yazi(b);

  // Cümleyi sıradaki herkesten geçir; her adımı döndür.
  function fisilda(bas, sira) {
    const adimlar = [bas];
    for (const k of sira) adimlar.push(KARAKTERLER[k].bozar(adimlar[adimlar.length - 1]));
    return adimlar;
  }

  function bolum(i) {
    const b = BOLUMLER[i];
    const bas = cumle(b.bas);
    const adimlar = fisilda(bas, b.cozum);
    // Karakterleri karıştırılmış (ama sabit) sırada ver.
    const kisiler = b.cozum.slice().sort().reverse();
    return { no: i + 1, bas, hedef: adimlar[adimlar.length - 1], kisiler, ipucu: b.ipucu || '' };
  }

  const api = { KARAKTERLER, BOLUMLER, fisilda, bolum, yazi, esit, cumle };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Dedikodu = api;
})(typeof self !== 'undefined' ? self : this);
