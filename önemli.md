# NUE CRAFT COFFEE & ROASTERY — ÖNEMLİ PROJE REHBERİ & GÖREV LİSTESİ

## 1. Marka Kimliği & Renk Paleti (`nue-trase.pdf` & `NUE-Marka-Hikayesi-Kahveler-ve-Web-Briefi.txt`)
- **Marka:** NUE Craft Coffee & Roastery — *Çıplak Kahve Kavurma Sanatı*
- **Ana İfadeler:** `Çıplak Kahve Kavurma Sanatı` · `Her kahvenin kendine özgü bir karakteri vardır.` · `Yeni Tat, Yeni Deneyim` · `Üretmek İçin Buluşalım`
- **Ana Renkler (Resmî Marka Paleti):**
  - NUE Bordo (Primary): `#782C38` / Koyu Bordo `#561C26` / Gece Bordo `#361018`
  - Krem Beyaz (Zemin): `#FAF6EE` / Sıcak Kâğıt `#F3ECE0` / Koyu Yunan Motifi Tonu `#E4D7C4`
  - Kavrulmuş Mürekkep (Metin): `#22191A`
  - Antik Altın / Pirinç Vurgu: `#B8925A`
  - Kahve Paket Renkleri:
    - Türk Kahvesi (500 g): `#9C482C` (Terracotta / Bakır)
    - Platinum Espresso (1000 g): `#782C38` (NUE Bordo)
    - Filtre Kahve (1000 g): `#1C5044` (Orman Yeşili)
    - Dibek Kahvesi (500 g): `#0E4B46` (Ege Petrol)
- **İletişim & Künye:**
  - Telefon & WhatsApp: `0553 025 36 52` (`tel:+905530253652`, `https://wa.me/905530253652`)
  - E-posta: `erdalkartaler@gmail.com`
  - Instagram: `@nuecraftcoffeeroastery` (`https://www.instagram.com/nuecraftcoffeeroastery/`)
  - Web: `www.nuecraftcoffee.com`
  - Adres: `Yükseltepe Mah. Karakeçili Cad. No 74/A, Keçiören / Ankara`
  - İşletme Kayıt No: `TR-06-K-097752`
  - Google Maps Koordinatları: `40.0029209, 32.8007767`
  - Maps Linki: `https://www.google.com/maps/place/NUE+CRAFT+COFFEE%26ROASTERY/@40.0028362,32.8007459,757m/data=!3m1!1e3!4m17!1m10!3m9!1s0x14d34b934da87b65:0xaeadf516cc217ab1!2sNUE+CRAFT+COFFEE%26ROASTERY!8m2!3d40.0029209!4d32.8007767!10e5!14m1!1BCgIgAQ!16s%2Fg%2F11mt1h67x4!3m5!1s0x14d34b934da87b65:0xaeadf516cc217ab1!2sNUE+CRAFT+COFFEE%26ROASTERY!8m2!3d40.0029209!4d32.8007767!16s%2Fg%2F11mt1h67x4?hl=tr`
