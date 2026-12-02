# Build 46 — Release doğrulaması

2 Aralık 2026. Marketing version 0.9.19, build 46; Build45 kaynakları üzerine hazırlanmıştır. Oyuncu kayıtları, bakiye kuralları ve mevcut görseller korunmuştur.

## Değişiklik
568×320 yatay ekranda kapasite kartı masa sekmelerini örtüyordu; dar yatay görünümde kart HUD altındaki ayrı sol sütuna taşındı. Cüzdanın altında kırpılan logo bu ölçüde gizlendi. Kartın uzun içeriği kendi içinde kayabilir. Gerçek tarayıcı regresyonuna özet/masa sekmesi çakışma kontrolü eklendi. Build45'in kompakt HUD, alt dock, açılır panel, kamera/modal düzeltmeleri ve üç hazırlanabilir içeceği korunur.

## Testler
- PASS: npm test, 217 PASS / exit0. /tmp/cafe-build46-final.log.
- PASS: native Swift ses kazancı, mute, clamp ve eski sayfa mesajı reddi. /tmp/cafe46-native-audio.log. Fiziksel ses çıkışı ölçülmedi.
- PASS: native hesap silme makbuzu kodlaması ve izinli URL yönlendirmeleri; recovery/busy callback/kısa şifre/iptal. /tmp/cafe46-auth.log. Gerçek hesap silinmedi, kimlik bilgisi değiştirilmedi.
- PASS: 568×320 Chromium TR/EN, 15 ekran/akış, gerçek özet/sekme çakışma kontrolü dahil.
- Build46 öncesi 390×844 ve320×568 TR/EN bütün ekran kontrolleri PASS; son paket yeniden kontrol ediliyor.

## Doğrulanamayanlar
- BLOCKED: fiziksel iPhone ve ikinci cihaz kontrolü; bağlı fiziksel cihaz yok. Gerçek Apple giriş/mail doğrulama/sıfırlama, iki cihaz bulut kaydı, coin gönderme/ziyaret/takas ve Apple Sandbox satın alma/iade uçtan uca PASS sayılmadı. Otomatik testler bu kontrollerin yerine geçmez.
- BLOCKED: yeni sanat dosyaları henüz verilmedi; mevcut varlıklar silinmedi veya yeniden üretilmedi.
- BLOCKED: GitHub push dry-run, HTTPS kullanıcı kimliği bulunamadığı için başarısız. origin/main fetch başarılı, main bu dalın atası (164 commit geride); eski main üzerine reset/merge yapılmadı.
- Simulator CLI CoreSimulatorService bağlantısı sandbox altında engellendi; fiziksel/Simulator oynanış videosu üretilmedi.

Release arşivi ve TestFlight sonucu takip ediliyor.

Son paket ekran testleri PASS: 390×844,320×568 ve568×320 TR/EN,15 ekran/akış. Yeni çakışma kontrolü üç ölçüde geçti. Build46 Xcode Release derlemesi başladı; Swift derleme/link başarılı, Sign Cafeverse.app adımında macOS özel anahtar izni bekleniyor. Bu aşamada arşiv ve yükleme tamamlandı sayılmaz.

GitHub push PASS: GitHub Desktop publish işlemi başarılı; git ls-remote origin, 2bb2abb90cb8e480384414cf61f5aa952f7f68e3 commitini doğruladı. CLI HTTPS kimliği eksikliği Desktop üzerinden aşıldı. PR BLOCKED: connector403 Resource not accessible by integration; Desktop Create Pull Request, Chrome'da GitHub giriş ekranına yönlendiriyor. PR oluşturulmadı ve main birleştirilmedi. Kaynak düzeltme commit9ced816.

Release archive PASS: kullanıcı özel anahtar izninden sonra Xcode Organizer0.9.19(46) arşivi tamamlandı. Yol: /Users/barisgur/Library/Developer/Xcode/Archives/2026-12-02/Cafeverse 2.12.2026, 21.55.xcarchive. Info.plist marketing0.9.19 / CFBundleVersion46. Archive Web/index.html test edilmiş paketle birebir aynı; SHA256 a73b19b24761eeeb840169b175c812dd4cd8bd9eae8da8c13b574c74d2f71156. Xcode App Store Connect upload başladı; Apple analizi/erişim sonucu henüz bekleniyor.

Upload PASS: Xcode App upload complete / Cafeverse0.9.19(46) uploaded doğrulandı. Apple işleme tamamlandı. Dahili iPhone maili PASS: barisgur@gmail.com adresine “Cafeverse OOPS Cafe 0.9.19 (46) for iOS is now available to test.”,2Aralık2026 22:00:42 İstanbul (Gmail1a2382169c10d27c). Harici grup PASS: Kubra Test grubuna46 eklendi, Automatically notify testers işaretli gönderildi ve0.9.19(46) satırındaTesting doğrulandı. Grubun mevcut alıcıları Kübra veOnur; alıcıların kendi posta kutusuna fiilî teslim okunmadı. Bu yükleme fiziksel oynanış/Sandbox kabul testleri yapıldığı anlamına gelmez.
