# Build53 — 3 Aralık 2026

0.9.19 korunur, CFBundleVersion53. Yeni görsel üretilmedi; kayıt, ekonomi ve hesap verisi değiştirilmedi.

## Düzeltmeler
- Oturma: yapay somon renkli bacak kıvrımları kaldırıldı. Mevcut sim-table.png sandalye ön parçaları benzersiz SVG clipPath ile öndeki misafirin alt gövdesinin önünde çizilir. Mevcut portre, ayakkabı ve müşteri kimlikleri korunur; aynı renderer ana sahne/serviste kullanılır.
- Küçük iPhone servis paneli: ses düğmesinin 52px fazladan akış satırı sahneyi aşağı taşıyor, 320×568'de servis düğmesi alt kenarı600px oluyordu. Ses aracı mevcut portre başlığına alındı; kapatma44×44. Arka sahnenin dokunma engeli korunur.
- Tarayıcı QA aracı artık gerçekten masa servis modalini açar ve varlığını zorunlu doğrular; önceki openService çağrısı aktif sipariş olmadan sadece toast gösteriyordu. Servis/coin/kapatma kontrolleri viewport ve elementFromPoint ile test edilir.

## Sonuçlar
PASS npm test226, exit0 (/tmp/cafe-build53-final.log). İlk225PASS oturma düzeltmesi, son226PASS modal düzeltmesini de içerir.
PASS Chromium390×844 ve320×568, TR/EN:12 anaekran + mağaza/hazırlama/gerçek servis modali; başlık/HUD/sekme/kontrol sınırları, dokunma örtüşmesi. 1–4 kişilik oturma gerçek tarayıcı screenshotlarında incelendi. Bunlar fiziksel iPhone testi değildir.
PASS native Swift ses matematiği:0/10/50/100,mute,clamp,stale-revision. Fiziksel hoparlör çıkışı ölçülmedi (/tmp/cafe53-audio.log).
PASS native recovery routing: mevcut session,busy callback,kısa parola,cancel,alakasız URL; gerçek giriş/mail linki değil (/tmp/cafe53-auth.log).
PASS mevcut kalabalık sahne/hidden scheduler performans regresyonları npm test kapsamında. Fiziksel FPS/termal ölçümü yok.
20dk deterministik ekonomi simülasyonu: başlangıç500,63servis,ilk250coin masa geliştirmesi57.15sn,malzeme1051,ödül2705,bitiş1904,XP2205. Tek tarif ve varsayılan8sn giriş süresi; gerçek ilk20dk oynanış olarak raporlanmaz. Ölçüm olmadan ekonomi değiştirilmedi (/tmp/cafe53-economy.json).

## Açık doğrulamalar
İki fiziksel cihaz bulut kayıt ve alıcı telefonda coin görünümü; gerçek Sandbox satın alma/iptal/pending/iade; fiziksel iPhone performansı ve20dk ekonomi. Araçlarda fiziksel cihaz kontrolü olmadığı için BLOCKED. Yeni sanat/poz/ikon ve temiz arka plan bekleyenleri tamamlandı sayılmaz. Bu build canlı veriyle test yapmaz.

Son CSS düzeltmesinden önce alınan ilk53 arşivi yüklenmedi. Son test edilen Web ile eşleşen ikinci53 arşivi dağıtılacak.
