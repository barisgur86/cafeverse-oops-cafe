# Caféverse Build 29 — 26 Kasım 2026

**Sürüm:** 0.9.19, build 29. **Temel:** TestFlight Build 28 kaynakları; `fix/build29-door-pickup-flow`. **Fiziksel kabul: doğrulanmadı. Dahili TestFlight yüklemesi tamamlandı; Apple kullanılabilirlik bildirimi doğrulandı.**

## Düzeltilenler

- Kapıda iki kalıcı işlem ve en fazla bir paket işlemi var. Ortadaki tekrar eden çağrı metni ve ayrı geliş tekrar düğmesi kaldırıldı. Tek paket düğmesi hazırlık/geliş/teslim/tekrar durumunu gösteriyor. Geliş hatasında önce aynı hesabın aynı siparişinin kayıtlı durumu okunuyor; yeni müşteri kimliği üretilmiyor.
- Var olan bağımsız paket planlayıcısı korundu. Masa çağrısından bağımsız üç ardışık teslim, bir aktif paket, aynı müşteri kimliği ve değişmeyen masa sayacı testleri geçti. Gel Gel masa çağrısı olarak kaldı; balon çağrı aşamasında kesintisiz sallanıyor ve mevcut sönme temizliği korunuyor.
- Hızlı onayda animasyon düğümünü koruma artık `isConnected` değerine bağlı değil. Masa/poşet düğümü 699 ms boyunca aynı kalıyor; 700 ms sonunda tek ödül sunuluyor. Build 28’in tek seferlik otomatik durum okuması ve güvenli aynı kimlikli kurtarması korundu.
- Dekor: 2×2 eşit kart, orantılı mevcut görsel, kısa ad/fiyat/durum, sayfalama; uzun yer bilgisi sahne önizlemesinde. TR/EN küçük ekran kontrolünde alt menü kartları örtmedi.
- Gardırop: Pastane, Orman ve Uzay temalarında 4 başlık, 4 önlük, 4 aksesuar; eski kimlikler/sahiplik korunuyor. Parçalar ortak kafe/servis SVG çizimine bağlı ve temalar karıştırılabiliyor. Arka plan hesap yenilemesinin satın alınmamış önizlemeyi silmesi düzeltildi; önizleme coin harcamıyor.
- TR/EN: yeni parçalar ve gardırop onay/önizleme metinleri çevrildi. Çok kelimeli oyuncu adının hazırlama mesajında yanlış bölünmesi düzeltildi. Dil tercihi/kayıt izolasyonu mevcut testlerde doğrulandı.

## Sonuçlar

| Kontrol | Sonuç |
|---|---|
| `npm test`, mevcut regresyon paketi + Build 29 kabul testleri | PASS, çıkış 0; 185 PASS satırı |
| Hızlı/geciken/kaybolan yanıt, çift dokunma, aynı kimlikli tekrar, yeniden açılış | PASS, sentetik hesaplar |
| WebKit 375×667: gerçek UI düğmelerinden hazırlama, üç masa + üç paket, görünür 700 ms aktarım | PASS (`BUILD29_BROWSER_PASS`) |
| WebKit TR/EN: tüm dekor sayfaları, 2×2 düzen, alt menü, altı karakterde yeni önizleme ve kategori filtresi | PASS; son ekran Türkçe dekor sayfasına döndü, hata oluşmadı |
| 12 parça: fiyat, tek debit, kombin, iki karakter, yeniden yükleme ve altı ortak çizim ankrajı | PASS; fiziksel hizalama testi değildir |
| Giriş yönlendirme + native ses gain/mute testleri | PASS; gerçek oturum ve fiziksel ses çıktısı kapsam dışı |
| Supabase katalog dağıtımı | PASS; `cafe-secure-stage` revizyon 26, yalnız katalog değişti; geri okuma eşleşti, `/health` HTTP 200 |
| Gerçek iPhone müşteri yürüyüşü/oturma, Table 1 dört ürün, üç otomatik paket | BLOCKED: bağlı fiziksel test cihazı yok |
| İkinci cihaz, gerçek Sandbox coin teslimi, gerçek iki hesap ziyaret/takas, tüm ekranlarda fiziksel TR/EN, ilk 20 dakika ve cihaz performans karşılaştırması | BLOCKED / yapılmadı |

**Medya:** WebKit TR/EN dekor ekranı bu sohbetin araç çıktısında görsel olarak incelendi. Kaydedilmiş ekran görüntüsü dosyası veya oynanış MP4’ü yok. `simctl`, CoreSimulatorService bağlantısı ve izin hatası verdi; gerçek cihaz kaydı alınmadı.

**Release:** Xcode Release/arm64 arşivi tamamlandı: `Cafeverse 26.11.2026, 21.14.xcarchive`. Arşivde CFBundleShortVersionString=0.9.19, CFBundleVersion=29 ve Web/index.html kaynak paket SHA eşleşmesi doğrulandı. Kullanıcının sonraki “iphone ver” talebiyle fiziksel deneme için dahili test adayı gönderildi. Xcode 26 Kasım 2026 21:18 Europe/Istanbul saatinde “Cafeverse 0.9.19 (29) uploaded” onayı verdi. Apple TestFlight kullanılabilirlik maili 26 Kasım 2026 21:20:02 Europe/Istanbul saatinde barisgur@gmail.com adresine geldi (1a2191611ada13eb). Fiziksel testler başarılı sayılmadı; CI fiziksel kabul kontrolü etkin kalıyor.

**Dosyalar:** `iso-cafe.*`, `service-board.js`, `decor-ui.*`, `appearance.js`, `online.js`, `wardrobe.css`, `i18n.js`, sunucu outfit kataloğu, release/Xcode kimliği, kabul testleri, WebKit fixture ve TestFlight CI kontrolü. Kaynak bitmapler ve oyuncu kayıtları değiştirilmedi. Test logları `outputs/release-0.9.19-29/` altında.

**Git:** uygulama/test değişiklikleri `638869a` commit’inde. Push denemesi HTTPS kullanıcı kimliği bulunamadığı için başarısız oldu (`could not read Username`); remote PR oluşturulmadı. Son kontrolde Xcode hâlâ `Sign Cafeverse.app` adımındaydı. İmza özel anahtar izni gerektiriyor; izin adımı otomatik geçilmedi.


**Dağıtım güncellemesi:** İmza beklemesi çözüldü. Yalnız dahili TestFlight dağıtımı yapıldı; fiziksel iPhone ve diğer BLOCKED kontroller yukarıdaki durumlarını koruyor.
