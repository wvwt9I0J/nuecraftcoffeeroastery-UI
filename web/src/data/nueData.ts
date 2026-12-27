export interface MascotPlacement {
  src: string;
  alt: string;
  positionClass: string;
  rotate: number;
  floatDelay: number;
}

export interface CoffeeProduct {
  id: "turk" | "espresso" | "filtre" | "dibek";
  slug: string;
  trackNo: string;
  vinylAngle: number;
  name: string;
  shortName: string;
  quote: string;
  weightGrams: number;
  weightLabel: string;
  formLabel: string;
  accentHex: string;
  accentBgClass: string;
  frontImg: string;
  backImg: string;
  storyParagraphs: string[];
  shortDescription: string;
  ingredients: string;
  brewGuide: string;
  b2bNote: string;
  ctaLabel: string;
  characterRole: string;
  requiresGrindChoice: boolean;
  defaultEquipment: string;
  mascots: MascotPlacement[];
}

export const BRAND = {
  name: "NUE Craft Coffee & Roastery",
  shortName: "NUE",
  slogan: "Çıplak Kahve Kavurma Sanatı",
  collectionLine: "Her kahvenin kendine özgü bir karakteri vardır.",
  discoveryLine: "Yeni Tat, Yeni Deneyim",
  collabLine: "Üretmek İçin Buluşalım",
  phoneDisplay: "0553 025 36 52",
  phoneHref: "tel:+905530253652",
  whatsappBase: "https://wa.me/905530253652",
  email: "erdalkartaler@gmail.com",
  emailHref: "mailto:erdalkartaler@gmail.com",
  web: "www.nuecraftcoffee.com",
  instagramHandle: "@nuecraftcoffeeroastery",
  instagramHref: "https://www.instagram.com/nuecraftcoffeeroastery/",
  addressLine1: "Yükseltepe Mah. Karakeçili Cad. No 74/A",
  addressLine2: "Keçiören / Ankara",
  fullAddress: "Yükseltepe Mah. Karakeçili Cad. No 74/A, Keçiören / Ankara",
  registrationNo: "TR-06-K-097752",
  originCountry: "Türkiye",
  storageNote: "Serin, kuru ve kokusuz yerde saklayınız. Direkt güneş ışığından koruyunuz.",
  batchNote: "Üretim, son tüketim tarihi ve parti bilgisi için elinizdeki ürünün ambalajını kontrol ediniz.",
  mapsCoords: { lat: 40.0029209, lng: 32.8007767 },
  mapsUrl:
    "https://www.google.com/maps/place/NUE+CRAFT+COFFEE%26ROASTERY/@40.0028362,32.8007459,757m/data=!3m1!1e3!4m17!1m10!3m9!1s0x14d34b934da87b65:0xaeadf516cc217ab1!2sNUE+CRAFT+COFFEE%26ROASTERY!8m2!3d40.0029209!4d32.8007767!10e5!14m1!1BCgIgAQ!16s%2Fg%2F11mt1h67x4!3m5!1s0x14d34b934da87b65:0xaeadf516cc217ab1!2sNUE+CRAFT+COFFEE%26ROASTERY!8m2!3d40.0029209!4d32.8007767!16s%2Fg%2F11mt1h67x4?hl=tr",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=40.0029209,32.8007767+(NUE+CRAFT+COFFEE+%26+ROASTERY)&hl=tr&z=16&output=embed",
};

