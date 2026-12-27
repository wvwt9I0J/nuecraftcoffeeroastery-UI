import { useEffect, useRef, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { animate } from "animejs";
import {
  ArrowLeft,
  ArrowRight,
  Coffee,
  Flame,
  Info,
  MessageCircle,
  Package,
  Phone,
  RotateCw,
  ShieldCheck,
  Store,
} from "lucide-react";
import {
  BRAND,
  COFFEES,
  buildWhatsAppUrl,
  getCoffeeBySlug,
} from "../data/nueData";
import {
  CollageStar,
  GreekCrest,
  GreekMeanderRule,
  RevealBlock,
  TiltCollageCard,
  TornNewspaperCard,
  useAnimeStagger,
} from "../components/CollageMotifs";

export function CoffeeDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const coffee = getCoffeeBySlug(slug);
  const [side, setSide] = useState<"front" | "back">("front");

  const stageRef = useRef<HTMLDivElement>(null);
  const galleryRef = useAnimeStagger(".coffee-gallery-card", [slug]);

  useEffect(() => {
    setSide("front");
  }, [slug]);

  useEffect(() => {
    const root = stageRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const pouch = root.querySelector(".pouch-hero-core");
    const mascots = root.querySelectorAll(".mascot-perched");

    if (pouch) {
      animate(pouch, {
        scale: [0.88, 1],
        opacity: [0, 1],
        duration: 820,
        ease: "outExpo",
      });
    }
    if (mascots.length) {
      animate(mascots, {
        scale: [0.55, 1],
        opacity: [0, 1],
        translateY: [24, 0],
        duration: 880,
        delay: (_el, i) => 180 + (i ?? 0) * 160,
        ease: "outElastic(1, .68)",
      });
      const floatAnim = animate(mascots, {
        translateY: [-6, 6],
        duration: 2900,
        delay: (_el, i) => (i ?? 0) * 450,
        alternate: true,
        loop: true,
        ease: "inOutSine",
      });
      return () => { floatAnim.pause(); };
    }
  }, [slug]);

  if (!coffee) {
    return <Navigate to="/kahve/turk-kahvesi" replace />;
  }

  const otherCoffees = COFFEES.filter((c) => c.id !== coffee.id);
  const whatsappHref = buildWhatsAppUrl(
    `Merhaba NUE, ${coffee.name} (${coffee.weightLabel}) sipariş vermek istiyorum.`
  );

  return (
    <div className="w-full overflow-x-clip pt-20 sm:pt-24">
      {/* HERO PRODUCT DIORAMA: COFFEE POUCH WITH PERCHED NUE MASCOTS + GREEK COLLAGES */}
      <section className="relative py-12 sm:py-16 px-5 sm:px-10 greek-coffee-wallpaper border-b-2 border-bordo/15 overflow-hidden">
        <img
          src="/media/collage/greek-column-cream.webp"
          alt=""
          className="pointer-events-none select-none hidden xl:block absolute -left-14 bottom-0 h-[86%] w-auto opacity-65"
        />
        <img
          src="/media/collage/greek-column-cream.webp"
          alt=""
          className="pointer-events-none select-none hidden xl:block absolute -right-14 bottom-0 h-[86%] w-auto opacity-65"
        />
        <img
          src="/media/collage/greek-sun.webp"
          alt=""
          className="pointer-events-none select-none absolute top-20 left-6 w-24 sm:w-28 opacity-55"
        />
        <img
          src="/media/collage/greek-cloud-right.webp"
          alt=""
          className="pointer-events-none select-none absolute bottom-4 right-6 w-40 opacity-50"
        />
        <img
          src="/media/collage/bean-stamp-bordo.webp"
          alt=""
          className="pointer-events-none select-none absolute top-14 right-24 w-24 opacity-12 -rotate-12"
        />

        <div className="max-w-[1340px] mx-auto relative z-10">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-bordo hover:text-bordo-deep transition-colors"
            >
              <ArrowLeft size={14} /> Ana Sayfaya Dön
            </Link>
            <span className="text-[11px] uppercase tracking-[0.22em] font-bold text-bordo/70">
              PLAK {coffee.trackNo} / 04 · {coffee.weightLabel}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* LEFT 6 COLS: INTERACTIVE 3D FRONT/BACK POUCH + PERCHED NUE MASCOT STICKERS */}
            <div ref={stageRef} className="lg:col-span-6 flex flex-col items-center">
              <div className="relative w-full max-w-[430px] sm:max-w-[470px] aspect-[4/4.6] flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-8 inset-y-4 arch-frame border-2 border-gold/55 shadow-[0_24px_60px_rgba(52,16,24,0.16)] overflow-hidden"
                  style={{
                    background: `radial-gradient(circle at 50% 42%, ${coffee.accentHex}28 0%, #EFE6D8 72%)`,
                  }}
                >
                  <div className="absolute inset-3 arch-frame border border-bordo/15" />
                </div>

                <div className="pouch-hero-core relative z-20 w-[230px] sm:w-[270px] h-[380px] sm:h-[440px] perspective-1200">
                  <div
                    onClick={() => setSide((s) => (s === "front" ? "back" : "front"))}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSide((s) => (s === "front" ? "back" : "front"));
                      }
                    }}
                    aria-label="Kahve paketini ön ve arka yüz arasında çevir"
                    style={{
                      transform: side === "back" ? "rotateY(180deg)" : "rotateY(0deg)",
                      transition: "transform 760ms cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                    className="relative w-full h-full preserve-3d cursor-pointer"
                  >
                    <img
                      src={coffee.frontImg}
                      alt={`${coffee.name} ön yüzü`}
                      className="absolute inset-0 w-full h-full object-contain backface-hidden drop-shadow-[0_28px_36px_rgba(34,25,26,0.34)]"
                    />
                    <img
                      src={coffee.backImg}
                      alt={`${coffee.name} arka yüzü ve etiket bilgileri`}
                      style={{ transform: "rotateY(180deg)" }}
                      className="absolute inset-0 w-full h-full object-contain backface-hidden drop-shadow-[0_28px_36px_rgba(34,25,26,0.34)]"
                    />
                  </div>
                </div>

                {coffee.mascots.map((m) => (
                  <div
                    key={m.src}
                    className={`mascot-perched pointer-events-none absolute z-30 ${m.positionClass}`}
                  >
                    <img
                      src={m.src}
                      alt={m.alt}
                      style={{ transform: `rotate(${m.rotate}deg)` }}
                      className="w-full h-auto drop-shadow-[0_14px_20px_rgba(34,25,26,0.28)] select-none"
                    />
                  </div>
                ))}

                <CollageStar className="w-8 h-8 absolute top-6 right-8 z-30" spin />
                <CollageStar className="w-6 h-6 absolute bottom-10 left-8 z-30" spin />
              </div>

              <div className="mt-6 flex items-center gap-3 z-20">
                <button
                  type="button"
                  onClick={() => setSide("front")}
                  className={`px-5 py-2 rounded-full text-xs uppercase tracking-[0.18em] font-bold border transition-all cursor-pointer ${
                    side === "front"
                      ? "bg-bordo text-cream border-bordo shadow-md"
                      : "bg-cream text-bordo border-bordo/30 hover:border-bordo"
                  }`}
                >
                  Ön Yüz
                </button>
                <button
                  type="button"
                  onClick={() => setSide((s) => (s === "front" ? "back" : "front"))}
                  className="p-2.5 rounded-full bg-parchment border border-bordo/25 text-bordo hover:bg-bordo hover:text-cream transition-colors cursor-pointer"
                  aria-label="Paketi çevir"
                >
                  <RotateCw size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => setSide("back")}
                  className={`px-5 py-2 rounded-full text-xs uppercase tracking-[0.18em] font-bold border transition-all cursor-pointer ${
                    side === "back"
                      ? "bg-bordo text-cream border-bordo shadow-md"
                      : "bg-cream text-bordo border-bordo/30 hover:border-bordo"
                  }`}
                >
                  Arka Yüz
                </button>
              </div>
            </div>

            {/* RIGHT 6 COLS: PRODUCT IDENTITY + DIRECT WHATSAPP ORDER CTA & PACKAGING COLOR NOTICE */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <GreekCrest label={`NUE SEÇKİSİ · ${coffee.weightLabel}`} tone="bordo" />
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-bordo leading-[1.02]">
                  {coffee.name}
                </h1>
                <p className="font-script text-3xl sm:text-4xl text-ink/90">{coffee.quote}</p>
                <p className="text-sm sm:text-base text-ink/80 leading-relaxed">
                  {coffee.shortDescription}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-cream-soft border border-bordo/15 shadow-xs">
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-bordo font-bold">Net Miktar</span>
                  <span className="font-display text-xl font-bold text-ink">{coffee.weightLabel}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-cream-soft border border-bordo/15 shadow-xs">
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-bordo font-bold">Sunum Biçimi</span>
                  <span className="text-xs sm:text-sm font-semibold text-ink">{coffee.formLabel}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-cream-soft border border-bordo/15 shadow-xs">
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-bordo font-bold">İçindekiler</span>
                  <span className="text-xs font-semibold text-ink">{coffee.ingredients}</span>
                </div>
              </div>

              {/* DIRECT ORDER CARD — ONLY SİPARİŞ VER + PACKAGING COLOR VARIATION INFO */}
              <div className="p-6 sm:p-7 rounded-2xl bg-bordo text-cream shadow-2xl border-2 border-gold/45 space-y-5 relative overflow-hidden">
                <div className="space-y-1">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-gold-bright font-bold">
                    NUE Craft Coffee &amp; Roastery
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-cream">
                    {coffee.name} · {coffee.weightLabel}
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-[220px] inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-cream text-bordo text-xs sm:text-sm uppercase tracking-[0.2em] font-bold hover:bg-gold-bright hover:text-ink transition-colors shadow-xl"
                  >
                    <MessageCircle size={18} /> Sipariş Ver
                  </a>
                  <a
                    href={BRAND.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-full border border-cream/40 text-cream text-xs uppercase tracking-[0.18em] font-semibold hover:bg-cream/15 transition-colors"
                  >
                    <Phone size={15} /> {BRAND.phoneDisplay}
                  </a>
                </div>

                <div className="p-3.5 rounded-xl bg-bordo-night/55 border border-gold/35 flex items-start gap-2.5 text-xs text-cream/90 leading-relaxed">
                  <Info size={16} className="text-gold-bright shrink-0 mt-0.5" />
                  <p>
                    <strong>Bilgilendirme:</strong> Paketlerdeki ambalaj ve etiket rengi değişiklik gösterebilir.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STORY vs BREWING GUIDE */}
      <section className="py-20 px-5 sm:px-10 bg-cream relative overflow-hidden">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <RevealBlock className="lg:col-span-7">
            <TornNewspaperCard
              eyebrow="KAHVENİN HİKÂYESİ"
              title={`${coffee.name} — ${coffee.quote}`}
              footerTag={coffee.characterRole}
              rotate={-0.8}
            >
              <div className="space-y-4 pt-2 text-sm sm:text-base leading-relaxed text-ink/85">
                {coffee.storyParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </TornNewspaperCard>
          </RevealBlock>

          <div className="lg:col-span-5 space-y-6">
            <RevealBlock delay={0.08} className="p-7 rounded-2xl bg-bordo-deep text-cream border border-gold/40 shadow-xl space-y-3">
              <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-gold-bright font-bold">
                <Flame size={14} /> Hazırlama Önerisi
              </div>
              <h3 className="font-display text-2xl font-bold text-cream">
                Fincanda En İyi Denge İçin
              </h3>
              <p className="text-sm text-cream/88 leading-relaxed">{coffee.brewGuide}</p>
            </RevealBlock>

            <RevealBlock delay={0.14} className="p-6 rounded-2xl bg-parchment/75 border border-bordo/20 space-y-3">
              <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-bordo font-bold">
                <Store size={14} /> İşletmeler İçin
              </div>
              <p className="text-sm text-ink/85 leading-relaxed">{coffee.b2bNote}</p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-bold text-bordo hover:text-bordo-deep"
              >
                WhatsApp’tan İletişime Geç <ArrowRight size={13} />
              </a>
            </RevealBlock>

            <RevealBlock delay={0.18} className="p-6 rounded-2xl bg-cream-soft border border-bordo/15 space-y-2.5 text-xs text-ink/80">
              <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-bordo font-bold">
                <ShieldCheck size={14} /> Ambalaj &amp; Saklama Bilgileri
              </div>
              <p><strong>Üretici:</strong> {BRAND.name} · Kayıt No: {BRAND.registrationNo}</p>
              <p><strong>Menşe Ülke:</strong> {BRAND.originCountry} · {BRAND.addressLine2}</p>
              <p><strong>Saklama:</strong> {BRAND.storageNote}</p>
              <p className="text-bordo font-medium">Paketlerdeki ambalaj ve etiket rengi değişiklik gösterebilir.</p>
              <p className="text-ink/65">{BRAND.batchNote}</p>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* FRONT & BACK FULL PACKAGE INSPECTION GALLERY */}
      <section className="py-18 px-5 sm:px-10 bordo-roast-wallpaper text-cream border-t-4 border-gold/40">
        <div className="max-w-[1260px] mx-auto space-y-12">
          <div className="text-center space-y-2">
            <GreekCrest label="ARKALI ÖNLÜ PAKET DETAYI" tone="gold" />
            <h2 className="font-display text-3xl sm:text-4xl font-bold">
              Paketin İki Yüzünü Yakından İnceleyin
            </h2>
            <p className="text-xs text-cream/80">
              Bilgi: Paketlerdeki ambalaj ve etiket rengi değişiklik gösterebilir.
            </p>
          </div>

          <div ref={galleryRef} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="coffee-gallery-card">
              <TiltCollageCard>
                <div className="p-8 rounded-3xl bg-cream text-ink border-2 border-gold/45 shadow-2xl flex flex-col items-center text-center gap-4">
                  <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-bordo/10 text-bordo text-[10px] uppercase tracking-[0.22em] font-bold">
                    <Package size={12} /> Ön Yüz · İllüstrasyon
                  </span>
                  <img
                    src={coffee.frontImg}
                    alt={`${coffee.name} ön yüz`}
                    className="h-80 sm:h-96 w-auto object-contain drop-shadow-[0_20px_28px_rgba(34,25,26,0.28)]"
                  />
                  <p className="text-xs text-ink/75 max-w-sm">{coffee.characterRole}</p>
                </div>
              </TiltCollageCard>
            </div>

            <div className="coffee-gallery-card">
              <TiltCollageCard>
                <div className="p-8 rounded-3xl bg-cream text-ink border-2 border-gold/45 shadow-2xl flex flex-col items-center text-center gap-4">
                  <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-bordo/10 text-bordo text-[10px] uppercase tracking-[0.22em] font-bold">
                    <Coffee size={12} /> Arka Yüz · İçindekiler &amp; Künye
                  </span>
                  <img
                    src={coffee.backImg}
                    alt={`${coffee.name} arka yüz`}
                    className="h-80 sm:h-96 w-auto object-contain drop-shadow-[0_20px_28px_rgba(34,25,26,0.28)]"
                  />
                  <p className="text-xs text-ink/75 max-w-sm">
                    {coffee.ingredients} · Net {coffee.weightLabel} · {BRAND.registrationNo}
                  </p>
                </div>
              </TiltCollageCard>
            </div>
          </div>

          <GreekMeanderRule tone="cream" className="opacity-60" />

          <div className="space-y-6">
            <h3 className="font-display text-2xl sm:text-3xl text-center font-bold text-cream">
              Diğer NUE Kahvelerini Keşfedin
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {otherCoffees.map((c) => (
                <Link
                  key={c.id}
                  to={`/kahve/${c.slug}`}
                  className="group p-6 rounded-2xl bg-bordo-night/55 border border-cream/20 hover:border-gold-bright transition-all flex items-center gap-5"
                >
                  <img
                    src={c.frontImg}
                    alt={c.name}
                    className="h-28 w-auto object-contain group-hover:scale-105 group-hover:-rotate-2 transition-transform"
                  />
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-gold-bright font-bold">
                      {c.weightLabel}
                    </span>
                    <h4 className="font-display text-xl font-bold text-cream group-hover:text-gold-bright transition-colors">
                      {c.shortName}
                    </h4>
                    <p className="text-xs text-cream/75">{c.quote}</p>
                    <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.16em] text-cream/90 pt-1">
                      İncele <ArrowRight size={12} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
