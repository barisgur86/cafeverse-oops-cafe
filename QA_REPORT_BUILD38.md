# Build 38 — İçecek ve eşya sunumu

Marketing 0.9.19, hazırlanan build 38. Mevcut tarif indeksleri, formülleri, fiyatları, envanter ve bakiyeler korunur.

Tarif malzemelerine göre buz, katman, krema, çilek, çikolata, yıldız süslemesi ve sıcak tarif buharı ortak drinkSvg üzerinden tepsi/taşıma/masa servisinde gösterilir. Tekrarlanan bardaklarda çakışan SVG kimliği yok; metin kaçışlanır ve renk doğrulanır.

Sadece sahip olunan ve yerleştirilmiş dekorlar mevcut anchor transformları korunarak iç grupta sallanır, nefes alır, jel hareketi/sıçrama/ışık geçişi yapar. Önizleme hayaletleri hareketsizdir. Aksesuar vurgusu hafif saydamlık animasyonuyla çalışır; kıyafetin yerleşimi değişmez. Yeni zamanlayıcı, bitmap veya oyun ekonomisi değişikliği yok. Reduced motion yeni animasyonları kapatır; scene-paused mevcut animasyon duraklatma kuralını korur.

PASS: npm test exit0, 212 PASS satırı. Malzemeye göre sunum, enjeksiyon/kimlik tekrarı, satın alınmamış ve yerleştirilmemiş dekor ayrımı, anchor ve save değişmezliği yeni regresyonlarla doğrulandı. Son boş aksesuar optimizasyonundan sonra appearance-regression ayrıca PASS.
PASS: tarayıcı görsel önizlemesi; altı tarif sunumu ve 13 yerleştirilmiş dekor. Computed animationName/rotate/scale değerleri gerçek CSS hareketini doğruladı.

Önizleme: outputs/drinks-items-preview.html (kendi görsellerini içeren bağımsız HTML).
NOT RUN: fiziksel iPhone, Xcode arşivi, Build38 TestFlight yüklemesi. Build37 önceki ekran düzeltmesiyle harici beta incelemesinde.

PASS: Son npm run build exit0; güncel appearance.js, normal /assets/ → assets/ paket dönüşümü sonrası iOS Web içinde tam olarak doğrulandı.

29 Kasım dağıtım: Release arşivi PASS, /Users/barisgur/Library/Developer/Xcode/Archives/2026-11-29/Cafeverse 29.11.2026, 21.00.xcarchive. CFBundleShortVersionString 0.9.19 / CFBundleVersion38 ve Web SHA256 eşleşmesi doğrulandı. Xcode App Store Connect dağıtımı Signing Cafeverse.app aşamasında bekliyor; özel anahtar izni kullanıcıya soruldu. Upload success ve Build38 tester erişimi henüz yok.

Release güncelleme PASS: Xcode “Cafeverse 0.9.19 (38) uploaded” doğrulandı. Apple işlemeyi bitirdi ve Ready to Submit gösterdi. Apple aynı sürümden tek beta incelemesi kabul ettiği için bekleyen Build37 Remove from Review ile geri çekildi; Build38 Kubra Test harici grubuna (2 testçi) eklendi. Automatically notify testers açık, Submit for Review tamamlandı. Son durum Waiting for Review; Build37 Ready to Submit. Build38 UUID 314c489d-d9ca-4043-bb38-e40c9d115dfe. Harici onay/indirilebilirlik henüz yok, production yayını yapılmadı.

Dahili TestFlight erişimi PASS: Apple available-to-test maili barisgur@gmail.com için 29 Kasım 21:08:37 İstanbul saatinde alındı (Gmail 1a2287ea41d6509a). Harici grup onayı bundan ayrıdır ve bekleniyor.
