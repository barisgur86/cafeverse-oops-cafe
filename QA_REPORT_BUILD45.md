# Build45 — Küçük HUD, alt menü ve açılır sipariş paneli

0.9.19/45. HUD cüzdanı mağazaya açılır, ayrı +Coin kaldırıldı; dil/ses/menü44px hedeflerle kalır.320px ekranda logo yer açmak için gizlenir. Bilgi kartı küçük iki sütuna alınır. Araçlar dört düğmeli alt dock: Kafe/Geliştir/Dekor/Gardırop. Masa ve paket sekmeleri canlı doluluk/aktif sipariş adetlerini korur.

Sipariş ayrıntıları başlangıçta kapalı. Aç/kapa düğmesi aria-expanded ve aria-controls taşır, repaint veya seçili masa/paket değişimi açık durumu sıfırlamaz. Hazırla/servis et ana işlemi her durumda görünür kalır. Ayrıntı bölümü kendi içinde kayar; açılma dünya sahnesini yeniden ölçeklemez. Hesap kaydı/ekonomi/sipariş kimlikleri ve mevcut görseller korunur. Build44 P0 değişikliklerini de içerir.

Yeni compact-cafe testi: tek cüzdan/mağaza, dört araç, aç/kapa, repaint devamlılığı, paket sayaçları, TR/EN ve panel işlemlerinde board/coin mutasyonu olmaması.

Tarayıcı:390×844 ve844×390 TR/EN geçti.320×568 ilk koşusunda ayrıntı açıkken ana işlem viewport dışına çıktı; ayrıntı flex alanına scroll ve sabit ana işlem satırı uygulanarak yeniden test edilecek. Eski experience.css top kuralının alt menüyü yukarı taşıması son sırada yüklenen cafe-layout.css ile düzeltildi.

Fiziksel iPhone/Apple Sandbox satın alma testleri yapılmadı. Release arşivi ve TestFlight henüz tamamlanmadı.

Son ekran testleri PASS:320×568,390×844 ve844×390 gerçek Chromium yerel sahne; TR/EN, HUD/dock viewport sınırları, panel-dock ayrılığı, açık/kapalı ana işlem erişimi, sahnenin panel açılınca yeniden boyutlanmaması ve paket sayaçları.320px hatasının nedeni eski flex-wrap:wrap kuralıydı; panel nowrap ve scroll yalnızca ayrıntı alanında olacak şekilde düzeltildi. COMPACT_BROWSER_PASS her üç ölçüde doğrulandı. Son otomatik koşu217PASS/exit0; son CSS değişikliği sonrası normal build exit0 ve üç tarayıcı testi geçti.
