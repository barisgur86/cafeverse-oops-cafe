# 0.9.19 Build48 — Coin formu ve iPhone dikey görünüm

2 Aralık2026. Build47 üzerine hazırlanır; oyuncu kayıtları, ekonomi, satın alınmış/gönderilebilir bakiye kuralları ve mevcut görseller korunur.

## Düzeltmeler
- Coin gönderme formunda ortak paged-catalog overflow:hidden!important kuralı kaydırmayı engelliyordu. Players ekranındaki form için tek dikey scroll alanı geri getirildi. Klavye/focus sonrası kendi kafe kodu ve alıcı başlığına geri ulaşılabilir.
- Kafe kodu değişince eski hata mesajı ve eski alıcı temizlenir. Doğrulanmamış alıcıyla gönderme etkinleşmez. Kendi kafe koduna transfer engeli korunur.
- iPhone Debug/Release yalnızca UIInterfaceOrientationPortrait. iPad'e ait mevcut4yön listesi korunur. Kullanıcının yatay görünümden vazgeçme kararı uygulanır.

## Doğrulama
- Coin formu düzeltmesi sonrası npm test218PASS/exit0,/tmp/cafe-build48-final.log.
- Yeni birim regresyonu: kendi kodu ağ isteği olmadan reddedilir; kod düzeltilince eski hata/alıcı silinir; gönderme kapalı ve iki bakiye aynı kalır.
- Gerçek Chromium390×844 ve320×568 TR/EN: kendi kodunun üstten kesilmemesi, miktar focus'una kayma ve üste dönüş, alıcı başlığının görünür olması, alıcısız düğmenin kapalı olması, kayıt değişmemesi PASS. tools/gift-layout-local.mjs yalnızca atıl yerel fixture; gerçek hesap/transfer yok.
- Native Swift ses ve hesap URL/recovery routing kontrolleri PASS (/tmp/cafe48-audio.log,/tmp/cafe48-auth.log).
- Dikey iPhone/iPad yapılandırma testi PASS; son tam test tekrarı /tmp/cafe-build48-release.log içinde takip ediliyor.

## Sınırlar ve kalanlar
Fiziksel iPhone/ikinci cihaz yok; gerçek Apple giriş, mail doğrulama/şifre sıfırlama, iki cihaz bulut senkronu, Sandbox satın alma/pending/iptal/iade ve gerçek iki hesap coin gönderme/ziyaret/takas testleri BLOCKED. Otomatik testler bunların yerine geçmez. Canlı hesap ve veri değişmedi. Yeni görseller teslim edilmedi. PR connector403 ve web GitHub giriş engeli nedeniyle oluşturulmadı; main merge edilmedi. Bu işleri tamamlanmış olarak raporlamıyoruz.

Release48 arşivi, Apple yükleme/işleme ve Barış/Kübra test erişimi henüz tamamlanmadı.

Son tam test PASS:219PASS/exit0,/tmp/cafe-build48-release.log. Kaynak commit a6fb5e6 GitHub Desktop push complete ile gönderildi.
Release archive PASS: /Users/barisgur/Library/Developer/Xcode/Archives/2026-12-02/Cafeverse 2.12.2026, 22.40.xcarchive. Info.plist0.9.19/48; iPhone orientations yalnızcaPortrait, iPad4yön korunmuş; Web test paketiyle birebir aynı, SHA25600ee03ffe76d5b7bfc50f59b0c3b0a98f335f9e08149a75c50a85e011d74e9ca. Xcode App upload complete / Cafeverse0.9.19(48) uploaded doğrulandı. Apple işleme ve test erişimi takip ediliyor.

TestFlight erişimi PASS: Apple “Cafeverse OOPS Cafe0.9.19(48) for iOS is now available to test.” maili barisgur@gmail.com adresine2Aralık2026 22:49:51 İstanbul saatinde geldi (Gmail1a2384e6798a3fa8). Kubra Test grubuna48 eklendi; Automatically notify testers işaretli gönderildi ve0.9.19(48) satırındaTesting doğrulandı. Kübra'nın kendi posta kutusu okunmadı; otomatik bildirim etkin. Fiziksel iPhone/Sandbox kabul testleri dağıtımla yapılmış sayılmaz.
