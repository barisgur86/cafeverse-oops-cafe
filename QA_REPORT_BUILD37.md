# Build 37 — Küçük iPhone ekranları

0.9.19 (37). Kompakt dikey başlık iki satırda; dört araç düğmesi en az 44×44. Uzun bakiye/XP metni sarılır. Sahne üstü araçlar başlığa yer bırakır. Sipariş paneli yüksekliği sınırlı ve kaydırılabilir. Form, dialog ve menü genişlikleri ekranla sınırlı; kurulum formu uzun içerikte kaydırılabilir.

PASS: npm test çıkış 0, 211 PASS satırı. İlk koşu rastgele üç kişilik grupların toplamı 9 olduğunda yanlışlıkla dolu kuyruk bekleyen eski Build33 testini buldu. Test artık kalan üç yere son grubun kabulünü, ardından dolu kuyruğun reddini kontrol ediyor; üretim oyun mantığı değiştirilmedi. İkinci tam koşu başarılı.

PASS: gerçek oluşturulan uygulama, yerel sahte hesap, Chrome iframe 390×763 ve 375×667. TR/EN ana kafe, menü, tarif, gardırop, dekor, geliştirme, coin gönder, koleksiyon, dünyalar, görevler, ziyaret, kapı, mağaza, hazırlama ve servis dialog sınırları; 12.345.678 bakiye; başlık hedefleri 44 piksel. 390×844 de PASS. Her ölçüde iki dil × 15 ekran/pencere; toplam 90 ekran durumu kontrol edildi. Fiziksel iPhone 14 testi yapılmadı.

Release arşivi ve harici dağıtım henüz yapılmadı. Build36 aynı dil düzeltmesiyle harici yüklendi; Build37 ek ekran düzeltmelerini içerir.

Release PASS: /Users/barisgur/Library/Developer/Xcode/Archives/2026-11-29/Cafeverse 29.11.2026, 18.34.xcarchive; Info.plist 0.9.19 / 37, Web SHA256 eşit. Xcode App Store Connect yüklemesi “Cafeverse 0.9.19 (37) uploaded” ile tamamlandı. App Store Connect Processing doğrulandı; harici grup / beta review henüz bekleniyor. Production yayını yapılmadı.

Harici dağıtım SUBMITTED: 0.9.19 (37), Kubra Test grubuna eklendi (2 testçi); Automatically notify testers açık. App Store Connect grup satırı Waiting for Review doğrulandı. Apple onayı henüz alınmadı; harici test erişimi henüz doğrulanmadı. Onur testçi kaydı iPhone14 / iOS26.6.1 üzerinde eski 0.3.1 sürümünü kurmuş gösteriyordu; iPhone14 ekran şikayeti güncel sürüm üzerinde fiziksel olarak yeniden üretilmiş sayılmaz.
