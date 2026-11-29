# Build 39 — Daha belirgin dekor hareketleri

0.9.19 / 39. Yalnızca CSS hareket genliği ve döngü süresi güncellendi. Sabit dış dekor transformları, varlık kimlikleri, sahiplik/yerleşim kuralları ve kayıtlar değişmedi.

Bitkiler ±5 derece sallanır (önce ±1.5); pet nefesi/esnemesi ve hafif dönüş belirginleştirildi. Jöle squash/stretch döngüsü daha geniş; civciv 14 piksel ve 7 piksellik çift sıçrama yapar (önce 4). Işıklı dekorlar hafif büyüyüp küçülür. Hareketler negatif gecikmeyle farklı fazlarda çalışır; yeni JS döngüsü yok. Reduced Motion, preview ghost ve scene-paused korumaları aynı kaldı.

PASS: npm test çıkış0, 212 PASS satırı; iOS Web paketi yeniden üretildi. git diff --check temiz.
NOT RUN: Bu değişikliğin tarayıcı görsel doğrulaması; file URL önizlemesi Browser Use URL policy tarafından engellendi. Fiziksel iPhone ve Build39 TestFlight yüklemesi yapılmadı.

Bağımsız hareketli önizleme güncellendi: outputs/drinks-items-preview.html.
