# 0.9.19 Build50 — Kafe rotaları ve zemin katmanları

Mevcut görseller ve kayıtlar korunarak Build49 üzerine geliştirilmiştir. iPhone portrait-only ve okunur coin/seviye/XP düzeni korunur. Canlı hesap, bakiye veya sipariş verisi test amacıyla değiştirilmedi.

## Uygulama
- cafe-navigation.js: masa ve yerleştirilmiş sabit zemin dekorlarının ayak alanlarından kaçınan görünürlük grafiği/ara noktalar. En kısa açık rota, açık sandalye yaklaşımı, aynı rotadan geri çıkış. Rotalar geometriyle önbelleklenir; zamanlayıcı veya hesap verisi içermez. Rota bulunamazsa engelin içinden düz çizgi çizmez.
- Müşteriler 2200ms mevcut oturma sözleşmesi içinde aynı sandalye kimliğine varır. Grup üyeleri kapıdaki ayrı başlangıç noktalarını korur. Melo'nun makine/tepsi yürüyüşü aynı rota katmanını kullanır; hazırlama/servis/ödül kimlikleri değişmez.
- Masa, yürüyen müşteri, Melo ve sabit zemin dekorları ayak Y'sine göre çizilir. Çizim sırası değişmediğinde DOM taşınmaz. Masa içindeki arka/ön sandalye maskesi ve mevcut oturma pozları korunur. Duvar/pencere dekorları, uykucu kedi ve ön koridordaki mevcut hareketli kedi korunur.
- Dekor yerleştirme patch'i Melo/müşteri düğümlerini yeniden yaratmaz; floor/sill ayrımı ve tek obje garantisi test edildi.

## Testler ve hatalar
- Yeni navigation testi:1–4masa, tüm sandalye hedefleri, diğer masa alanlarından kaçış, son yaklaşım, kesin uç noktalar, süreklilik, ters dönüş, istasyonlar, geometri cache, geçersiz nokta;12müşteri ve kimlikler; sekme/arka plan davranışı; sabit yer dekorları ve sill katmanı.
- İlk tam koşuda sade eski DOM fixture'ında layer.children iterable değildi; Array.from(children||[]) ile düzeltildi. Sonraki koşuda Build21'in “Melo her zaman masadan önce çizilir” sabit katman varsayımı yeni konuma bağlı kuralla çelişti; test silinmedi, gerçek Y sırasını ve kimlikleri doğrulayacak biçimde güncellendi. Son tam koşu PASS: 224 PASS satırı; npm test tamamlandı (/tmp/cafe-build50-final3.log).
- Chromium390×844 ve320×568 ROUTE_BROWSER_PASS:12yürüyen müşteri, değişen frame konumları, doğru depth sırası, floor/sill dekorları,12oturan ve masa başına4müşteri, sahneden çıkıp dönme, bakiye değişmemesi. Atıl yerel fixture, gerçek iPhone değil.
- Node/linkedom iş profili /tmp/cafe50-perf-before.json ve after.json: idle/moving/hidden/unchanged/wallet iş yükleri çalıştı; root replacement0, açık sahnede tek scheduler, gizliyken0. Tek koşu CPU zamanları cihaz FPS/termal/batarya veya güvenilir hızlanma yüzdesi değildir.

## Dürüst sınırlar
Yeni bitmap, temiz zemin, yeni yön/poz/ikon seti verilmedi; bunlara bağlı sanat/perspektif iyileştirmeleri tamamlandı sayılmıyor. İki fiziksel cihazla bulut kayıt, gerçek Sandbox satın alma/pending/iptal/iade ve fiziksel iPhone kalabalık kafe/20dk ekonomi ölçümü yapılmadı. Mevcut50coin aktarımı ayrı önce/sonra testinde doğrulanmıştır; alıcı telefon görünümü henüz doğrulanmadı. PR erişim engeli sürer.

Release50: Xcode Release/Any iOS Device derlemesi Sign Cafeverse.app aşamasında macOS özel anahtar iznini bekliyor. Arşiv/yükleme tamamlandı sayılmadı; Build50 TestFlight erişimi ve bildirimleri BLOCKED. İmzalanacak Web/index.html test edilen iOS/App/Web/index.html ile byte-identical; SHA256 c5bab1e4f9ba2d7c96d8561810f72ae0ef182ff974385e1bdf2426c8d6fb8de3. Kaynak commit ebcd2a6 GitHub’a push edildi; çalışma ağacı temiz. Anahtar izni kullanıcıdan istendi, yanıt bekleniyor.
