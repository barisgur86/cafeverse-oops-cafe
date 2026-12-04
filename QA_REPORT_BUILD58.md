# Build 58 — 4 Aralık 2026

Marketing 0.9.19, CFBundleVersion58. Düzeltme kaynak commit27e08b5.

- Kayıt veya kapasite değiştiğinde artık sahip olunmayan masaların yerel siparişleri/dönüş animasyonları temizlenir; eski canonical siparişlerden tekrar eklenmez. Belirsiz teslim kayıtları ödül kurtarması için ayrı korunur.
- Kamerada kullanıcı henüz kaydırmadıysa ve WebView kaydırmayı sıfıra döndürürse yeniden merkezlenir. Pointer/wheel etkileşiminden sonra kullanıcının konumu korunur.
- PASS npm test231, exit0, /tmp/cafe-build58.log. Yeni regresyon: kapasite1 iken eski table2/3 kayıtları dönmez, left sipariş kaybolur, coin değişmez.
- Oyuncuya özgü sıfırlama önceki açık talebe göre canlı kayıtta yapıldı; kaynak koda kullanıcı verisi veya yedek eklenmedi. Bu build diğer oyuncuların eşyalarını sıfırlamaz.
- Gerçek iPhone oynanışı bu oturumda yapılmadı. Önceki fiziksel cihaz/ödeme kabul sınırları devam eder.

Release arşiv ve TestFlight sonucu doğrulandıkça aşağıya eklenecek.
