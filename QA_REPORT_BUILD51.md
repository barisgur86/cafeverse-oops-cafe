# Build 51 — 3 Aralık 2026

Marketing version 0.9.19 korunur. iOS build 51.

Ürünler servis sonucu ekranında genel ekran koordinatları yerine masanın yerel yüzey koordinatlarına bağlandı. 1–4 ürün merkezi masa yüzeyinde aralıklı durur; öndeki misafirler ürünlerin önünde çizilir. Ana kafe sahnesindeki teslim edilmiş ürünler de aynı masa içi katmana taşındı. Mevcut görseller, kayıtlar, sipariş ve ödül akışı korunur.

Kaynak düzeltmesi c521fe6. Değişen kaynaklar: service-board.js, service-state.js, iso-cafe.js; regresyon: tests/build21-acceptance.mjs.

PASS: npm test, 224 PASS satırı (/tmp/cafe-build51.log). 1–4 misafir, ürün sayıları ve merkezi yüzey koordinatları/öndeki misafir katmanı test edildi. Gerçek iPhone görsel onayı yapılmadı.

Xcode Release arşivi PASS: /Users/barisgur/Library/Developer/Xcode/Archives/2026-12-03/Cafeverse 3.12.2026, 00.31.xcarchive. CFBundleVersion51 ve marketing0.9.19 doğrulandı; Web/index.html test edilen dosyayla aynı, SHA256 28cc165c4698f11091e46a9d5ac1349524be7319d165d660d9c6bcb29f7000a1. Xcode App upload complete; Apple işlemesi tamamlandı. Dahili Gelistirici Testi erişimi listelendi. Kubra Test grubuna Automatically notify testers checked olarak eklendi; Build 0.9.19 (51) Testing durumu doğrulandı. Mevcut testçiler korundu. Barış TestFlight maili Gmail’de doğrulandı: 3 Aralık 00:38:53 İstanbul, id 1a238b23d5b4fc7b. Kübra bildirim tetiklemesi doğrulandı; kendi mail kutusu teslimi erişim olmadığı için doğrulanmadı.
