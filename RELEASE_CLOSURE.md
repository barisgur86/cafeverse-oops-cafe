# Sabit kapanış listesi — Build55 / 3 Aralık 2026

Görsel üretimi bu kapsamın dışında. Bu liste önceki maddelerin yerine geçer; cihaz/sunum işleri her sürümde yeni yazılım eksiği gibi yeniden açılmaz.

| ID | İş | Durum / kanıt |
|---|---|---|
| SW1 | Masa/paket hazırlama, teslim, tek ödül, kurtarma; oturma/ürün katmanları | PASS npm test228. Build53 oturma ve servis paneli düzeltmesi korunur. |
| SW2 | Yerel/bulut kayıt, hesap ayrımı, kesinti/yeniden açılış, çakışma kurtarma | PASS otomatik cloud-save/cloud-sync/secure-client/account testleri. Gerçek cihaz onayı D1 altında. |
| SW3 | Satın alma doğrulaması, tek işlem kimliği, atomik coin, sahip hesap, pending/cancel/retry/refund | PASS otomatik apple-signature/store/secure-economy testleri. Gerçek Apple ödeme onayı D2 altında. |
| SW4 | Coin gönderme ve hesap erişimi | PASS gift/account regresyonları. Önce/sonra50coin sunucu testi önceki kanıtla doğrulanmıştı; yeni canlı transfer yapılmadı. Alıcı telefon D1 altında. |
| SW5 | Küçük ekran/TR-EN ve servis kontrol erişimi | Build53 Chromium390×844/320×568 gerçek servis modal testi PASS; kaynak54'te değişmedi. |
| SW6 | Ses ve recovery yönlendirmesi | PASS native Swift testleri0/10/50/100,mute,stale event; session/callback/cancel/URL izolasyonu. |
| SW7 | Sahne/senkron/performance ve ekonomi kontrolü | PASS Node profil ve regresyonlar; background/menu0timer, 1000sipariş/4000hazırlık okunur profil. Ekonomi simülasyonu63servis,ilk geliştirme57.15sn,bitiş1904coin. Gerçek iPhone ölçümü D3 altında. |
| LIVE1 | Canlı sunucu, Apple sertifika/OCSP, auth negatif testleri, RLS | PASS ready/Sandbox/independent-pickup/server-backup; certificate ready:true; yetkisiz/invalid Apple/empty login reddi;9stage tabloRLS açık. Canlı oyuncu verisi değiştirilmedi. |
| PROD1 | Apple token revocation yapılandırması | Yapılandırma PASS (4 Aralık 2026): Sign in with Apple anahtarı oluşturuldu, APPLE_AUTH_CLIENT_SECRET Supabase Edge secrets içine kaydedildi. health.appleRevocation=true, Sandbox preflight PASS; yerel ES256 imzası doğrulandı. Apple geçersiz authorization_code probu invalid_grant döndürdü (invalid_client değil). Gerçek kullanıcı token revocation/hesap silme testi yapılmadı. Production backend ve cihaz kabulü ayrı; üretim hazır ilan edilmez. |
| D1 | İki gerçek cihazda cloud ve alıcı coin görünümü | BLOCKED: bu oturumda iki fiziksel iPhone kontrolü yok. SW2/SW4 testlerinin yerine geçmez. |
| D2 | Apple Sandbox gerçek satın alma/iptal/pending/iade | BLOCKED: fiziksel Apple satın alma onayı ve test hesabı oturumu yok. Otomatik JWS/işlem testleriyle karıştırılmaz. |
| D3 | Gerçek iPhone FPS/ısınma ve ilk20dk oyuncu ekonomisi | BLOCKED: fiziksel cihaz ölçümü yok. Node CPU ve deterministik simülasyonla karıştırılmaz. |

Güvenlik danışmanı: stage8sunucu tablosu policiesizRLS ile client erişimine kapalı; cloud SELECT user_id=auth.uid()+active-account. Legacy public.cafe_cloud_push anon'a kapalı, authenticated'a kasıtlı açık veauth.uid() kapsamlı SECURITY DEFINER; advisor uyarısı bu eski yola ait, yeni erişim verilmedi. Leaked password protection kapalı uyarısı mevcut; ücret/kimlik ayarları değiştirilmedi. Bunlar otomatik olarak giderildi diye raporlanmaz.

Dağıtım54 tamamlandı: arşiv/Web kimliği QA_REPORT_BUILD54.md içinde. Barış maili doğrulandı, Kubra Test54 Testing ve otomatik bildirim doğrulandı. Bu dağıtım PROD1/D1-D3 için gerçek test yapılmış olduğu anlamına gelmez.

Build55: PROD1 için offlineclientsecretkurulumaracı/testi ve eksiksecretno-networkguard eklendi. GuardEdgev33uygulandı; gerçekanahtarolmadığıiçinPROD1açık. D2kullanıcıisteğiylebeklemede. D3yazılımsimülasyonu21tariflekapsamlandı; fizikselcihazkanıtıayrı. AyrıntıQA_REPORT_BUILD55.md.

Build55 dağıtımı tamamlandı: TestFlight Testing, Barış gelen maili ve Kübra otomatik bildirimi doğrulandı. Ayrıntı QA_REPORT_BUILD55.md. PROD1/D1/D3 açık, D2 beklemede; yeni test yapılmış gibi işaretlenmedi.

4 Aralık 2026 Apple kurulumu: Key ID ASU9P5MRX2, native client com.cafeverse.oopscafe. Client secret son geçerlilik 2027-01-02 21:14:55 UTC (3 Ocak 2027 00:14:55 İstanbul); bu tarihten önce yenilenmeli. Anahtar ve JWT yalnızca ignored .signing altında 0600 izinli yerel dosyalarda; Supabase içine özel anahtar değil imzalı client secret kaydedildi. Yeni iOS build gerektirmeyen sunucu ayarıdır. Önceki PROD1 engel kayıtları tarihsel durumdur; güncel durum yukarıdaki satırdır.
