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
Arşiv / TestFlight Build 34: henüz yapılmadı.