- **Editör Kısıtları (Bölüm 10 — ASLA İHLAL ETME):**
  - Örnek ambalajlardaki `26.10.2026` / `26.10.2028` tarihlerini sabit ürün bilgisi olarak yazma.
  - "Çıplak" ifadesini tüm ürünler katkısız/tek bileşenli gibi sunma (Dibek'te kahve kreması vardır).
  - Sabit fiyat, teslimat süresi veya doğrulanmamış kavurma derecesi uydurma.

## 2. Teknoloji Yığını (En Güncel Sürümler)
- React 19 + TypeScript + Vite + Node/npm
- Tailwind CSS v4 (`@tailwindcss/vite`)
- `animejs` (en güncel sürüm — yoğun kolaj, çizim, plak, maskot ve scroll etkileşimleri)
- `framer-motion` (sticky scroll tiyatrosu + 3D tilt + sayfa geçişleri)
- `react-router-dom` (6 rota: Ana Sayfa + 4 Kahve Sayfası + İletişim/Konum)
- `lucide-react`

## 3. Sayfa & Sahne Mimarisi
1. **Index (`/`):**
   - **Sahne 0 (Açılış — Ortadan Ayrılan Kahve Çekirdeği):**
     - `kahveçekirdeği detaylı.jpg` arka planı temizlenip tam orta damar çizgisinden SOL/SAĞ iki parçaya ayrılır.
     - Ortada `nue-logo-beyaz.png` + `diger-ilustrasyon-beyaz-filtre.png` (beyaz logo ve N-U-E ekibi).
     - Sağda ve solda Yunan desenleri, antik bulut/güneş kolajları (`kolaj tarzı`) ve `985e9b01144adb72d7721099f59f5c53.jpg` tarzı yırtık gazete/kâğıt kolajları üzerinde kahve sözleri.
     - Scroll yaptıkça çekirdek yarıkları ve kolajlar sağa/sola açılır, logo ve illüstrasyon yukarı süzülür.
   - **Sahne 1 (Kavurma Atölyesi — N, U, E Birleşimi):**
     - Krem-beyaz zemin + bir ton koyu Yunan sütunu, meander ve kahve detaylarıyla otantik Yunan kahvehanesi atmosferi.
     - Ortada `ana-sahne-bordo-ekipman.png` (kavurma makinesi) + etrafında Yunan sütunları ve mimari kemer.
     - Scroll sırasıyla:
       1. Üstten yavaşça `ana-sahne-bordo-u-tam.png` iner -> makineye oturduğunda `ana-sahne-bordo-u.png` formuna geçer.
       2. Soldan yavaşça `ana-sahne-bordo-n-tam.png` gelir -> makineye oturduğunda `ana-sahne-bordo-n.png` formuna geçer.
       3. Sağdan yavaşça `ana-sahne-bordo-e-tam.png` gelir -> makineye oturduğunda `ana-sahne-bordo-e.png` formuna geçer.
       4. Tam birleşimde `ana-sahne-bordo.png` bütünleşik sahnesi oluşur.
     - Her karakter gelirken görüntüyü kapatmayacak yan boşluklarda `985e9b01144adb72d7721099f59f5c53.jpg` tarzı yırtık kâğıt kolajlarıyla NUE kahve detayları açılır.
   - **Sahne 2 (Kırmızı Plak & Dönen Kahve Seçkisi):**
     - `plak.png` dokusundan üretilmiş tam dairesel **kırmızı plak** + plağa değen metalik **pikap kolu (tonearm)**.
     - Scroll ettikçe (ve tıklanarak) plak döner; her çeyrek dönüşte 4 kahveden birinin **yalnızca ön yüzü** (`kahveler/...-on`) ve yanında Yunan motifli yırtık kâğıt kolajında o kahvenin bilgisi görünür.
     - Kahve paketine veya butona tıklandığında ilgili kahvenin detay sayfasına gidilir.
   - **Sahne 3 (6 Adımda Üretim Özeti + Alt Bölüm İletişim & Harita):**
     - `nue-trase.pdf` 2. sayfadaki 6 adımlı sipariş özeti ve işletme çağrısı.
     - En altta NUE logosu, telefon, WhatsApp, e-posta, Instagram ve canlı **Google Maps** lokasyonu.
2. **4 Ayrı Kahve Sayfası (`/kahve/turk-kahvesi`, `/kahve/platinum-espresso`, `/kahve/filtre-kahve`, `/kahve/dibek-kahvesi`):**
   - Menü barından ve plaktan doğrudan erişim.
   - Kahvenin **arkalı ve önlü** fotoğrafları (interaktif 3D ön/arka çevirme + yan yana görünüm).
   - Referans matcha bardağı görselindeki gibi kahve paketinin üstüne/sağına/soluna yerleştirilmiş **NUE maskotları** (`ana ilustrasyon` & `diger ilustrasyonlar`), çevrede Yunan sütun/meander ve kolaj motifleri.
   - Brief'teki tam hikâye, içindekiler, gramaj, ayrı blokta hazırlama önerisi, işletme notu, saklama bilgisi.
   - **Sipariş Ver** butonu -> ürün, adet ve kullanım seçimiyle `https://wa.me/905530253652` WhatsApp'a ön doldurulmuş Türkçe mesajla yönlendirir (+ kopyala / ara yedeği).
3. **İletişim & Lokasyon Sayfası (`/iletisim`):**
   - Canlı Google Maps (`40.0029209, 32.8007767`) + Yol Tarifi linki.
   - Adres, telefon (`tel:+905530253652`), e-posta (`erdalkartaler@gmail.com`), Instagram, WhatsApp iletişim tuşu.
   - İnteraktif 6 adımlı Sipariş & İşletme Teklif Oluşturucu (WhatsApp taslağı oluşturur).
   - `pinterest foto` & Yunan motifleriyle zenginleştirilmiş kolaj sunumu + SSS.

## 4. Görev Listesi (Task List)
- [x] T1: Tüm marka belgeleri, `nue-trase.pdf`, görseller, illüstrasyonlar ve referans Melora mimarisi incelendi.
- [x] T2: `önemli.md` proje rehberi ve görev listesi oluşturuldu.
- [x] T3: Python görsel işleme boru hattı (`tools/build_assets.py`) ile tüm 10500px illüstrasyonların piksel-hizalı web optimize sürümleri, ortadan kesilmiş kahve çekirdeği yarıkları, şeffaf kahve paketleri (ön/arka), tam dairesel kırmızı plak, pikap kolu, Yunan sütunu/kemer/güneş/bulut kolaj parçaları ve yırtık gazete dokularının üretilmesi.
- [x] T4: En güncel React + TS + Vite + Tailwind CSS v4 + Anime.js + Framer Motion + React Router projesinin (`web/`) kurulumu ve derleme kontrolü.
- [x] T5: Veri katmanı (`src/data/nueData.ts`) — brief'teki tüm 4 kahve, marka hikâyesi, 6 adım, SSS, günlük ve WhatsApp mesaj oluşturucunun eksiksiz yazılması.
- [x] T6: Kolaj, Yunan motifleri ve Anime.js bileşen kütüphanesi (`src/components/CollageMotifs.tsx`, `src/components/Layout.tsx`).
- [x] T7: Ana Sayfa (`src/pages/HomePage.tsx` & `src/components/HomeStages.tsx`) — Sahne 0 (Ayrılan Çekirdek + Logo/Ekip), Sahne 1 (N-U-E Kavurma Birleşimi + Yırtık Kâğıt Notları), Sahne 2 (Dönen Kırmızı Plak + Pikap Kolu + 4 Kahve Ön Yüz), Sahne 3 (6 Adım + Alt İletişim & Harita).
- [x] T8: 4 Kahve Detay Sayfası (`src/pages/CoffeeDetailPage.tsx`) — Paket üstünde/yanında oturan NUE maskotları, arkalı önlü fotoğraf inceleme, hazırlama önerisi, Yunan kolajları, canlı WhatsApp sipariş kutusu.
- [x] T9: İletişim & Lokasyon Sayfası (`src/pages/ContactPage.tsx`) — Google Maps, iletişim kartları, 6 adımlı interaktif WhatsApp sipariş oluşturucu, SSS ve `pinterest foto` + Yunan kolajları.
- [x] T10: TypeScript typecheck, Vite production build, canlı tarayıcı/sunucu doğrulaması (görsel + scroll + tüm 6 rota + WhatsApp/Maps linkleri) ve `önemli.md` final güncellemesi.

