# Build 40 — Ayrı Oyuncu Kedi

0.9.19 (40). Mevcut Uykucu Kedi ID cat, fiyat100 ve pencere önü anchor835/195 korunur; orijinal decor-cat.svg HEAD ile byte eşitliği doğrulandı. Yeni pet playfulcat, Oyuncu Kedi / Playful Cat,100coin. Ayrı sahiplik ve yerleştirme kaydı. Satın alınan fakat yerleştirilmemiş pet sahnede görünmez.

Oyuncu Kedi ön koridorda 640/620 →860/620 →980/565 →başlangıç rotasını izler. Ön katmanda; tek gölge, ayrı pati/kuyruk/yön animasyonları. Pointer events none; masa veya servis durumuna yazmaz. Hareketi Azalt ve mevcut scene-paused animasyon durdurma kuralı korunur. Uykucu Kedi yerinden kaldırılmadı veya değiştirilmedi.

PASS: npm test exit0, 213 PASS satırı. Yeni tests/playful-cat.mjs: iki ayrı pet, ownership/placement, tek dolaşan kedi, sabit önizleme, rota sınırları,100coin idempotent satın alma ve yeniden açılış.
PASS: Chrome gerçek oluşturulan uygulama, yerel sahte hesap,390×763. İki kedi birlikte görüldü. Uykucu anchor835/195; Oyuncu anchor640/620. Değişen translate230px→147px ve zıt pati açıları/kuyruk rotasyonu yürüyüşü doğruladı. Fiziksel iPhone testi değildir.

Sunucu PASS: cafe-secure-stage revision29 canlı kaynakları üzerinden sadece engine.generated katalog alanına playfulcat:100 eklendi. Revision30 ACTIVE; yeniden indirilen kaynaklarda tek değişen dosya ve tek katalog eklemesi doğrulandı. Mevcut doğrulama/auth yapılandırması korundu. /health200; oturumsuz /api/me401. Canlı oyuncu verisi test amacıyla değiştirilmedi; DB migration gerekmedi.

NOT RUN: Build40 Xcode arşivi ve TestFlight yüklemesi. Build38 önceki görsel sürümüdür; yeni kediyi içermez.

Release PASS: 29 Kasım /Users/barisgur/Library/Developer/Xcode/Archives/2026-11-29/Cafeverse 29.11.2026, 22.32.xcarchive. Info.plist0.9.19/40, Web SHA256 test edilmiş oluşturulan paketle eşit; playful-cat-roam içeriyor. Xcode App Store Connect yükleme ekranı “Cafeverse 0.9.19 (40) uploaded” doğrulandı. Harici grup ve iPhone erişimi henüz kontrol ediliyor; production yayını yapılmadı.

Harici dağıtım SUBMITTED: Build38 bekleyen inceleme talebi Remove from Review ile geri çekildi; en son Build40 Kubra Test grubuna (2 testçi) eklendi. Automatically notify testers açık. Submit for Review tamamlandı; 0.9.19 (40) Waiting for Review doğrulandı. Apple UUID3068cf4a-fb43-40a1-914b-ac8c00ebf908. Harici testçi erişimi henüz yok; Apple onayı bekleniyor.

Dahili iPhone erişimi PASS: Apple available-to-test maili barisgur@gmail.com için 29 Kasım22:38:18 İstanbul saatinde geldi; Gmail1a228d0c13a9ded5. Bu erişim harici beta onayından ayrıdır. Fiziksel iPhone oynanışı test edilmedi.
