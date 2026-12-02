# Build44 — Revizyon P0 ilk yazılım paketi

2 Aralık2026.0.9.19/44. Kaynak: Cafeverse_Revizyon.pptx sayfa3–6 ve8. Bu paket ilk P0 uygulamasıdır; tüm sunum kapsamı tamamlanmış değildir.

Uygulananlar:
- Dünya kamerası masa seçimi, paket sekmesi ve hazırlamada sabit0/0/1280/720. Otomatik yakınlaşma ve seçime bağlı kırpma kaldırıldı; HUD ayrı DOM katmanında kalır.
- CafeGeometry: oyuncu/müşteri boyu172, ayak altı4, dünya bardak ölçeği0.34. Mevcut bitmapler değişmedi. Bu değerler mevcut çizimler için başlangıç kalibrasyonudur; yeni mobilya perspektifi ve kapı oranları görsel teslimiyle doğrulanacak.
- Hazır ürünler masada, elde ve hazırlık tepsisinde ortak küçük bardak ölçeğini kullanır. Büyük hazırlama/servis ekranının ürün görseli korunur.
- Animasyon geçişi sprite sırasını koltuk indeksine döndürmek yerine grubun avatar indeksini korur.
- Ses düğmesi yüzdeyle mutlak konum yerine başlık içi veya ayrı akışta44×44 araç alanına taşındı. Açılma attribute'u da izlenir; yeniden çizilen modallarda tek düğme kalır.
- Modal sınırları safe-area/dvh ile tanımlı; scroll ve uzun başlık sarması var. Açık üst modal dışında arka plan inert/aria-hidden olur. İç içe pencere, dinamik arka plan ve mevcut erişilebilirlik değerleri kapanışta korunur. beforetoggle/close ile odak geri yükleme desteklenir.

PASS: tests/revision-p0.mjs üst üste modal, kapanışta özgün inert/aria-hidden, sonradan eklenen arka plan, sabit kamera, ayak tabanı ve avatar3 oturma geçişi.
PASS: gerçek Chromium yerel test hesabı,390×763,375×667,844×390. Coin mağazası, hazırlama ve uzun başlıklı genel modalda hoparlör/başlık bounding-box çakışması yok; hedef44px; kafe inert ve kapanınca açılır; seçili masa/paket kamera değiştirmez. Fiziksel iPhone testi değildir.

iOS Release BLOCKED: imzasız xcodebuild denendi. Sandbox, swift-plugin-server/SwiftUIMacros.StateMacro yardımcı sürecini engelledi: sandbox_apply Operation not permitted. Bu yüzden Release derleme PASS sayılmadı. Swift kaynakları değiştirilmedi. TestFlight44 yüklemesi yapılmadı.

Kalanlar: küçük HUD/alt araç menüsü/açılır sipariş paneli, waypoint rotaları ve tam Y-sorting, yeni mobilya/karakter parçalarıyla perspektif/örtüşme, gerçek StoreKit fiyat karşılaştırması, fiziksel iPhone ve erişilebilirlik cihaz kontrolleri. Kullanıcı kayıtları/coin/sipariş ekonomisi ve görsel dosyaları değiştirilmedi.

Tam otomatik test PASS: son kaynaklarla npm test exit0,216PASS. Audio regressions, servis/coin/kayıt güvenlik testleri dahil. git diff --check PASS.
