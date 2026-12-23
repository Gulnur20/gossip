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
      defter: 'Bir kere gerçekten büyük balık tuttu. O gün yanında kimse yoktu, hâlâ ona yanıyor.',
      bozar: c => ({ ...c, sayi: c.sayi * 10 }),
    },
    cimri: {
      ad: 'Bakkal Hikmet', ad2: 'Kasap Orhan', kural: 'Sayıdan 1 eksiltir',
      replik: 'Tartı öyle gösteriyor.',
      defter: 'Terazisi 1987\'den beri ayarda değil. Şikâyet eden olursa tartıyı değil, müşteriyi değiştiriyor.',
      bozar: c => ({ ...c, sayi: Math.max(0, c.sayi - 1) }),
    },
    comert: {
      ad: 'Nermin Teyze', kural: 'Sayıya 3 ekler',
      replik: 'Bir tabak daha koyayım.',
      defter: 'Kapısından aç çıkan olmadı. Tok çıkabilen de olmadı.',
      bozar: c => ({ ...c, sayi: c.sayi + 3 }),
    },
    ikizci: {
      ad: 'Müteahhit Erol', kural: 'Sayıyı ikiye katlar',
      replik: 'Bir kat daha çıkarız.',
      defter: 'Kümesini bile iki katlı yaptı. Tavuklar üst kattan inmiyor.',
      bozar: c => ({ ...c, sayi: c.sayi * 2 }),
    },
    yarimci: {
      ad: 'Müzeyyen Hala', kural: 'Sayıyı yarıya böler (küsurat atılır)',
      replik: 'Yarısına bırak, alayım.',
      defter: 'Belediye otobüsünde bile pazarlık etti. Şoför iki durak geri gitti.',
      bozar: c => ({ ...c, sayi: Math.floor(c.sayi / 2) }),
    },
    aynaci: {
      ad: 'Stajyer Ece', kural: 'Sayıyı tersten okur (12 → 21, 10 → 1)',
      replik: 'Kâğıdı ters mi tuttum?',
      defter: 'Üç aydır stajda. Fotokopi makinesiyle arası iyi, kâğıdın yönüyle değil.',
      bozar: c => ({ ...c, sayi: tersOku(c.sayi) }),
    },
    unutkan: {
      ad: 'Şevket Dede', kural: 'Sayının son rakamını unutur (47 → 4, 6 → 0)',
      replik: 'Bir şey daha vardı ama…',
      defter: 'Her hikâyesi çok güzel başlar. Sonunu öğrenmek için ertesi gün yine gitmek gerekir.',
      bozar: c => ({ ...c, sayi: Math.floor(c.sayi / 10) }),
    },
    yuvarlak: {
      ad: 'Taksici Metin', kural: 'Sayıyı en yakın onluğa yuvarlar (14 → 10, 15 → 20)',
      replik: 'Bozuk yok abla.',
      defter: 'Taksimetresi var ama ona pek güvenmiyor. Kendi hesabı hep daha yuvarlak.',
      bozar: c => ({ ...c, sayi: Math.floor((c.sayi + 5) / 10) * 10 }),
    },
    tersci: {
      ad: 'Ergen Kaan', kural: 'Fiili tersine çevirir', ornek: 'fiil',
      replik: 'Ne alakası var ya?',
      defter: '"Günaydın" deyince "Neresi aydın?" diye soruyor. On altı yaşında, geçecek diyorlar.',
      bozar: c => ({ ...c, fiil: ZIT[c.fiil] || c.fiil }),
    },
    kararsiz: {
      ad: 'Enişte Serkan', kural: 'Sayı tekse fiili tersine çevirir', ornek: 'fiil',
      replik: 'Hanıma bir sorayım.',
      defter: 'Dondurmacının önünde kırk dakika durduğu oldu. Sonunda su aldı.',
      bozar: c => (c.sayi % 2 ? { ...c, fiil: ZIT[c.fiil] || c.fiil } : c),
    },
    supheci: {
      ad: 'Savcı Türkan', kural: 'Sayı 20 veya fazlaysa inanmaz, fiili olumsuz yapar', ornek: 'olumsuz',
      replik: 'Delilin var mı?',
      defter: 'Doğum günü sürprizini üç gün önceden çözdü. Pastayı delil diye sakladı.',
      bozar: c => (c.sayi >= 20 ? { ...c, fiil: OLUMSUZ[c.fiil] || c.fiil } : c),
    },
    sagir: {
      ad: 'Davulcu Bayram', kural: 'Nesneyi benzer sesli kelimeyle karıştırır', ornek: 'benzer',
      replik: 'Ha? Bağır biraz!',
      defter: 'Kırk yıldır davulun dibinde. Söylediğinin yarısını duyar, öbür yarısını tamamlar.',
      bozar: c => ({ ...c, nesne: BENZER[c.nesne] || c.nesne }),
    },
    hayalci: {
      ad: 'Emlakçı Pelin', kural: 'Nesneyi büyütür', ornek: 'buyuk',
      replik: 'Potansiyeli çok yüksek.',
      defter: 'Kümes ilanına "doğayla iç içe, bol sesli" yazdı. Aynı gün satıldı.',
      bozar: c => ({ ...c, nesne: BUYUK[c.nesne] || c.nesne }),
    },
    kiskanc: {
      ad: 'Fenomen Melis', kural: 'Sayı 10 veya fazlaysa, olayı kendine mal eder (isim Melis olur)',
      replik: 'Arkadaşlar, bugün ben…',
      defter: 'Kasabada olan her şeyin videosunda var. Olmadığı videoları da o çekmiş.',
      bozar: c => (c.sayi >= 10 ? { ...c, kim: 'Melis' } : c),
    },
    dalgin: {
      ad: 'Postacı Halit', kural: 'İsmi benzeriyle karıştırır', ornek: 'ad',
      replik: 'Zarfta öyle yazıyordu.',
      defter: 'Yanlış adrese giden bir mektubu yüzünden iki kişi evlendi. Hâlâ teşekkür ediyorlar.',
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
      bas: ['Ali', 1, 'kedi', 'buldu'], cozum: ['abartan', 'cimri'] },
    { id: 'iki-kedi', sinif: 'kolay', baslik: 'Kedinin Kardeşi',
      hikaye: 'Meğer kedinin bir de kardeşi varmış. Kahvede sayılar havada uçuşuyor.',
      son: 'Mahallede kedi maması tükendi.',
      ipucu: 'Önce eksiltip sonra katlamak başka, önce katlayıp sonra eksiltmek başka.',
      bas: ['Ali', 2, 'kedi', 'buldu'], cozum: ['cimri', 'ikizci', 'abartan'] },
    { id: 'elma', sinif: 'kolay', baslik: 'Cömert Komşu',
      hikaye: 'Elif bahçeden birkaç elma topladı. Nermin Teyze duyunca eli boş kalmasına gönlü razı olmadı.',
      son: 'Bütün sokağa elma kompostosu yapıldı.',
      bas: ['Elif', 5, 'elma', 'topladı'], cozum: ['comert', 'abartan', 'cimri'] },
    { id: 'kedi-kacti', sinif: 'kolay', baslik: 'Kedi Nerede?',
      hikaye: 'Kedi bu sabah ortada yok. Kahvedekiler olayı çoktan çözmüş bile.',
      son: 'Kedi sobanın arkasında uyuyormuş.',
      bas: ['Ali', 1, 'kedi', 'buldu'], cozum: ['abartan', 'tersci', 'ikizci', 'comert'] },
    { id: 'simit', sinif: 'kolay', baslik: 'Sıcak Simit',
      hikaye: 'Zeynep fırından simit aldı. Davulcu Bayram karşı kaldırımdan izliyordu.',
      son: 'Fırıncı artık kibrit de satıyor.',
      ipucu: 'Müzeyyen Hala küsuratı atar: 5\'in yarısı 2.',
      bas: ['Zeynep', 11, 'simit', 'aldı'], cozum: ['sagir', 'abartan', 'yarimci', 'comert'] },
    { id: 'davul', sinif: 'kolay', baslik: 'Adı Neydi?',
      hikaye: 'Ali ramazan için davul aldı. Postacı Halit haberi biliyor da ismi hatırlamıyor.',
      son: 'O gece kimse uyuyamadı.',
      bas: ['Ali', 12, 'davul', 'aldı'], cozum: ['comert', 'yarimci', 'dalgin', 'cimri'] },
    { id: 'aslan', sinif: 'kolay', baslik: 'Hayal Bu Ya',
      hikaye: 'Zeynep kapıda kedi buldu. Emlakçı Pelin anlatınca herkes evine kaçtı.',
      son: 'Belediye aslan kafesi siparişini iptal etti.',
      bas: ['Zeynep', 5, 'kedi', 'buldu'], cozum: ['yarimci', 'comert', 'hayalci', 'abartan'] },
    { id: 'ters-kedi', sinif: 'kolay', tur: 'ters', baslik: 'Kim Başlattı?',
      hikaye: 'Muhtar bir şey duydu ama ilk söylenen neydi? Geriye doğru düşün.',
      son: 'Dedikoduyu başlatan, kedinin kendisi çıktı.',
      bas: ['Ali', 9, 'kedi', 'buldu'], cozum: ['abartan', 'hayalci', 'yarimci'] },
    { id: 'kuzu', sinif: 'kolay', baslik: 'İkiz Kuzular',
      hikaye: 'Veli çayırda kuzular buldu. Müteahhit Erol her şeyi iki katlı düşünüyor.',
      son: 'Kuzular çobanı buldu, çoban Veli\'yi.',
      bas: ['Veli', 2, 'kuzu', 'buldu'], cozum: ['abartan', 'yarimci', 'comert', 'ikizci'] },
    { id: 'firin', sinif: 'kolay', tur: 'fazla', baslik: 'Fırın Kuyruğu',
      hikaye: 'Ayşe fırından pide aldı. Kuyrukta dört kişi var ama sadece üçü konuşacak.',
      son: 'Dördüncü kişi hâlâ sırasını bekliyor.',
      bas: ['Ayşe', 11, 'pide', 'aldı'], cozum: ['abartan', 'comert', 'cimri'], fazla: ['yarimci'] },
    { id: 'corba', sinif: 'kolay', baslik: 'Çorba Kaynıyor',
      hikaye: 'Selin kahveye tencere tencere çorba pişirdi. Kokusu haberden önce yayıldı.',
      son: 'Kahvede kaşık kalmadı.',
      bas: ['Selin', 10, 'çorba', 'pişirdi'], cozum: ['abartan', 'comert', 'ikizci', 'cimri'] },
    { id: 'balon', sinif: 'kolay', baslik: 'Uçan Balonlar',
      hikaye: 'Mert parkta sahipsiz balonlar buldu. Kasaba şenlik var sandı.',
      son: 'Çocuklar hâlâ balon kuyruğunda.',
      bas: ['Mert', 15, 'balon', 'buldu'], cozum: ['yarimci', 'abartan', 'aynaci', 'ikizci'] },
    { id: 'ters-laf', sinif: 'kolay', tur: 'ters', baslik: 'Lafın Başı',
      hikaye: 'Balıkçı Rıza anlatmış, gerisi çorap söküğü gibi gelmiş. Peki işin aslı ne?',
      son: 'İşin aslı, anlatılandan çok daha sıkıcıymış.',
      bas: ['Elif', 13, 'davul', 'sattı'], cozum: ['abartan', 'cimri', 'tersci', 'aynaci'] },
    { id: 'masa', sinif: 'kolay', tur: 'fazla', baslik: 'Masada Yer Yok',
      hikaye: 'Can kahvede kutu sakladı. Beş kişi duymak istiyor, masada dört sandalye var.',
      son: 'Ayakta kalan, olanları camdan izledi.',
      bas: ['Can', 13, 'kutu', 'sakladı'], cozum: ['comert', 'ikizci', 'dalgin', 'aynaci'], fazla: ['yarimci'] },
    { id: 'tavla', sinif: 'kolay', tur: 'kural', baslik: 'Tavla Küslüğü',
      hikaye: 'Burak tavla için simit aldı. Bakkal ile Müteahhit geçen maçtan beri küs.',
      son: 'Rövanş maçı yarına kaldı.',
      kosul: { tip: 'kus', a: 'cimri', b: 'ikizci' },
      bas: ['Burak', 12, 'simit', 'aldı'], cozum: ['cimri', 'yarimci', 'comert', 'ikizci', 'aynaci'] },
    { id: 'bavul', sinif: 'orta', baslik: 'Kayıp Bavul',
      hikaye: 'Deniz otogarda bavul kaybetti. Pazarda bavuldan başka her şey konuşuluyor.',
      son: 'Bavuldan bir tek çorap teki çıktı.',
      ipucu: 'Enişte Serkan sadece tek sayılarda fikir değiştirir.',
      bas: ['Deniz', 4, 'bavul', 'kaybetti'], cozum: ['comert', 'yarimci', 'kararsiz', 'ikizci', 'cimri'] },
    { id: 'elmas', sinif: 'orta', baslik: 'Elma mı, Elmas mı?',
      hikaye: 'Selin tezgâhın altına elma sakladı. Kuyumcu kulak kabarttı.',
      son: 'Kuyumcu elmayı ısırdı, dişi kırılmadı.',
      bas: ['Selin', 19, 'elma', 'sakladı'], cozum: ['sagir', 'hayalci', 'abartan', 'yarimci', 'aynaci'] },
    { id: 'ayi', sinif: 'orta', baslik: 'Ormandan Gelen Haber',
      hikaye: 'Ali ormanda ayı yakaladığını söylüyor. Melis bunu duyarsa hiç dayanamaz.',
      son: 'Ayılar olayı yalanladı.',
      ipucu: 'Melis sadece büyük sayıları kıskanır.',
      bas: ['Ali', 7, 'ayı', 'yakaladı'], cozum: ['ikizci', 'aynaci', 'kararsiz', 'yarimci', 'kiskanc'] },
    { id: 'kek', sinif: 'orta', baslik: 'Kek Kokusu',
      hikaye: 'Elif kek pişirdi ve adının geçmesini istiyor. Melis ise kapıda bekliyor.',
      son: 'Kekler bitti, tarif sır olarak kaldı.',
      ipucu: 'Elif adını korumak istiyor. Melis ne zaman duymalı?',
      bas: ['Elif', 5, 'kek', 'pişirdi'], cozum: ['kiskanc', 'abartan', 'cimri', 'kararsiz', 'yarimci'] },
    { id: 'tavuk', sinif: 'orta', baslik: 'Pazarda Tavuk Var',
      hikaye: 'Can pazarda tavuk sattı. Tezgâhın önünde bir uğultu başladı.',
      son: 'Tavuklar yeni sahibini hiç sevmedi.',
      bas: ['Can', 17, 'tavuk', 'sattı'], cozum: ['ikizci', 'aynaci', 'yarimci', 'cimri', 'kiskanc'] },
    { id: 'hesap', sinif: 'orta', baslik: 'Unutulan Hesap',
      hikaye: 'Mert bugün iyi simit sattı. Ama veresiye defterini Şevket Dede tutuyor.',
      son: 'Defter hâlâ aranıyor.',
      bas: ['Mert', 68, 'simit', 'sattı'], cozum: ['aynaci', 'unutkan', 'comert', 'tersci', 'kararsiz'] },
    { id: 'pide', sinif: 'orta', baslik: 'Yuvarlak Hesap',
      hikaye: 'Ayşe pazarcılara pide pişirdi. Taksici Metin küsuratla uğraşmayı sevmez.',
      son: 'Taksici Metin hesabı da yuvarladı, üste para aldı.',
      bas: ['Ayşe', 28, 'pide', 'pişirdi'], cozum: ['yuvarlak', 'unutkan', 'kararsiz', 'comert', 'dalgin'] },
    { id: 'fener', sinif: 'orta', baslik: 'Akşam Pazarı',
      hikaye: 'Veli akşam pazarı için fener açtı. Stajyer Ece etiketleri ters asmış.',
      son: 'Pazar sabaha kadar kapanmadı.',
      bas: ['Veli', 16, 'fener', 'açtı'], cozum: ['aynaci', 'kararsiz', 'tersci', 'yuvarlak', 'unutkan'] },
    { id: 'ters-pazar', sinif: 'orta', tur: 'ters', baslik: 'Pazarda Ne Oldu?',
      hikaye: 'Muhtarın kulağına tuhaf bir haber geldi. Pazarda asıl ne olmuştu?',
      son: 'Satan memnun, alan pişman.',
      bas: ['Veli', 16, 'kuzu', 'sattı'], cozum: ['yuvarlak', 'ikizci', 'dalgin', 'sagir', 'unutkan'] },
    { id: 'taksi', sinif: 'orta', tur: 'kural', baslik: 'Taksi Bekliyor',
      hikaye: 'Deniz otogarda bavul topladı. Taksici Metin\'in acelesi var, lafı ilk o duyacak.',
      son: 'Taksi gitti, bavullar kaldı.',
      kosul: { tip: 'ilk', a: 'yuvarlak' },
      bas: ['Deniz', 18, 'bavul', 'topladı'], cozum: ['yuvarlak', 'dalgin', 'kiskanc', 'aynaci', 'comert'] },
    { id: 'kaz', sinif: 'orta', baslik: 'Bu Kaz Kimin?',
      hikaye: 'Can pazarda kaçan kazları yakaladı. Kahramanın kim olduğu tartışmalı.',
      son: 'Kazlar kahramanı kovalamaya başladı.',
      bas: ['Can', 6, 'kaz', 'yakaladı'], cozum: ['yuvarlak', 'cimri', 'ikizci', 'kiskanc', 'dalgin'] },
    { id: 'oyun', sinif: 'orta', baslik: 'Köşe Başındaki Oyun',
      hikaye: 'Burak pazarın köşesine oyun tezgâhı kurdu. Enişte Serkan kurdu mu bozdu mu, emin değil.',
      son: 'Enişte Serkan hâlâ karar veremedi.',
      bas: ['Burak', 18, 'oyun', 'kurdu'], cozum: ['ikizci', 'cimri', 'kararsiz', 'yuvarlak', 'unutkan'] },
    { id: 'pazarlik', sinif: 'orta', tur: 'kural', baslik: 'Pazarlık Küslüğü',
      hikaye: 'Zeynep pazardan elma aldı. Müzeyyen Hala ile Bakkal Hikmet fiyat yüzünden küs.',
      son: 'Elmalar barışma hediyesi oldu.',
      kosul: { tip: 'kus', a: 'yarimci', b: 'cimri' },
      bas: ['Zeynep', 12, 'elma', 'aldı'], cozum: ['aynaci', 'yarimci', 'hayalci', 'cimri', 'ikizci'] },
    { id: 'minibus', sinif: 'orta', tur: 'fazla', baslik: 'Dolu Minibüs',
      hikaye: 'Selin minibüste kaz kaçırdı. Altı yolcu var, laf yalnızca beşinden geçecek.',
      son: 'Kaz son durakta indi.',
      bas: ['Selin', 9, 'kaz', 'kaçırdı'], cozum: ['dalgin', 'abartan', 'comert', 'kiskanc', 'yuvarlak'], fazla: ['ikizci'] },
    { id: 'tezgah', sinif: 'orta', tur: 'fazla', baslik: 'Dar Tezgâh',
      hikaye: 'Mert tezgâha karpuz topladı. Altı meraklı var, tezgâhın önü beş kişilik.',
      son: 'Altıncı meraklı tezgâhın altından dinlemiş.',
      bas: ['Mert', 16, 'karpuz', 'topladı'], cozum: ['aynaci', 'dalgin', 'kiskanc', 'kararsiz', 'unutkan'], fazla: ['yarimci'] },
    { id: 'orkestra', sinif: 'zor', baslik: 'Düğünün Davulu',
      hikaye: 'Zeynep sürpriz olsun diye davul sakladı. Damadın haberi yok, yani yoktu.',
      son: 'Damat sürprize sürpriz gibi davrandı.',
      ipucu: 'Savcı Türkan 20 ve üstüne inanmaz.',
      bas: ['Zeynep', 15, 'davul', 'sakladı'], cozum: ['kararsiz', 'yuvarlak', 'ikizci', 'supheci', 'unutkan', 'hayalci'] },
    { id: 'festival', sinif: 'zor', baslik: 'Çocuk Köşesi',
      hikaye: 'Elif düğünde çocuklara oyun kurdu. Emlakçı Pelin bunu şimdiden festival ilan etti.',
      son: 'Büyükler çocukları oyundan çıkardı.',
      bas: ['Elif', 7, 'oyun', 'kurdu'], cozum: ['sagir', 'yuvarlak', 'hayalci', 'ikizci', 'supheci', 'yarimci'] },
    { id: 'karpuz', sinif: 'zor', baslik: 'Karpuz Kabuğu',
      hikaye: 'Mert düğün yerinin girişinde karpuz sattı. Halay başı kabuğa bastı.',
      son: 'Yeni halay figürü çok tuttu.',
      bas: ['Mert', 17, 'karpuz', 'sattı'], cozum: ['aynaci', 'kiskanc', 'supheci', 'unutkan', 'dalgin', 'yuvarlak'] },
    { id: 'koyun', sinif: 'zor', baslik: 'Kayıp Koyunlar',
      hikaye: 'Veli halay çekerken koyunları kaybetti. Sayarken uyuyakalanlar oldu.',
      son: 'Koyunlar halayın sonundaymış.',
      bas: ['Veli', 15, 'koyun', 'kaybetti'], cozum: ['aynaci', 'unutkan', 'yuvarlak', 'abartan', 'yarimci', 'sagir'] },
    { id: 'altin', sinif: 'zor', baslik: 'Takı Töreni',
      hikaye: 'Ayşe takı töreninde altın dağıttı. Kimin taktığını herkes farklı hatırlıyor.',
      son: 'Altınların yarısı çikolata çıktı.',
      bas: ['Ayşe', 24, 'altın', 'dağıttı'], cozum: ['supheci', 'kiskanc', 'unutkan', 'comert', 'dalgin', 'yuvarlak'] },
    { id: 'ters-davetiye', sinif: 'zor', tur: 'ters', baslik: 'Davetiyedeki Hata',
      hikaye: 'Davetiye böyle basılmış. Matbaaya ilk ne söylendiğini bulmak sana kaldı.',
      son: 'Matbaa hatayı kabul etmedi.',
      bas: ['Ayşe', 16, 'kedi', 'kaybetti'], cozum: ['aynaci', 'supheci', 'sagir', 'yarimci', 'unutkan', 'dalgin'] },
    { id: 'dunur', sinif: 'zor', tur: 'kural', baslik: 'Yan Yana Oturmam',
      hikaye: 'Elif düğünde kek dağıttı. Fenomen Melis ile Savcı Türkan aynı kareye girmiyor.',
      son: 'Fotoğrafta ikisi de gözlerini kapatmış.',
      kosul: [{ tip: 'kus', a: 'kiskanc', b: 'supheci' }, { tip: 'once', a: 'tersci', b: 'aynaci' }],
      bas: ['Elif', 17, 'kek', 'dağıttı'], cozum: ['kiskanc', 'tersci', 'aynaci', 'supheci', 'unutkan', 'yuvarlak'] },
    { id: 'kibrit', sinif: 'zor', baslik: 'Havai Fişek Gecesi',
      hikaye: 'Selin havai fişekler için sakladığı kibritleri elinden kaçırdı.',
      son: 'Gösteri mum ışığında yapıldı.',
      bas: ['Selin', 26, 'kibrit', 'kaçırdı'], cozum: ['supheci', 'kiskanc', 'ikizci', 'unutkan', 'kararsiz', 'yuvarlak'] },
    { id: 'kazan', sinif: 'zor', baslik: 'Düğün Pilavı',
      hikaye: 'Burak düğün için kazan doldurdu. Aşçı ile Savcı Türkan aynı masada oturuyor.',
      son: 'Pilav yetti, ayran yetmedi.',
      bas: ['Burak', 24, 'kazan', 'doldurdu'], cozum: ['yarimci', 'comert', 'aynaci', 'supheci', 'yuvarlak', 'ikizci'] },
    { id: 'fil', sinif: 'zor', baslik: 'Sirk Geldi',
      hikaye: 'Can düğün eğlencesi için filleri gösterdi. Davetiyede fil yazmıyordu.',
      son: 'Filler pastayı beğendi.',
      bas: ['Can', 6, 'fil', 'gösterdi'], cozum: ['yarimci', 'kararsiz', 'comert', 'abartan', 'sagir', 'supheci'] },
    { id: 'fide', sinif: 'zor', baslik: 'Nikâh Hatırası',
      hikaye: 'Deniz nikâh hatırası olarak fide dağıttı. Misafirlerin yarısı pide bekliyordu.',
      son: 'Bir misafir fidesini fırına verdi.',
      bas: ['Deniz', 37, 'fide', 'dağıttı'], cozum: ['dalgin', 'sagir', 'kiskanc', 'unutkan', 'ikizci', 'comert'] },
    { id: 'ters-halay', sinif: 'zor', tur: 'ters', baslik: 'Halayın Ucu',
      hikaye: 'Laf halayın başından girdi, sonundan böyle çıktı. Başta ne denmişti?',
      son: 'Halay başı mendili bırakıp kaçtı.',
      bas: ['Mert', 37, 'fil', 'yakaladı'], cozum: ['sagir', 'aynaci', 'dalgin', 'tersci', 'cimri', 'unutkan'] },
    { id: 'eniste', sinif: 'zor', tur: 'kural', baslik: 'Enişte Önden',
      hikaye: 'Can düğün için koyun aldı. Enişte Serkan duymadan Savcı Türkan konuşmuyor.',
      son: 'Enişte hanıma sordu, hanım da bilmiyormuş.',
      kosul: [{ tip: 'once', a: 'kararsiz', b: 'supheci' }, { tip: 'once', a: 'tersci', b: 'kararsiz' }],
      bas: ['Can', 27, 'koyun', 'aldı'], cozum: ['tersci', 'kararsiz', 'supheci', 'yarimci', 'yuvarlak', 'cimri'] },
    { id: 'keci', sinif: 'zor', baslik: 'Meydandaki Keçiler',
      hikaye: 'Düğün sabahı Ayşe meydanda keçiler buldu. Gelin çiçeği ortada yok.',
      son: 'Gelin çiçeğini kimin yediği anlaşıldı.',
      bas: ['Ayşe', 19, 'keçi', 'buldu'], cozum: ['tersci', 'cimri', 'yuvarlak', 'comert', 'abartan', 'yarimci'] },
    { id: 'nikah', sinif: 'zor', tur: 'fazla', baslik: 'Nikâh Masası',
      hikaye: 'Burak nikâhta balon dağıttı. Masada altı sandalye var, yedi kişi oturmaya çalışıyor.',
      son: 'Nikâh memuru ayakta kaldı.',
      bas: ['Burak', 14, 'balon', 'dağıttı'], cozum: ['tersci', 'comert', 'abartan', 'supheci', 'unutkan', 'kararsiz'], fazla: ['cimri'] },
    { id: 'imza', sinif: 'cokzor', tur: 'kural', baslik: 'Son İmza',
      hikaye: 'Deniz muhtarlıkta çorba dağıttı. Son sözü Şevket Dede söyleyecek, o da hatırlarsa.',
      son: 'Şevket Dede imzayı yanlış kâğıda attı.',
      kosul: { tip: 'son', a: 'unutkan' },
      bas: ['Deniz', 29, 'çorba', 'dağıttı'], cozum: ['ikizci', 'cimri', 'abartan', 'dalgin', 'comert', 'unutkan'] },
    { id: 'ejderha', sinif: 'cokzor', baslik: 'Kaçak Hayvanlar',
      hikaye: 'Zeynep hayvanat bahçesinden ayı kaçırdı. Muhtar resmî açıklama hazırlıyor.',
      son: 'Resmî açıklama: "Ejderha yoktur."',
      bas: ['Zeynep', 10, 'ayı', 'kaçırdı'], cozum: ['cimri', 'ikizci', 'hayalci', 'aynaci', 'supheci', 'yarimci'] },
    { id: 'hazine', sinif: 'cokzor', baslik: 'Define Haritası',
      hikaye: 'Selin muhtarlığın bodrumunda elmas buldu. Kasabada kazma kürek satışı patladı.',
      son: 'Harita eski bir su tesisatı planıymış.',
      bas: ['Selin', 17, 'elmas', 'buldu'], cozum: ['kararsiz', 'hayalci', 'cimri', 'abartan', 'aynaci', 'ikizci'] },
    { id: 'sandik', sinif: 'cokzor', baslik: 'Seçim Kutuları',
      hikaye: 'Ali seçim gecesi muhtarlıkta kutu sakladı. Sonuçlar kulaktan kulağa sayılıyor.',
      son: 'Yeniden sayımda bir kuzu üç oy aldı.',
      bas: ['Ali', 18, 'kutu', 'sakladı'], cozum: ['hayalci', 'aynaci', 'unutkan', 'yuvarlak', 'yarimci', 'kararsiz'] },
    { id: 'sir', sinif: 'cokzor', baslik: 'Muhtarın Sırrı',
      hikaye: 'Veli yıllardır muhtarın sırlarını sakladı. Bu gece hepsi yola çıkıyor.',
      son: 'Asıl sır: Muhtar da dedikoducuymuş.',
      bas: ['Veli', 46, 'sır', 'sakladı'], cozum: ['dalgin', 'supheci', 'unutkan', 'comert', 'ikizci', 'cimri'] },
    { id: 'ari', sinif: 'cokzor', baslik: 'Muhtarın Balı',
      hikaye: 'Burak muhtarlığa arı aldı. Bal hesabını herkes farklı yapıyor.',
      son: 'Muhtar bir hafta eldivenle gezdi.',
      bas: ['Burak', 16, 'arı', 'aldı'], cozum: ['comert', 'abartan', 'yarimci', 'aynaci', 'yuvarlak', 'hayalci'] },
    { id: 'bando', sinif: 'cokzor', baslik: 'Belediye Bandosu',
      hikaye: 'Burak bando için saz topladı. Provaya kimin geleceği belli değil.',
      son: 'Bando tek şarkı biliyor, o da yarım.',
      bas: ['Burak', 38, 'saz', 'topladı'], cozum: ['kiskanc', 'unutkan', 'kararsiz', 'comert', 'dalgin', 'ikizci'] },
    { id: 'pil', sinif: 'cokzor', baslik: 'Elektrikler Kesildi',
      hikaye: 'Mert karanlıkta herkese pil dağıttı. Karanlıkta isimler de karışıyor.',
      son: 'Işıklar gelince herkes yanlış evdeydi.',
      bas: ['Mert', 29, 'pil', 'dağıttı'], cozum: ['dalgin', 'supheci', 'unutkan', 'comert', 'yuvarlak', 'yarimci'] },
    { id: 'ters-fisilti', sinif: 'cokzor', tur: 'ters', baslik: 'İlk Fısıltı',
      hikaye: 'Muhtar son cümleyi biliyor. İlk fısıltıyı bulan, gerçek dedikoducuyu da bulur.',
      son: 'İlk fısıldayan meğer senmişsin.',
      bas: ['Zeynep', 36, 'keçi', 'kaybetti'], cozum: ['yuvarlak', 'aynaci', 'dalgin', 'sagir', 'cimri', 'tersci'] },
    { id: 'koalisyon', sinif: 'cokzor', tur: 'kural', baslik: 'Koalisyon',
      hikaye: 'Veli seçim için balon topladı. Müteahhit ile Savcı yan yana görünmek istemiyor.',
      son: 'Koalisyon çay molasında dağıldı.',
      kosul: [{ tip: 'kus', a: 'ikizci', b: 'supheci' }, { tip: 'kus', a: 'yuvarlak', b: 'ikizci' }],
      bas: ['Veli', 7, 'balon', 'topladı'], cozum: ['yuvarlak', 'sagir', 'ikizci', 'tersci', 'supheci', 'yarimci'] },
    { id: 'yangin', sinif: 'cokzor', baslik: 'Duman Var!',
      hikaye: 'Can muhtarlığın önünde kibrit yaktı. İtfaiye üç kere yola çıkıp geri döndü.',
      son: 'Can sadece mangal yakmak istemişti.',
      bas: ['Can', 6, 'kibrit', 'yaktı'], cozum: ['yuvarlak', 'kiskanc', 'comert', 'kararsiz', 'ikizci', 'supheci'] },
    { id: 'gazeteci', sinif: 'cokzor', baslik: 'Şehirden Gelen Gazeteci',
      hikaye: 'Elif gazetecinin sorularını muhtardan sakladı. Manşet yarına yetişecek.',
      son: 'Manşet: "Kasabada her şey normal."',
      bas: ['Elif', 59, 'soru', 'sakladı'], cozum: ['dalgin', 'kiskanc', 'unutkan', 'kararsiz', 'cimri', 'ikizci'] },
    { id: 'salon', sinif: 'cokzor', baslik: 'Gizli Salonlar',
      hikaye: 'Deniz eski muhtarlık binasında gizli salonlar buldu. Kasaba ayakta!',
      son: 'Salonlardan birinden eski muhtar çıktı.',
      bas: ['Deniz', 3, 'salon', 'buldu'], cozum: ['kararsiz', 'ikizci', 'yuvarlak', 'abartan', 'kiskanc', 'supheci'] },
    { id: 'arsiv', sinif: 'cokzor', tur: 'fazla', baslik: 'Tozlu Arşiv',
      hikaye: 'Ali arşivde torba buldu. Yedi memur var, kapıdan altısı sığıyor.',
      son: 'Torbadan geçen yılın torbası çıktı.',
      bas: ['Ali', 20, 'torba', 'buldu'], cozum: ['aynaci', 'abartan', 'tersci', 'sagir', 'cimri', 'kararsiz'], fazla: ['yarimci'] },
    { id: 'meclis', sinif: 'cokzor', tur: 'fazla', baslik: 'Yedinci Koltuk',
      hikaye: 'Selin toplantıdan önce elma sakladı. Yedi üye var, altı koltuk.',
      son: 'Yedinci üye kendine yeni bir parti kurdu.',
      bas: ['Selin', 36, 'elma', 'sakladı'], cozum: ['kiskanc', 'sagir', 'unutkan', 'kararsiz', 'cimri', 'hayalci'], fazla: ['yuvarlak'] },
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

  // ---------- Bölüm türleri ----------
  // sira : herkesi doğru sıraya diz
  // fazla: yerden çok kişi var, fazla olanı dışarıda bırak
  // kural: sıra ayrıca `kosul`a uymalı
  // ters : sıra ve sonuç belli, ilk cümleyi bul
  const TURLER = {
    sira: { ad: '', kisa: '', aciklama: '' },
    fazla: { ad: 'Fazladan kişi', kisa: '+1', aciklama: 'Yerden çok kişi var. Birini dışarıda bırak.' },
    kural: { ad: 'Kurallı', kisa: 'kural', aciklama: '' },
    ters: { ad: 'Tersine', kisa: 'ters', aciklama: 'Sıra belli, sonuç belli. İlk fısıldanan cümleyi bul.' },
  };

  function kosulMetni({ tip, a, b }) {
    const A = KARAKTERLER[a].ad, B = b && KARAKTERLER[b].ad;
    return {
      kus: `${A} ile ${B} küs, yan yana duramaz.`,
      yan: `${A} ile ${B} ayrılmaz, yan yana durmalı.`,
      once: `Önce ${A}, sonra ${B} duymalı.`,
      ilk: `${A} en başta olmalı.`,
      son: `${A} en sonda olmalı.`,
    }[tip];
  }
  // Yarım sıralarda da çalışır (boş yer null): koşul şu an çiğneniyor mu?
  function kosulBozuk({ tip, a, b }, sira, yer) {
    const i = sira.indexOf(a), j = sira.indexOf(b);
    const dolu = sira.length === yer && !sira.includes(null);
    switch (tip) {
      case 'kus': return i >= 0 && j >= 0 && Math.abs(i - j) === 1;
      case 'yan': return i >= 0 && j >= 0 && Math.abs(i - j) !== 1;
      case 'once': return i >= 0 && j >= 0 ? i > j : j === 0 || (dolu && j >= 0);
      case 'ilk': return i > 0 || (sira[0] != null && sira[0] !== a);
      case 'son': return (i >= 0 && i !== yer - 1) || (sira[yer - 1] != null && sira[yer - 1] !== a);
    }
    throw new Error(`bilinmeyen koşul: ${tip}`);
  }

  // Karakterin huyunu, bu bölümde geçebilecek kelimelerle birlikte anlatır:
  // oyuncu "kedi"nin neye dönüşeceğini tahmin etmek zorunda kalmasın.
  // Tersine bölümde ilk cümleyi ele vermemek için iki ihtimal de yazılır.
  function kuralMetni(k, bas, kisiler, ters) {
    const K = KARAKTERLER[k];
    const var_ = x => kisiler.includes(x);
    const cift = (x, sozluk) => (ters ? [x, sozluk[x]].sort() : [x, sozluk[x]]);
    const n = bas.nesne;
    const ornekler = {
      fiil: () => [cift(bas.fiil, ZIT).join(' ↔ ')],
      olumsuz: () => (ters ? cift(bas.fiil, ZIT) : [bas.fiil]).map(x => `${x} → ${OLUMSUZ[x]}`),
      benzer: () => [cift(n, BENZER).join(' ↔ ')],
      buyuk: () => (ters || var_('sagir') ? cift(n, BENZER) : [n]).map(x => `${x} → ${BUYUK[x]}`),
      ad: () => [cift(bas.kim, ADLAR), ...(var_('kiskanc') ? [['Melis', ADLAR.Melis]] : [])].map(x => x.join(' ↔ ')),
    }[K.ornek];
    return ornekler ? `${K.kural} (${ornekler().join(', ')})` : K.kural;
  }

  // Tersine bölümde her alan için seçenekler. Sıranın hiç dokunmadığı alan tek seçeneklidir.
  function secenekler(bas, cozum) {
    const var_ = (...x) => x.some(k => cozum.includes(k));
    const s = bas.sayi;
    const son = x => fisilda({ ...bas, sayi: x }, cozum).at(-1).sayi;
    const sayilar = [s + 1, s - 1, s * 2, tersOku(s), s + 2, s - 2, s + 10, s + 3, s + 5, s + 7]
      .filter((x, i, d) => x > 0 && x !== s && d.indexOf(x) === i && son(x) !== son(s)).slice(0, 4);
    return {
      kim: var_('dalgin', 'kiskanc') ? [bas.kim, ADLAR[bas.kim]].sort() : [bas.kim],
      sayi: [s, ...sayilar].sort((a, b) => a - b),
      nesne: var_('sagir', 'hayalci') ? [bas.nesne, BENZER[bas.nesne]].sort() : [bas.nesne],
      fiil: var_('tersci', 'kararsiz', 'supheci') ? [bas.fiil, ZIT[bas.fiil]].sort() : [bas.fiil],
    };
  }

  // Ham bölüm tanımından oynanabilir bölüm kurar.
  function kur(ham) {
    const tur = ham.tur || 'sira';
    const bas = cumle(ham.bas);
    // Karakterleri karıştırılmış (ama sabit) sırada ver; tersine bölümde sıra zaten belli.
    const kisiler = tur === 'ters' ? ham.cozum.slice() : [...ham.cozum, ...(ham.fazla || [])].sort().reverse();
    return {
      id: ham.id, tur, bas, hedef: fisilda(bas, ham.cozum).at(-1),
      kisiler, yer: ham.cozum.length, kosullar: [].concat(ham.kosul || []),
      secenek: tur === 'ters' ? secenekler(bas, ham.cozum) : null,
      baslik: ham.baslik, hikaye: ham.hikaye, son: ham.son, ipucu: ham.ipucu || '', yeniler: [],
      kurallar: Object.fromEntries(kisiler.map(k => [k, kuralMetni(k, bas, kisiler, tur === 'ters')])),
    };
  }

  const kadro = b => [...b.cozum, ...(b.fazla || [])];
  function bolum(i) {
    const ham = BOLUMLER[i];
    const b = kur(ham);
    const tanidik = new Set(BOLUMLER.slice(0, i).flatMap(kadro));
    return {
      ...b, no: i + 1, sinif: SINIFLAR.find(s => s.id === ham.sinif),
      yeniler: [...new Set(b.kisiler)].filter(k => !tanidik.has(k)),
    };
  }

  // ---------- Zorluk ölçümü ----------
  function* siralamalar(kisiler, yer = kisiler.length) {
    if (!yer) { yield []; return; }
    const gorulen = new Set();
    for (let i = 0; i < kisiler.length; i++) {
      if (gorulen.has(kisiler[i])) continue;
      gorulen.add(kisiler[i]);
      const kalan = [...kisiler.slice(0, i), ...kisiler.slice(i + 1)];
      for (const p of siralamalar(kalan, yer - 1)) yield [kisiler[i], ...p];
    }
  }
  // Rastgele bir (kurallara uyan) denemenin tutma ihtimali, bit olarak: 1 bit → 1/2, 5 bit → 1/32.
  function zorluk(b) {
    let toplam = 0, dogru = 0;
    const say = (bas, sira) => { toplam++; if (esit(fisilda(bas, sira).at(-1), b.hedef)) dogru++; };
    if (b.tur === 'ters') {
      const { kim, sayi, nesne, fiil } = b.secenek;
      for (const k of kim) for (const s of sayi) for (const n of nesne) for (const f of fiil) say(cumle([k, s, n, f]), b.kisiler);
    } else {
      // Ortak başlangıçları bir kez hesapla: günlük bulmaca telefonda da beklemeden gelsin.
      const p = [], kalan = b.kisiler.slice();
      const yuru = c => {
        if (p.length === b.yer) {
          if (b.kosullar.some(k => kosulBozuk(k, p, b.yer))) return;
          toplam++;
          if (c.sayi === b.hedef.sayi && esit(c, b.hedef)) dogru++;
          return;
        }
        for (let i = 0; i < kalan.length; i++) {
          const k = kalan[i];
          if (k === null || kalan.indexOf(k) < i) continue; // aynı kişiden iki tane varsa bir kez say
          kalan[i] = null; p.push(k);
          yuru(KARAKTERLER[k].bozar(c));
          p.pop(); kalan[i] = k;
        }
      };
      yuru(b.bas);
    }
    return { toplam, dogru, bit: Math.log2(toplam / dogru) };
  }

  // ---------- Günün dedikodusu ----------
  // Yalnızca tarihten üretilir: internet gerekmez, aynı sürümde herkes aynı bulmacayı görür.
  // Haftanın günleri (pazar = 0): pazartesi kolay, pazar zor.
  const GUNLER = [
    { tur: 'sira', yer: 6, bit: [4.8, 8] },
    { tur: 'sira', yer: 4, bit: [2, 4.6] },
    { tur: 'fazla', yer: 4, bit: [3.5, 6] },
    { tur: 'ters', yer: 5, bit: [4, 9] },
    { tur: 'kural', yer: 5, bit: [3.5, 6] },
    { tur: 'fazla', yer: 5, bit: [5, 8] },
    { tur: 'kural', yer: 5, bit: [4.5, 7] },
  ];
  const GUNLUK_KONULAR = [
    ...['kedi', 'keçi', 'kaz', 'koyun', 'ayı', 'kuzu', 'tavuk'].map(n => [n, ['buldu', 'kaybetti', 'yakaladı', 'kaçırdı']]),
    ...['simit', 'pide', 'çorba', 'kek'].map(n => [n, ['pişirdi', 'yaktı', 'dağıttı', 'sattı']]),
    ...['davul', 'bavul', 'elma', 'elmas', 'kutu', 'torba', 'balon'].map(n => [n, ['buldu', 'kaybetti', 'aldı', 'sattı', 'sakladı', 'dağıttı']]),
  ];
  const GUNLUK_HIKAYELER = [
    'Bugünün lafı fırın kuyruğunda çıktı.', 'Haber sabah minibüsünde duyuldu, öğlene kasabayı dolaştı.',
    'Berberde söylendi, berberde kalmadı.', 'Komşunun komşusu görmüş, o da yemin etmiş.',
    'Bu sabah kahvede çaylar soğudu, kimse içmedi.', 'Balkondan balkona geçen bir laf var bugün.',
    'Apartman grubunda sessizlik var. Demek ki ciddi.', 'Eczane sırasında biri ağzından kaçırdı.',
    'Okul çıkışında veliler bir şey konuşuyor.', 'Pazarda herkes fısıldıyor, kimse alışveriş yapmıyor.',
    'Durakta otobüs geldi, kimse binmedi.', 'Cam silen biri her şeyi duymuş.',
  ];
  const GUNLUK_SONLAR = [
    'Akşama kadar üç kere yalanlandı.', 'Kimse şaşırmadı, herkes "ben demiştim" dedi.',
    'Yarına unutulur. Belki.', 'Konu kapandı, çay demlendi.', 'Aslını soran hiç olmadı.',
    'Muhtar ilanı megafonla iki kere okudu.', 'Berber hâlâ kaynağını açıklamıyor.',
    'Olay yerinde simitçi tezgâh açtı.', 'Komşu ilçe de duymuş.', 'Kedi yorum yapmadı.',
  ];

  const ikiHane = n => String(n).padStart(2, '0');
  const gunKodu = t => `${t.getFullYear()}-${ikiHane(t.getMonth() + 1)}-${ikiHane(t.getDate())}`;
  const gunTarihi = kod => { const [y, a, g] = kod.split('-').map(Number); return new Date(y, a - 1, g, 12); };
  function oncekiGun(kod) { const t = gunTarihi(kod); t.setDate(t.getDate() - 1); return gunKodu(t); }

  // Tohumlu rastgele sayı (mulberry32): her cihazda aynı diziyi verir.
  function rastgele(metin) {
    let h = 2166136261;
    for (const ch of metin) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
    return () => {
      h = (h + 0x6d2b79f5) | 0;
      let t = Math.imul(h ^ (h >>> 15), 1 | h);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function gunluk(kod) {
    const gun = GUNLER[gunTarihi(kod).getDay()];
    const r = rastgele(`dedikodu 2 ${kod}`);
    const sec = d => d[Math.floor(r() * d.length)];
    const karistir = d => {
      d = d.slice();
      for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; }
      return d;
    };
    const adlar = Object.keys(ADLAR).filter(a => a !== 'Melis' && a !== 'Melih');
    const ortak = {
      id: kod, tur: gun.tur, baslik: 'Günün dedikodusu', hikaye: sec(GUNLUK_HIKAYELER), son: sec(GUNLUK_SONLAR),
    };
    let yedek = null, yedekBit = -1;
    for (let deneme = 0; deneme < 400; deneme++) {
      const [nesne, fiiller] = sec(GUNLUK_KONULAR);
      const bas = [sec(adlar), 2 + Math.floor(r() * 28), nesne, sec(fiiller)];
      const uygun = Object.keys(KARAKTERLER).filter(k => k !== 'hayalci' || (BUYUK[nesne] && BUYUK[BENZER[nesne]]));
      const secilen = karistir(uygun).slice(0, gun.yer + (gun.tur === 'fazla' ? 1 : 0));
      const ham = { ...ortak, bas, cozum: secilen.slice(0, gun.yer), fazla: secilen.slice(gun.yer) };
      if (gun.tur === 'kural') {
        const [a, b] = karistir(ham.cozum);
        ham.kosul = sec([{ tip: 'kus', a, b }, { tip: 'yan', a, b }, { tip: 'once', a, b },
          { tip: 'ilk', a: ham.cozum[0] }, { tip: 'son', a: ham.cozum.at(-1) }]);
        if (kosulBozuk(ham.kosul, ham.cozum, gun.yer)) continue;
      }
      const adimlar = fisilda(cumle(bas), ham.cozum);
      const son = adimlar.at(-1);
      // Herkes cümleye gerçekten dokunsun; sıfırlanan ya da kocaman sayılar olmasın.
      if (adimlar.some((c, i) => c.sayi < 1 || c.sayi > 999 || (i && esit(c, adimlar[i - 1])))) continue;
      if (esit(son, adimlar[0])) continue;
      const b = kur(ham);
      if (b.secenek && b.secenek.sayi.length < 5) continue;
      const { bit } = zorluk(b);
      if (bit >= gun.bit[0] && bit <= gun.bit[1]) return { ...b, gun: kod };
      if (bit < gun.bit[0] && bit > yedekBit) [yedek, yedekBit] = [b, bit]; // aralığa giren çıkmazsa en zoru
    }
    return { ...yedek, gun: kod };
  }

  // Önümüzdeki yedi günün hatırlatmaları; geçmiş saatler ve çözülmüş günler atlanır.
  function hatirlatmalar(simdi, saat, gunler) {
    const [sa, dk] = saat.split(':').map(Number);
    return Array.from({ length: 7 }, (_, i) => new Date(simdi.getFullYear(), simdi.getMonth(), simdi.getDate() + i, sa, dk))
      .map(tarih => ({ kod: gunKodu(tarih), tarih }))
      .filter(({ kod, tarih }) => tarih > simdi && !gunler[kod]);
  }

  // Bugün ya da dün biten kesintisiz gün sayısı.
  function seri(gunler, bugun) {
    let kod = gunler[bugun] ? bugun : oncekiGun(bugun), n = 0;
    while (gunler[kod]) { n++; kod = oncekiGun(kod); }
    return n;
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

  // 83 → "1 dakika 23 saniye"
  function sureYazi(sn) {
    const dk = Math.floor(sn / 60), kalan = sn % 60;
    return [dk && `${dk} dakika`, (kalan || !dk) && `${kalan} saniye`].filter(Boolean).join(' ');
  }

  // Paylaşılacak yazı. Çözümü ele vermez: kazanınca sıra, tersine bölümde ilk cümle yazılmaz.
  // adimlar: [{ ad, c }], ilki fısıldanan cümle.
  function paylasimMetni(b, baslik, { adimlar, kazandi, yildiz, deneme, yardim, sure }) {
    const son = `"${yazi(adimlar.at(-1).c)}"`;
    const ust = `Dedikodu · ${baslik}`;
    if (!kazandi) {
      return [ust, '', `Kasabaya "${yazi(b.hedef)}" diye yayılacaktı.`, 'Bakın ne oldu:', '',
        ...adimlar.map(x => `${x.ad}: ${yazi(x.c)}`), '', `Muhtar ${son} diye ilan etti.`].join('\n');
    }
    const nasil = `${deneme} denemede${yardim ? `, ${yardim} ipucuyla` : ''}${sure ? `, ${sureYazi(sure)} içinde` : ''} çözdüm`;
    return [`${ust} ${'★'.repeat(yildiz)}${'☆'.repeat(3 - yildiz)}`, '',
      ...(b.tur === 'ters'
        ? [`Muhtar ${son} diye ilan etti.`, 'İlk fısıldanan neydi?']
        : [`Fısıldanan: "${yazi(b.bas)}"`, `Muhtarın duyduğu: ${son}`, `Arada ${b.yer} kişi vardı.`]),
      '', `${nasil}. Sen de dene!`].join('\n');
  }

  // Kasaba defteri: çözülen bölümlerde geçen herkes tanıdıktır. Tanışma sırasıyla döner.
  function defter(yildiz) {
    const ilk = new Map(), tanidik = new Set();
    BOLUMLER.forEach((b, i) => kadro(b).forEach(k => {
      if (!ilk.has(k)) ilk.set(k, i + 1);
      if (yildiz[b.id]) tanidik.add(k);
    }));
    return [...ilk].map(([k, no]) => ({ k, tanidik: tanidik.has(k), bolum: no }));
  }

  // İlk sürüm yıldızları bölüm numarasıyla tutuyordu; kimliklere taşı.
  const ESKI_SIRA = ['kedi', 'iki-kedi', 'kedi-kacti', 'simit', 'balon', 'ayi', 'kek', 'tavuk', 'keci', 'kibrit', 'ari', 'salon'];
  function kayitYukselt(kayit) {
    const eski = (kayit && kayit.yildiz) || {};
    const yildiz = {};
    for (const [k, v] of Object.entries(eski)) yildiz[/^\d+$/.test(k) ? ESKI_SIRA[k] : k] = v;
    delete yildiz.undefined;
    return { ...kayit, yildiz, gunluk: { ...(kayit && kayit.gunluk) } };
  }

  const api = {
    KARAKTERLER, SINIFLAR, GEREKEN, BOLUMLER, ZIT, OLUMSUZ, BENZER, BUYUK, ADLAR,
    TURLER, fisilda, kur, bolum, yazi, esit, cumle, kosulMetni, kosulBozuk, siralamalar, zorluk,
    gunKodu, gunTarihi, oncekiGun, gunluk, seri, hatirlatmalar, defter, sureYazi, paylasimMetni, sinifBolumleri, cozulen, sinifAcik, bolumAcik, kayitYukselt,
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Dedikodu = api;
})(typeof self !== 'undefined' ? self : this);