export const COFFEES: CoffeeProduct[] = [
  {
    id: "turk",
    slug: "turk-kahvesi",
    trackNo: "01",
    vinylAngle: 0,
    name: "NUE Türk Kahvesi",
    shortName: "Türk Kahvesi",
    quote: "“Seninkini biliyorum.”",
    weightGrams: 500,
    weightLabel: "500 g",
    formLabel: "Öğütülmüş Kahve Çekirdeği",
    accentHex: "#9C482C",
    accentBgClass: "bg-[#9C482C]",
    frontImg: "/media/coffees/turk-on.webp",
    backImg: "/media/coffees/turk-arka.webp",
    storyParagraphs: [
      "Kapıdan girer girmez mutfaktan bir ses gelir. “Seninki hâlâ orta mı?” Aradan yıllar geçmiş, ev değişmiş, mutfağın dolapları yenilenmiş. Ama biri kahvenizi nasıl içtiğinizi hatırlıyor.",
      "Cezveye iki fincan su girer. Fincanlardan biri, kulpundaki küçücük çatlaktan hemen tanıdığınız o eski fincan. Kahve ağır ağır kabarırken ayaküstü başlayan sohbet masaya taşınır. Daha ilk yudumu almadan, sanki en son dün görüşmüşsünüz gibi kaldığınız yere dönersiniz.",
      "NUE Türk Kahvesi’ni en çok böyle anlara yakıştırıyoruz. Birinin sizin için suyu bir fincan fazla koyduğu anlara.",
    ],
    shortDescription:
      "Cezvede pişirmek için öğütülmüş NUE Türk Kahvesi, tek kişilik molalardan kalabalık misafirliklere kadar fincan sayısını sizin belirlediğiniz bir kahve geleneğini sürdürüyor.",
    ingredients: "Öğütülmüş Kahve Çekirdeği",
    brewGuide:
      "Fincanınızla ölçtüğünüz suyu ve kahveyi cezveye alın. Şeker kullanıyorsanız başta ekleyin. Karıştırıp kısık ateşte ısıtın. Köpük yükseldiğinde ocaktan alıp fincana dökün. Telvenin çökmesi için biraz bekleyin.",
    b2bNote:
      "Fincan ölçünüzü ve günlük servis adedinizi paylaşın. Paket ihtiyacınızı birlikte hesaplayalım.",
    ctaLabel: "Türk Kahvesi için sipariş talebi oluştur",
    characterRole: "N cezveyi ocağa koyar; fincan sayısını muhabbet belirler.",
    requiresGrindChoice: false,
    defaultEquipment: "Cezve",
    mascots: [
      {
        src: "/media/mascots/mascot-diger-n-sticker.webp",
        alt: "N karakteri cezveyle Türk kahvesi hazırlıyor",
        positionClass: "-top-4 left-2 sm:left-4 w-36 sm:w-44",
        rotate: -8,
        floatDelay: 0,
      },
      {
        src: "/media/mascots/mascot-e-tam-sticker.webp",
        alt: "E karakteri kahve paketini tutuyor",
        positionClass: "-bottom-4 right-2 sm:right-6 w-28 sm:w-36",
        rotate: 6,
        floatDelay: 420,
      },
    ],
  },
  {
    id: "espresso",
    slug: "platinum-espresso",
    trackNo: "02",
    vinylAngle: 90,
    name: "NUE Platinum Espresso",
    shortName: "Platinum Espresso",
    quote: "Kapı açılmadan önceki ilk fincan.",
    weightGrams: 1000,
    weightLabel: "1000 g",
    formLabel: "Çekirdek Kahve",
    accentHex: "#782C38",
    accentBgClass: "bg-[#782C38]",
    frontImg: "/media/coffees/espresso-on.webp",
    backImg: "/media/coffees/espresso-arka.webp",
    storyParagraphs: [
      "Saat sekize beş var. Sandalyeler yerinde, bardaklar tezgâhta. Kapının kilidi henüz çevrilmedi. İçeriden önce öğütücünün sesi geliyor, ardından fincana düşen ilk damlalar.",
      "Barista ilk espressoyu kendi için hazırlıyor. Bir yudum alıyor, değirmeni azıcık ayarlıyor ve bir fincan daha çıkarıyor. Bu kez yanındaki arkadaşına uzatıyor. İkisi de aynı anda başını sallıyor. Artık kapı açılabilir.",
      "Gün boyunca o tezgahtan onlarca farklı sipariş geçecek. Birine süt eklenecek, biri buzla buluşacak, bir diğeri küçük fincanında kalacak. Hepsinin başlangıcı, sabahın o sessiz beş dakikasında.",
    ],
    shortDescription:
      "NUE Platinum Espresso, kahvesini demlemeden hemen önce öğütmek isteyenler için çekirdek hâlinde sunulur. Tek başına espresso olarak tadabilir, latte ve cappuccino gibi sütlü tariflerde kullanabilirsiniz.",
    ingredients: "Çekirdek Kahve",
    brewGuide:
      "Çekirdekleri espressoya uygun incelikte öğütün. Makinenizin sepetine uygun miktarı kullanın. İlk denemede kahve miktarını ve fincana aldığınız espressoyu ölçün. Bir sonraki denemede yalnızca öğütme ayarını değiştirerek tadı karşılaştırın.",
    b2bNote:
      "Menünüzdeki sade ve sütlü içeceklerin dağılımını, makinenizi ve günlük espresso sayınızı birlikte değerlendirelim.",
    ctaLabel: "Platinum Espresso için sipariş talebi oluştur",
    characterRole: "U küçük fincana espresso doldurur; gün sabahın ilk ayarıyla başlar.",
    requiresGrindChoice: true,
    defaultEquipment: "Espresso Makinesi / Öğütücü",
    mascots: [
      {
        src: "/media/mascots/mascot-u-tam-sticker.webp",
        alt: "U karakteri taze espresso çekirdeği döküyor",
        positionClass: "-top-4 right-2 sm:right-6 w-36 sm:w-44",
        rotate: 7,
        floatDelay: 120,
      },
      {
        src: "/media/mascots/mascot-n-tam-sticker.webp",
        alt: "N karakteri kavurma kolunu ayarlıyor",
        positionClass: "-bottom-4 left-2 sm:left-6 w-28 sm:w-36",
        rotate: -5,
        floatDelay: 520,
      },
    ],
  },
  {
    id: "filtre",
    slug: "filtre-kahve",
    trackNo: "03",
    vinylAngle: 180,
    name: "NUE Filtre Kahve",
    shortName: "Filtre Kahve",
    quote: "Bir fincan daha çıkar mı?",
    weightGrams: 1000,
    weightLabel: "1000 g",
    formLabel: "Öğütülmüş Kahve Çekirdeği",
    accentHex: "#1C5044",
    accentBgClass: "bg-[#1C5044]",
    frontImg: "/media/coffees/filtre-on.webp",
    backImg: "/media/coffees/filtre-arka.webp",
    storyParagraphs: [
      "Sabah masaya tek bir kupa koydunuz. Filtreye kahveyi eklediniz, ilk suyu döktünüz. Tam o sırada yan odadan biri seslendi. “Bana da kalır mı?”",
      "Büyük kupayı dolaba geri koyup iki küçük fincan çıkardınız. Demlikteki kahveyi paylaştırdınız. Bilgisayar bir süre daha kapalı kaldı. O sabah kahvaltıda konuşmaya fırsat bulamadığınız her şeyi, kahve soğuyana kadar konuştunuz.",
      "NUE Filtre Kahve’nin paketinde N, U ve E’yi aynı masanın etrafında görürsünüz. Ortada tek bir demlik var. Masada her zaman bir fincan daha açacak yer de var.",
    ],
    shortDescription:
      "NUE Filtre Kahve, filtreyle demlemeye hazır öğütülmüş kahvedir. Tek kupalık bir sabah kahvesi ya da masadaki herkes için bir demlik hazırlarken miktarı ihtiyacınıza göre ayarlayabilirsiniz.",
    ingredients: "Öğütülmüş Kahve Çekirdeği",
    brewGuide:
      "İlk deneme için 250 ml suya 15 g kahveyle başlayabilirsiniz. Kâğıt filtre kullanıyorsanız önce sıcak suyla durulayıp durulama suyunu dökün. Kahveyi ekleyin ve ekipmanınıza uygun şekilde demleyin. Daha yoğun bir fincan için sonraki demlemede kahve miktarını biraz artırın.",
    b2bNote:
      "Bir seferde kaç fincan demlediğinizi ve gün içindeki servis saatlerinizi paylaşın. Günlük tüketim planınızı birlikte çıkaralım.",
    ctaLabel: "Filtre Kahve için sipariş talebi oluştur",
    characterRole: "Filtre kahve demlenirken N, U ve E aynı masada buluşur.",
    requiresGrindChoice: false,
    defaultEquipment: "Filtre Kahve Makinesi / V60",
    mascots: [
      {
        src: "/media/mascots/mascot-diger-filtre-sticker.webp",
        alt: "N, U ve E aynı masada filtre kahve paylaşıyor",
        positionClass: "-bottom-5 right-0 sm:right-3 w-40 sm:w-52",
        rotate: 4,
        floatDelay: 200,
      },
      {
        src: "/media/mascots/mascot-diger-u-sticker.webp",
        alt: "U karakteri sıcak su dökerek kahve demliyor",
        positionClass: "-top-4 left-2 sm:left-4 w-36 sm:w-44",
        rotate: -7,
        floatDelay: 600,
      },
    ],
  },
  {
    id: "dibek",
    slug: "dibek-kahvesi",
    trackNo: "04",
    vinylAngle: 270,
    name: "NUE Dibek Kahvesi",
    shortName: "Dibek Kahvesi",
    quote: "Bir kokuyu hatırlamak.",
    weightGrams: 500,
    weightLabel: "500 g",
    formLabel: "Geleneksel Baharatlı Karışım",
    accentHex: "#0E4B46",
    accentBgClass: "bg-[#0E4B46]",
    frontImg: "/media/coffees/dibek-on.webp",
    backImg: "/media/coffees/dibek-arka.webp",
    storyParagraphs: [
      "Sofra toplanmış, çay bardakları mutfağa gitmiş. Ev sahibi bu kez küçük fincanlarla geri dönüyor. Fincanı daha dudaklarınıza götürmeden tanıdık bir koku alıyorsunuz. Nereden tanıdığınızı çıkaramıyorsunuz.",
      "“İçinde ne var?” Cevabı duyunca hatırlıyorsunuz. Kakule. Bir zamanlar mutfak dolabının en üst rafında duran, kapağı açılır açılmaz kokusu etrafa yayılan o küçük kavanoz.",
      "NUE Dibek Kahvesi’nde Türk kahvesine menengiç kahvesi, toz kakule ve kahve kreması eşlik ediyor. Kakulenin kokusu, menengicin kendine özgü tadı ve kremanın verdiği kıvam aynı fincanda buluşuyor. Sofrada yeni bir sohbet açmaya bazen tek bir baharat yetiyor.",
    ],
    shortDescription:
      "Türk kahvesini menengiç kahvesi, toz kakule ve kahve kremasıyla bir araya getiren NUE Dibek Kahvesi, baharat kokusunu ve kremalı bir dokuyu sevenler için hazırladığımız karışım.",
    ingredients: "Menengiç Kahvesi, Türk Kahvesi, Toz Kakule, Kahve Kreması",
    brewGuide:
      "Karışımı fincanınızla ölçtüğünüz suyla cezvede iyice karıştırın. Kısık ateşte yavaşça ısıtın. Kabarmaya başladığında fincana aktarın. İlk yudumdan sonra damak zevkinize göre tatlandırın.",
    b2bNote:
      "Menünüzde geleneksel kahvelere eşlik edecek baharatlı ve kremalı bir seçenek olarak sunabilirsiniz.",
    ctaLabel: "Dibek Kahvesi için sipariş talebi oluştur",
    characterRole: "E dibek başında çalışır; kakule ve menengiç kokusu sohbeti açar.",
    requiresGrindChoice: false,
    defaultEquipment: "Cezve",
    mascots: [
      {
        src: "/media/mascots/mascot-diger-3-sticker.webp",
        alt: "E karakteri dibek başında karışım hazırlıyor",
        positionClass: "-bottom-5 right-1 sm:right-4 w-40 sm:w-48",
        rotate: 5,
        floatDelay: 150,
      },
      {
        src: "/media/mascots/mascot-n-tam-sticker.webp",
        alt: "N karakteri dibek paketini inceliyor",
        positionClass: "-top-4 left-3 sm:left-6 w-28 sm:w-36",
        rotate: -7,
        floatDelay: 480,
      },
    ],
  },
];

