# Build 56 — 4 Aralık 2026

Marketing 0.9.19 korunur; CFBundleVersion 56. Görseller, oyuncu kayıtları, ekonomi ve oyun kaynakları değiştirilmedi. Apple sunucu anahtarı kurulumundan sonra doğrulama sürümü.

## PASS
- npm test: exit 0, 228 PASS satırı; /tmp/cafe-build56.log.
- Native auth routing: yeniden giriş callback kuyruğu, iptal, kısa şifre, ilgisiz URL, hesap silme receipt ve URL whitelist; /tmp/cafe56-auth.log. Sentetik fixture; gerçek Apple giriş testi değildir.
- Native audio %0/10/50/100, mute/restoration ve gain clamp; /tmp/cafe56-audio.log. Fiziksel ses çıkışı ölçülmedi.
- iOS native bridge/audio/clipboard/StoreKit/auth Swift typecheck; /tmp/cafe56-native.log.
- Sandbox backend preflight PASS, Apple revocation yapılandırması etkin. Önceki kurulumda gerçek anahtarın ES256 imzası doğrulandı; Apple invalid authorization_code probu invalid_grant döndürdü. Kullanıcı hesabı silinmedi.
- Deterministik 20dk ekonomi: 64 servis, ilk masa geliştirmesi57.15sn, başlangıç500, maliyet1018, ödül2740, bitiş1972coin, XP2240. Gerçek cihaz oturumu değildir. /tmp/cafe56-economy.json.
- DOM/sahne performans harness /tmp/cafe56-scene.json; fiziksel FPS değildir.
- Release archive: /Users/barisgur/Library/Developer/Xcode/Archives/2026-12-04/Cafeverse 4.12.2026, 00.29.xcarchive. Info.plist 0.9.19 (56). Web paketi test edilen dosyayla birebir: SHA256 cff63e4813986246e72405730945254ced98fcbf43bfa526fa674314d143d194.

## BLOCKED / gerçek cihaz gerektirir
- İki gerçek iPhone ile hesap değiştirme, bulut kayıt, ziyaret ve coin gönderme. Bu oturumda bağlı fiziksel cihaz sağlanmadı. devicectl CoreDeviceService zaman aşımı; simctl servis bağlantısı reddedildi. Bu araç hataları ürün hatası diye raporlanmaz.
- Sandbox gerçek satın alma / kullanıcı iptali / pending sonradan onay / iade: Apple ödeme oturumu ve cihaz etkileşimi yok; gerçek işlem yapılmadı. Otomatik store/economy/signature testleri PASS fakat yerine geçmez.
- Gerçek Apple token revocation ve hesap silme: canlı oyuncu hesabı test için silinmedi; disposable Apple hesabı sağlanmadı.
- Gerçek iPhone FPS/ısınma, Build55 karşılaştırması ve 20dk yeni oyuncu oturumu ölçülmedi.

Bu sürüm tüm fiziksel testlerin tamamlandığı veya App Store production onayı verildiği anlamına gelmez. Apple client secret 2027-01-02 21:14:55 UTC öncesinde yenilenmeli.

## Dağıtım
Xcode App Store Connect yüklemesi başlatıldı; sonuç ve test grubu erişimi aşağıya doğrulanınca eklenecek.
