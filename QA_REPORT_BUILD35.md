# Build 35 — TR/EN dil geçişi

Marketing version: 0.9.19. Hazırlanan iOS build: 35.

- Kaydedilmiş oyun içi dil seçimi eski native tercihe göre öncelikli.
- Dinamik çift dilli metinler kaynaklarını koruyor; önbellekteki İngilizce mesaj Türkçeye geri dönebiliyor.
- Dil değişikliği olayları tamamlandıktan sonra DOM ve erişilebilirlik etiketleri aynı dilde uygulanıyor. Dinamik title/placeholder/alt/aria-label değişiklikleri izleniyor.
- Oyun kayıtları ve bakiyeler değiştirilmedi.

PASS: npm test çıkış 0; 211 PASS satırı. TR→EN→TR, altı tekrar, yeniden açılış tercihi, önbellekteki mesajlar, DOM metni ve title geri dönüş testi dahil. npm test iOS Web paketini yeniden üretti. git diff --check temiz.

NOT RUN: fiziksel iPhone doğrulaması, Xcode imzalı arşiv ve Build 35 TestFlight yüklemesi. Build 34 telefonda bu düzeltmeyi içermez.
