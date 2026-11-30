# Build43 — Hazırlanabilir fotoğraf tarifleri

30 Kasım2026;0.9.19/43. Eski18 tarifin indeksleri/formülleri korunur. Yeni18 Çimen Mocha:süt3/frambuaz2/çimenli karışım1;19 Neon Portakal:portakal suyu4/buz1/armut suyu3;20 Joleria:böğürtlenli dondurma1/süt2/buz3/krem şanti1. Açılış seviyeleri3/2/3. Yeni6 malzemenin fiyatları mevcut süt/meyve/krema aralığında2–3coin. Formüller sunucu/istemcide eşit. Joleria sabit4saniye; upgrade süreyi kısaltmaz. Görselde krem şanti ve frambuaz desteklenir, malzeme renkleri tanımlıdır. Eski stokta bulunmayan anahtar0 kabul edilir; NaN stok yazılması engellenir. Not bölümü kaldırıldı; yeni tarifler normal koleksiyon/hazırlama/sipariş akışındadır.

PASS npm test exit0,215PASS. Yeni photo-recipes testi üç tarifte tam formül/fiyat, eski stok uyumu, tek debit, masa siparişine hazırlama, süre öncesi servis reddi, restart, tek ödül ve Joleria4saniye/krem1/armut3 kontrol eder. TR/EN çeviriler eklendi. git diff --check.
PASS gerçek Chromium390×763 yerel fixture: tüm üç tarifin gerçek + malzeme düğmeleri ve Karıştır akışı kullanıldı; madeRecipe sonucu, hazır durumu, Joleria duration4000 doğrulandı. DRINKS_BROWSER_PASS. Fiziksel iPhone testi değildir.
PASS Supabase cafe-secure-stage rev32 ACTIVE. Canlı rev31'in yalnızca engine.generated dosyasında ITEMS/PRICE/FORMULAS/recipeLevels ve iki stok/süre satırı değişti. İndirilen16 dosya beklenenle eşit; health200/unauthenticated me401. Auth ve diğer canlı işlevler korundu. Oyuncu verisi test amacıyla değiştirilmedi, migration gerekmedi.

Xcode arşivi/TestFlight sürüyor. Fiziksel iPhone/Sandbox satın alma testleri yapılmadı.

Release BLOCKED: Xcode Release derlemesi Sign Cafeverse.app adımında macOS özel anahtar izni bekliyor. Kullanıcıya codesign onayı istendi.43 arşivi henüz tamamlanmadı,TestFlight43 yüklenmedi. Telefonda önceki42 yalnızca notları içerir.