export const CHARACTER_SCENE_NOTES = [
  {
    key: "u",
    letter: "U",
    eyebrow: "I · ÇEKİRDEĞİ TANIMAK",
    headline: "Çıplak Kahve Kavurma Sanatı",
    body: "Adımızı Fransızcada “çıplak” anlamına gelen nue sözcüğünden alıyoruz. Bizim için çıplaklık, bir çekirdeği olduğu gibi tanımaya ve ona doğru ısı ile zamanı vermeye gösterdiğimiz özen.",
    tag: "ÜSTTEN HAZNEYE · İLK ADIM",
  },
  {
    key: "n",
    letter: "N",
    eyebrow: "II · KAVURMA USTALIĞI",
    headline: "Kavurmayı ne zaman bitirirsiniz?",
    body: "Çekirdeğin rengi koyulaşırken kokusu dönüşür, ardından makineden ilk çıtırtılar duyulur. Ustalık o ânı fark etmekte; kararın son sözü ise sizin fincanınızda.",
    tag: "SOLDAN KAVURUCUYA · ISI & ZAMAN",
  },
  {
    key: "e",
    letter: "E",
    eyebrow: "III · AÇIKLIK & BİRLİKTE ÜRETİM",
    headline: "Evden kafeye aynı özen",
    body: "Evde cezve başında bekleyen biriyle sabah servisine hazırlanan kafenin beklentisi farklıdır. Kavurma, öğütme, paketleme ve tedariki tüketiminize göre birlikte planlarız.",
    tag: "SAĞDAN PAKETLEMEYE · TAZE TEDARİK",
  },
];

