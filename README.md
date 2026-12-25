# Dedikodu

Kulaktan kulağa oynanan Türkçe bir bulmaca oyunu. Kasabada bir cümle dolaşır, onu duyan herkes kendi huyuna göre bozar. Amacın, kişileri doğru sıraya dizip Muhtar'ın hedef cümleyi duymasını sağlamak.

Örnek: "Ali 1 kedi buldu" cümlesini önce sayıyı 10 ile çarpan Balıkçı Rıza, sonra 1 eksilten Bakkal Hikmet duyarsa Muhtar'a "Ali 9 kedi buldu" diye ulaşır.

## Oyna

[Tarayıcıda oyna](https://gulnur20.github.io/gossip/): kurulum gerekmez, iPhone ve bilgisayarda da çalışır.

## İndir

[Android için güncel APK'yı indir](https://github.com/Gulnur20/gossip/raw/main/indir/Dedikodu.apk)

Android 8.0 veya üstü gerekir. Telefon ilk kurulumda bilinmeyen kaynaklardan yüklemeye izin vermeni isteyebilir. Yeni sürümü eskisinin üzerine kurarsan ilerlemen silinmez.

## Oyunda neler var

- Kolay, Orta, Zor ve Çok Zor sınıflarında toplam 100 bölüm
- Her biri cümleyi farklı bozan 18 karakter
- Kolay bölümlerde laf, sen kişileri dizdikçe adım adım görünür
- Her gün yeni bir bulmaca: Günün dedikodusu
- Arkadaşına meydan oku: kendi bulmacanı kur, bağlantısını gönder
- Her bölümde 1 ipucu hakkı, 3 yıldız ve en iyi süre kaydı
- Takılınca atlayabilmen için her sınıfta sıradaki 3 bölüm açık
- Sıradaki yüzleri sürükleyerek yer değiştirme
- Yarım bıraktığın bölüm kaldığın gibi bekler
- İlerlemeni bir bağlantıyla başka cihaza taşı
- Yılbaşına özel iki bulmaca
- İnternetsiz oynanır

Bazı bölümlerin ek kuralı vardır:

| Etiket | Anlamı |
|---|---|
| +1, +2 | Yerden çok kişi var, fazla olanları dışarıda bırak |
| kural | Sıra ayrıca bir şarta uymalı |
| kayıp | Sıranın bir kısmı belli, boş yerlere kimlerin geleceğini bul |
| ters | Sonuç belli, ilk cümleyi bul |

## Geliştirme

Oyun düz HTML ve JavaScript ile yazıldı, Android uygulaması Capacitor ile paketleniyor. Denemek için `www/index.html` dosyasını tarayıcıda açmak yeterli.

APK derlemek için Node.js 24 veya üstü, JDK 21 ve Android SDK gerekir.

```
npm install
npm run kontrol      # bütün bölümlerin çözülebildiğini ve zorluk sırasını denetler
npm run apk-deneme   # deneme APK'sı derler
npm run apk          # sürümü artırıp imzalı APK derler, önce "npm run imza" ile anahtar oluşturulmalı
```

- `www/logic.js`: oyun kuralları, karakterler ve bölümler
- `www/index.html`: arayüz
- `www/` klasörü main dalına her pushta denetlenip GitHub Pages'te yayınlanır (`.github/workflows/sayfa.yml`)
- `araclar/`: denetim, yazı tipi ve imza betikleri
