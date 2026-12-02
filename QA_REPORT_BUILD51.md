# Build 51 — 3 Aralık 2026

Marketing version 0.9.19 korunur. iOS build 51.

Ürünler servis sonucu ekranında genel ekran koordinatları yerine masanın yerel yüzey koordinatlarına bağlandı. 1–4 ürün merkezi masa yüzeyinde aralıklı durur; öndeki misafirler ürünlerin önünde çizilir. Ana kafe sahnesindeki teslim edilmiş ürünler de aynı masa içi katmana taşındı. Mevcut görseller, kayıtlar, sipariş ve ödül akışı korunur.

Kaynak düzeltmesi c521fe6. Değişen kaynaklar: service-board.js, service-state.js, iso-cafe.js; regresyon: tests/build21-acceptance.mjs.

PASS: npm test, 224 PASS satırı (/tmp/cafe-build51.log). 1–4 misafir, ürün sayıları ve merkezi yüzey koordinatları/öndeki misafir katmanı test edildi. Gerçek iPhone görsel onayı yapılmadı.

Xcode Release arşivi ve TestFlight dağıtımı takip ediliyor. Apple işleme/Testing ve mail ayrı doğrulanacak.
