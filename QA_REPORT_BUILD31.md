# Build 31 — üç basışlı Gel Gel ve yeni masa grupları

26 Kasım 2026, Europe/Istanbul. Pazarlama sürümü 0.9.19 korunur; Apple’a yüklenmiş Build 30 değiştirilemediğinden yeni aday 31’dir.

## Son kullanıcı talebi

- Üç bilinçli basış korunur. İlk iki basış yalnız balonu şişirir; üçüncü basış bir yeni masa grubu çağırır.
- Çağrılar arasında 30 saniye; önceki grubun oturmasını bekleme şartı yoktur.
- Yeni gruplar 3 veya 4 kişiliktir; masa kapasitesi 4 kalır. Ardışık gruplar otururken karıştırılmaz.
- Mevcut 12 kişilik giriş kuyruğu doluysa düğme TR/EN “Kuyruk dolu / Queue full” gösterir. Yer açılınca, 30 saniye de dolmuşsa yeniden açılır.
- Üçüncü basışta mevcut müşteri görselleri kapıya yürürken mevcut zemine sabit balonlar şişer ve sallanır. Gelen grup kuyruğa ulaşmadan bekleyen sayısına veya oturma planına katılmaz.
- Çift dokunma koruması, kalıcı istek kimliği, sunucu kilidi ve tekrar gönderimde aynı grup sonucu kullanılır. Sahne çıkışında animasyon zamanlayıcıları temizlenir; sunucunun kabul ettiği grup kaybolmaz.
- Paket müşterisi ve siparişi kendi otomatik akışında, masa kuyruğundan bağımsız kalır. Yeni görsel üretilmedi; kayıt veya ekonomi sıfırlanmadı.

## Doğrulama

PASS: tam npm test, çıkış 0, 196 PASS satırı (/tmp/cafe-group-calls-final.log). Eski üç basış regresyonu yeni tek grup isteğine uyarlandı. Bir çağrıda tek grup, 30 sn sınırı, ilk iki basışta sıfır istek, hızlı dokunma, sahne çıkışı, dolu masalar, kuyrukta yer açılması, 3+4 kişilik grupları bozmadan oturtma ve mevcut paket/teslim regresyonları geçti.

Sunucu: cafe-secure-stage revizyon 28 ACTIVE. Yalnız paylaşılan oyun motoru güncellendi; diğer uzak dosyalar ve kimlik doğrulama korundu. /health 200 (ap-southeast-2), yetkisiz /api/me 401. Gerçek oyuncu verileri test için değiştirilmedi. Şema değişmedi.

Tarayıcı 375×667 kabul kontrolü: son üç basışlı koşu sürüyor. Önceki koşunun 30 saniye bitişinde ekran güncellemesini erken kontrol eden fixture zamanlaması düzeltildi; başarısız koşu PASS sayılmadı.

Fiziksel iPhone, ikinci cihaz ve Apple Sandbox: çalıştırılmadı. TestFlight Build 31: henüz yüklenmedi.
