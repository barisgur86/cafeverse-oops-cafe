# Build 33 — Gel Gel 409 ve masa kuyruğu uzlaştırması

26 Kasım 2026, Europe/Istanbul. 0.9.19 (33), Build 32 üzerine.

## Kök neden ve kanıt

Canlı veride yalnız okunur, kimlik/adres/anahtar içermeyen sayaç sorgusu: attracted=71, serviceAdmitted=61, sunucuda kayıtlı eski pano admitted=92/packageAdmissions=17, geçmiş paket siparişi=17. Eski sunucu 4+71−(61−17)=31 bekleyen hesaplıyor; eski pano 4+71−(92−17)=0 gösteriyordu. 409’un doğrudan nedeni budur. Ham “Kuyruk occupied” metnindeki occupied, yerelleştiricinin genel “dolu” çevirisinden gelir; gerçek doluluk kanıtı değildir. IMG_4335 bu turda dosya olarak verilmedi; görüntü incelenmiş gibi raporlanmadı.

## Düzeltmeler

- Eski panodaki, daha önce kazanılmış toplam misafirle sınırlandırılmış masa kabul tabanı bir kez uzlaştırılır. Ayrı kalıcı tableAdmitted değeri tutulur; sonraki istemci pano güncellemeleri bu tabanı değiştiremez. Eski sayaç, kullanıcı kaydı, coin ve envanter sıfırlanmaz.
- Sunucu snapshot’ı tableQueue içinde kabul edilmiş/kapıda/yolda/kapasite bilgilerini verir. Paket geçmişi yalnız eski tabanı hesaplama sırasında ayrıştırılır; aktif ve sıradaki paket müşterileri çağrı uygunluğunu engellemez.
- Üç basışlı balon korunur; üçüncü basış bir yeni 3–4 kişilik masa grubu çağırır. Son talebe göre sabit 30 sn bekleme yerine grubun kapıya varması çağrıyı serbest bırakır. Önceki grubun oturması gerekmez.
- 12 kişilik toplam kuyruk bütçesine yoldaki grup dahildir. Otomatik/manuel yarış sunucunun hesap kilidi altında işlenir; yinelenen aynı kimlik tek sonuç verir.
- İptal/başarısız/eski rezervasyonun süre tutması kaldırılır; geçerli grubun bekleme süresi 2,6 sn ile sınırlıdır. Kabul edilmiş misafirler silinmez.
- Çağrı kimliği hesap kapsamında saklanır. Hata/zaman aşımı sonrası /api/me okunur; kabul edilmiş sonuç geri alınır veya aynı istek kimliği tekrar denenir. Ağ hâlâ yoksa animasyondan çıkılır ve Tekrar dene gösterilir. Yeni grup kazandıracak ikinci kimlik üretilmez.
- Çağrı hatasının genel toast’ı bastırılır. TR/EN “Misafirler geliyor… / Guests are coming…”, “Masa kuyruğu dolu / Table queue full”, “Tekrar dene / Retry” kullanılır. Üç ana kapı düğmesi korunur.

## Test durumu

Odak testleri PASS: gerçek 31/0 sayaç ayrışmasının sentetik tekrarı; aktif paket + sıradaki paket kimlikleri; üç çağrı; kuyruk sınırı; eski/iptal rezervasyonu; kayıp yanıt; aynı kimlikle tekrar; TR/EN; PostgreSQL/PGlite yarış ve idempotency. PGlite işlemleri tek bağlantıda sıraya koyar; çok bağlantılı fiziksel yarış testi değildir.

PASS: tam npm test, çıkış 0, 204 PASS satırı; /tmp/cafe-build33-tests.log. Eski görsel fixture kendi panosunu değiştirdiğinde eski sunucu snapshot’ını temizleyecek şekilde düzeltildi. Bir eski testin sabit dört kişi beklentisi 3–4 kişilik gruba uyarlandı. Başarısız koşular PASS sayılmadı.

PASS: Chrome 375×667, BUILD33_BROWSER_PASS: üç masa doluyken aktif ve sıradaki iki paket görseli, üç yeni masa çağrısı, kuyruk doldurma, masa boşaltıp kuyrukta yer açma, düğmenin yeniden etkinleşmesi, en fazla üç kapı düğmesi doğrulandı. Gerçek iPhone’da iki paket müşterisiyle üç çağrı, kuyruk doldurma/boşaltma ve eşzamanlı paket teslimi: BLOCKED / bu oturumda fiziksel telefon kontrolü yok. Yeni cihaz ekran kaydı üretilmedi.

Sunucu PASS: cafe-secure-stage revizyon 29 ACTIVE; yalnız paylaşılan motor güncellendi, diğer uzak dosyalar ve auth korundu. Sunucu sağlık doğrulaması PASS: /health 200, bölge ap-southeast-2; yetkisiz /api/me 401. Xcode arm64 Release arşivi 23:30’da tamamlandı. Arşiv Info.plist 0.9.19 / CFBundleVersion=33; Web/index.html SHA-256 kaynak çıktısıyla eşleşiyor. TestFlight Internal Only yüklemesi 23:36’da başarıyla tamamlandı; Organizer Uploaded / Build Number 33 gösterdi. Apple tester erişimi PASS: 26 Kasım 23:38:06 İstanbul saatinde “Cafeverse OOPS Cafe 0.9.19 (33) for iOS is now available to test” maili ulaştı. Gmail kimliği 1a219946aa16eb4f. Telefonda kurulum veya fiziksel kabul testi yapılmış sayılmaz.

Kaynak commit a281058. GitHub push BLOCKED: HTTPS oturumu yok (Device not configured); PR/push yapılmadı.
