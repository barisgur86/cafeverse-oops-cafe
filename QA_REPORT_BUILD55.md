# Build55 — 3 Aralık 2026

Marketing0.9.19, CFBundleVersion55. Sandbox/iade fiziksel testleri kullanıcı isteğiyle bekletiliyor. Yeni sanat dosyası yok; kullanıcı kayıtları değiştirilmedi.

## Yapılan
- AppleAuth kurulum yardımcısı: Sign in with Apple P-256 anahtarından ES256 client-secret üretir; nativebundle/team/keyID,süre/curve sınırlarını denetler. Varsayılan30gün, azami180gün. Sırrı konsola yazmaz; yeni0600dosyası, var olan dosyayı ezmez. Gerçek anahtar bulunmadığı için gerçek sır üretilmedi.
- AccountProvider.revokeApple: eksiksecret/geçersiztoken ile Apple ağına gitmeden503; hesap korunur. Mevcutconfirm/uid/deletionkontrolleri korunur.
- Aynıprovider'ın canlı Edgev32 dosyasıyla tam eşleşmesi doğrulandı; yalnızca bu küçükguard değiştirilerek cafe-secure-stagev33 dağıtıldı. Diğer15dosya,verify_jwtfalse+uygulama içi auth,mevcutsecretveDB değişmedi. Tokeniptali yapılandırıldı sayılmaz.
- Ekonomi aracı seviyede açılan tarifleri döndürecek isteğe bağlı variety modu aldı. Yenioyuncu20dk simülasyonunda21tarif denendi,64servis,ilkmasa57.15sn,malzeme1018,ödül2740,bitiş1972coin,XP2240. Formülbazında en düşük35coin tabanödül eksi maliyet11coin. Gerçek20dk cihazoynanışı değildir.
- Node1000sipariş/4000hazırlık,20okuma p50=2.497ms,p95=2.749ms; kayıt değişmez. Sahne/hidden ölçümleri /tmp/cafe55-scene.json; fizikselFPSdeğil.

## Test
PASS npm test228, exit0 (/tmp/cafe-build55.log). YeniAppleAuthsetup testi gerçekanahtar kullanmadan ES256imza/claims,appID,curve,süre,filepermission/no-overwrite,missingsecret no-network doğrular. Mevcutoturma/servis/UI/cloud/store/account/giftregresyonları geçti.
Sunucu dağıtımı sonrası health/certificate/unauthenticatedme smoke doğrulanıyor.

## Kapanmamış bağımlılıklar — değişmeyen kapsam
PROD1: Erişilebilir gerçek Sign in with Apple anahtarı/secret yok. AppStoreyükleme sertifikası bunun yerine kullanılamaz. health.appleRevocationfalse kalır; üretimpreflightbypass edilmedi.
D1/D3: İki fizikseliPhone kontrolü,cihazFPS/ısınma ve gerçek20dk oturum bu araçlarla yapılamadı. SimülasyonlarbunlarıPASSyapmaz.
D2: Kullanıcı Sandbox/iade testini bekletti.
Görselpoz/ikon/temizar kaplan dosyaları teslim edilmedi; yeni çizim yapılmadı.

Build55 bu maddelerin tümünün tamamlandığı anlamına gelmez; yapılan yazılım hazırlığı ve korumaları dağıtır.
