# Build 32 — üç basışlı Gel Gel ve yeni masa grupları

26 Kasım 2026, Europe/Istanbul. Pazarlama sürümü 0.9.19 korunur; Apple’a yüklenmiş Build 30 değiştirilemediğinden kullanıcının istediği dağıtım numarası 32’dir.

## Son kullanıcı talebi

- Üç bilinçli basış korunur. İlk iki basış yalnız balonu şişirir; üçüncü basış bir yeni masa grubu çağırır.
- Çağrılar arasında 30 saniye; önceki grubun oturmasını bekleme şartı yoktur.
- Yeni gruplar 3 veya 4 kişiliktir; masa kapasitesi 4 kalır. Ardışık gruplar otururken karıştırılmaz.
- Mevcut 12 kişilik giriş kuyruğu doluysa düğme TR/EN “Kuyruk dolu / Queue full” gösterir. Yer açılınca, 30 saniye de dolmuşsa yeniden açılır.
- Üçüncü basışta mevcut müşteri görselleri kapıya yürürken mevcut zemine sabit balonlar şişer ve sallanır. Gelen grup kuyruğa ulaşmadan bekleyen sayısına veya oturma planına katılmaz.
- Çift dokunma koruması, kalıcı istek kimliği, sunucu kilidi ve tekrar gönderimde aynı grup sonucu kullanılır. Sahne çıkışında animasyon zamanlayıcıları temizlenir; sunucunun kabul ettiği grup kaybolmaz.
- Paket müşterisi ve siparişi kendi otomatik akışında, masa kuyruğundan bağımsız kalır. Yeni görsel üretilmedi; kayıt veya ekonomi sıfırlanmadı.

## Doğrulama

Önceki aynı oynanış kaynağında PASS: tam npm test, çıkış 0, 196 PASS satırı (/tmp/cafe-group-calls-final.log). Build 32 kimliğiyle yeniden koşu PASS: çıkış 0, 196 PASS (/tmp/cafe-build32-tests.log). Eski üç basış regresyonu yeni tek grup isteğine uyarlandı. Bir çağrıda tek grup, 30 sn sınırı, ilk iki basışta sıfır istek, hızlı dokunma, sahne çıkışı, dolu masalar, kuyrukta yer açılması, 3+4 kişilik grupları bozmadan oturtma ve mevcut paket/teslim regresyonları geçti.

Sunucu: cafe-secure-stage revizyon 28 ACTIVE. Yalnız paylaşılan oyun motoru güncellendi; diğer uzak dosyalar ve kimlik doğrulama korundu. /health 200 (ap-southeast-2), yetkisiz /api/me 401. Gerçek oyuncu verileri test için değiştirilmedi. Şema değişmedi.

PASS: Chrome 375×667 gerçek oluşturulmuş oyun çıktısında TABLE_GROUP_BROWSER_PASS görüldü. Üç dolu masa korunurken ilk iki pompa sıfır çağrı, üçüncü pompa bir grup, hızlı çift dokunma koruması, girişe yürüyüş, 30 saniye sonrası ikinci grup ve ayrı otomatik paket müşterisi doğrulandı. Önceki başarısız fixture koşuları PASS sayılmadı.

Fiziksel iPhone, ikinci cihaz ve Apple Sandbox: çalıştırılmadı. TestFlight Build 32: Xcode imzalı arm64 Release arşivi 23:04’te tamamlandı. Arşiv Info.plist 0.9.19 / CFBundleVersion=32; Web/index.html SHA-256 kaynak çıktısıyla eşleşiyor. Xcode TestFlight Internal Only yüklemesi 23:07’de başarıyla tamamlandı. Organizer Uploaded / Build Number 32 gösterdi. Apple işlenme ve tester erişimi PASS: 26 Kasım 23:09:53 (İstanbul) tarihinde “Cafeverse OOPS Cafe 0.9.19 (32) for iOS is now available to test” bildirimi barisgur@gmail.com adresine ulaştı. Gmail kimliği: 1a2197a97c694090. Telefonda uygulamanın kurulduğu veya fiziksel kabul testleri yapıldığı iddia edilmez. Build 30 ayrı olarak daha önce yüklendi; bu yeni değişiklikleri içermez.

Oynanış kaynak commit: 1afe071; tarayıcı kabul kaydı: 93bfdbd. Build 31 dağıtılmadı, Build 32 kullanılacak.

Sürüm commit: 11b09e4. GitHub push BLOCKED: HTTPS kimlik doğrulaması yok. Yeni PR/push yapılmış gibi raporlanmadı.