export const ORDER_STEPS_SUMMARY = [
  { num: "01", title: "İhtiyacınızı Belirleyin", desc: "Evde, kafede, restoranda ya da ofiste; kahvenizi nerede ve nasıl hazırlayacağınızı belirleyin." },
  { num: "02", title: "Kahve Seçimi", desc: "Türk Kahvesi, Platinum Espresso, Filtre Kahve ve Dibek Kahvesi arasından damak zevkinize uygun seçkiyi inceleyin." },
  { num: "03", title: "Kavurma Tercihi", desc: "Standart ürünümüzü seçin ya da işletmeniz için fincanda aradığınız tadı birlikte değerlendirelim." },
  { num: "04", title: "Öğütme Tercihi", desc: "Ekipmanınıza göre çekirdek veya uygun incelikte öğütme seçeneklerini belirleyelim." },
  { num: "05", title: "Sipariş Miktarı", desc: "Paket adedinizi seçin; işletmeler için günlük fincan tüketiminize göre düzenli tedarik planlayalım." },
  { num: "06", title: "Siparişinizi Oluşturun", desc: "Tercih özetinizi WhatsApp’a aktarın veya bizi arayın; fiyat ve teslimatı birlikte netleştirelim." },
];

export const WORK_PRINCIPLES = [
  { title: "Ustalık", desc: "Isıyı, zamanı ve öğütmeyi fincandaki sonuçla birlikte değerlendiririz." },
  { title: "Açıklık", desc: "Paketin içinde ne olduğunu, kahvenin hangi biçimde sunulduğunu açıkça anlatırız." },
  { title: "Birlikte Üretim", desc: "İlk sorumuz, kahveyi nerede ve nasıl hazırlayacağınızdır." },
  { title: "Devamlılık", desc: "İşletmelerin sipariş miktarını günlük tüketimleriyle birlikte planlarız." },
];

