# Build 30 — telefondaki video sonrası servis gecikmesi

26 Kasım 2026, Europe/Istanbul. Pazarlama sürümü 0.9.19; build 30. Temel: yayınlanmış Build 29.

## Telefonda gözlenen durum

`ScreenRecording_11-26-2026 21-22-42_1.MP4` 2:14,79 sürüyor. Build numarası videoda gösterilmiyor; Build 29 tesliminden hemen sonraki kayıt bağlamında incelendi. Yaklaşık 29,9–30,5 saniyede poşet animasyonu görünür. İki paket teslimi sonunda bakiyeye birer 35 coin ekleniyor: 8152→8187, hazırlık maliyeti sonrası 8170→8205. Bu kayıt masa servisi kabulünü doğrulamıyor. Uzun “Guests are coming…”, hazırlık beklemesi, teslim zaman aşımı ve ödül geldiği halde “Checking order…” yazısı gözleniyor.

## Kök nedenler ve değişiklikler

- Video zaman aralığının Supabase loglarında Avrupa bölgesindeki servis isteği 11270 ms, sipariş açılışı 10022 ms, hazırlık 7421 ms. Veritabanı Sydney’de. Aynı sabit Supabase fonksiyonuna, aynı yetkilendirme/istek gövdesi/işlem kimliğiyle Sydney yönlendirmesi eklendi. Bir kez yönlendirir; belirsiz mutasyonu tekrar çalıştırmaz. Sırlar istemciye taşınmaz. Supabase’in resmi bölgesel çağrı mekanizması kullanılıyor: https://supabase.com/docs/guides/functions/regional-invocation
- Sunucu düzeltmesi revizyon 27 olarak canlıya alındı; Build 29 da yararlanır. `/health` 200 ve `x-cafe-database-region=ap-southeast-2`, yetkisiz `/api/me` 401 doğrulandı. Sıcak sağlık ölçümü 1,279 sn; ilk soğuk ölçüm 5,661 sn. Bunlar kimlik doğrulanmış oyun sonrası hız ölçümü değildir; gerçek kullanıcı gecikmesinin düzelmesi henüz doğrulanmadı.
- İstemci pano kaydı: aynı anda tekrar tekrar kuyruğa yazılmak yerine tek uçuşta birleştirilir; kayıt değişmişse yalnız en son durum için bir ek gönderim yapılır. Okuma kurtarması kuyruk arkasında beklemez.
- Teslim beklerken çağrı adımlarını atlayan genel `busy` engeli kaldırıldı; çağrının kendi tekrar-giriş koruması sürüyor. Üç çağrı adımı teslim sürerken tamamlanıyor.
- Otomatik teslim onayı geldiğinde manuel kontrol düğmesi bırakılıyor. Geç gelen hata veya eski açık-sipariş yanıtı yeni onayı geri alamıyor; tekrar teslim/ödül açılmıyor.
- Servis başlığının iki satırlı İngilizce metni ayrı etiket alanında tutuluyor.

## Doğrulama

PASS: tam `npm test` (çıkış 0); bölgesel tek yönlendirme ve auth/gövde/kimlik koruma; PostgreSQL/PGlite ekonomi, hesap yaşam döngüsü, mevcut servis regresyonları; Build 30 yarışı (otomatik onay + manuel kontrol), eski yanıt, tek ödül; 20 pano kaydının bir uçuş + bir son durum olarak birleşmesi; teslim sürerken üç adımlı çağrı.

PASS: WebKit 375×667 gerçek oluşturulmuş uygulama kontrolü: BUILD30_BROWSER_PASS. Üç ürün hazırlama, üç ayrı masa ve art arda üç paket teslimi, 700 ms animasyon, çift dokunmada tek ödül ve TR/EN başlık alanları doğrulandı. Tam npm test kaydında 191 PASS satırı vardır.
Fiziksel iPhone: bu video önceki davranışı doğruluyor; Build 30 telefonda test edilmedi. Apple Sandbox/ikinci cihaz ve gerçek performans sonrası ölçümü yapılmadı. Kullanıcı kayıtları ve ekonomik kurallar sıfırlanmadı.

Release PASS: Xcode arm64 Release arşivi 22:00’da tamamlandı. Arşiv Info.plist: 0.9.19 / CFBundleVersion=30; Web/index.html kaynak çıktısıyla SHA-256 eşleşiyor. Xcode TestFlight Internal Only yüklemesi 22:08’de başarıyla tamamlandı; Organizer Build Number 30 ve Uploaded durumunu gösterdi. Apple işleme/erişim onayı henüz bekleniyor.

Kaynak commit: 98a176e. GitHub push BLOCKED: HTTPS kimlik doğrulaması yok; push/PR oluşturulmadı.

Apple kullanılabilirlik doğrulaması: yükleme sonrası e-posta aramasında Build 30 bildirimi henüz yok. App Store Connect web oturumu login sayfasına yönleniyor; işleme/tester erişim durumu doğrulanamadı.
