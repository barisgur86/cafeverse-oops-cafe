# 0.9.19 Build47

Build46 üzerine mobil HUD örtüşme düzeltmesi. Eski experience.css mobil grid kuralı dil/ses/menü düğmelerini ikinci satıra düşürüp kapasite kartının arkasında bırakıyordu. cafe-layout.css tek satır flex düzenini kesinleştirir; cüzdan ve XP satırı eski grid/font/wrapping kurallarından bağımsızdır. Mevcut görseller/kayıtlar/ekonomi korunur.

PASS: npm test217,exit0,/tmp/cafe-build47.log. HUD değişikliği Chromium390×844 ve320×568 TR/EN15 ekran akışında kontrol edildi; düğme satırı ve elementFromPoint örtüşme kontrolü PASS. Fiziksel iPhone testi yapılmadı. QA_REPORT_HUD_OCCLUSION.md ayrıntıları içerir.

Marketing0.9.19 korunur; dağıtılan iki target yapılandırmasında build47. Xcode Release archive başlatıldı; imza/yükleme/Apple işleme sonuçları bekleniyor. Barış veKübra Test grubu erişimi yükleme sonrası doğrulanacak.

Release Swift derleme/link PASS. Xcode son22:09 raporunda BuildInProgress in Sign Cafeverse.app; macOS özel anahtar izni bekleniyor.47 arşivi/yüklemesi henüz tamamlanmadı.