export const FAQS = [
  {
    q: "NUE ne demek?",
    a: "Fransızcada “çıplak” anlamına gelir. Çekirdeğin karakterini tanımaya ve kavurma kararlarımızı ona göre vermeye “Çıplak Kahve Kavurma Sanatı” diyoruz.",
  },
  {
    q: "Ev için kahve siparişi verebilir miyim?",
    a: "Evet. Kahvenizi, paket adedini ve kullandığınız demleme yöntemini telefonla veya WhatsApp üzerinden paylaşabilirsiniz.",
  },
  {
    q: "Hangi kahveyi öğütmem gerekiyor?",
    a: "Platinum Espresso çekirdek hâlinde sunulur. Türk Kahvesi ve Filtre Kahve öğütülmüştür. Dibek Kahvesi ise cezvede hazırlayabileceğiniz bir karışımdır.",
  },
  {
    q: "Dibek kahvesinde hangi malzemeler var?",
    a: "Menengiç kahvesi, Türk kahvesi, toz kakule ve kahve kreması bulunur.",
  },
  {
    q: "İşletmem için hangi bilgileri paylaşmalıyım?",
    a: "Menünüzü, kullandığınız ekipmanı, günlük yaklaşık servis sayısını ve varsa mevcut tüketim miktarınızı iletin. Miktarı bilmiyorsanız birlikte hesaplayabiliriz.",
  },
  {
    q: "Kahvemi nasıl saklamalıyım?",
    a: "Paketi serin, kuru, kokusuz ve doğrudan güneş ışığı almayan bir yerde saklayın. Her kullanımdan sonra ağzını sıkıca kapatın.",
  },
  {
    q: "Fiyatı ve teslimat tarihini nasıl öğrenebilirim?",
    a: "Ürünü, miktarı ve teslimat bölgesini ekibimize iletin. Güncel fiyatı ve teslimat seçeneklerini siparişinizi kesinleştirmeden önce birlikte netleştirelim.",
  },
];

export function formatWeight(grams: number): string {
  if (grams >= 1000) {
    const kg = grams / 1000;
    return `${Number.isInteger(kg) ? kg : kg.toFixed(1).replace(".", ",")} kg`;
  }
  return `${grams} g`;
}

export function buildWhatsAppUrl(message: string): string {
  return `${BRAND.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export function getCoffeeBySlug(slug?: string): CoffeeProduct | undefined {
  return COFFEES.find((c) => c.slug === slug);
}

