# Build 34 — gönderilen iPhone videosu sonrası tek dokunuşlu Gel Gel

27 Kasım 2026, Europe/Istanbul. Sürüm 0.9.19 (34); yayınlanmış Build 33 üzerine.

## Video kanıtı

Kaynak: `/Users/barisgur/Downloads/WhatsApp Video 2026-11-26 at 23.56.30.mp4`, 2:32,47, 384×848. Orijinal değiştirilmedi. Menü yaklaşık 54. saniyede 0.9.19 · 33 gösteriyor. Yaklaşık 131–147. saniyelerde balonun ara şişme aşamalarında kaldığı, masa kuyruğunun 0 olduğu görülüyor. Videoda ham 409 görünmüyor; bu kayıt 409’un tekrarlandığının kanıtı sayılmadı. Son “bir geçerli dokunuş bir grup” talebiyle önceki üç manuel basış uygulaması çelişiyordu.

Masa teslim sonucu yaklaşık 94–98. saniyelerde 8056→8196 (+140); paket teslimi yaklaşık 110–118. saniyelerde 8196→8231 (+35). Bu iki sonuç videoda görülüyor; otomatik tüm regresyonun gerçek cihazda geçtiği anlamına gelmiyor. Coin mağazası iptal mesajı görülüyor; gerçek satın alma başarılı sayılmadı.

## Düzeltme

- Tek çağrı dokunuşu aynı mevcut balon/pompa görsellerindeki üç pompa vuruşunu otomatik tamamlar. Grup çağrısı bir kez başlar ve şişme sırasında kapıya yürür.
- Devam eden çağrıda hızlı tekrarlar yok sayılır. Grup kuyruğa ulaşınca yer varsa sonraki dokunuş yeni grup çağırır; oturmasını beklemez. Önceki balonun 600 ms sönme zamanlayıcısı yeni çağrıyı iptal edemez.
- Sahne çağrı gönderilmeden terk edilirse bekleyen gönderim başlamaz. Başlamış sunucu işleminin aynı kimlikle kurtarılması, Build 33 kuyruk uzlaştırması ve paket bağımsızlığı korunur.
- Videodaki İngilizce arayüzde Türkçe kalan birleşik coin mağazası bildirimi ve tarif servis düğmesi/uyarısı için tam metin çevirileri eklendi.
- Yeni bitmap yok; oyuncu kayıtları, ekonomi ve backend değişmedi.

## Test

Odak PASS: tek dokunuşla üç vuruş ve bir istek; 20 hızlı tekrar; grup varır varmaz ikinci çağrı; eski sönmenin yeni çağrıyı iptal etmemesi; gönderim öncesi sahne çıkışı; Build 33 hata/aynı-kimlik/kuyruk regresyonları.
PASS: tam npm test, çıkış 0, 206 PASS satırı (/tmp/cafe-build34-tests.log). Son eklenen tam-metinden İngilizce çeviri regresyonu ayrıca node tests/i18n.mjs ile geçti.
PASS: Chrome 375×667, BUILD34_BROWSER_PASS. Üç tek-dokunuş çağrısı, hızlı tekrar, üç dolu masa, iki paket müşteri görseli, kuyruk dolması, yer açılınca yeniden çağrı ve en fazla üç kapı düğmesi doğrulandı. Fiziksel iPhone Build 34: yapılmadı. Yeni fiziksel ekran kaydı üretilmedi.
Arşiv / TestFlight Build 34: aşağıdaki son Release sonucuna bakın.

## Kullanıcının ek tepsi talebi

Kullanıcı servisin manuel kalmasını seçti. Yeni hazırlanan ürün `trayPlaced=false` ile taşınırken tepside çoğaltılmaz; Melo tepsi noktasına ulaştıktan sonra işaretlenir ve kaydedilir. Aynı masanın tepsisi 0→1→2→3 artar, diğer masa/paket ürünleri karışmaz. Son ürün fiziksel olarak bırakılmadan servis hazır sayılmaz. Eski kayıtlardaki işaretsiz hazır ürünler geriye uyumlu kabul edilir; yarım taşınmış ürün tekrar hazırlama ücreti alınmadan makineden tepsiye taşınır. Hazırlıkta seçili masa değişirse çalışma tepsisi korunur; iş bitince seçili masanın tepsisine döner. Servis sadece oyuncunun Servis et düğmesiyle başlar.

PASS: tests/order-tray.mjs; per-order 0→1→2→3, elde/tepside aynı anda kopya yok, eski hazır sipariş uyumluluğu, yarım taşıma kurtarma, başka masayı ayırma, otomatik servis yok, manuel çift dokunmada tek teslim. PASS: tepsi değişikliği sonrası tam npm test çıkış 0, 209 PASS satırı (/tmp/cafe-build34-final-tests.log). Son seçili/çalışılan masa önbelleği düzeltmesi birim testiyle ayrıca doğrulandı; kaynaklar iOS paketi için yeniden oluşturuldu.

Son paket PASS: npm run build çıkış 0. Hazırlama tepsisi Chrome 375×667 üzerinde ORDER_TRAY_BROWSER_PASS: üç farklı tarif 0→1→2→3 birikti; elde taşınan ürün tepside çoğalmadı; tüm hazırlık boyunca served değişmedi; modalı açmak teslim etmedi; manuel hızlı çift dokunma üç ürüne tek +105 coin teslimi verdi. Sentetik hesap, fiziksel iPhone veya canlı ödeme testi değildir.

Kaynak commitleri: a3b91ad (tek dokunuş), 17e3598 (sipariş tepsisi). Xcode Release arşivi ve TestFlight yüklemesi aşağıdaki son Release sonucunda doğrulandı.

Release PASS: 27 Kasım 04:56 Xcode arm64 Release arşivi tamamlandı. Arşiv Info.plist 0.9.19 / CFBundleVersion=34; Web/index.html SHA-256 son oluşturulan paketle eşleşiyor ve son iso-cafe.js kaynağı pakette tam olarak bulunuyor. TestFlight Internal Only yüklemesi 05:00’da başarıyla tamamlandı; Organizer Build Number 34 gösterdi. Apple tester erişimi/mail onayı bekleniyor.
GitHub push BLOCKED: HTTPS oturumu yok (Device not configured); PR/push yapılmış gibi raporlanmadı.

TestFlight erişimi PASS: Apple maili 27 Kasım 2026 05:02:10 İstanbul saatinde alındı: “Cafeverse OOPS Cafe 0.9.19 (34) for iOS is now available to test.” Gmail ID: 1a21abd1da7d0cb1. Fiziksel iPhone Build 34 oynanışı henüz doğrulanmadı.
