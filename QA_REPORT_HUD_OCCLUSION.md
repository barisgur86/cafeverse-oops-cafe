# Build46 sonrası HUD örtüşme düzeltmesi

Kullanıcının iPhone ekranındaki dil/ses/menü düğmeleri kapasite kartının arkasındaydı. experience.css mobil grid kuralı cafe-layout.css tarafından display açısından geçersiz kılınmıyordu. Son katmanda display:flex!important ile tek satır garanti edildi; wallet width ve XP satırının eski important/grid stilleri kaldırıldı. Marka daralan alanda taşmaz.

PASS npm test217/exit0 (/tmp/cafe-hud-fix.log). Chromium390×844 ve320×568 TR/EN15 ekran kontrolleri PASS. Yeni test HUD satır yüksekliğini ve elementFromPoint ile düğmelerin üstünde başka öğe bulunmadığını doğrular. İlk320px koşusunda testin kendi debug düğmesi örtüşmeye yol açtı; debug düğmesi test boyunca pointer-events:none yapıldı ve yeniden PASS alındı.

Kaynak düzeltmesi henüz yeni iOS arşivine/TestFlight'a yüklenmedi. Telefonda Build46 bu düzeltmeyi içermez. Oyuncu verisi ve görseller değiştirilmedi.
