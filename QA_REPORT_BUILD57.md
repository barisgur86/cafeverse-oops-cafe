# Build 57 — 4 Aralık 2026

Marketing 0.9.19; build 57. Kaynak düzeltme 884c4d0.

## Değişiklik
Telefonda dikey kafe sahnesi HUD ve alt panel arasında kalan yüksekliği doldurur. Mevcut SVG ve görseller korunur; daha geniş sahne yatay kaydırılabilir. Menü ve sipariş kontrolleri sahnenin dışında sabit kalır. İlk açılışta merkezlenir; coin/sipariş yeniden çizimi kaydırma konumunu sıfırlamaz. Oyuncu kaydı/ekonomi değişmez.

## Doğrulama
Otomatik testler ve Release arşiv kimliği aşağıda tamamlandıkça kaydedilir. Fiziksel iPhone testi yapılmadı. Önceki gerçek cihaz/Apple ödeme/hesap silme kabul testleri otomatik testlerle tamamlanmış sayılmaz.

## Dağıtım
Build57 hazırlığı başladı. TestFlight yükleme, Apple işleme ve test grupları ayrı doğrulanacak. Önceki Apple oturumu kapalıydı; kullanıcı girişinin yenilenmesi istendi. Mail gönderildiği henüz doğrulanmadı.

PASS npm test: 230 PASS, exit0, /tmp/cafe-build57-final.log. Son merkezleme düzeltmesi lateCSS overflow sonrası bir kez merkezler ve sonraki pan konumunu korur. Gerçek tarayıcı PHONE_LAYOUT_PASS: 390x763 (ilk kamera ölçümü), 320x568 (son paket); TR/EN tüm temel ekranlar. Son kamera 390px viewport / 686px sahne / 386px yükseklik / scrollLeft148, merkez doğrulandı.
Release arşivi: /Users/barisgur/Library/Developer/Xcode/Archives/2026-12-04/Cafeverse 4.12.2026, 23.10.xcarchive. 0.9.19 (57), Web test edilen paketle birebir SHA256 6b75f4d487969d2a03c6e95c494bb84297be4559557372c2dc14ad8d3cc9a7f8. Önceki 23.03 arşivi kullanılmadı; son düzeltmeli 23.10 arşivi dağıtıma seçildi. CLI archive sandbox Swift plug-in engeli (exit65) ardından normal Xcode Release arşivi başarılı.

## Doğrulanmış teslim
Xcode App upload complete: 0.9.19 (57). Apple build UUID 3d6706e5-3ab6-4f15-b32c-78385ab2cfec. Gelistirici Testi dahili grup1testçi; Kubra Test dış grup2testçi erişimi mevcut. Automatically notify testers işaretli Submit for Review tamamlandı; Kubra Test Builds sayfasında 57 Testing doğrulandı. Kübra ve Onur grupta korundu. Barış Gmail gelen TestFlight maili: 4 Aralık 2026 23:15:38 İstanbul, id1a242b2bbd376e0e, subject Cafeverse OOPS Cafe 0.9.19 (57) for iOS is now available to test. Kübra bildirimi Apple üzerinden tetiklendi; kendi posta kutusu teslimi erişim olmadığından doğrulanmadı. Kaynak commit c7fba70 GitHub’a gönderildi. Fiziksel iPhone görünümü ve gerçek ödeme testleri bu dağıtımla PASS sayılmaz.
