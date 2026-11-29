# Build 35 — TR/EN dil geçişi

Marketing version: 0.9.19. Hazırlanan iOS build: 35.

- Kaydedilmiş oyun içi dil seçimi eski native tercihe göre öncelikli.
- Dinamik çift dilli metinler kaynaklarını koruyor; önbellekteki İngilizce mesaj Türkçeye geri dönebiliyor.
- Dil değişikliği olayları tamamlandıktan sonra DOM ve erişilebilirlik etiketleri aynı dilde uygulanıyor. Dinamik title/placeholder/alt/aria-label değişiklikleri izleniyor.
- Oyun kayıtları ve bakiyeler değiştirilmedi.

PASS: npm test çıkış 0; 211 PASS satırı. TR→EN→TR, altı tekrar, yeniden açılış tercihi, önbellekteki mesajlar, DOM metni ve title geri dönüş testi dahil. npm test iOS Web paketini yeniden üretti. git diff --check temiz.

NOT RUN: fiziksel iPhone doğrulaması. Build 34 telefonda bu düzeltmeyi içermez.

## 29 Kasım dağıtım denemesi

PASS: Xcode Release arşivi oluşturuldu: `/Users/barisgur/Library/Developer/Xcode/Archives/2026-11-29/Cafeverse 29.11.2026, 17.18.xcarchive`. Info.plist: 0.9.19 / CFBundleVersion 35. Arşiv Web/index.html SHA256 oluşturulan iOS paketine eşit.

WAITING: Xcode TestFlight Internal Only dağıtımı Signing Cafeverse.app aşamasında. Dağıtım pipeline logu codesign çağrısında bekliyor; henüz upload success yok. Kullanıcıya macOS özel anahtar onayı soruldu. Apple tester erişimi ve mail doğrulanmadı.

Release PASS: 29 Kasım 2026 17:47 İstanbul: Xcode “Cafeverse 0.9.19 (35) uploaded” gösterdi; Organizer Uploaded ve Build Number 35 doğrulandı. Önceki imza bekleme durumu çözüldü. Apple test erişimi maili bekleniyor.

TestFlight erişimi PASS: Apple “Cafeverse OOPS Cafe 0.9.19 (35) for iOS is now available to test.” maili 29 Kasım 2026 17:49:44 İstanbul saatinde alındı. Gmail ID 1a227c891c4ea0b3. Build 35 iOS test erişimi doğrulandı; fiziksel cihaz oynanış testi yapılmadı.
