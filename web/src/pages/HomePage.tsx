import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import {
  BRAND,
  ORDER_STEPS_SUMMARY,
  WORK_PRINCIPLES,
  buildWhatsAppUrl,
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
import {
  HeroSplitBeanStage,
  RoasterAssemblyStage,
  VinylCoffeeShowcaseStage,
} from "../components/HomeStages";

export function HomePage() {
  const stepsGridRef = useAnimeStagger(".step-anime-card", []);
  const principlesRef = useAnimeStagger(".principle-anime-card", []);

  const b2bWpUrl = buildWhatsAppUrl(
    "Merhaba NUE, işletmemiz için kahve seçimi, kavurma ve düzenli tedarik planı hakkında teklif almak istiyoruz."
  );

  return (
    <div className="w-full overflow-x-clip">
      {/* SCENE 0: Split Coffee Bean + White Logo & N-U-E Crew + Greek & Torn Paper Collages */}
      <HeroSplitBeanStage />

      {/* SCENE 1: White/Greek Roastery — Ekipman + U (top) -> N (left) -> E (right) -> Full Assembly */}
      <RoasterAssemblyStage />

      {/* SCENE 2: Spinning Crimson Vinyl Record + Metallic Tonearm + 4 Coffees (Front Only) */}
      <VinylCoffeeShowcaseStage />

      {/* SCENE 3: 6-STEP ORDER & B2B ROASTERY CRAFT COLLAGE SECTION (Echoes nue-trase.pdf Page 2) */}
      <section className="relative py-24 px-5 sm:px-10 greek-coffee-wallpaper overflow-hidden">
        {/* Decorative subtle Greek columns & coffee stamp collage background */}
        <img
          src="/media/collage/greek-column-cream.webp"
          alt=""
          className="pointer-events-none select-none hidden xl:block absolute -left-16 top-16 h-[560px] w-auto opacity-45"
        />
        <img
          src="/media/collage/bean-stamp-bordo.webp"
          alt=""
          className="pointer-events-none select-none absolute right-8 top-14 w-28 opacity-12 rotate-12"
        />

        <div className="max-w-[1320px] mx-auto relative z-10 space-y-16">
          <RevealBlock className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <GreekCrest label="NASIL SİPARİŞ VERİLİR?" tone="bordo" />
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-bordo leading-[1.03]">
                Kahvenizi altı adımda planlayın.
              </h2>
              <p className="text-sm sm:text-base text-ink/80 max-w-2xl leading-relaxed">
                Evde cezve başında bekleyen biriyle sabah servisine hazırlanan kafenin kahveden bekledikleri farklıdır. Kavurma, öğütme, paketleme ve tedarik tercihlerini sizinle birlikte netleştiriyoruz.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/iletisim"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-bordo text-cream text-xs uppercase tracking-[0.2em] font-bold hover:bg-bordo-deep transition-colors shadow-lg"
                >
                  İletişim & Konum <ArrowRight size={15} />
                </Link>
                <a
                  href={b2bWpUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-bordo text-bordo text-xs uppercase tracking-[0.2em] font-bold hover:bg-bordo hover:text-cream transition-colors"
                >
                  <MessageCircle size={15} /> Sipariş Ver
                </a>
              </div>
            </div>

            {/* Layered Vintage Collage Cluster using Pinterest coffee posters + NUE mascot */}
            <div className="lg:col-span-5 relative flex items-center justify-center min-h-[300px]">
              <img
                src="/media/collage/poster-espresso.webp"
                alt="Espresso dökümü vintage poster"
                className="w-44 sm:w-52 h-auto -rotate-6 collage-shadow relative z-10"
              />
              <img
                src="/media/collage/poster-kahvekedi.webp"
                alt="But First Coffee vintage kolaj"
                className="w-40 sm:w-48 h-auto rotate-6 -ml-10 mt-10 collage-shadow relative z-20"
              />
              <img
                src="/media/mascots/mascot-u-tam-sticker.webp"
                alt="NUE U maskotu"
                className="w-28 sm:w-32 h-auto absolute -top-4 right-4 sm:right-8 rotate-6 z-30"
              />
              <CollageStar className="w-9 h-9 absolute bottom-2 left-8 z-30" spin />
            </div>
          </RevealBlock>

          {/* 6 Steps Grid (Anime.js staggered reveal) */}
          <div ref={stepsGridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ORDER_STEPS_SUMMARY.map((step, i) => (
              <div key={step.num} className="step-anime-card">
                <TiltCollageCard className="h-full">
                  <div className="h-full p-6 sm:p-7 rounded-2xl bg-cream-soft/95 border border-bordo/15 shadow-[0_14px_34px_rgba(86,28,38,0.08)] flex flex-col justify-between gap-4 relative overflow-hidden">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-3 -top-5 font-display text-8xl font-bold text-bordo/[0.07] select-none"
                    >
                      {step.num}
                    </span>
                    <div className="space-y-2.5 relative z-10">
                      <span className="inline-block font-display text-3xl font-bold text-bordo">
                        {step.num}
                      </span>
                      <h3 className="font-display text-xl font-bold text-ink">{step.title}</h3>
                      <p className="text-xs sm:text-sm text-ink/75 leading-relaxed">{step.desc}</p>
                    </div>
                    <div className="pt-3 border-t border-bordo/10 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] font-semibold text-bordo/70">
                      <span>ADIM {i + 1} / 6</span>
                      <Sparkles size={12} className="text-gold" />
                    </div>
                  </div>
                </TiltCollageCard>
              </div>
            ))}
          </div>

          <GreekMeanderRule tone="bordo" />

          {/* 4 Work Principles in Torn Newspaper Collage Cards */}
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <GreekCrest label="ÇALIŞMA İLKELERİMİZ" tone="bordo" />
              <h3 className="font-display text-3xl sm:text-4xl font-bold text-bordo">
                {BRAND.collectionLine}
              </h3>
            </div>
            <div ref={principlesRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {WORK_PRINCIPLES.map((wp, idx) => (
                <div key={wp.title} className="principle-anime-card">
                  <TornNewspaperCard
                    eyebrow={`İLKE 0${idx + 1}`}
                    title={wp.title}
                    body={wp.desc}
                    rotate={idx % 2 === 0 ? -1.4 : 1.4}
                    altClip={idx % 2 === 1}
                    className="h-full"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}


