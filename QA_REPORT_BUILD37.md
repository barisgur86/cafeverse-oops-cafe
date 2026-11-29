# Build 37 — Küçük iPhone ekranları

0.9.19 (37). Kompakt dikey başlık iki satırda; dört araç düğmesi en az 44×44. Uzun bakiye/XP metni sarılır. Sahne üstü araçlar başlığa yer bırakır. Sipariş paneli yüksekliği sınırlı ve kaydırılabilir. Form, dialog ve menü genişlikleri ekranla sınırlı; kurulum formu uzun içerikte kaydırılabilir.

PASS: npm test çıkış 0, 211 PASS satırı. İlk koşu rastgele üç kişilik grupların toplamı 9 olduğunda yanlışlıkla dolu kuyruk bekleyen eski Build33 testini buldu. Test artık kalan üç yere son grubun kabulünü, ardından dolu kuyruğun reddini kontrol ediyor; üretim oyun mantığı değiştirilmedi. İkinci tam koşu başarılı.

PASS: gerçek oluşturulan uygulama, yerel sahte hesap, Chrome iframe 390×763 ve 375×667. TR/EN ana kafe, menü, tarif, gardırop, dekor, geliştirme, coin gönder, koleksiyon, dünyalar, görevler, ziyaret, kapı, mağaza, hazırlama ve servis dialog sınırları; 12.345.678 bakiye; başlık hedefleri 44 piksel. 390×844 de PASS. Her ölçüde iki dil × 15 ekran/pencere; toplam 90 ekran durumu kontrol edildi. Fiziksel iPhone 14 testi yapılmadı.

Release arşivi ve harici dağıtım henüz yapılmadı. Build36 aynı dil düzeltmesiyle harici yüklendi; Build37 ek ekran düzeltmelerini içerir.

Release PASS: /Users/barisgur/Library/Developer/Xcode/Archives/2026-11-29/Cafeverse 29.11.2026, 18.34.xcarchive; Info.plist 0.9.19 / 37, Web SHA256 eşit. Xcode App Store Connect yüklemesi “Cafeverse 0.9.19 (37) uploaded” ile tamamlandı. App Store Connect Processing doğrulandı; harici grup / beta review henüz bekleniyor. Production yayını yapılmadı.
