# Build 41 — Rastgele 1–4 kişilik masa grupları

29 Kasım 2026. Marketing version 0.9.19, hazırlanmış build 41.

Her yeni masa çağrısı 1–4 kişilik grup seçer. Tekrarlanan istek aynı grubu döndürür. Son 1–2 kuyruk yeri kullanılabilir; 12 kişilik kapasite aşılmaz. Kapıya yürüyen ve girişte bekleyen görseller tam grup sayısını gösterir. Grup bütün olarak bir masaya oturur, küçük gruplar dörde tamamlanmaz. Kapıdaki avatar sırası oturma ve yürüme sahnelerinde korunur; sunucu avatarları kendi kabul sayısından türetir. Eski avatar kaydı olmayan siparişler desteklenir. Paket akışı, görseller, kayıtlar ve ekonomi korunur.

PASS: tests/party-sizes.mjs; 1/2/3/4 yürüyüş ve giriş sayıları, grup bütünlüğü, avatarlar, tekrar çağrı, yeniden açılış, son 1/2 kuyruk yeri.
PASS: gerçek tarayıcıda oluşturulan uygulama, yerel test hesabı. Sırasıyla 1/2/3/4 kişi kapıda; üç masada 1/2/3 kişi, dördüncü grup 4 kişi kapıda bekliyor. PARTY_BROWSER_PASS. Canlı oyuncu kaydı kullanılmadı.

NOT RUN: fiziksel iPhone oynanışı, Xcode arşivi ve TestFlight41 yüklemesi. Önceki TestFlight build40 bu değişiklikleri içermez.

PASS: npm test exit0, 214 PASS satırı; git diff --check. Eski 3/4-only çağrı beklentileri yeni 1–4 kuralına güncellendi; eşzamanlı çağrı, kuyruk kapasitesi ve idempotency kontrolleri korundu.
PASS: Supabase cafe-secure-stage revision31 ACTIVE. Revision30 canlı kaynaklarından yalnızca engine.generated.mjs içinde dört satır değiştirildi; yeniden indirilen 16 dosyanın tamamı beklenen içerikle eşit. /health200, oturumsuz /api/me401. Mevcut kimlik doğrulama korundu, migration gerekmedi ve canlı oyuncu verisi test amacıyla değiştirilmedi.

Release: 29 Kasım23:48 arşivi oluşturuldu. Info.plist0.9.19/41; arşiv Web/index.html test edilmiş iOS/App/Web/index.html ile byte eşit ve guestAvatars içeriyor. Xcode App Store Connect yüklemesi başlatıldı; Apple sonucu henüz doğrulanmadı.

Upload PASS: Xcode “Cafeverse 0.9.19 (41) uploaded” / “App upload complete” doğrulandı. Apple işleme ve test erişimi kontrol ediliyor.

Dahili TestFlight erişimi PASS: Apple’ın “Cafeverse OOPS Cafe 0.9.19 (41) for iOS is now available to test.” maili barisgur@gmail.com adresine 29 Kasım23:54:49 İstanbul saatinde geldi. Gmail ID1a22916ccae9b0b1. Fiziksel iPhone oynanışı yapılmadı; kullanıcı TestFlight’tan Güncelle ile kurabilir.
