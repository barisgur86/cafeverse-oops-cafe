# Build54 — 3 Aralık 2026

Marketing0.9.19, CFBundleVersion54. Görsel üretimi yok. Build53 oynanış/görsel düzeltmeleri korunur; bu sürüm yazılım kapanış doğrulaması ve üretim kontrolü regresyonunu içerir.

## Kod
- tools/release-preflight.mjs doğrulaması saf/test edilebilir fonksiyona ayrıldı; CLI davranışı korunur. HTTP hata, eksikrevocation/cutover/deletion, güvensizURL ve Production/stage koşulları fail-closed kalır.
- tests/release-closure.mjs npm test'e eklendi. Hiçbir güvenlik kontrolü kaldırılmadı.
- RELEASE_CLOSURE.md tek sabit kapsam/durum kaydı.

## Testler
PASS npm test227, exit0 (/tmp/cafe-build54.log).
PASS native audio /tmp/cafe54-audio.log; native account/recovery routing /tmp/cafe54-auth.log.
PASS canlı auth negatif testi: Apple/e-posta enabled, anonim/Google disabled, kullanıcı/invalidtoken/emptylogin reddi; hesap oluşturulmadı,mail gönderilmedi.
PASS canlı stageRLS9tablo; cloudpolicy kendiuser_id veactiveaccount. Sağlıkready/Sandbox/independent-pickup/server-backup/accountDeletiontrue. Apple public intermediate+OCSP ready:true.
FAIL üretim preflight: appleRevocationfalse. APPLE_AUTH_CLIENT_SECRET gereği PROD1'de kaydedildi; bypass yok. App Store üretim yayını yapılmıyor.
Node kalabalık profil: background/menu0timer; sahne0rootreplacement, aktif1scheduler. 1000sipariş/4000hazırlık20okuma p50=2.339ms,p95=2.875ms; okuma kayıt değiştirmedi. Cihaz FPS değildir.
20dk simülasyonu: başlangıç500,63servis,ilk masa57.15sn,malzeme1051,ödül2705,bitiş1904,XP2205. Fiziksel oyuncu oturumu değildir. Kanıtsız ekonomi değişikliği yapılmadı.

## Dağıtım
Release arşivi ve TestFlight54 işlenme/grup/bildirim doğrulaması takip ediliyor. Gerçek cihaz/Sandbox işleri sabit kapanış listesindeki D1-D3; tamamlandı sayılmadı. Canlı kullanıcıya test amaçlıcoin/envanter yazılmadı.
