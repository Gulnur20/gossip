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
  // İkinci parametre lafın geçmişi: { ilk: fısıldanan cümle, once: bir önceki kişinin duyduğu,
  // dahaOnce: ondan öncekinin duyduğu, onceki: bir önceki kişi }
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
    ogretmen: {
      ad: 'Öğretmen Suna', kural: 'Sayı hariç her şeyi ilk fısıldanan haline döndürür',
      replik: 'Baştan alalım çocuklar.',
      defter: 'Kasabanın yarısını okuttu, hepsinin yazısını hâlâ düzeltiyor. Matematiğe karışmaz, branşı değil.',
      bozar: (c, { ilk }) => ({ ...ilk, sayi: c.sayi }),
    },
    inatci: {
      ad: 'Kapıcı Dursun', kural: 'Önündeki kişi sayıyı değiştirdiyse inadına fiili tersine çevirir', ornek: 'fiil',
      replik: 'Bana mı diyorsun?',
      defter: 'Asansör bozulunca "Bozuk değil, dinleniyor" yazdı. Yazı üç yıldır orada.',
      bozar: (c, { once }) => (once && once.sayi !== c.sayi ? { ...c, fiil: ZIT[c.fiil] || c.fiil } : c),
    },
    taklitci: {
      ad: 'Çırak Tolga', kural: 'Önündeki kişinin yaptığını bir kez daha yapar',
      replik: 'Ustam ne dediyse o.',
      defter: 'Berberin yanında başladı. Usta hapşırınca o da hapşırıyor, müşteri iki kere "çok yaşa" diyor.',
      bozar: (c, o) => (o.onceki ? KARAKTERLER[o.onceki].bozar(c, { ...o, once: o.dahaOnce, onceki: null }) : c),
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
      bas: ['Ali', 2, 'kedi', 'buldu'], cozum: ['abartan', 'cimri', 'ikizci'] },
    { id: 'elma', sinif: 'kolay', baslik: 'Cömert Komşu',
      hikaye: 'Elif bahçeden birkaç elma topladı. Nermin Teyze duyunca eli boş kalmasına gönlü razı olmadı.',
      son: 'Bütün sokağa elma kompostosu yapıldı.',
      bas: ['Elif', 11, 'elma', 'topladı'], cozum: ['comert', 'ikizci', 'cimri', 'abartan'] },
    { id: 'kedi-kacti', sinif: 'kolay', baslik: 'Kedi Nerede?',
      hikaye: 'Kedi bu sabah ortada yok. Kahvedekiler olayı çoktan çözmüş bile.',
      son: 'Kedi sobanın arkasında uyuyormuş.',
      bas: ['Ali', 1, 'kedi', 'buldu'], cozum: ['tersci', 'ikizci', 'comert', 'abartan', 'cimri'] },
    { id: 'davul', sinif: 'kolay', baslik: 'Adı Neydi?',
      hikaye: 'Ali ramazan için davul aldı. Postacı Halit haberi biliyor da ismi hatırlamıyor.',
      son: 'O gece kimse uyuyamadı.',
      bas: ['Ali', 17, 'davul', 'aldı'], cozum: ['cimri', 'dalgin', 'ikizci', 'comert', 'abartan'] },
    { id: 'simit', sinif: 'kolay', baslik: 'Sıcak Simit',
      hikaye: 'Zeynep fırından simit aldı. Davulcu Bayram karşı kaldırımdan izliyordu.',
      son: 'Fırıncı artık kibrit de satıyor.',
      ipucu: 'Müzeyyen Hala küsuratı atar: 5\'in yarısı 2.',
      bas: ['Zeynep', 7, 'simit', 'aldı'], cozum: ['yarimci', 'sagir', 'ikizci', 'comert', 'abartan'] },
    { id: 'aslan', sinif: 'kolay', baslik: 'Hayal Bu Ya',
      hikaye: 'Zeynep kapıda kedi buldu. Emlakçı Pelin anlatınca herkes evine kaçtı.',
      son: 'Belediye aslan kafesi siparişini iptal etti.',
      bas: ['Zeynep', 8, 'kedi', 'buldu'], cozum: ['cimri', 'abartan', 'comert', 'yarimci', 'hayalci'] },
    { id: 'ters-kedi', sinif: 'kolay', tur: 'ters', baslik: 'Kim Başlattı?',
      hikaye: 'Muhtar bir şey duydu ama ilk söylenen neydi? Geriye doğru düşün.',
      son: 'Dedikoduyu başlatan, kedinin kendisi çıktı.',
      bas: ['Ali', 19, 'kedi', 'buldu'], cozum: ['abartan', 'yarimci', 'comert', 'tersci', 'dalgin'] },
    { id: 'firin', sinif: 'kolay', tur: 'fazla', baslik: 'Fırın Kuyruğu',
      hikaye: 'Ayşe fırından pide aldı. Kuyrukta beş kişi var ama sadece dördü konuşacak.',
      son: 'Beşinci kişi hâlâ sırasını bekliyor.',
      bas: ['Ayşe', 5, 'pide', 'aldı'], cozum: ['comert', 'yarimci', 'cimri', 'abartan'], fazla: ['sagir'] },
    { id: 'masa', sinif: 'kolay', tur: 'fazla', baslik: 'Masada Yer Yok',
      hikaye: 'Can kahvede kutu sakladı. Beş kişi duymak istiyor, masada dört sandalye var.',
      son: 'Ayakta kalan, olanları camdan izledi.',
      bas: ['Can', 12, 'kutu', 'sakladı'], cozum: ['abartan', 'yarimci', 'comert', 'ikizci'], fazla: ['hayalci'] },
    { id: 'okey', sinif: 'kolay', tur: 'kural', baslik: 'Okeye Dördüncü',
      hikaye: 'Latif okey masasına elma dağıttı. Nermin Teyze ikramı Müzeyyen Hala\'dan önce duymak istiyor.',
      son: 'Taşların arasından elma çekirdeği çıktı.',
      kosul: { tip: 'once', a: 'comert', b: 'yarimci' },
      bas: ['Latif', 4, 'elma', 'dağıttı'], cozum: ['cimri', 'abartan', 'comert', 'yarimci', 'aynaci'] },
    { id: 'dar-bank', sinif: 'kolay', tur: 'fazla', baslik: 'Dar Bank',
      hikaye: 'Selim kahvenin önünde simit sattı. Bankta dört kişilik yer var, beş kişi sıkışıyor.',
      son: 'Bankın bir ayağı kırıldı, suçlu bulunamadı.',
      bas: ['Selim', 6, 'simit', 'sattı'], cozum: ['abartan', 'ikizci', 'comert', 'aynaci'], fazla: ['cimri'] },
    { id: 'ters-laf', sinif: 'kolay', tur: 'ters', baslik: 'Lafın Başı',
      hikaye: 'Balıkçı Rıza anlatmış, gerisi çorap söküğü gibi gelmiş. Peki işin aslı ne?',
      son: 'İşin aslı, anlatılandan çok daha sıkıcıymış.',
      bas: ['Elif', 18, 'davul', 'sattı'], cozum: ['abartan', 'aynaci', 'ikizci', 'dalgin', 'hayalci'] },
    { id: 'tavla', sinif: 'kolay', tur: 'kural', baslik: 'Tavla Küslüğü',
      hikaye: 'Burak tavla için simit aldı. Bakkal ile Müteahhit geçen maçtan beri küs.',
      son: 'Rövanş maçı yarına kaldı.',
      kosul: { tip: 'kus', a: 'cimri', b: 'ikizci' },
      bas: ['Burak', 7, 'simit', 'aldı'], cozum: ['comert', 'ikizci', 'sagir', 'cimri', 'aynaci'] },
    { id: 'corba', sinif: 'kolay', tur: 'fazla', baslik: 'Çorba Kaynıyor',
      hikaye: 'Selin kahveye tencere tencere çorba pişirdi. Kokusu haberden önce yayıldı.',
      son: 'Kahvede kaşık kalmadı.',
      bas: ['Selin', 19, 'çorba', 'pişirdi'], cozum: ['cimri', 'aynaci', 'abartan', 'yarimci', 'ikizci'], fazla: ['tersci'] },
    { id: 'balon', sinif: 'kolay', tur: 'fazla', baslik: 'Uçan Balonlar',
      hikaye: 'Mert parkta sahipsiz balonlar buldu. Kasaba şenlik var sandı.',
      son: 'Çocuklar hâlâ balon kuyruğunda.',
      bas: ['Mert', 10, 'balon', 'buldu'], cozum: ['comert', 'cimri', 'yarimci', 'abartan', 'aynaci'], fazla: ['dalgin'] },
    { id: 'saz', sinif: 'kolay', baslik: 'Akort Tutmadı',
      hikaye: 'Buket kahvedeki fasıl için saz aldı. Davulcu Bayram yardım etmek istedi, keşke istemeseydi.',
      son: 'Fasıl yapıldı, komşular taşındı.',
      bas: ['Buket', 19, 'saz', 'aldı'], cozum: ['abartan', 'comert', 'yarimci', 'aynaci', 'sagir', 'cimri'] },
    { id: 'tavus', sinif: 'kolay', tur: 'fazla', baslik: 'Süslü Misafir',
      hikaye: 'Merve arka sokakta dolaşan tavusları yakaladı. Kahvede herkes kendi tavuğunu saymaya koştu.',
      son: 'Kümesteki horoz üç gün küs gezdi.',
      bas: ['Merve', 17, 'tavus', 'yakaladı'], cozum: ['comert', 'cimri', 'aynaci', 'yarimci', 'ikizci'], fazla: ['abartan'] },
    { id: 'kumes', sinif: 'kolay', baslik: 'Kümesin Kapısı',
      hikaye: 'Canan kümesin kapısını açık unutup tavukları kaçırdı. Ergen Kaan olayı başka türlü anlatıyor.',
      son: 'Tavuklar akşam ezanında kendileri döndü.',
      bas: ['Canan', 8, 'tavuk', 'kaçırdı'], cozum: ['ikizci', 'aynaci', 'tersci', 'yuvarlak', 'abartan', 'cimri'] },
    { id: 'soba', sinif: 'kolay', tur: 'fazla', baslik: 'Soba Başı',
      hikaye: 'Neşe soba yanmasın diye kibritleri sakladı. Taksici Metin üşüdü, hesabı şaşırdı.',
      son: 'Herkes montla çay içti.',
      ipucu: 'Taksici Metin 5 ve üstünü yukarı, altını aşağı yuvarlar.',
      bas: ['Neşe', 10, 'kibrit', 'sakladı'], cozum: ['comert', 'cimri', 'ikizci', 'aynaci', 'yuvarlak'], fazla: ['sagir'] },
    { id: 'ters-ocak', sinif: 'kolay', tur: 'ters', baslik: 'Ocağı Kim Söndürdü?',
      hikaye: 'Kahvenin ocağından duman çıktı, laf da peşinden. İlk söylenen neydi?',
      son: 'Ocak sağlammış, yanan çorbaymış.',
      bas: ['Zeki', 13, 'çorba', 'yaktı'], cozum: ['dalgin', 'sagir', 'tersci', 'yuvarlak', 'unutkan'] },
    { id: 'kaldirim', sinif: 'kolay', baslik: 'Kaldırım Festivali',
      hikaye: 'Cengiz kaldırıma çocuklar için oyun kurdu. Emlakçı Pelin çoktan afiş bastırdı.',
      son: 'Afişteki tarih geçen yıla aitti.',
      bas: ['Cengiz', 19, 'oyun', 'kurdu'], cozum: ['hayalci', 'cimri', 'ikizci', 'aynaci', 'yuvarlak', 'unutkan'] },
    { id: 'kahve-son', sinif: 'kolay', baslik: 'Kapanış Çayı',
      hikaye: 'Ali kapanışta çay kutularını açtı. Kahvenin en karışık lafı hep son çayda çıkar.',
      son: 'Çay bitti, laf bitmedi.',
      bas: ['Ali', 5, 'kutu', 'açtı'], cozum: ['abartan', 'yarimci', 'aynaci', 'unutkan', 'hayalci', 'yuvarlak'] },
    { id: 'gozluk', sinif: 'kolay', tur: 'fazla', baslik: 'Dedenin Hesabı',
      hikaye: 'Melih kahvenin deposunda torba doldurdu. Şevket Dede saydı ama sonunu getiremedi.',
      son: 'Dede baştan saymaya başladı, hâlâ sayıyor.',
      ipucu: 'Şevket Dede tek basamaklı sayıyı tamamen unutur.',
      bas: ['Melih', 14, 'torba', 'doldurdu'], cozum: ['cimri', 'aynaci', 'unutkan', 'ikizci', 'abartan'], fazla: ['dalgin'] },
    { id: 'kuzu', sinif: 'kolay', tur: 'fazla', baslik: 'İkiz Kuzular',
      hikaye: 'Veli çayırda kuzular buldu. Müteahhit Erol her şeyi iki katlı düşünüyor.',
      son: 'Kuzular çobanı buldu, çoban Veli\'yi.',
      bas: ['Veli', 18, 'kuzu', 'buldu'], cozum: ['ikizci', 'dalgin', 'comert', 'abartan', 'hayalci'], fazla: ['aynaci', 'sagir'] },
    { id: 'bavul', sinif: 'orta', baslik: 'Kayıp Bavul',
      hikaye: 'Deniz otogarda bavul kaybetti. Pazarda bavuldan başka her şey konuşuluyor.',
      son: 'Bavuldan bir tek çorap teki çıktı.',
      ipucu: 'Enişte Serkan sadece tek sayılarda fikir değiştirir.',
      bas: ['Deniz', 17, 'bavul', 'kaybetti'], cozum: ['kararsiz', 'yarimci', 'abartan', 'dalgin', 'aynaci'] },
    { id: 'hesap', sinif: 'orta', baslik: 'Unutulan Hesap',
      hikaye: 'Mert bugün iyi simit sattı. Ama veresiye defterini Şevket Dede tutuyor.',
      son: 'Defter hâlâ aranıyor.',
      ipucu: 'Öğretmen Suna\'dan önce isme, nesneye ve fiile ne olduğunun önemi yok.',
      bas: ['Mert', 31, 'simit', 'sattı'], cozum: ['sagir', 'ogretmen', 'unutkan', 'kararsiz', 'ikizci'] },
    { id: 'kantar', sinif: 'orta', baslik: 'Kantar Şaştı',
      hikaye: 'Cengiz kantarla elma sattı. Stajyer Ece kantarı baş aşağı okudu.',
      son: 'Kantar düzeldi, Ece hâlâ baş aşağı.',
      ipucu: 'Kapıcı Dursun\'un ne yapacağı, hemen önünde kimin durduğuna bağlı.',
      bas: ['Cengiz', 35, 'elma', 'sattı'], cozum: ['hayalci', 'aynaci', 'ogretmen', 'yarimci', 'inatci'] },
    { id: 'ayi', sinif: 'orta', baslik: 'Ormandan Gelen Haber',
      hikaye: 'Ali ormanda ayı yakaladığını söylüyor. Melis bunu duyarsa hiç dayanamaz.',
      son: 'Ayılar olayı yalanladı.',
      ipucu: 'Melis sadece büyük sayıları kıskanır.',
      bas: ['Ali', 20, 'ayı', 'yakaladı'], cozum: ['kiskanc', 'hayalci', 'ogretmen', 'aynaci', 'inatci'] },
    { id: 'zabita', sinif: 'orta', baslik: 'Zabıta Geliyor',
      hikaye: 'Canan zabıtayı görünce simit tablasını kaçırdı. Pazarcılar da lafı kaçırdı.',
      son: 'Zabıta simit almaya gelmişti.',
      ipucu: 'Çırak Tolga en baştaysa taklit edecek kimse bulamaz.',
      bas: ['Canan', 3, 'simit', 'kaçırdı'], cozum: ['ikizci', 'taklitci', 'yarimci', 'yuvarlak', 'kiskanc'] },
    { id: 'taksi', sinif: 'orta', tur: 'kural', baslik: 'Taksi Bekliyor',
      hikaye: 'Deniz otogarda bavul topladı. Taksici Metin\'in acelesi var, lafı ilk o duyacak.',
      son: 'Taksi gitti, bavullar kaldı.',
      kosul: { tip: 'ilk', a: 'yuvarlak' },
      bas: ['Deniz', 15, 'bavul', 'topladı'], cozum: ['yuvarlak', 'dalgin', 'hayalci', 'ogretmen', 'aynaci', 'inatci'] },
    { id: 'elmas', sinif: 'orta', baslik: 'Elma mı, Elmas mı?',
      hikaye: 'Selin tezgâhın altına elma sakladı. Kuyumcu kulak kabarttı.',
      son: 'Kuyumcu elmayı ısırdı, dişi kırılmadı.',
      bas: ['Selin', 16, 'elma', 'sakladı'], cozum: ['hayalci', 'ogretmen', 'comert', 'taklitci', 'inatci', 'cimri'] },
    { id: 'ters-pazar', sinif: 'orta', tur: 'ters', baslik: 'Pazarda Ne Oldu?',
      hikaye: 'Muhtarın kulağına tuhaf bir haber geldi. Pazarda asıl ne olmuştu?',
      son: 'Satan memnun, alan pişman.',
      bas: ['Veli', 28, 'kuzu', 'sattı'], cozum: ['cimri', 'dalgin', 'sagir', 'tersci', 'aynaci', 'unutkan'] },
    { id: 'kek', sinif: 'orta', baslik: 'Kek Kokusu',
      hikaye: 'Elif kek pişirdi ve adının geçmesini istiyor. Melis ise kapıda bekliyor.',
      son: 'Kekler bitti, tarif sır olarak kaldı.',
      ipucu: 'Elif adını korumak istiyor. Melis ne zaman duymalı?',
      bas: ['Elif', 24, 'kek', 'pişirdi'], cozum: ['dalgin', 'ogretmen', 'unutkan', 'cimri', 'kararsiz', 'ikizci'] },
    { id: 'oyun', sinif: 'orta', baslik: 'Köşe Başındaki Oyun',
      hikaye: 'Burak pazarın köşesine oyun tezgâhı kurdu. Enişte Serkan kurdu mu bozdu mu, emin değil.',
      son: 'Enişte Serkan hâlâ karar veremedi.',
      bas: ['Burak', 32, 'oyun', 'kurdu'], cozum: ['sagir', 'yuvarlak', 'ogretmen', 'aynaci', 'kararsiz', 'ikizci'] },
    { id: 'kasalar', sinif: 'orta', tur: 'kural', baslik: 'Ayrılmaz İkili',
      hikaye: 'Zeki pazarda elmas gösterdi, camdan olduğu söyleniyor. Nermin Teyze ile Postacı Halit kol kola geziyor.',
      son: 'Elmaslar avizeden düşmüş.',
      kosul: { tip: 'yan', a: 'comert', b: 'dalgin' },
      bas: ['Zeki', 27, 'elmas', 'gösterdi'], cozum: ['hayalci', 'ogretmen', 'dalgin', 'comert', 'abartan', 'aynaci'] },
    { id: 'fener', sinif: 'orta', tur: 'kayip', baslik: 'Akşam Pazarı',
      hikaye: 'Veli akşam pazarı için fener açtı. Stajyer Ece etiketleri ters asmış, sıranın üç yeri okunmuyor.',
      son: 'Pazar sabaha kadar kapanmadı.',
      bas: ['Veli', 32, 'fener', 'açtı'], cozum: ['kiskanc', 'yuvarlak', 'aynaci', 'kararsiz', 'comert', 'taklitci'], kayip: [0, 1, 3], fazla: ['abartan', 'cimri', 'ikizci'] },
    { id: 'pazarlik', sinif: 'orta', tur: 'kural', baslik: 'Pazarlık Küslüğü',
      hikaye: 'Zeynep pazardan elma aldı. Müzeyyen Hala ile Bakkal Hikmet fiyat yüzünden küs.',
      son: 'Elmalar barışma hediyesi oldu.',
      kosul: { tip: 'kus', a: 'yarimci', b: 'cimri' },
      bas: ['Zeynep', 17, 'elma', 'aldı'], cozum: ['dalgin', 'ogretmen', 'yarimci', 'taklitci', 'inatci', 'cimri'] },
    { id: 'pide', sinif: 'orta', baslik: 'Yuvarlak Hesap',
      hikaye: 'Ayşe pazarcılara pide pişirdi. Taksici Metin küsuratla uğraşmayı sevmez.',
      son: 'Taksici Metin hesabı da yuvarladı, üste para aldı.',
      bas: ['Ayşe', 27, 'pide', 'pişirdi'], cozum: ['kiskanc', 'dalgin', 'ogretmen', 'sagir', 'yuvarlak', 'inatci'] },
    { id: 'minibus', sinif: 'orta', tur: 'fazla', baslik: 'Dolu Minibüs',
      hikaye: 'Selin minibüste kaz kaçırdı. Altı yolcu var, laf yalnızca beşinden geçecek.',
      son: 'Kaz son durakta indi.',
      bas: ['Selin', 19, 'kaz', 'kaçırdı'], cozum: ['kiskanc', 'ogretmen', 'cimri', 'ikizci', 'inatci'], fazla: ['yarimci'] },
    { id: 'tezgah', sinif: 'orta', tur: 'fazla', baslik: 'Dar Tezgâh',
      hikaye: 'Mert tezgâha karpuz topladı. Altı meraklı var, tezgâhın önü beş kişilik.',
      son: 'Altıncı meraklı tezgâhın altından dinlemiş.',
      bas: ['Mert', 20, 'karpuz', 'topladı'], cozum: ['yarimci', 'inatci', 'cimri', 'taklitci', 'abartan'], fazla: ['ogretmen'] },
    { id: 'ters-fatura', sinif: 'orta', tur: 'ters', baslik: 'Fişin Arkası',
      hikaye: 'Fişin arkasında son hali yazıyor. Pazarcı ilk ne demişti?',
      son: 'Fiş meğer başka pazarınmış.',
      bas: ['Neşe', 43, 'torba', 'sattı'], cozum: ['aynaci', 'dalgin', 'sagir', 'tersci', 'cimri', 'comert'] },
    { id: 'son-tezgah', sinif: 'orta', tur: 'fazla', baslik: 'Kalabalık Tezgâh',
      hikaye: 'Melih pazarda kibrit sattı. Altı kişi anlatmak istiyor ama pazar beşincide kapanıyor.',
      son: 'Altıncı kişi boş tezgâhlara anlattı.',
      bas: ['Melih', 32, 'kibrit', 'sattı'], cozum: ['yuvarlak', 'unutkan', 'kararsiz', 'comert', 'taklitci'], fazla: ['dalgin'] },
    { id: 'pazar-toplandi', sinif: 'orta', tur: 'fazla', baslik: 'Pazar Toplanırken',
      hikaye: 'Elif akşamüstü kutuları boşalttı. Pazarın son lafı, en çok dolaşan laftır.',
      son: 'Boş kutulara kediler yerleşti.',
      bas: ['Elif', 27, 'kutu', 'boşalttı'], cozum: ['cimri', 'inatci', 'dalgin', 'unutkan', 'comert', 'abartan'], fazla: ['sagir'] },
    { id: 'balikci', sinif: 'orta', tur: 'fazla', baslik: 'Tezgâhtaki Balon',
      hikaye: 'Latif pazarda çocuklara balon dağıttı. Balıkçı Rıza balonları da kulaç kulaç ölçüyor.',
      son: 'Bir balon hâlâ pazarın üstünde dolaşıyor.',
      bas: ['Latif', 34, 'balon', 'dağıttı'], cozum: ['kiskanc', 'unutkan', 'abartan', 'taklitci', 'inatci', 'tersci'], fazla: ['yarimci'] },
    { id: 'kaz', sinif: 'orta', tur: 'kayip', baslik: 'Bu Kaz Kimin?',
      hikaye: 'Can pazarda kaçan kazları yakaladı. Üç kişi sıradan kaçtı, kahramanın kim olduğu tartışmalı.',
      son: 'Kazlar kahramanı kovalamaya başladı.',
      bas: ['Can', 4, 'kaz', 'yakaladı'], cozum: ['ikizci', 'taklitci', 'kiskanc', 'aynaci', 'kararsiz', 'yuvarlak'], kayip: [0, 1, 4], fazla: ['comert', 'dalgin', 'yarimci'] },
    { id: 'yagmur', sinif: 'orta', tur: 'fazla', baslik: 'Pazarda Yağmur',
      hikaye: 'Yağmur bastırınca Merve ortada kalan torbaları topladı. Kimin torbası kimde, belli değil.',
      son: 'Eve giden torbalardan yabancı bir terlik çıktı.',
      bas: ['Merve', 35, 'torba', 'topladı'], cozum: ['kararsiz', 'dalgin', 'ikizci', 'yarimci', 'taklitci', 'aynaci'], fazla: ['unutkan'] },
    { id: 'tavuk', sinif: 'orta', tur: 'fazla', baslik: 'Pazarda Tavuk Var',
      hikaye: 'Can pazarda tavuk sattı. Tezgâhın önünde bir uğultu başladı.',
      son: 'Tavuklar yeni sahibini hiç sevmedi.',
      bas: ['Can', 33, 'tavuk', 'sattı'], cozum: ['yarimci', 'aynaci', 'kararsiz', 'sagir', 'taklitci', 'comert'], fazla: ['abartan'] },
    { id: 'terazi', sinif: 'orta', tur: 'fazla', baslik: 'Terazinin Ayarı',
      hikaye: 'Buket tartıyla karpuz aldı. Bakkal Hikmet\'in terazisi yine kendi bildiğini okuyor.',
      son: 'Terazi emekliye ayrıldı, yerine torunu geçti.',
      bas: ['Buket', 35, 'karpuz', 'aldı'], cozum: ['kiskanc', 'cimri', 'comert', 'ikizci', 'inatci', 'dalgin'], fazla: ['ogretmen', 'sagir'] },
    { id: 'civciv', sinif: 'orta', tur: 'fazla', baslik: 'Horoz Pazarı',
      hikaye: 'Selim horoz almaya gitti, tavuk aldı. Fenomen Melis canlı yayında.',
      son: 'Yayını en çok horozlar izledi.',
      bas: ['Selim', 18, 'tavuk', 'aldı'], cozum: ['yuvarlak', 'abartan', 'inatci', 'cimri', 'ogretmen', 'kiskanc'], fazla: ['sagir', 'aynaci'] },
    { id: 'orkestra', sinif: 'zor', baslik: 'Düğünün Davulu',
      hikaye: 'Zeynep sürpriz olsun diye davul sakladı. Damadın haberi yok, yani yoktu.',
      son: 'Damat sürprize sürpriz gibi davrandı.',
      ipucu: 'Savcı Türkan 20 ve üstüne inanmaz.',
      bas: ['Zeynep', 26, 'davul', 'sakladı'], cozum: ['dalgin', 'hayalci', 'ogretmen', 'supheci', 'cimri', 'inatci'] },
    { id: 'festival', sinif: 'zor', baslik: 'Çocuk Köşesi',
      hikaye: 'Elif düğünde çocuklara oyun kurdu. Emlakçı Pelin bunu şimdiden festival ilan etti.',
      son: 'Büyükler çocukları oyundan çıkardı.',
      bas: ['Elif', 20, 'oyun', 'kurdu'], cozum: ['hayalci', 'ogretmen', 'dalgin', 'supheci', 'cimri', 'taklitci'] },
    { id: 'fide', sinif: 'zor', baslik: 'Nikâh Hatırası',
      hikaye: 'Deniz nikâh hatırası olarak fide dağıttı. Misafirlerin yarısı pide bekliyordu.',
      son: 'Bir misafir fidesini fırına verdi.',
      bas: ['Deniz', 15, 'fide', 'dağıttı'], cozum: ['kararsiz', 'comert', 'aynaci', 'taklitci', 'abartan', 'supheci'] },
    { id: 'altin', sinif: 'zor', tur: 'kayip', baslik: 'Takı Töreni',
      hikaye: 'Ayşe takı töreninde altın dağıttı. Kuyruktaki dört kişi pastaya gidince yerleri boş kaldı.',
      son: 'Altınların yarısı çikolata çıktı.',
      bas: ['Ayşe', 3, 'altın', 'dağıttı'], cozum: ['dalgin', 'yarimci', 'ogretmen', 'ikizci', 'taklitci', 'inatci'], kayip: [0, 2, 3, 4], fazla: ['yuvarlak', 'unutkan', 'kararsiz'] },
    { id: 'kayinpeder', sinif: 'zor', tur: 'kural', baslik: 'Kayınpederler Barışsın',
      hikaye: 'Selim düğün masrafı için kuzu sattı. Balıkçı Rıza ile Müzeyyen Hala masada yan yana oturmuyor, Şevket Dede de Nermin Teyze\'yi bekliyor.',
      son: 'Hesabı yine gelin ödedi.',
      kosul: [{ tip: 'kus', a: 'abartan', b: 'yarimci' }, { tip: 'once', a: 'comert', b: 'unutkan' }],
      bas: ['Selim', 22, 'kuzu', 'sattı'], cozum: ['yarimci', 'taklitci', 'comert', 'abartan', 'kiskanc', 'unutkan', 'inatci'] },
    { id: 'dunur', sinif: 'zor', tur: 'kural', baslik: 'Yan Yana Oturmam',
      hikaye: 'Elif düğünde kek dağıttı. Fenomen Melis ile Savcı Türkan aynı kareye girmiyor.',
      son: 'Fotoğrafta ikisi de gözlerini kapatmış.',
      kosul: [{ tip: 'kus', a: 'kiskanc', b: 'supheci' }, { tip: 'once', a: 'tersci', b: 'aynaci' }],
      bas: ['Elif', 21, 'kek', 'dağıttı'], cozum: ['supheci', 'tersci', 'kiskanc', 'aynaci', 'inatci', 'yarimci', 'taklitci'] },
    { id: 'ters-davetiye', sinif: 'zor', tur: 'ters', baslik: 'Davetiyedeki Hata',
      hikaye: 'Davetiye böyle basılmış. Matbaaya ilk ne söylendiğini bulmak sana kaldı.',
      son: 'Matbaa hatayı kabul etmedi.',
      bas: ['Ayşe', 28, 'kedi', 'kaybetti'], cozum: ['dalgin', 'tersci', 'sagir', 'comert', 'supheci', 'yarimci'] },
    { id: 'kina', sinif: 'zor', baslik: 'Kına Gecesi',
      hikaye: 'Neşe kına gecesine davul aldı. Davulcu Bayram davetli değildi, sesi duyup geldi.',
      son: 'Kına kurudu, davul susmadı.',
      bas: ['Neşe', 32, 'davul', 'aldı'], cozum: ['sagir', 'comert', 'taklitci', 'aynaci', 'ogretmen', 'unutkan', 'inatci'] },
    { id: 'eniste', sinif: 'zor', tur: 'kural', baslik: 'Enişte Önden',
      hikaye: 'Can düğün için koyun aldı. Enişte Serkan duymadan Savcı Türkan konuşmuyor.',
      son: 'Enişte hanıma sordu, hanım da bilmiyormuş.',
      kosul: [{ tip: 'once', a: 'kararsiz', b: 'supheci' }, { tip: 'once', a: 'tersci', b: 'kararsiz' }],
      bas: ['Can', 30, 'koyun', 'aldı'], cozum: ['yarimci', 'tersci', 'kararsiz', 'yuvarlak', 'supheci', 'unutkan', 'comert'] },
    { id: 'sahne', sinif: 'zor', baslik: 'Sahne Arkası',
      hikaye: 'Buket sahneye çıkmamak için sazları sakladı. Savcı Türkan kulisi mühürledi.',
      son: 'Orkestra kaşıkla çaldı, daha iyi oldu.',
      bas: ['Buket', 23, 'saz', 'sakladı'], cozum: ['supheci', 'ogretmen', 'ikizci', 'inatci', 'sagir', 'kiskanc', 'dalgin'] },
    { id: 'zarf', sinif: 'zor', baslik: 'Takı Zarfları',
      hikaye: 'Canan zarflardan altın topladı. Postacı Halit zarfların kimden geldiğini karıştırdı.',
      son: 'Bir zarftan elektrik faturası çıktı.',
      bas: ['Canan', 24, 'altın', 'topladı'], cozum: ['dalgin', 'yuvarlak', 'ogretmen', 'comert', 'kararsiz', 'cimri', 'abartan'] },
    { id: 'fil', sinif: 'zor', tur: 'kayip', baslik: 'Sirk Geldi',
      hikaye: 'Can düğün eğlencesi için filleri gösterdi. Fil gelince sıradan dört kişi kaçtı.',
      son: 'Filler pastayı beğendi.',
      bas: ['Can', 29, 'fil', 'gösterdi'], cozum: ['dalgin', 'supheci', 'ogretmen', 'ikizci', 'taklitci', 'inatci'], kayip: [0, 2, 3, 5], fazla: ['abartan', 'sagir', 'aynaci'] },
    { id: 'kamera', sinif: 'zor', baslik: 'Düğün Kaseti',
      hikaye: 'Cengiz düğün kasetinde tavus gösterdi. Fenomen Melis kaseti kendi çekmiş gibi anlatıyor.',
      son: 'Kasette iki saat halı görünüyor.',
      bas: ['Cengiz', 12, 'tavus', 'gösterdi'], cozum: ['kiskanc', 'unutkan', 'abartan', 'cimri', 'taklitci', 'ikizci', 'inatci'] },
    { id: 'kazan', sinif: 'zor', baslik: 'Düğün Pilavı',
      hikaye: 'Burak düğün için kazan doldurdu. Aşçı ile Savcı Türkan aynı masada oturuyor.',
      son: 'Pilav yetti, ayran yetmedi.',
      bas: ['Burak', 22, 'kazan', 'doldurdu'], cozum: ['tersci', 'ogretmen', 'supheci', 'unutkan', 'cimri', 'comert', 'dalgin'] },
    { id: 'nikah', sinif: 'zor', tur: 'fazla', baslik: 'Nikâh Masası',
      hikaye: 'Burak nikâhta balon dağıttı. Masada altı sandalye var, yedi kişi oturmaya çalışıyor.',
      son: 'Nikâh memuru ayakta kaldı.',
      bas: ['Burak', 34, 'balon', 'dağıttı'], cozum: ['yarimci', 'taklitci', 'abartan', 'dalgin', 'kiskanc', 'comert'], fazla: ['ikizci'] },
    { id: 'ters-halay', sinif: 'zor', tur: 'ters', baslik: 'Halayın Ucu',
      hikaye: 'Laf halayın başından girdi, sonundan böyle çıktı. Başta ne denmişti?',
      son: 'Halay başı mendili bırakıp kaçtı.',
      bas: ['Mert', 26, 'fil', 'yakaladı'], cozum: ['yarimci', 'kararsiz', 'sagir', 'dalgin', 'tersci', 'ikizci', 'yuvarlak'] },
    { id: 'son-masa', sinif: 'zor', tur: 'fazla', baslik: 'On Üç Numaralı Masa',
      hikaye: 'Zeki mutfakta pideleri yaktı. Masada yedi kişi var ama laf altı kişide bitecek.',
      son: 'On üç numaralı masa listede hiç yokmuş.',
      bas: ['Zeki', 17, 'pide', 'yaktı'], cozum: ['dalgin', 'kararsiz', 'cimri', 'yuvarlak', 'supheci', 'yarimci'], fazla: ['ikizci'] },
    { id: 'koyun', sinif: 'zor', tur: 'fazla', baslik: 'Kayıp Koyunlar',
      hikaye: 'Veli halay çekerken koyunları kaybetti. Sayarken uyuyakalanlar oldu.',
      son: 'Koyunlar halayın sonundaymış.',
      bas: ['Veli', 37, 'koyun', 'kaybetti'], cozum: ['unutkan', 'comert', 'taklitci', 'inatci', 'ikizci', 'kiskanc'], fazla: ['hayalci'] },
    { id: 'kibrit', sinif: 'zor', tur: 'kayip', baslik: 'Havai Fişek Gecesi',
      hikaye: 'Selin havai fişekler için sakladığı kibritleri elinden kaçırdı. İlk patlamada dört kişi ortadan kayboldu.',
      son: 'Gösteri mum ışığında yapıldı.',
      bas: ['Selin', 21, 'kibrit', 'kaçırdı'], cozum: ['supheci', 'ogretmen', 'sagir', 'ikizci', 'taklitci', 'inatci'], kayip: [0, 1, 2, 4], fazla: ['cimri', 'comert', 'tersci'] },
    { id: 'keci', sinif: 'zor', tur: 'fazla', baslik: 'Meydandaki Keçiler',
      hikaye: 'Düğün sabahı Ayşe meydanda keçiler buldu. Gelin çiçeği ortada yok.',
      son: 'Gelin çiçeğini kimin yediği anlaşıldı.',
      bas: ['Ayşe', 22, 'keçi', 'buldu'], cozum: ['abartan', 'inatci', 'dalgin', 'aynaci', 'sagir', 'taklitci', 'cimri'], fazla: ['hayalci'] },
    { id: 'ters-cicek', sinif: 'zor', tur: 'ters', baslik: 'Çiçeği Kim Tuttu?',
      hikaye: 'Gelin çiçeği havadayken başlayan laf, yere inince buna dönmüş. Başı neydi?',
      son: 'Çiçeği garson tuttu, nişanlandı.',
      bas: ['Melih', 25, 'keçi', 'kaçırdı'], cozum: ['sagir', 'tersci', 'supheci', 'abartan', 'dalgin', 'hayalci', 'comert'] },
    { id: 'gelinlik', sinif: 'zor', tur: 'fazla', baslik: 'Gelin Arabası',
      hikaye: 'Merve gelin arabasını süslemek için balon topladı. Taksici Metin yolu bildiğini söylüyor.',
      son: 'Araba komşu ilçedeki düğüne gitti.',
      bas: ['Merve', 5, 'balon', 'topladı'], cozum: ['tersci', 'ogretmen', 'yuvarlak', 'kiskanc', 'unutkan', 'dalgin'], fazla: ['aynaci', 'cimri'] },
    { id: 'pasta', sinif: 'zor', tur: 'fazla', baslik: 'Pastanın Katları',
      hikaye: 'Latif düğün pastası yapacaktı, kekleri yaktı. Müteahhit Erol bir kat daha çıkılır diyor.',
      son: 'Pasta için iskân alınamadı.',
      bas: ['Latif', 29, 'kek', 'yaktı'], cozum: ['yarimci', 'comert', 'taklitci', 'dalgin', 'supheci', 'ikizci', 'inatci'], fazla: ['ogretmen'] },
    { id: 'dugun-sonu', sinif: 'zor', tur: 'fazla', baslik: 'Son Halay',
      hikaye: 'Ali balayı için bavulları kapattı. Halaydakiler kimin gittiğini hâlâ tartışıyor.',
      son: 'Gelinle damat trafikte, halay sürüyor.',
      bas: ['Ali', 17, 'bavul', 'kapattı'], cozum: ['hayalci', 'ogretmen', 'ikizci', 'taklitci', 'yarimci', 'inatci', 'sagir'], fazla: ['dalgin'] },
    { id: 'karpuz', sinif: 'zor', tur: 'fazla', baslik: 'Karpuz Kabuğu',
      hikaye: 'Mert düğün yerinin girişinde karpuz sattı. Halay başı kabuğa bastı.',
      son: 'Yeni halay figürü çok tuttu.',
      bas: ['Mert', 16, 'karpuz', 'sattı'], cozum: ['comert', 'yarimci', 'inatci', 'ikizci', 'taklitci', 'kiskanc'], fazla: ['yuvarlak', 'ogretmen'] },
    { id: 'imza', sinif: 'cokzor', tur: 'kural', baslik: 'Son İmza',
      hikaye: 'Deniz muhtarlıkta çorba dağıttı. Son sözü Şevket Dede söyleyecek, o da hatırlarsa.',
      son: 'Şevket Dede imzayı yanlış kâğıda attı.',
      kosul: { tip: 'son', a: 'unutkan' },
      bas: ['Deniz', 35, 'çorba', 'dağıttı'], cozum: ['dalgin', 'ogretmen', 'supheci', 'sagir', 'yarimci', 'inatci', 'unutkan'] },
    { id: 'sinir', sinif: 'cokzor', baslik: 'Komşu İlçe Duydu',
      hikaye: 'Melih komşu ilçeden gelen kazları sakladı. Bu laf sınırı geçerse geri dönmez.',
      son: 'Komşu ilçe kazları değil, lafı geri istedi.',
      bas: ['Melih', 6, 'kaz', 'sakladı'], cozum: ['cimri', 'inatci', 'yuvarlak', 'kiskanc', 'abartan', 'unutkan', 'taklitci'] },
    { id: 'koalisyon', sinif: 'cokzor', tur: 'kural', baslik: 'Koalisyon',
      hikaye: 'Veli seçim için balon topladı. Müteahhit ile Savcı yan yana görünmek istemiyor.',
      son: 'Koalisyon çay molasında dağıldı.',
      kosul: [{ tip: 'kus', a: 'ikizci', b: 'supheci' }, { tip: 'kus', a: 'yuvarlak', b: 'ikizci' }],
      bas: ['Veli', 34, 'balon', 'topladı'], cozum: ['aynaci', 'supheci', 'ogretmen', 'kararsiz', 'yuvarlak', 'unutkan', 'ikizci'] },
    { id: 'gazeteci', sinif: 'cokzor', tur: 'kayip', baslik: 'Şehirden Gelen Gazeteci',
      hikaye: 'Elif gazetecinin sorularını muhtardan sakladı. Fotoğrafta yalnızca iki kişi net çıkmış.',
      son: 'Manşet: "Kasabada her şey normal."',
      bas: ['Elif', 30, 'soru', 'sakladı'], cozum: ['abartan', 'dalgin', 'aynaci', 'ogretmen', 'kararsiz', 'comert', 'yuvarlak'], kayip: [0, 3, 4, 5, 6], fazla: ['kiskanc', 'taklitci'] },
    { id: 'hazine', sinif: 'cokzor', baslik: 'Define Haritası',
      hikaye: 'Selin muhtarlığın bodrumunda elmas buldu. Kasabada kazma kürek satışı patladı.',
      son: 'Harita eski bir su tesisatı planıymış.',
      bas: ['Selin', 24, 'elmas', 'buldu'], cozum: ['sagir', 'dalgin', 'kiskanc', 'ogretmen', 'supheci', 'yarimci', 'inatci'] },
    { id: 'protokol', sinif: 'cokzor', tur: 'kural', baslik: 'Protokol Sırası',
      hikaye: 'Merve törende torba dağıttı. Stajyer Ece ile Fenomen Melis küs, Bakkal Hikmet de Taksici Metin\'den önce konuşmak istiyor.',
      son: 'Protokolde en önde bir kedi oturdu.',
      kosul: [{ tip: 'kus', a: 'aynaci', b: 'kiskanc' }, { tip: 'once', a: 'cimri', b: 'yuvarlak' }],
      bas: ['Merve', 36, 'torba', 'dağıttı'], cozum: ['kiskanc', 'ogretmen', 'aynaci', 'kararsiz', 'cimri', 'yuvarlak', 'ikizci'] },
    { id: 'ters-fisilti', sinif: 'cokzor', tur: 'ters', baslik: 'İlk Fısıltı',
      hikaye: 'Muhtar son cümleyi biliyor. İlk fısıltıyı bulan, gerçek dedikoducuyu da bulur.',
      son: 'İlk fısıldayan meğer senmişsin.',
      bas: ['Zeynep', 36, 'keçi', 'kaybetti'], cozum: ['sagir', 'tersci', 'dalgin', 'ikizci', 'supheci', 'aynaci', 'comert'] },
    { id: 'pil', sinif: 'cokzor', baslik: 'Elektrikler Kesildi',
      hikaye: 'Mert karanlıkta herkese pil dağıttı. Karanlıkta isimler de karışıyor.',
      son: 'Işıklar gelince herkes yanlış evdeydi.',
      bas: ['Mert', 35, 'pil', 'dağıttı'], cozum: ['dalgin', 'ogretmen', 'cimri', 'supheci', 'unutkan', 'comert', 'taklitci'] },
    { id: 'sandalye', sinif: 'cokzor', baslik: 'Muhtar Adayları',
      hikaye: 'Cengiz seçim afişinde kuzu gösterdi. Kasabada seçmenden çok aday var.',
      son: 'Seçimi afişteki kuzu kazandı.',
      bas: ['Cengiz', 19, 'kuzu', 'gösterdi'], cozum: ['cimri', 'yarimci', 'comert', 'taklitci', 'yuvarlak', 'inatci', 'supheci'] },
    { id: 'ari', sinif: 'cokzor', baslik: 'Muhtarın Balı',
      hikaye: 'Burak muhtarlığa arı aldı. Bal hesabını herkes farklı yapıyor.',
      son: 'Muhtar bir hafta eldivenle gezdi.',
      bas: ['Burak', 28, 'arı', 'aldı'], cozum: ['sagir', 'dalgin', 'ogretmen', 'supheci', 'ikizci', 'taklitci', 'inatci'] },
    { id: 'sir', sinif: 'cokzor', tur: 'kayip', baslik: 'Muhtarın Sırrı',
      hikaye: 'Veli yıllardır muhtarın sırlarını sakladı. Bu gece sır beş meçhul kişiden geçecek.',
      son: 'Asıl sır: Muhtar da dedikoducuymuş.',
      bas: ['Veli', 26, 'sır', 'sakladı'], cozum: ['kiskanc', 'ogretmen', 'comert', 'kararsiz', 'abartan', 'aynaci', 'ikizci'], kayip: [0, 1, 3, 5, 6], fazla: ['yarimci', 'supheci'] },
    { id: 'kopru', sinif: 'cokzor', baslik: 'Köprü Açılışı',
      hikaye: 'Zeki köprü açılacak diye beklerken yanlışlıkla salon açtı. Kurdele iki kere kesildi.',
      son: 'Köprünün altında dere yokmuş.',
      bas: ['Zeki', 18, 'salon', 'açtı'], cozum: ['aynaci', 'taklitci', 'kiskanc', 'ogretmen', 'yuvarlak', 'inatci', 'supheci'] },
    { id: 'sandik', sinif: 'cokzor', baslik: 'Seçim Kutuları',
      hikaye: 'Ali seçim gecesi muhtarlıkta kutu sakladı. Sonuçlar kulaktan kulağa sayılıyor.',
      son: 'Yeniden sayımda bir kuzu üç oy aldı.',
      bas: ['Ali', 31, 'kutu', 'sakladı'], cozum: ['sagir', 'hayalci', 'ogretmen', 'kiskanc', 'unutkan', 'cimri', 'inatci'] },
    { id: 'muhur', sinif: 'cokzor', baslik: 'Kayıp Mühür',
      hikaye: 'Buket kayıp mührü ararken muhtarlıktaki kutuları boşalttı. Savcı Türkan herkesi tek tek dinliyor.',
      son: 'Mühür muhtarın cebindeymiş.',
      bas: ['Buket', 33, 'kutu', 'boşalttı'], cozum: ['supheci', 'ogretmen', 'kararsiz', 'yuvarlak', 'dalgin', 'ikizci', 'taklitci'] },
    { id: 'ters-tutanak', sinif: 'cokzor', tur: 'ters', baslik: 'Silinen Tutanak',
      hikaye: 'Tutanağın yalnızca son satırı kalmış. İlk satırda ne yazıyordu?',
      son: 'İlk satırda tarih yazıyormuş, o da yanlış.',
      bas: ['Selim', 5, 'elma', 'kaybetti'], cozum: ['comert', 'ikizci', 'sagir', 'dalgin', 'tersci', 'aynaci', 'kararsiz'] },
    { id: 'asfalt', sinif: 'cokzor', baslik: 'Asfalt Sözü',
      hikaye: 'Latif asfalt mitinginde balon sattı. Müteahhit Erol yolu da iki katlı düşünüyor.',
      son: 'Yol yapıldı, çukur yeni yerine taşındı.',
      bas: ['Latif', 21, 'balon', 'sattı'], cozum: ['sagir', 'supheci', 'ogretmen', 'ikizci', 'taklitci', 'inatci', 'kiskanc'] },
    { id: 'ejderha', sinif: 'cokzor', baslik: 'Kaçak Hayvanlar',
      hikaye: 'Zeynep hayvanat bahçesinden ayı kaçırdı. Muhtar resmî açıklama hazırlıyor.',
      son: 'Resmî açıklama: "Ejderha yoktur."',
      bas: ['Zeynep', 22, 'ayı', 'kaçırdı'], cozum: ['kiskanc', 'ogretmen', 'sagir', 'hayalci', 'comert', 'taklitci', 'inatci'] },
    { id: 'heykel', sinif: 'cokzor', baslik: 'Meydandaki Heykel',
      hikaye: 'Canan meydana heykel alacaktı, fil aldı. Davulcu Bayram siparişi telefonda dinlemiş.',
      son: 'Heykelin kime benzediği hâlâ sorulmuyor.',
      bas: ['Canan', 21, 'fil', 'aldı'], cozum: ['sagir', 'ogretmen', 'supheci', 'kararsiz', 'aynaci', 'yuvarlak', 'unutkan'] },
    { id: 'salon', sinif: 'cokzor', baslik: 'Gizli Salonlar',
      hikaye: 'Deniz eski muhtarlık binasında gizli salonlar buldu. Kasaba ayakta!',
      son: 'Salonlardan birinden eski muhtar çıktı.',
      bas: ['Deniz', 28, 'salon', 'buldu'], cozum: ['dalgin', 'cimri', 'ogretmen', 'kararsiz', 'unutkan', 'ikizci', 'taklitci'] },
    { id: 'yangin', sinif: 'cokzor', tur: 'kayip', baslik: 'Duman Var!',
      hikaye: 'Can muhtarlığın önünde kibrit yaktı. Dumandan sıradaki beş kişi görünmüyor.',
      son: 'Can sadece mangal yakmak istemişti.',
      bas: ['Can', 38, 'kibrit', 'yaktı'], cozum: ['cimri', 'aynaci', 'inatci', 'yuvarlak', 'dalgin', 'yarimci', 'taklitci'], kayip: [0, 1, 2, 5, 6], fazla: ['ogretmen', 'supheci'] },
    { id: 'bando', sinif: 'cokzor', tur: 'fazla', baslik: 'Belediye Bandosu',
      hikaye: 'Burak bando için saz topladı. Provaya kimin geleceği belli değil.',
      son: 'Bando tek şarkı biliyor, o da yarım.',
      bas: ['Burak', 17, 'saz', 'topladı'], cozum: ['yarimci', 'abartan', 'cimri', 'taklitci', 'inatci', 'kiskanc', 'tersci'], fazla: ['unutkan'] },
    { id: 'sayac', sinif: 'cokzor', tur: 'fazla', baslik: 'Su Sayacı',
      hikaye: 'Neşe karanlık sayaç odasında kibrit topladı. Sayaç bir ileri, laf iki geri gidiyor.',
      son: 'Sayacın kırk yıldır bozuk olduğu anlaşıldı.',
      bas: ['Neşe', 10, 'kibrit', 'topladı'], cozum: ['comert', 'cimri', 'ikizci', 'taklitci', 'supheci', 'yuvarlak', 'sagir'], fazla: ['dalgin'] },
    { id: 'meclis', sinif: 'cokzor', tur: 'fazla', baslik: 'Sekizinci Koltuk',
      hikaye: 'Selin toplantıdan önce elma sakladı. Sekiz üye var, yedi koltuk.',
      son: 'Sekizinci üye kendine yeni bir parti kurdu.',
      bas: ['Selin', 27, 'elma', 'sakladı'], cozum: ['kiskanc', 'ogretmen', 'abartan', 'comert', 'kararsiz', 'sagir', 'yuvarlak'], fazla: ['ikizci'] },
    { id: 'arsiv', sinif: 'cokzor', tur: 'fazla', baslik: 'Tozlu Arşiv',
      hikaye: 'Ali arşivde torba buldu. Sekiz memur var, kapıdan yedisi sığıyor.',
      son: 'Torbadan geçen yılın torbası çıktı.',
      bas: ['Ali', 19, 'torba', 'buldu'], cozum: ['cimri', 'ikizci', 'taklitci', 'dalgin', 'ogretmen', 'aynaci', 'tersci'], fazla: ['unutkan'] },
    { id: 'son-dedikodu', sinif: 'cokzor', tur: 'fazla', baslik: 'Son Dedikodu',
      hikaye: 'Her şey bir kediyle başlamıştı. Sekiz kişi son sözü istiyor, yalnızca yedisi konuşacak.',
      son: 'Kedi hepsini dinledi, tek kelime etmedi.',
      bas: ['Veli', 20, 'kedi', 'buldu'], cozum: ['dalgin', 'cimri', 'taklitci', 'ikizci', 'kiskanc', 'aynaci', 'kararsiz'], fazla: ['unutkan'] },
  ];

  const cumle = ([kim, sayi, nesne, fiil]) => ({ kim, sayi, nesne, fiil });
  const yazi = c => `${c.kim} ${c.sayi} ${c.nesne} ${c.fiil}`;
  const esit = (a, b) => yazi(a) === yazi(b);

  // Kolay bölümlerde oyuncu dizerken lafın o anki halini görür. Sıralı ilk kişilerden geçirir,
  // son kişinin ne yapacağını söylemez: sonucu bulmak yine oyuncuya kalsın.
  const araSonucVar = b => b.sinif?.id === 'kolay' && b.tur !== 'ters';
  function araSonuc(b, sira) {
    const bos = sira.indexOf(null);
    return fisilda(b.bas, sira.slice(0, Math.min(bos < 0 ? b.yer : bos, b.yer - 1)));
  }

  // Cümleyi sıradaki herkesten geçir; her adımı döndür.
  function fisilda(bas, sira) {
    const adimlar = [bas];
    sira.forEach((k, i) => adimlar.push(KARAKTERLER[k].bozar(adimlar[i], { ilk: bas, once: adimlar[i - 1], dahaOnce: adimlar[i - 2], onceki: sira[i - 1] })));
    return adimlar;
  }

  // ---------- Bölüm türleri ----------
  // sira : herkesi doğru sıraya diz
  // fazla: yerden çok kişi var, fazla olanı dışarıda bırak
  // kural: sıra ayrıca `kosul`a uymalı
  // kayip: bazı yerler belli, `kayip` listesindeki yerlere kimin geleceğini adaylardan bul
  // ters : sıra ve sonuç belli, ilk cümleyi bul
  const TURLER = {
    sira: { ad: '', kisa: '', aciklama: '' },
    fazla: { ad: 'Fazladan kişi', kisa: '+1', aciklama: 'Yerden çok kişi var.' },
    kural: { ad: 'Kurallı', kisa: 'kural', aciklama: '' },
    kayip: { ad: 'Kayıp kişiler', kisa: 'kayıp', aciklama: 'Sıranın bir kısmı belli. Boş yerlere kimlerin geleceğini bul.' },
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
  // Sınıf ilerledikçe daha çok sayı arasından seçilir.
  const TERS_SAYI = { orta: 7, zor: 11, cokzor: 11 };
  function secenekler(bas, cozum, sinif) {
    const var_ = (...x) => x.some(k => cozum.includes(k));
    const s = bas.sayi;
    const son = x => fisilda({ ...bas, sayi: x }, cozum).at(-1).sayi;
    const sayilar = [s + 1, s - 1, s * 2, tersOku(s), s + 2, s - 2, s + 10, s + 3, s + 5, s + 7,
      ...(TERS_SAYI[sinif] ? [s - 3, s + 4, s * 2 + 1, s + 20, s + 6, s - 5, s + 9, s + 11, s - 4, s + 8, s + 15, s + 30] : [])]
      .filter((x, i, d) => x > 0 && x !== s && d.indexOf(x) === i && son(x) !== son(s)).slice(0, TERS_SAYI[sinif] || 4);
    return {
      kim: var_('dalgin', 'kiskanc') ? [bas.kim, ADLAR[bas.kim]].sort() : [bas.kim],
      sayi: [s, ...sayilar].sort((a, b) => a - b),
      nesne: var_('sagir', 'hayalci') ? [bas.nesne, BENZER[bas.nesne]].sort() : [bas.nesne],
      fiil: var_('tersci', 'kararsiz', 'supheci', 'inatci') ? [bas.fiil, ZIT[bas.fiil]].sort() : [bas.fiil],
    };
  }

  // Listedeki kısa etiket ve oyundaki açıklama; fazla kişi sayısı bölüme göre değişir.
  const turEtiketi = ({ tur = 'sira', fazla }) => (tur === 'fazla' ? `+${fazla.length}` : TURLER[tur].kisa);
  const turAciklamasi = ({ tur = 'sira', fazla }) => (tur === 'fazla'
    ? `${TURLER.fazla.aciklama} ${fazla.length === 1 ? 'Birini' : `${fazla.length} kişiyi`} dışarıda bırak.` : TURLER[tur].aciklama);

  // Adayları, yeri belli kişilerin arasındaki boşluklara sırayla koyar.
  const yerlestir = (sabit, adaylar) => { let i = 0; return sabit ? sabit.map(k => k || adaylar[i++]) : adaylar; };

  // Ham bölüm tanımından oynanabilir bölüm kurar.
  function kur(ham) {
    const tur = ham.tur || 'sira';
    const bas = cumle(ham.bas);
    // Yeri baştan belli olanlar (yalnızca kayıp kişi bölümünde); boş yer null.
    const sabit = tur === 'kayip' ? ham.cozum.map((k, s) => (ham.kayip.includes(s) ? null : k)) : null;
    // Karakterleri karıştırılmış (ama sabit) sırada ver; tersine bölümde sıra zaten belli.
    let kisiler = tur === 'ters' ? ham.cozum.slice()
      : [...ham.cozum.filter((_, s) => !sabit?.[s]), ...(ham.fazla || [])].sort().reverse();
    const hedef = fisilda(bas, ham.cozum).at(-1), yer = ham.cozum.length;
    // Listeye yukarıdan aşağı ya da aşağıdan yukarı sırayla basan kazanmasın.
    const duzBasilir = l => [l, l.slice().reverse()].some(x => esit(fisilda(bas, yerlestir(sabit, x).slice(0, yer)).at(-1), hedef));
    if (tur !== 'ters') for (let i = 1; i < kisiler.length && duzBasilir(kisiler); i++) kisiler = [...kisiler.slice(1), kisiler[0]];
    // Yeri belli olanlar adaylardan sonra gelir.
    const aday = kisiler.length;
    if (sabit) kisiler = [...kisiler, ...sabit.filter(Boolean)];
    return {
      id: ham.id, tur, bas, aciklama: turAciklamasi(ham), hedef,
      kisiler, aday, sabit, yer, kosullar: [].concat(ham.kosul || []),
      secenek: tur === 'ters' ? secenekler(bas, ham.cozum, ham.sinif) : null,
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
  // Bölümde denenebilecek bütün sıralar; yeri belli kişiler yerinde kalır.
  function* siralar(b) {
    const bos = b.sabit ? b.sabit.filter(k => !k).length : b.yer;
    for (const p of siralamalar(b.kisiler.slice(0, b.aday), bos)) yield yerlestir(b.sabit, p);
  }
  // Rastgele bir (kurallara uyan) denemenin tutma ihtimali, bit olarak: 1 bit → 1/2, 5 bit → 1/32.
  function zorluk(b) {
    let toplam = 0, dogru = 0;
    const say = (bas, sira) => { toplam++; if (esit(fisilda(bas, sira).at(-1), b.hedef)) dogru++; };
    if (b.tur === 'ters') {
      const { kim, sayi, nesne, fiil } = b.secenek;
      for (const k of kim) for (const s of sayi) for (const n of nesne) for (const f of fiil) say(cumle([k, s, n, f]), b.kisiler);
    } else if (b.sabit) {
      for (const p of siralar(b)) say(b.bas, p);
    } else {
      // Ortak başlangıçları bir kez hesapla: günlük bulmaca telefonda da beklemeden gelsin.
      const p = [], kalan = b.kisiler.slice();
      const yuru = (c, once, dahaOnce) => {
        if (p.length === b.yer) {
          if (b.kosullar.some(k => kosulBozuk(k, p, b.yer))) return;
          toplam++;
          if (c.sayi === b.hedef.sayi && esit(c, b.hedef)) dogru++;
          return;
        }
        for (let i = 0; i < kalan.length; i++) {
          const k = kalan[i];
          if (k === null || kalan.indexOf(k) < i) continue; // aynı kişiden iki tane varsa bir kez say
          const sonraki = KARAKTERLER[k].bozar(c, { ilk: b.bas, once, dahaOnce, onceki: p[p.length - 1] });
          kalan[i] = null; p.push(k);
          yuru(sonraki, c, once);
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
    { tur: 'fazla', yer: 4, fazla: 1, bit: [3.5, 6] },
    { tur: 'ters', yer: 5, bit: [4, 9] },
    { tur: 'kural', yer: 5, bit: [3.5, 6] },
    { tur: 'fazla', yer: 5, fazla: 1, bit: [5, 8] },
    { tur: 'kayip', yer: 6, kayip: 4, fazla: 2, bit: [5.5, 8] },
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

  // Yılbaşı gecesi ve yılın ilk günü kendi hikâyeleriyle gelir; hikâye bulmacanın nesnesine göre seçilir.
  const YILBASI = {
    '12-31': {
      baslik: 'Yılbaşı gecesi',
      hikayeler: {
        kutu: 'Geri sayıma az kaldı. Herkes hediye kutularını konuşuyor, kimse saate bakmıyor.',
        balon: 'Meydan yılbaşı için süsleniyor. Balon meselesi gece yarısını bekleyemedi.',
        tavuk: 'Yılbaşı sofraları kuruldu. Tavuk lafı bir evden ötekine çoktan sıçradı.',
        kek: 'Yılbaşı kekinin kokusundan önce lafı yayıldı.',
        torba: 'Tombala başlayacaktı, torba lafı çıkınca herkes kartını bıraktı.',
      },
      sonlar: ['Muhtar geri sayıma ondan değil yediden başladı.', 'Saat on iki oldu, konuşmaktan kimse fark etmedi.', 'Bütün kasaba yeni yıla aynı lafla girdi.'],
    },
    '01-01': {
      baslik: 'Yılın ilk dedikodusu',
      hikayeler: {
        kutu: 'Yeni yılın ilk sabahı. Hediye kutuları açıldı, ağızlar kapanmadı.',
        davul: 'Gece yarısı çalan davul hâlâ konuşuluyor. Yılın ilk lafı da ondan çıktı.',
        çorba: 'Yılın ilk sabahı herkes çorba içmeye indi. Laf da kâseyle geldi.',
        elma: 'Muhtar yeni yılda dedikoduyu yasakladı. Yasak, elma lafı çıkana kadar sürdü.',
        simit: 'Yılın ilk simitleri tezgâha çıkmadan haberi çıktı.',
      },
      sonlar: ['Yılın ilk yalanlaması öğleden sonra geldi.', 'Herkes "bu yıl dedikodu yok" dedi. Akşama kadar dayandılar.', 'Muhtar yeni takvimi ters astı, ilanı yine de okudu.'],
    },
  };
  // Ana ekrana kar yağan günler: 25 Aralık - 2 Ocak
  const karVar = kod => kod.slice(5) >= '12-25' || kod.slice(5) <= '01-02';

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
    const ozel = YILBASI[kod.slice(5)];
    if (ozel) Object.assign(ortak, { baslik: ozel.baslik, son: sec(ozel.sonlar) });
    const konular = ozel ? GUNLUK_KONULAR.filter(([n]) => ozel.hikayeler[n]) : GUNLUK_KONULAR;
    let yedek = null, yedekBit = -1;
    for (let deneme = 0; deneme < 400; deneme++) {
      const [nesne, fiiller] = sec(konular);
      const bas = [sec(adlar), 2 + Math.floor(r() * 28), nesne, sec(fiiller)];
      const uygun = Object.keys(KARAKTERLER).filter(k => k !== 'hayalci' || (BUYUK[nesne] && BUYUK[BENZER[nesne]]));
      const secilen = karistir(uygun).slice(0, gun.yer + (gun.fazla || 0));
      const ham = { ...ortak, bas, cozum: secilen.slice(0, gun.yer), fazla: secilen.slice(gun.yer) };
      if (ozel) ham.hikaye = ozel.hikayeler[nesne];
      if (gun.kayip) ham.kayip = karistir(ham.cozum.map((_, s) => s)).slice(0, gun.kayip);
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

  // ---------- Arkadaşına meydan okuma ----------
  // Oyuncunun kurduğu bulmaca kısa bir koda sığar, sunucu gerekmez.
  // Bu listelerin sırası koda yazılır: yalnızca SONUNA ekle, yoksa gönderilmiş kodlar bozulur.
  const KOD_ADLAR = ['Ali', 'Veli', 'Ayşe', 'Neşe', 'Can', 'Canan', 'Selin', 'Selim', 'Deniz', 'Cengiz', 'Mert', 'Merve',
    'Burak', 'Buket', 'Elif', 'Latif', 'Zeynep', 'Zeki'];
  const KOD_NESNELER = ['kedi', 'keçi', 'kaz', 'koyun', 'ayı', 'kuzu', 'tavuk', 'simit', 'pide', 'çorba', 'kek',
    'davul', 'bavul', 'elma', 'elmas', 'kutu', 'torba', 'balon'];
  const KOD_FIILLER = ['buldu', 'kaybetti', 'yakaladı', 'kaçırdı', 'pişirdi', 'yaktı', 'dağıttı', 'sattı', 'aldı', 'sakladı'];
  const KOD_KISILER = ['abartan', 'cimri', 'comert', 'ikizci', 'yarimci', 'aynaci', 'unutkan', 'yuvarlak', 'tersci',
    'kararsiz', 'supheci', 'sagir', 'hayalci', 'kiskanc', 'dalgin', 'ogretmen', 'inatci', 'taklitci'];
  const KOD_HARF = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'; // karışan 0-O ve 1-I yok
  const MEYDAN_KISI = [3, 7], MEYDAN_SAYI = 99;
  const meydanFiiller = nesne => GUNLUK_KONULAR.find(([n]) => n === nesne)?.[1];
  const meydanKisiler = nesne => KOD_KISILER.filter(k => k !== 'hayalci' || (BUYUK[nesne] && BUYUK[BENZER[nesne]]));

  // Kurulan bulmacayı denetler: { b, bit } ya da oyuncuya söylenecek { hata }.
  function meydanKur({ bas, cozum }) {
    const [enAz, enCok] = MEYDAN_KISI;
    if (cozum.length < enAz) return { hata: `En az ${enAz} kişi seç.` };
    if (cozum.length > enCok) return { hata: `En fazla ${enCok} kişi olabilir.` };
    const adimlar = fisilda(cumle(bas), cozum);
    if (adimlar.some(c => c.sayi < 1)) return { hata: 'Sayı yolda sıfıra düşüyor. Sırayı ya da sayıyı değiştir.' };
    if (adimlar.some(c => c.sayi > 9999)) return { hata: 'Sayı yolda çok büyüyor. Sırayı ya da sayıyı değiştir.' };
    if (esit(adimlar[0], adimlar.at(-1))) return { hata: 'Laf hiç değişmeden dönüyor. Sırayı değiştir.' };
    const b = kur({
      bas, cozum, baslik: 'Arkadaşının bulmacası', son: 'Arkadaşın bunu duyunca daha zorunu kuracak.',
      hikaye: 'Bu dedikoduyu bir arkadaşın çıkardı. Kimler hangi sırayla duydu?',
    });
    const z = zorluk(b);
    if (z.dogru === z.toplam) return { hata: 'Hangi sırayla dizilse aynı sonuç çıkıyor. Başka kişiler dene.' };
    b.id = meydanKod({ bas, cozum });
    b.meydan = true;
    return { b, bit: z.bit };
  }
  const meydanZorluk = bit => (bit < 4.5 ? 'Kolay' : bit < 7 ? 'Orta' : bit < 9 ? 'Zor' : 'Çok zor');

  const kodOzeti = d => Math.floor(rastgele(`meydan ${d.join()}`)() * 1024);
  // Kod: 2 harf sağlama, 5 harf cümle ve kişi sayısı, kişi başına 1 harf.
  // Sağlamadan üretilen diziyle karıştırılır ki koda bakan sırayı okuyamasın.
  function karistirKod(d, ozet) {
    const r = rastgele(`dedikodu kod ${ozet}`);
    return d.map(x => x ^ Math.floor(r() * 32));
  }
  function meydanKod({ bas: [kim, sayi, nesne, fiil], cozum }) {
    const d = [KOD_ADLAR.indexOf(kim), KOD_NESNELER.indexOf(nesne), KOD_FIILLER.indexOf(fiil), sayi & 31, (sayi >> 5) | (cozum.length - 1) << 2,
      ...cozum.map(k => KOD_KISILER.indexOf(k))];
    const ozet = kodOzeti(d);
    return [ozet >> 5, ozet & 31, ...karistirKod(d, ozet)].map(x => KOD_HARF[x]).join('').match(/.{1,4}/g).join('-');
  }
  // Koddaki cümleyi ve sırayı verir; kod bozuksa null.
  function kodCoz(kod) {
    const x = [...kod.replace(/[\s-]/g, '')].map(h => KOD_HARF.indexOf(h));
    if (x.includes(-1) || x.length < 7 + MEYDAN_KISI[0] || x.length > 7 + MEYDAN_KISI[1]) return null;
    const ozet = x[0] << 5 | x[1], d = karistirKod(x.slice(2), ozet);
    if (kodOzeti(d) !== ozet) return null;
    const [kim, nesne, fiil, az, cok, ...kisiler] = d;
    const n = KOD_NESNELER[nesne], sayi = az | (cok & 3) << 5, cozum = kisiler.map(k => KOD_KISILER[k]);
    if (!KOD_ADLAR[kim] || !n || !meydanFiiller(n).includes(KOD_FIILLER[fiil]) || sayi < 1 || sayi > MEYDAN_SAYI) return null;
    if ((cok >> 2) + 1 !== cozum.length || new Set(cozum).size !== cozum.length || cozum.some(k => !meydanKisiler(n).includes(k))) return null;
    return { bas: [KOD_ADLAR[kim], sayi, n, KOD_FIILLER[fiil]], cozum };
  }
  // Kodu ya da kodun geçtiği bütün mesajı kabul eder; bulamazsa null.
  function meydanAc(metin) {
    const duz = metin.toUpperCase();
    const adaylar = duz.match(/[2-9A-HJ-NP-Z]{4}(?:-[2-9A-HJ-NP-Z]{1,4}){2,3}/g) || [];
    for (const m of [...adaylar, duz]) {
      const ham = kodCoz(m), sonuc = ham && meydanKur(ham);
      if (sonuc?.b) return sonuc;
    }
    return null;
  }
  const meydanMetni = (b, bit) => ['Dedikodu · Sana meydan okuyorum!', '', `Fısıldanan: "${yazi(b.bas)}"`, `Muhtarın duyduğu: "${yazi(b.hedef)}"`,
    `Arada ${b.yer} kişi var. Kimler, hangi sırayla? (${meydanZorluk(bit)})`, '', `Kod: ${b.id}`,
    `Dokun, hemen oyna: ${meydanBaglantisi(b)}`, '', 'Uygulamada açmak için bu mesajı kopyala, "Meydan oku"ya yapıştır.'].join('\n');
  // Kod adresin # kısmında: siteye gönderilmez, yalnızca oyun okur.
  const SITE = 'https://gulnur20.github.io/gossip/';
  const meydanBaglantisi = b => `${SITE}#kod=${b.id}`;
  const APK = 'https://github.com/Gulnur20/gossip/raw/main/indir/Dedikodu.apk';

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
  // Çözülmüş bölümler ve açık sınıftaki ilk ACIK_BOLUM çözülmemiş bölüm oynanabilir: takılan atlayıp devam etsin.
  const ACIK_BOLUM = 3;
  function bolumAcik(i, yildiz) {
    const b = BOLUMLER[i];
    if (!b) return false;
    if (yildiz[b.id]) return true;
    return sinifAcik(b.sinif, yildiz)
      && sinifBolumleri(b.sinif).filter(j => !yildiz[BOLUMLER[j].id]).slice(0, ACIK_BOLUM).includes(i);
  }

  // ---------- Kasabalının tepkisi ----------
  // Yanlış ilana, cümlenin yanlış çıkan yerine göre tepki verirler. s: ilan edilen, h: hedef.
  // "kedi" → "kedi mi", "davul" → "davul mu"
  function soru(kelime) {
    const unlu = kelime.toLocaleLowerCase('tr').match(/[aıoueiöü](?=[^aıoueiöü]*$)/)?.[0];
    return `${kelime} ${'aı'.includes(unlu) ? 'mı' : 'ou'.includes(unlu) ? 'mu' : 'öü'.includes(unlu) ? 'mü' : 'mi'}`;
  }
  const buyukHarf = x => x[0].toLocaleUpperCase('tr') + x.slice(1);
  const TEPKILER = {
    sifir: [
      ['cimri', s => `Hiç ${s.nesne} yok. Tartı da öyle gösteriyor.`],
      ['unutkan', s => `Sıfır ${s.nesne}. Biz niye toplandık evladım?`],
      ['comert', s => `Hiç ${s.nesne} olmaz öyle şey, ben evden getiririm.`],
    ],
    cok: [
      ['cimri', s => `${s.sayi} ${soru(s.nesne)}? Veresiye defterinde o kadar yer yok.`],
      ['abartan', s => `${s.sayi} ${s.nesne}! Bunu ben bile uyduramazdım.`],
      ['ikizci', s => `${s.sayi} ${s.nesne} için bir kat çıkmak lazım. Ruhsatı sonra düşünürüz.`],
      ['yuvarlak', s => `${s.sayi} ${s.nesne} taksiye sığmaz, iki sefer yazarım.`],
      ['ogretmen', s => `Tahtaya ${s.sayi} yazan kimse ayağa kalksın.`],
    ],
    az: [
      ['abartan', s => `${s.sayi} ne ki? Benim gördüğüm bunun on katıydı.`],
      ['cimri', s => `${s.sayi} ${s.nesne} iyi, iyi. Fazlası israf.`],
      ['comert', s => `Topu topu ${s.sayi} ${soru(s.nesne)}? Ayol misafire ayıp olur.`],
      ['yarimci', s => `${s.sayi} ${s.nesne} az ama pazarlığa oradan başlarız.`],
      ['unutkan', () => 'Daha fazlaydı sanki. Yoksa o geçen yıl mıydı?'],
    ],
    melis: [['kiskanc', () => 'Evet arkadaşlar, o bendim. Yorumlara kalp bırakın.']],
    kim: [
      ['dalgin', (s, h) => `${h.kim}, ${s.kim}… Zarfta ikisi de aynı duruyor.`],
      ['kiskanc', s => `${s.kim} kim ya? Beni takip bile etmiyor.`],
      ['supheci', s => `${s.kim} için tutanak hazırlıyorum, kimse kasabadan ayrılmasın.`],
      ['inatci', s => `${s.kim} bu apartmanda oturmuyor. Otursa bilirdim.`],
    ],
    nesne: [
      ['sagir', s => `${buyukHarf(s.nesne)} dedi işte, gayet net duydum!`],
      ['hayalci', s => `${buyukHarf(s.nesne)}… Bu bölgede çok değerlenir.`],
      ['aynaci', s => `Ben de ${s.nesne} yazmışım ama kâğıt tersti.`],
      ['taklitci', s => `Ustam ${s.nesne} dedi, ben de ${s.nesne} dedim.`],
    ],
    fiil: [
      ['tersci', s => `"${buyukHarf(s.fiil)}" ne ya, tam tersi işte.`],
      ['kararsiz', (s, h) => `${buyukHarf(soru(s.fiil))}, ${soru(h.fiil)}… Hanıma bir sorayım.`],
      ['supheci', s => `"${buyukHarf(s.fiil)}" diyorsunuz. Tanığınız var mı?`],
      ['inatci', s => `"${buyukHarf(s.fiil)}" diyorlarsa kesin öyle olmamıştır.`],
      ['ogretmen', (s, h) => `Herkes elli kere "${h.fiil}" yazsın, yarın bakacağım.`],
    ],
  };
  // En çok iki kişi konuşur. Yalnızca oyuncunun tanıdıkları; her denemede sıradaki söz gelir.
  function tepkiler(b, s, deneme, tanidik) {
    const h = b.hedef, konular = [];
    if (s.kim !== h.kim) konular.push(s.kim === 'Melis' && (tanidik.includes('kiskanc') || b.kisiler.includes('kiskanc')) ? 'melis' : 'kim');
    if (s.nesne !== h.nesne) konular.push('nesne');
    if (s.fiil !== h.fiil) konular.push('fiil');
    if (s.sayi !== h.sayi) konular.push(!s.sayi ? 'sifir' : s.sayi > h.sayi ? 'cok' : 'az');
    const cikan = [];
    for (let i = 0; i < konular.length && cikan.length < 2; i++) {
      const uygun = TEPKILER[konular[(i + deneme) % konular.length]]
        .filter(([k]) => (tanidik.includes(k) || b.kisiler.includes(k)) && !cikan.some(x => x.k === k));
      if (uygun.length) { const [k, soz] = uygun[deneme % uygun.length]; cikan.push({ k, soz: soz(s, h) }); }
    }
    return cikan;
  }

  // 83 → "1 dakika 23 saniye"
  function sureYazi(sn) {
    const dk = Math.floor(sn / 60), kalan = sn % 60;
    return [dk && `${dk} dakika`, (kalan || !dk) && `${kalan} saniye`].filter(Boolean).join(' ');
  }

  // Paylaşılacak yazı. Çözümü ele vermez: kazanınca sıra, tersine bölümde ilk cümle yazılmaz.
  // adimlar: [{ ad, c }], ilki fısıldanan cümle.
  function paylasimMetni(b, baslik, { adimlar, kazandi, yildiz, deneme, yardim, sure, tepki = [] }) {
    const son = `"${yazi(adimlar.at(-1).c)}"`;
    const ust = `Dedikodu · ${baslik}`;
    if (!kazandi) {
      return [ust, '', `Kasabaya "${yazi(b.hedef)}" diye yayılacaktı.`, 'Bakın ne oldu:', '',
        ...adimlar.map(x => `${x.ad}: ${yazi(x.c)}`), '', `Muhtar ${son} diye ilan etti.`,
        ...tepki.map(({ k, soz }) => `${KARAKTERLER[k].ad}: "${soz}"`)].join('\n');
    }
    const nasil = `${deneme} denemede${yardim ? `, ${yardim} ipucuyla` : ''}${sure ? `, ${sureYazi(sure)} içinde` : ''} çözdüm`;
    return [`${ust} ${'★'.repeat(yildiz)}${'☆'.repeat(3 - yildiz)}`, '',
      ...(b.tur === 'ters'
        ? [`Muhtar ${son} diye ilan etti.`, 'İlk fısıldanan neydi?']
        : [`Fısıldanan: "${yazi(b.bas)}"`, `Muhtarın duyduğu: ${son}`, `Arada ${b.yer} kişi vardı.`]),
      '', `${nasil}. Sen de dene!`, b.meydan ? meydanBaglantisi(b) : SITE].join('\n');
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

  // ---------- İlerlemeyi taşıma ----------
  // Yıldızlar, en iyi süreler ve günlük seri tek bir bağlantıya sığar. Bölümler sırayla değil kimliğinin özetiyle
  // yazılır: bölüm sırası değişse de, iki cihazdaki sürüm farklı olsa da yıldız doğru bölüme gider.
  // Biçim: "1" + bölüm sayısı + bölümler + (ilk gün + günler) + sağlama + "S". Sondaki harf bağlantının kesilmediğini gösterir.
  const T64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  const yaz64 = (n, hane) => Array.from({ length: hane }, (_, i) => T64[Math.floor(n / 64 ** (hane - 1 - i)) % 64]).join('');
  const oku64 = s => [...s].reduce((n, h) => n * 64 + T64.indexOf(h), 0);
  const ozet64 = (s, hane) => {
    let h = 0x811c9dc5;
    for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 0x01000193) >>> 0;
    return yaz64((h ^ (h >>> 15)) >>> 0, hane);
  };
  const bolumOzeti = id => ozet64(id, 3);
  const GUN_MS = 864e5, ILK_GUN = Date.UTC(2026, 0, 1) / GUN_MS;
  const gunNo = kod => { const [y, a, g] = kod.split('-').map(Number); return Date.UTC(y, a - 1, g) / GUN_MS - ILK_GUN; };
  const noGun = no => new Date((no + ILK_GUN) * GUN_MS).toISOString().slice(0, 10);

  function kayitKodla(kayit, bugun) {
    const bolumler = BOLUMLER.filter(x => kayit.yildiz[x.id]).map(({ id }) =>
      bolumOzeti(id) + yaz64(Math.min(3, kayit.yildiz[id]) * 65536 + Math.min(65535, Math.floor(kayit.sure?.[id] || 0)), 3));
    let govde = `1${yaz64(bolumler.length, 2)}${bolumler.join('')}`;
    // Saati yanlış bir telefondan kalan gelecek günler taşınmaz.
    const gunler = Object.entries(kayit.gunluk).filter(([k, y]) => y && /^\d{4}-\d\d-\d\d$/.test(k) && gunNo(k) >= 0 && k <= bugun);
    if (gunler.length) {
      const ilk = Math.min(...gunler.map(([k]) => gunNo(k))), dizi = [];
      for (const [k, y] of gunler) dizi[gunNo(k) - ilk] = Math.min(3, y);
      govde += yaz64(ilk, 3);
      for (let i = 0; i < dizi.length; i += 3) govde += T64[(dizi[i] || 0) * 16 + (dizi[i + 1] || 0) * 4 + (dizi[i + 2] || 0)];
    }
    return `${govde}${ozet64(govde, 4)}S`;
  }
  // Bağlantıyı, bütün mesajı ya da yalnız kodu kabul eder; bozuk ya da boşsa null.
  function kayitCoz(metin) {
    const kod = /#kayit=([\w-]+)/.exec(metin)?.[1] ?? String(metin).trim();
    if (!/^1[\w-]{6,}S$/.test(kod)) return null;
    const govde = kod.slice(0, -5);
    if (ozet64(govde, 4) !== kod.slice(-5, -1)) return null;
    const son = 3 + oku64(govde.slice(1, 3)) * 6, kimlikler = Object.fromEntries(BOLUMLER.map(({ id }) => [bolumOzeti(id), id]));
    const gelen = { yildiz: {}, gunluk: {}, sure: {} };
    for (let i = 3; i < son; i += 6) {
      const id = kimlikler[govde.slice(i, i + 3)], n = oku64(govde.slice(i + 3, i + 6));
      if (!id || n < 65536) continue;
      gelen.yildiz[id] = Math.floor(n / 65536);
      if (n % 65536) gelen.sure[id] = n % 65536;
    }
    const ilk = oku64(govde.slice(son, son + 3));
    [...govde.slice(son + 3)].forEach((h, i) => [16, 4, 1].forEach((b, j) => {
      const y = Math.floor(T64.indexOf(h) / b) % 4;
      if (y) gelen.gunluk[noGun(ilk + i * 3 + j)] = y;
    }));
    return Object.keys(gelen.yildiz).length || Object.keys(gelen.gunluk).length ? gelen : null;
  }
  // Hiçbir şey ezilmez: yüksek yıldız ve kısa süre kalır.
  function kayitBirlestir(kayit, gelen) {
    const sec = (a = {}, b = {}, f) => Object.fromEntries([...new Set([...Object.keys(a), ...Object.keys(b)])].map(k => [k, a[k] && b[k] ? f(a[k], b[k]) : a[k] || b[k]]));
    return { ...kayit, yildiz: sec(kayit.yildiz, gelen.yildiz, Math.max), gunluk: sec(kayit.gunluk, gelen.gunluk, Math.max), sure: sec(kayit.sure, gelen.sure, Math.min) };
  }
  const kayitOzeti = k => {
    const n = Object.keys(k.yildiz).length, g = Object.keys(k.gunluk).length;
    return [n && `${n} bölüm`, g && `${g} günlük bulmaca`].filter(Boolean).join(' ve ');
  };
  const kayitMetni = (kayit, bugun) => [`Dedikodu ilerlemem: ${kayitOzeti(kayit)}`, '', `Tarayıcıda açmak için dokun: ${SITE}#kayit=${kayitKodla(kayit, bugun)}`, '',
    'Uygulamaya taşımak için bu mesajı kopyala, Ayarlar\'daki "İlerlememi taşı"ya yapıştır.'].join('\n');

  const api = {
    KARAKTERLER, SINIFLAR, GEREKEN, BOLUMLER, ZIT, OLUMSUZ, BENZER, BUYUK, ADLAR,
    TURLER, turEtiketi, kuralMetni, fisilda, araSonucVar, araSonuc, tepkiler, soru, ACIK_BOLUM, kur, bolum, yazi, esit, cumle, kosulMetni, kosulBozuk, siralamalar, siralar, yerlestir, zorluk,
    KOD_ADLAR, KOD_NESNELER, KOD_FIILLER, KOD_KISILER, MEYDAN_KISI, MEYDAN_SAYI, meydanFiiller, meydanKisiler, meydanKur, meydanZorluk, kodCoz, meydanAc, meydanMetni, SITE, APK, karVar,
    gunKodu, gunTarihi, oncekiGun, gunluk, seri, hatirlatmalar, defter, sureYazi, paylasimMetni, sinifBolumleri, cozulen, sinifAcik, bolumAcik, kayitYukselt,
    bolumOzeti, kayitKodla, kayitCoz, kayitBirlestir, kayitOzeti, kayitMetni,
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Dedikodu = api;
})(typeof self !== 'undefined' ? self : this);
