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
Sunucu v33 dağıtımı sonrası PASS: health ready=true / Sandbox; Apple public certificate+OCSP ready=true; yetkisiz /api/me 401. Apple revocation false kalır. Hiçbir kullanıcı hesabı silinmedi veya test için değiştirilmedi.

## Kapanmamış bağımlılıklar — değişmeyen kapsam
PROD1: Erişilebilir gerçek Sign in with Apple anahtarı/secret yok. AppStoreyükleme sertifikası bunun yerine kullanılamaz. health.appleRevocationfalse kalır; üretimpreflightbypass edilmedi.
D1/D3: İki fizikseliPhone kontrolü,cihazFPS/ısınma ve gerçek20dk oturum bu araçlarla yapılamadı. SimülasyonlarbunlarıPASSyapmaz.
D2: Kullanıcı Sandbox/iade testini bekletti.
Görsel poz/ikon/temiz arka plan dosyaları teslim edilmedi; yeni çizim yapılmadı.

Build55 bu maddelerin tümünün tamamlandığı anlamına gelmez; yapılan yazılım hazırlığı ve korumaları dağıtır.

## Dağıtım
Release arşivi: /Users/barisgur/Library/Developer/Xcode/Archives/2026-12-03/Cafeverse 3.12.2026, 02.01.xcarchive. Marketing 0.9.19, CFBundleVersion 55. Web dosyası test edilen paketle birebir aynı; SHA256 b6479a8cc62441ce2c7763774f15a7e3f9e643e79357675bbfa9577404c9e77b. Kaynak commit 46d54fb GitHub’a gönderildi. Xcode App upload complete / 0.9.19 (55) uploaded doğrulandı. Apple işleme Complete. Kubra Test grubunda Build 0.9.19 (55) Testing doğrulandı; Automatically notify testers checked ile gönderildi. Mevcut testçiler korundu. Barış Gmail TestFlight maili doğrulandı: 3 Aralık 02:06:10 İstanbul, id1a239022541b9804. Kübra bildirimi tetiklendi; kendi posta kutusu teslimi erişim olmadığından doğrulanmadı.
