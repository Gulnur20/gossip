// Dedikodu — oyun kuralları ve bölümler.
// Tarayıcıda <script src="logic.js"> ile, Node'da require ile çalışır.
(function (root) {
  // Cümle: { kim, sayi, nesne, fiil }  →  "Ali 1 kedi buldu"

  // [a, b] çiftlerinden iki yönlü sözlük kurar.
  const ikiYonlu = ciftler => Object.fromEntries(ciftler.flatMap(([a, b]) => [[a, b], [b, a]]));

  const OLUMSUZ = {
    buldu: 'bulmadı', kaybetti: 'kaybetmedi',
    aldı: 'almadı', sattı: 'satmadı',
    yakaladı: 'yakalamadı', kaçırdı: 'kaçırmadı',
    pişirdi: 'pişirmedi', yaktı: 'yakmadı',
    topladı: 'toplamadı', dağıttı: 'dağıtmadı',
    sakladı: 'saklamadı', gösterdi: 'göstermedi',
    açtı: 'açmadı', kapattı: 'kapatmadı',
    kurdu: 'kurmadı', bozdu: 'bozmadı',
    doldurdu: 'doldurmadı', boşalttı: 'boşaltmadı',
  };

  const FIIL_CIFTLERI = [
    ['buldu', 'kaybetti'], ['aldı', 'sattı'], ['yakaladı', 'kaçırdı'],
    ['pişirdi', 'yaktı'], ['topladı', 'dağıttı'], ['sakladı', 'gösterdi'],
    ['açtı', 'kapattı'], ['kurdu', 'bozdu'], ['doldurdu', 'boşalttı'],
  ];
  // Olumsuz fiillerin de tersi var: bulmadı ↔ kaybetmedi
  const ZIT = ikiYonlu([...FIIL_CIFTLERI, ...FIIL_CIFTLERI.map(([a, b]) => [OLUMSUZ[a], OLUMSUZ[b]])]);

  const BENZER = ikiYonlu([
    ['kedi', 'keçi'], ['ayı', 'arı'], ['simit', 'kibrit'], ['balon', 'salon'],
    ['kek', 'kel'], ['tavuk', 'tavus'], ['kaz', 'saz'], ['davul', 'bavul'],
    ['çorba', 'torba'], ['elma', 'elmas'], ['kutu', 'kuzu'], ['pide', 'fide'],
    ['fil', 'pil'], ['koyun', 'oyun'],
  ]);

  const BUYUK = {
    kedi: 'aslan', keçi: 'deve', ayı: 'mamut', arı: 'ejderha',
    davul: 'orkestra', bavul: 'konteyner', elma: 'karpuz', elmas: 'hazine',
    kutu: 'sandık', kuzu: 'boğa', koyun: 'sürü', oyun: 'festival',
  };

  const ADLAR = ikiYonlu([
    ['Ali', 'Veli'], ['Ayşe', 'Neşe'], ['Can', 'Canan'], ['Selin', 'Selim'],
    ['Deniz', 'Cengiz'], ['Mert', 'Merve'], ['Burak', 'Buket'],
    ['Elif', 'Latif'], ['Zeynep', 'Zeki'], ['Melis', 'Melih'],
  ]);

  const tersOku = n => parseInt(String(n).split('').reverse().join(''), 10);

  // Her karakter cümleyi kendi huyuna göre bozar.
  const KARAKTERLER = {
    abartan: {
      ad: 'Balıkçı Rıza', ad2: 'Avcı Nazmi', kural: 'Sayıyı 10 ile çarpar',
      replik: 'Kolum kadardı, kolum!',
      bozar: c => ({ ...c, sayi: c.sayi * 10 }),
    },
    cimri: {
      ad: 'Bakkal Hikmet', ad2: 'Kasap Orhan', kural: 'Sayıdan 1 eksiltir',
      replik: 'Tartı öyle gösteriyor.',
      bozar: c => ({ ...c, sayi: Math.max(0, c.sayi - 1) }),
    },
    comert: {
      ad: 'Nermin Teyze', kural: 'Sayıya 3 ekler',
      replik: 'Bir tabak daha koyayım.',
      bozar: c => ({ ...c, sayi: c.sayi + 3 }),
    },
    ikizci: {
      ad: 'Müteahhit Erol', kural: 'Sayıyı ikiye katlar',
      replik: 'Bir kat daha çıkarız.',
      bozar: c => ({ ...c, sayi: c.sayi * 2 }),
    },
    yarimci: {
      ad: 'Müzeyyen Hala', kural: 'Sayıyı yarıya böler (küsurat atılır)',
      replik: 'Yarısına bırak, alayım.',
      bozar: c => ({ ...c, sayi: Math.floor(c.sayi / 2) }),
    },
    aynaci: {
      ad: 'Stajyer Ece', kural: 'Sayıyı tersten okur (12 → 21, 10 → 1)',
      replik: 'Kâğıdı ters mi tuttum?',
      bozar: c => ({ ...c, sayi: tersOku(c.sayi) }),
    },
    unutkan: {
      ad: 'Şevket Dede', kural: 'Sayının son rakamını unutur (47 → 4, 6 → 0)',
      replik: 'Bir şey daha vardı ama…',
      bozar: c => ({ ...c, sayi: Math.floor(c.sayi / 10) }),
    },
    yuvarlak: {
      ad: 'Taksici Metin', kural: 'Sayıyı en yakın onluğa yuvarlar (14 → 10, 15 → 20)',
      replik: 'Bozuk yok abla.',
      bozar: c => ({ ...c, sayi: Math.floor((c.sayi + 5) / 10) * 10 }),
    },
    tersci: {
      ad: 'Ergen Kaan', kural: 'Fiili tersine çevirir', ornek: 'fiil',
      replik: 'Ne alakası var ya?',
      bozar: c => ({ ...c, fiil: ZIT[c.fiil] || c.fiil }),
    },
    kararsiz: {
      ad: 'Enişte Serkan', kural: 'Sayı tekse fiili tersine çevirir', ornek: 'fiil',
      replik: 'Hanıma bir sorayım.',
      bozar: c => (c.sayi % 2 ? { ...c, fiil: ZIT[c.fiil] || c.fiil } : c),
    },
    supheci: {
      ad: 'Savcı Türkan', kural: 'Sayı 20 veya fazlaysa inanmaz, fiili olumsuz yapar', ornek: 'olumsuz',
      replik: 'Delilin var mı?',
      bozar: c => (c.sayi >= 20 ? { ...c, fiil: OLUMSUZ[c.fiil] || c.fiil } : c),
    },
    sagir: {
      ad: 'Davulcu Bayram', kural: 'Nesneyi benzer sesli kelimeyle karıştırır', ornek: 'benzer',
      replik: 'Ha? Bağır biraz!',
      bozar: c => ({ ...c, nesne: BENZER[c.nesne] || c.nesne }),
    },
    hayalci: {
      ad: 'Emlakçı Pelin', kural: 'Nesneyi büyütür', ornek: 'buyuk',
      replik: 'Potansiyeli çok yüksek.',
      bozar: c => ({ ...c, nesne: BUYUK[c.nesne] || c.nesne }),
    },
    kiskanc: {
      ad: 'Fenomen Melis', kural: 'Sayı 10 veya fazlaysa, olayı kendine mal eder (isim Melis olur)',
      replik: 'Arkadaşlar, bugün ben…',
      bozar: c => (c.sayi >= 10 ? { ...c, kim: 'Melis' } : c),
    },
    dalgin: {
      ad: 'Postacı Halit', kural: 'İsmi benzeriyle karıştırır', ornek: 'ad',
      replik: 'Zarfta öyle yazıyordu.',
      bozar: c => ({ ...c, kim: ADLAR[c.kim] || c.kim }),
    },
  };

  // Zorluk sınıfları, kolaydan zora.
  const SINIFLAR = [
    { id: 'kolay', ad: 'Kolay', yer: 'Mahalle Kahvesi' },
    { id: 'orta', ad: 'Orta', yer: 'Pazar Yeri' },
    { id: 'zor', ad: 'Zor', yer: 'Düğün Meydanı' },
    { id: 'cokzor', ad: 'Çok Zor', yer: 'Muhtarlık' },
  ];
  // Bir sınıfta bu kadar bölüm çözülünce sıradaki sınıf açılır.
  const GEREKEN = 7;

  // Her bölümde çözüm sırası yazılı; hedef cümle bu sıradan hesaplanır,
  // böylece her bölümün en az bir çözümü olduğu garantidir.
  // Sıra kolaydan zora: araclar/bolum-kontrol.cjs bunu ölçerek denetler.
  // `id` kayıtlı yıldızların anahtarıdır, değiştirme.
  const BOLUMLER = [
    { id: 'kedi', sinif: 'kolay', baslik: 'Bahçedeki Kedi',
      hikaye: 'Ali bahçede minicik bir kedi buldu. Haber kahveye varana kadar kim bilir ne olur?',
      son: 'Ali şaşkın: kedi hâlâ kucağında, mırlıyor.',
      bas: ['Ali', 1, 'kedi', 'buldu'], cozum: ['abartan', 'tersci'],
      ipucu: 'Kişilere dokunup sıraya koy, sonra Fısılda!' },
    { id: 'iki-kedi', sinif: 'kolay', baslik: 'Kedinin Kardeşi',
      hikaye: 'Meğer kedinin bir de kardeşi varmış. Kahvede sayılar havada uçuşuyor.',
      son: 'Mahallede kedi maması tükendi.',
      bas: ['Ali', 2, 'kedi', 'buldu'], cozum: ['cimri', 'abartan'],
      ipucu: 'Sıra önemli: önce çıkarmak ile önce çarpmak aynı değil.' },
    { id: 'elma', sinif: 'kolay', baslik: 'Cömert Komşu',
      hikaye: 'Elif bahçeden birkaç elma topladı. Nermin Teyze duyunca eli boş kalmasına gönlü razı olmadı.',
      son: 'Bütün sokağa elma kompostosu yapıldı.',
      bas: ['Elif', 3, 'elma', 'topladı'], cozum: ['comert', 'abartan'] },
    { id: 'kedi-kacti', sinif: 'kolay', baslik: 'Kedi Nerede?',
      hikaye: 'Kedi bu sabah ortada yok. Kahvedekiler olayı çoktan çözmüş bile.',
      son: 'Kedi sobanın arkasında uyuyormuş.',
      bas: ['Ali', 1, 'kedi', 'buldu'], cozum: ['abartan', 'cimri', 'tersci'] },
    { id: 'simit', sinif: 'kolay', baslik: 'Sıcak Simit',
      hikaye: 'Zeynep fırından simit aldı. Davulcu Bayram karşı kaldırımdan izliyordu.',
      son: 'Fırıncı artık kibrit de satıyor.',
      bas: ['Zeynep', 5, 'simit', 'aldı'], cozum: ['cimri', 'yarimci', 'sagir'],
      ipucu: 'Müzeyyen Hala küsuratı atar: 5\'in yarısı 2.' },
    { id: 'kuzu', sinif: 'kolay', baslik: 'İkiz Kuzular',
      hikaye: 'Veli çayırda kuzular buldu. Müteahhit Erol her şeyi iki katlı düşünüyor.',
      son: 'Kuzular çobanı buldu, çoban Veli\'yi.',
      bas: ['Veli', 4, 'kuzu', 'buldu'], cozum: ['ikizci', 'cimri', 'sagir'] },
    { id: 'davul', sinif: 'kolay', baslik: 'Adı Neydi?',
      hikaye: 'Ali ramazan için davul aldı. Postacı Halit haberi biliyor da ismi hatırlamıyor.',
      son: 'O gece kimse uyuyamadı.',
      bas: ['Ali', 5, 'davul', 'aldı'], cozum: ['dalgin', 'comert', 'ikizci'] },
    { id: 'aslan', sinif: 'kolay', baslik: 'Hayal Bu Ya',
      hikaye: 'Zeynep kapıda kedi buldu. Emlakçı Pelin anlatınca herkes evine kaçtı.',
      son: 'Belediye aslan kafesi siparişini iptal etti.',
      bas: ['Zeynep', 2, 'kedi', 'buldu'], cozum: ['sagir', 'hayalci', 'comert'] },
    { id: 'corba', sinif: 'kolay', baslik: 'Çorba Kaynıyor',
      hikaye: 'Selin kahveye tencere tencere çorba pişirdi. Kokusu haberden önce yayıldı.',
      son: 'Kahvede kaşık kalmadı.',
      bas: ['Selin', 7, 'çorba', 'pişirdi'], cozum: ['yarimci', 'comert', 'tersci'] },
    { id: 'balon', sinif: 'kolay', baslik: 'Uçan Balonlar',
      hikaye: 'Mert parkta sahipsiz balonlar buldu. Kasaba şenlik var sandı.',
      son: 'Çocuklar hâlâ balon kuyruğunda.',
      bas: ['Mert', 12, 'balon', 'buldu'], cozum: ['abartan', 'cimri', 'aynaci'] },
    { id: 'bavul', sinif: 'orta', baslik: 'Kayıp Bavul',
      hikaye: 'Deniz otogarda bavul kaybetti. Pazarda bavuldan başka her şey konuşuluyor.',
      son: 'Bavuldan bir tek çorap teki çıktı.',
      ipucu: 'Enişte Serkan sadece tek sayılarda fikir değiştirir.',
      bas: ['Deniz', 3, 'bavul', 'kaybetti'], cozum: ['sagir', 'hayalci', 'kararsiz', 'abartan'] },
    { id: 'elmas', sinif: 'orta', baslik: 'Elma mı, Elmas mı?',
      hikaye: 'Selin tezgâhın altına elma sakladı. Kuyumcu kulak kabarttı.',
      son: 'Kuyumcu elmayı ısırdı, dişi kırılmadı.',
      bas: ['Selin', 8, 'elma', 'sakladı'], cozum: ['sagir', 'hayalci', 'comert', 'kararsiz'] },
    { id: 'ayi', sinif: 'orta', baslik: 'Ormandan Gelen Haber',
      hikaye: 'Ali ormanda ayı yakaladığını söylüyor. Melis bunu duyarsa hiç dayanamaz.',
      son: 'Ayılar olayı yalanladı.',
      bas: ['Ali', 3, 'ayı', 'yakaladı'], cozum: ['cimri', 'abartan', 'kiskanc', 'tersci'],
      ipucu: 'Melis sadece büyük sayıları kıskanır.' },
    { id: 'kek', sinif: 'orta', baslik: 'Kek Kokusu',
      hikaye: 'Elif kek pişirdi ve adının geçmesini istiyor. Melis ise kapıda bekliyor.',
      son: 'Kekler bitti, tarif sır olarak kaldı.',
      bas: ['Elif', 4, 'kek', 'pişirdi'], cozum: ['kiskanc', 'abartan', 'yarimci', 'cimri'],
      ipucu: 'Elif adını korumak istiyor. Melis ne zaman duymalı?' },
    { id: 'tavuk', sinif: 'orta', baslik: 'Pazarda Tavuk Var',
      hikaye: 'Can pazarda tavuk sattı. Tezgâhın önünde bir uğultu başladı.',
      son: 'Tavuklar yeni sahibini hiç sevmedi.',
      bas: ['Can', 21, 'tavuk', 'sattı'], cozum: ['aynaci', 'cimri', 'kiskanc', 'abartan'] },
    { id: 'hesap', sinif: 'orta', baslik: 'Unutulan Hesap',
      hikaye: 'Mert bugün iyi simit sattı. Ama veresiye defterini Şevket Dede tutuyor.',
      son: 'Defter hâlâ aranıyor.',
      bas: ['Mert', 48, 'simit', 'sattı'], cozum: ['unutkan', 'comert', 'ikizci', 'tersci'] },
    { id: 'pide', sinif: 'orta', baslik: 'Yuvarlak Hesap',
      hikaye: 'Ayşe pazarcılara pide pişirdi. Taksici Metin küsuratla uğraşmayı sevmez.',
      son: 'Taksici Metin hesabı da yuvarladı, üste para aldı.',
      bas: ['Ayşe', 17, 'pide', 'pişirdi'], cozum: ['yuvarlak', 'comert', 'yarimci', 'sagir'] },
    { id: 'fener', sinif: 'orta', baslik: 'Akşam Pazarı',
      hikaye: 'Veli akşam pazarı için fener açtı. Stajyer Ece etiketleri ters asmış.',
      son: 'Pazar sabaha kadar kapanmadı.',
      bas: ['Veli', 25, 'fener', 'açtı'], cozum: ['aynaci', 'yuvarlak', 'cimri', 'tersci'] },
    { id: 'kaz', sinif: 'orta', baslik: 'Bu Kaz Kimin?',
      hikaye: 'Can pazarda kaçan kazları yakaladı. Kahramanın kim olduğu tartışmalı.',
      son: 'Kazlar kahramanı kovalamaya başladı.',
      bas: ['Can', 4, 'kaz', 'yakaladı'], cozum: ['dalgin', 'ikizci', 'comert', 'kiskanc'] },
    { id: 'oyun', sinif: 'orta', baslik: 'Köşe Başındaki Oyun',
      hikaye: 'Burak pazarın köşesine oyun tezgâhı kurdu. Enişte Serkan kurdu mu bozdu mu, emin değil.',
      son: 'Enişte Serkan hâlâ karar veremedi.',
      bas: ['Burak', 6, 'oyun', 'kurdu'], cozum: ['comert', 'kararsiz', 'ikizci', 'cimri'] },
    { id: 'orkestra', sinif: 'zor', baslik: 'Düğünün Davulu',
      hikaye: 'Zeynep sürpriz olsun diye davul sakladı. Damadın haberi yok, yani yoktu.',
      son: 'Damat sürprize sürpriz gibi davrandı.',
      bas: ['Zeynep', 9, 'davul', 'sakladı'], cozum: ['ikizci', 'comert', 'supheci', 'sagir', 'hayalci'],
      ipucu: 'Savcı Türkan 20 ve üstüne inanmaz.' },
    { id: 'festival', sinif: 'zor', baslik: 'Çocuk Köşesi',
      hikaye: 'Elif düğünde çocuklara oyun kurdu. Emlakçı Pelin bunu şimdiden festival ilan etti.',
      son: 'Büyükler çocukları oyundan çıkardı.',
      bas: ['Elif', 5, 'oyun', 'kurdu'], cozum: ['sagir', 'hayalci', 'kararsiz', 'cimri', 'abartan'] },
    { id: 'karpuz', sinif: 'zor', baslik: 'Karpuz Kabuğu',
      hikaye: 'Mert düğün yerinin girişinde karpuz sattı. Halay başı kabuğa bastı.',
      son: 'Yeni halay figürü çok tuttu.',
      bas: ['Mert', 36, 'karpuz', 'sattı'], cozum: ['comert', 'supheci', 'unutkan', 'aynaci', 'tersci'] },
    { id: 'koyun', sinif: 'zor', baslik: 'Kayıp Koyunlar',
      hikaye: 'Veli halay çekerken koyunları kaybetti. Sayarken uyuyakalanlar oldu.',
      son: 'Koyunlar halayın sonundaymış.',
      bas: ['Veli', 19, 'koyun', 'kaybetti'], cozum: ['yuvarlak', 'cimri', 'kararsiz', 'hayalci', 'ikizci'] },
    { id: 'altin', sinif: 'zor', baslik: 'Takı Töreni',
      hikaye: 'Ayşe takı töreninde altın dağıttı. Kimin taktığını herkes farklı hatırlıyor.',
      son: 'Altınların yarısı çikolata çıktı.',
      bas: ['Ayşe', 11, 'altın', 'dağıttı'], cozum: ['dalgin', 'kiskanc', 'yuvarlak', 'cimri', 'ikizci'] },
    { id: 'kibrit', sinif: 'zor', baslik: 'Havai Fişek Gecesi',
      hikaye: 'Selin havai fişekler için sakladığı kibritleri elinden kaçırdı.',
      son: 'Gösteri mum ışığında yapıldı.',
      bas: ['Selin', 13, 'kibrit', 'kaçırdı'], cozum: ['aynaci', 'yarimci', 'kiskanc', 'cimri', 'abartan'] },
    { id: 'kazan', sinif: 'zor', baslik: 'Düğün Pilavı',
      hikaye: 'Burak düğün için kazan doldurdu. Aşçı ile Savcı Türkan aynı masada oturuyor.',
      son: 'Pilav yetti, ayran yetmedi.',
      bas: ['Burak', 14, 'kazan', 'doldurdu'], cozum: ['ikizci', 'supheci', 'comert', 'yarimci', 'kararsiz'] },
    { id: 'fil', sinif: 'zor', baslik: 'Sirk Geldi',
      hikaye: 'Can düğün eğlencesi için filleri gösterdi. Davetiyede fil yazmıyordu.',
      son: 'Filler pastayı beğendi.',
      bas: ['Can', 3, 'fil', 'gösterdi'], cozum: ['sagir', 'yarimci', 'abartan', 'kiskanc', 'dalgin'] },
    { id: 'fide', sinif: 'zor', baslik: 'Nikâh Hatırası',
      hikaye: 'Deniz nikâh hatırası olarak fide dağıttı. Misafirlerin yarısı pide bekliyordu.',
      son: 'Bir misafir fidesini fırına verdi.',
      bas: ['Deniz', 24, 'fide', 'dağıttı'], cozum: ['yarimci', 'supheci', 'aynaci', 'yuvarlak', 'sagir'] },
    { id: 'keci', sinif: 'zor', baslik: 'Meydandaki Keçiler',
      hikaye: 'Düğün sabahı Ayşe meydanda keçiler buldu. Gelin çiçeği ortada yok.',
      son: 'Gelin çiçeğini kimin yediği anlaşıldı.',
      bas: ['Ayşe', 6, 'keçi', 'buldu'], cozum: ['cimri', 'kiskanc', 'abartan', 'yarimci', 'aynaci'] },
    { id: 'ejderha', sinif: 'cokzor', baslik: 'Kaçak Hayvanlar',
      hikaye: 'Zeynep hayvanat bahçesinden ayı kaçırdı. Muhtar resmî açıklama hazırlıyor.',
      son: 'Resmî açıklama: "Ejderha yoktur."',
      bas: ['Zeynep', 6, 'ayı', 'kaçırdı'], cozum: ['sagir', 'hayalci', 'ikizci', 'cimri', 'supheci', 'kararsiz'] },
    { id: 'hazine', sinif: 'cokzor', baslik: 'Define Haritası',
      hikaye: 'Selin muhtarlığın bodrumunda elmas buldu. Kasabada kazma kürek satışı patladı.',
      son: 'Harita eski bir su tesisatı planıymış.',
      bas: ['Selin', 7, 'elmas', 'buldu'], cozum: ['yarimci', 'abartan', 'kiskanc', 'dalgin', 'supheci', 'hayalci'] },
    { id: 'sandik', sinif: 'cokzor', baslik: 'Seçim Kutuları',
      hikaye: 'Ali seçim gecesi muhtarlıkta kutu sakladı. Sonuçlar kulaktan kulağa sayılıyor.',
      son: 'Yeniden sayımda bir kuzu üç oy aldı.',
      bas: ['Ali', 8, 'kutu', 'sakladı'], cozum: ['sagir', 'hayalci', 'comert', 'kararsiz', 'ikizci', 'supheci'] },
    { id: 'sir', sinif: 'cokzor', baslik: 'Muhtarın Sırrı',
      hikaye: 'Veli yıllardır muhtarın sırlarını sakladı. Bu gece hepsi yola çıkıyor.',
      son: 'Asıl sır: Muhtar da dedikoducuymuş.',
      bas: ['Veli', 27, 'sır', 'sakladı'], cozum: ['kiskanc', 'dalgin', 'supheci', 'yarimci', 'yuvarlak', 'kararsiz'] },
    { id: 'ari', sinif: 'cokzor', baslik: 'Muhtarın Balı',
      hikaye: 'Burak muhtarlığa arı aldı. Bal hesabını herkes farklı yapıyor.',
      son: 'Muhtar bir hafta eldivenle gezdi.',
      bas: ['Burak', 7, 'arı', 'aldı'], cozum: ['abartan', 'aynaci', 'kararsiz', 'cimri', 'abartan', 'kiskanc'] },
    { id: 'bando', sinif: 'cokzor', baslik: 'Belediye Bandosu',
      hikaye: 'Burak bando için saz topladı. Provaya kimin geleceği belli değil.',
      son: 'Bando tek şarkı biliyor, o da yarım.',
      bas: ['Burak', 13, 'saz', 'topladı'], cozum: ['kararsiz', 'comert', 'yuvarlak', 'aynaci', 'sagir', 'kiskanc'] },
    { id: 'pil', sinif: 'cokzor', baslik: 'Elektrikler Kesildi',
      hikaye: 'Mert karanlıkta herkese pil dağıttı. Karanlıkta isimler de karışıyor.',
      son: 'Işıklar gelince herkes yanlış evdeydi.',
      bas: ['Mert', 16, 'pil', 'dağıttı'], cozum: ['yarimci', 'kiskanc', 'yuvarlak', 'comert', 'kararsiz', 'dalgin'] },
    { id: 'yangin', sinif: 'cokzor', baslik: 'Duman Var!',
      hikaye: 'Can muhtarlığın önünde kibrit yaktı. İtfaiye üç kere yola çıkıp geri döndü.',
      son: 'Can sadece mangal yakmak istemişti.',
      bas: ['Can', 12, 'kibrit', 'yaktı'], cozum: ['abartan', 'aynaci', 'kiskanc', 'kararsiz', 'cimri', 'unutkan'] },
    { id: 'gazeteci', sinif: 'cokzor', baslik: 'Şehirden Gelen Gazeteci',
      hikaye: 'Elif gazetecinin sorularını muhtardan sakladı. Manşet yarına yetişecek.',
      son: 'Manşet: "Kasabada her şey normal."',
      bas: ['Elif', 45, 'soru', 'sakladı'], cozum: ['unutkan', 'comert', 'cimri', 'ikizci', 'aynaci', 'supheci'] },
    { id: 'salon', sinif: 'cokzor', baslik: 'Gizli Salonlar',
      hikaye: 'Deniz eski muhtarlık binasında gizli salonlar buldu. Kasaba ayakta!',
      son: 'Salonlardan birinden eski muhtar çıktı.',
      bas: ['Deniz', 2, 'salon', 'buldu'], cozum: ['kiskanc', 'abartan', 'cimri', 'aynaci', 'abartan', 'yarimci'] },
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

  // Karakterin huyunu, bu bölümde geçebilecek kelimelerle birlikte anlatır:
  // oyuncu "kedi"nin neye dönüşeceğini tahmin etmek zorunda kalmasın.
  function kuralMetni(k, bas, kisiler) {
    const K = KARAKTERLER[k];
    const var_ = x => kisiler.includes(x);
    const n = bas.nesne;
    const ornekler = {
      fiil: () => [`${bas.fiil} ↔ ${ZIT[bas.fiil]}`],
      olumsuz: () => [`${bas.fiil} → ${OLUMSUZ[bas.fiil]}`],
      benzer: () => [`${n} ↔ ${BENZER[n]}`],
      buyuk: () => [n, ...(var_('sagir') ? [BENZER[n]] : [])].map(x => `${x} → ${BUYUK[x]}`),
      ad: () => [bas.kim, ...(var_('kiskanc') ? ['Melis'] : [])].map(x => `${x} ↔ ${ADLAR[x]}`),
    }[K.ornek];
    return ornekler ? `${K.kural} (${ornekler().join(', ')})` : K.kural;
  }

  function bolum(i) {
    const b = BOLUMLER[i];
    const bas = cumle(b.bas);
    const adimlar = fisilda(bas, b.cozum);
    // Karakterleri karıştırılmış (ama sabit) sırada ver.
    const kisiler = b.cozum.slice().sort().reverse();
    const tanidik = new Set(BOLUMLER.slice(0, i).flatMap(x => x.cozum));
    return {
      no: i + 1, id: b.id, bas, hedef: adimlar[adimlar.length - 1], kisiler,
      sinif: SINIFLAR.find(s => s.id === b.sinif),
      baslik: b.baslik, hikaye: b.hikaye, son: b.son, ipucu: b.ipucu || '',
      yeniler: [...new Set(kisiler)].filter(k => !tanidik.has(k)),
      kurallar: Object.fromEntries(kisiler.map(k => [k, kuralMetni(k, bas, kisiler)])),
    };
  }

  // ---------- İlerleme ----------
  const sinifBolumleri = id => BOLUMLER.map((b, i) => i).filter(i => BOLUMLER[i].sinif === id);
  const cozulen = (id, yildiz) => sinifBolumleri(id).filter(i => yildiz[BOLUMLER[i].id]).length;
  function sinifAcik(id, yildiz) {
    const s = SINIFLAR.findIndex(x => x.id === id);
    return s === 0 || cozulen(id, yildiz) > 0
      || (sinifAcik(SINIFLAR[s - 1].id, yildiz) && cozulen(SINIFLAR[s - 1].id, yildiz) >= GEREKEN);
  }
  // Çözülmüş bölümler ve açık sınıftaki ilk çözülmemiş bölüm oynanabilir.
  function bolumAcik(i, yildiz) {
    const b = BOLUMLER[i];
    if (!b) return false;
    if (yildiz[b.id]) return true;
    return sinifAcik(b.sinif, yildiz) && sinifBolumleri(b.sinif).find(j => !yildiz[BOLUMLER[j].id]) === i;
  }

  // İlk sürüm yıldızları bölüm numarasıyla tutuyordu; kimliklere taşı.
  const ESKI_SIRA = ['kedi', 'iki-kedi', 'kedi-kacti', 'simit', 'balon', 'ayi', 'kek', 'tavuk', 'keci', 'kibrit', 'ari', 'salon'];
  function kayitYukselt(kayit) {
    const eski = (kayit && kayit.yildiz) || {};
    const yildiz = {};
    for (const [k, v] of Object.entries(eski)) yildiz[/^\d+$/.test(k) ? ESKI_SIRA[k] : k] = v;
    delete yildiz.undefined;
    return { ...kayit, yildiz };
  }

  const api = {
    KARAKTERLER, SINIFLAR, GEREKEN, BOLUMLER, ZIT, OLUMSUZ, BENZER, BUYUK, ADLAR,
    fisilda, bolum, yazi, esit, cumle, sinifBolumleri, cozulen, sinifAcik, bolumAcik, kayitYukselt,
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Dedikodu = api;
})(typeof self !== 'undefined' ? self : this);
