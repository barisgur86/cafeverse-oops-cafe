# 0.9.19 Build49 — Daha düzenli ekranlar

2Aralık2026. Coin, seviye ve XP artık ayrı satırlarda. Ana kafe cüzdanında büyük coin, ayrı seviye ve ayrı authoritative XP öğesi kullanılır. Menü/form üst başlığı76–88px aralığında; ayrı +Coin satırı yerine erişilebilir44px artı düğmesi; seviye veXP kendi satırlarında. Başlıklar/alt menü boşlukları ve dokunma alanları hizalandı.

Coin formu: kendi kafe kodu/kopyalama alanı kompakt, toplam/gönderilebilir bakiye iki sütun, açıklama erişilebilir details/summary içinde. Alıcı, miktar, gözden geçirme, sonuç ve geçmiş için tutarlı aralık/yazı boyutları. Disabled alanlar okunabilir. Gönderim ve ekonomi kuralları değiştirilmedi. Build48'in iPhone portrait-only ve form scroll düzeltmeleri korunur.

PASS npm test221/exit0 (/tmp/cafe-build49.log). Yeni regresyonlar: cüzdanın ayrıcoin/seviye/XP öğeleri, authoritative XP güncellemesi, ekonomi mutasyonu olmaması; coin kuralları disclosure ve aria-live sonuç alanı. Chromium390×844 ve320×568 TR/EN15ekran/akış PASS; başlık90pxaltı, XP görünür, mağaza düğmesi örtülmüyor, ana HUD düğmeleri tek satır ve dokunulabilir, coin form focus/scroll geri dönüşü. Atıl yerel testler gerçek hesaplara bağlanmaz.

Gerçek50coin testi Build48'de kullanıcı tarafından yapıldı: önce sender12631/3977,recipient1301/860; sonra12581/3927,1351/910; tek50coin kayıt,credited50,debt0. Ham test kanıtı outputs/coin-transfer-qa altında tutulur; bu veri repoya eklenmedi. Alıcı telefonu görünümü doğrulanmadı. Build49'da gerçek yeni transfer yapılmadı.

Mevcut oyuncu verileri ve görseller korunur. Yeni görsel üretilmedi. Fiziksel iPhone/Sandbox satın alma/iki cihaz bulut kabul testleri bu sürümde yapılmadı. PR erişim engeli devam ediyor; main merge edilmedi.

Release49 arşivi başlatıldı; Apple upload/işleme ve Barış/Kübra erişimi takip edilecek.

Release archive PASS: /Users/barisgur/Library/Developer/Xcode/Archives/2026-12-02/Cafeverse 2.12.2026, 23.18.xcarchive. Info.plist0.9.19/49; iPhonePortrait; Web test paketiyle birebir aynı,SHA256af3f07287a4cf4f1ecb5f0dcbf4ecdd81719effa81370f39a0b9586820dba657. Xcode App upload complete / Cafeverse0.9.19(49) uploaded doğrulandı. Apple işleme ve test erişimi bekleniyor. Kaynak commitfd9aa50 GitHub Desktop push complete.

TestFlight erişimi PASS: Apple “Cafeverse OOPS Cafe0.9.19(49) for iOS is now available to test.” maili barisgur@gmail.com adresine2Aralık2026 23:30:46 İstanbul saatinde geldi (Gmail1a23873db67a2cc5). Kubra Test grubuna49 eklendi; Automatically notify testers işaretli gönderildi ve0.9.19(49) satırındaTesting doğrulandı. Kübra'nın kişisel posta kutusu okunmadı; otomatik bildirim etkin. Fiziksel iPhone oynanışı bu dağıtımda yapılmadı.
