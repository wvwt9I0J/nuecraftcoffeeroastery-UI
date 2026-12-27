import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { animate } from "animejs";
import { ArrowDown, ArrowRight, Disc3, Sparkles, MessageCircle } from "lucide-react";
import { BRAND, CHARACTER_SCENE_NOTES, COFFEES, buildWhatsAppUrl } from "../data/nueData";
import {
  CollageStar,
  GreekCrest,
  GreekMeanderRule,
  RoastEmbersCanvas,
  TornNewspaperCard,
  TurntableTonearm,
} from "./CollageMotifs";

/* ============================================================================
   SCENE 0: SPLIT COFFEE BEAN OPENING STAGE + WHITE LOGO & N-U-E CREW + COLLAGES
   ============================================================================ */
export function HeroSplitBeanStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const animRootRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end start"],
  });
  const p = useSpring(scrollYProgress, { stiffness: 110, damping: 24, mass: 0.35 });

  // Split bean halves + left/right collages slide smoothly apart on scroll
  const leftBeanX = useTransform(p, [0, 0.72], ["0%", "-52vw"]);
  const rightBeanX = useTransform(p, [0, 0.72], ["0%", "52vw"]);
  const leftBeanRot = useTransform(p, [0, 0.72], [0, -14]);
  const rightBeanRot = useTransform(p, [0, 0.72], [0, 14]);
  const beanOpacity = useTransform(p, [0, 0.62, 0.88], [1, 0.92, 0.08]);

  const leftColX = useTransform(p, [0, 0.68], ["0%", "-38vw"]);
  const rightColX = useTransform(p, [0, 0.68], ["0%", "38vw"]);
  const colOpacity = useTransform(p, [0, 0.55, 0.82], [1, 0.85, 0]);

  // Center NUE white logo & white N-U-E crew glide gracefully UPWARD on scroll
  const logoY = useTransform(p, [0, 0.75], ["0vh", "-42vh"]);
  const logoScale = useTransform(p, [0, 0.6], [1, 0.84]);
  const logoOpacity = useTransform(p, [0, 0.65, 0.92], [1, 0.95, 0]);
  const hintOpacity = useTransform(p, [0, 0.16], [1, 0]);

  // Anime.js v5 initial collage choreography on mount
  useEffect(() => {
    const root = animRootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = root.querySelectorAll(".hero-anime-in");
    animate(items, {
      opacity: [0, 1],
      translateY: [26, 0],
      scale: [0.92, 1],
      duration: 680,
      delay: (_el, i) => 40 + (i ?? 0) * 45, ease: "outExpo",
    });
    const floaters = root.querySelectorAll(".hero-float");
    const fl = animate(floaters, {
      translateY: [-8, 8],
      duration: 3200,
      delay: (_el, i) => (i ?? 0) * 380,
      alternate: true,
      loop: true,
      ease: "inOutSine",
    });
    return () => { fl.pause(); };
  }, []);

  return (
    <section
      ref={stageRef}
      className="relative h-[195vh] md:h-[220vh] bordo-roast-wallpaper text-cream"
    >
      <div
        ref={animRootRef}
        className="sticky top-0 h-screen min-h-[660px] w-full overflow-hidden flex items-center justify-center"
      >
        {/* Rich roast vignette & golden floating embers */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(120,44,56,0.18)_0%,rgba(52,16,24,0.86)_100%)]"
        />
        <RoastEmbersCanvas className="absolute inset-0 w-full h-full z-[1] opacity-75" tone="gold" />

        {/* Subtle arched classical Greek hairline frame */}
        <div className="pointer-events-none hidden md:block absolute inset-5 z-[2] border border-gold/25 rounded-t-[260px] rounded-b-2xl" />

        {/* LEFT GREEK + TORN NEWSPAPER COLLAGE WING */}
        <motion.div
          style={{ x: leftColX, opacity: colOpacity }}
          className="pointer-events-none absolute inset-y-0 left-0 w-[34vw] max-w-[460px] z-[6] hidden lg:flex flex-col justify-between py-24 pl-8 xl:pl-12 will-change-transform"
        >
          <div className="relative">
            <img
              src="/media/collage/greek-sun.webp"
              alt=""
              className="hero-anime-in hero-float w-28 xl:w-36 h-auto collage-shadow opacity-95 -ml-2"
            />
            <CollageStar className="w-8 h-8 absolute top-6 left-28" spin />
            <div className="hero-anime-in mt-4 max-w-[270px] pointer-events-auto">
              <TornNewspaperCard
                eyebrow="ANKARA · KEÇİÖREN ROASTERY"
                title="Çıplak Kahve Kavurma Sanatı"
                body="NUE, Fransızcada “çıplak” demek. Bizim içinse bir çekirdeği olduğu gibi tanımak, ona doğru ısı ve zamanı vermek."
                footerTag="N · U · E"
                rotate={-3}
              />
            </div>
          </div>

          <div className="relative flex items-end gap-3">
            <img
              src="/media/collage/greek-cloud-left.webp"
              alt=""
              className="hero-anime-in w-44 xl:w-52 h-auto opacity-85 collage-shadow -ml-6"
            />
            <img
              src="/media/collage/bean-stamp-cream.webp"
              alt=""
              className="hero-anime-in hero-float w-16 h-auto opacity-30 mb-8"
            />
          </div>
        </motion.div>

        {/* RIGHT GREEK + TORN NEWSPAPER COLLAGE WING */}
        <motion.div
          style={{ x: rightColX, opacity: colOpacity }}
          className="pointer-events-none absolute inset-y-0 right-0 w-[34vw] max-w-[460px] z-[6] hidden lg:flex flex-col justify-between items-end py-24 pr-8 xl:pr-12 will-change-transform"
        >
          <div className="relative flex items-start justify-end">
            <img
              src="/media/collage/greek-cloud-right.webp"
              alt=""
              className="hero-anime-in w-40 xl:w-48 h-auto opacity-85 collage-shadow -mr-4"
            />
            <CollageStar className="w-9 h-9 absolute bottom-2 right-36" spin />
          </div>

          <div className="relative flex flex-col items-end gap-4">
            <div className="hero-anime-in max-w-[275px] pointer-events-auto">
              <TornNewspaperCard
                eyebrow="YENİ TAT · YENİ DENEYİM"
                title="Kahvenizi nasıl alırsınız?"
                body="Evde cezve başında ya da kafenizin barında: çekirdeği dinler, kavurmayı fincandaki sonuçla birlikte planlarız."
                footerTag="4 ÖZEL KAHVE"
                rotate={3}
                altClip
              />
            </div>
            <img
              src="/media/collage/greek-column-bordo.webp"
              alt=""
              className="hero-anime-in absolute -right-12 -bottom-24 h-[340px] w-auto opacity-35 select-none -z-10"
            />
          </div>
        </motion.div>

        {/* CENTER SPLIT DETAILED COFFEE BEAN (CUT CLEANLY ALONG ORGANIC CENTER CREASE!) */}
        <div className="pointer-events-none relative z-[8] w-[300px] sm:w-[370px] md:w-[420px] lg:w-[450px] aspect-[649/900] flex items-center justify-center">
          <motion.img
            src="/media/hero/bean-left.webp"
            alt="Kavrulmuş kahve çekirdeği sol yarı"
            style={{ x: leftBeanX, rotate: leftBeanRot, opacity: beanOpacity }}
            className="hero-anime-in absolute inset-0 w-full h-full object-contain drop-shadow-[0_26px_45px_rgba(20,5,8,0.68)] will-change-transform select-none"
          />
          <motion.img
            src="/media/hero/bean-right.webp"
            alt="Kavrulmuş kahve çekirdeği sağ yarı"
            style={{ x: rightBeanX, rotate: rightBeanRot, opacity: beanOpacity }}
            className="hero-anime-in absolute inset-0 w-full h-full object-contain drop-shadow-[0_26px_45px_rgba(20,5,8,0.68)] will-change-transform select-none"
          />

          {/* CENTER NUE WHITE LOGO & WHITE N-U-E CREW — GLIDES UPWARD ON SCROLL */}
          <motion.div
            style={{ y: logoY, scale: logoScale, opacity: logoOpacity }}
            className="pointer-events-auto relative z-[12] flex flex-col items-center text-center px-4 will-change-transform"
          >
            {/* Soft burgundy editorial halo behind white artwork so lines stay razor crisp */}
            <div
              aria-hidden="true"
              className="absolute -inset-8 rounded-full bg-[radial-gradient(circle,rgba(42,11,18,0.92)_0%,rgba(74,22,33,0.72)_54%,transparent_78%)] blur-md -z-10"
            />
            <img
              src="/media/brand/nue-logo-beyaz.webp"
              alt={BRAND.name}
              className="w-52 sm:w-64 md:w-72 h-auto drop-shadow-[0_8px_22px_rgba(20,5,8,0.75)]"
            />
            <img
              src="/media/hero/diger-ilustrasyon-beyaz-filtre.webp"
              alt="NUE N, U ve E karakterleri kahve masasında"
              className="w-48 sm:w-56 md:w-64 h-auto mt-3 drop-shadow-[0_12px_28px_rgba(20,5,8,0.82)]"
            />
            <p className="mt-3 font-script text-2xl sm:text-3xl text-gold-bright drop-shadow">
              {BRAND.slogan}
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <a
                href="#plak-seckisi"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cream text-bordo text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-parchment transition-colors shadow-xl"
              >
                Kahveleri Keşfet <ArrowRight size={14} />
              </a>
              <Link
                to="/iletisim"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-cream/55 bg-bordo-night/45 backdrop-blur-xs text-cream text-[11px] uppercase tracking-[0.2em] font-semibold hover:bg-cream/15 transition-colors"
              >
                Teklif Al
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Bottom Scroll Cue */}
        <motion.a
          href="#kavurma-sahnesi"
          style={{ opacity: hintOpacity }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 text-[10px] uppercase tracking-[0.28em] text-cream/80 hover:text-gold-bright transition-colors"
        >
          <span>Çekirdeği Aç · Kaydır</span>
          <ArrowDown size={16} className="animate-bounce" />
        </motion.a>
      </div>
    </section>
  );
}

/* ============================================================================
   SCENE 1: WHITE/GREEK ROASTERY THEATER — EKİPMAN + U (TOP) + N (LEFT) + E (RIGHT)
            MORPHING SEAMLESSLY FROM -TAM FORMS INTO UNIFIED ANA-SAHNE-BORDO
   ============================================================================ */
export function RoasterAssemblyStage() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const p = useSpring(scrollYProgress, { stiffness: 240, damping: 34, mass: 0.2 });
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    return scrollYProgress.on("change", (v) => {
      if (v < 0.14) setPhase(0);
      else if (v < 0.38) setPhase(1);
      else if (v < 0.62) setPhase(2);
      else if (v < 0.84) setPhase(3);
      else setPhase(4);
    });
  }, [scrollYProgress]);

  // Greek columns gentle architectural parting parallax
  const colLeftX = useTransform(p, [0, 1], ["-2%", "-10%"]);
  const colRightX = useTransform(p, [0, 1], ["2%", "10%"]);

  // 1) U arrives from TOP (u-tam -> docks seamlessly into u-docked)
  const uY = useTransform(p, [0.05, 0.24], ["-54%", "0%"]);
  const uTamOp = useTransform(p, [0.04, 0.09, 0.23, 0.25], [0, 1, 1, 0]);
  const uDockOp = useTransform(p, [0.23, 0.25, 0.77, 0.81], [0, 1, 1, 0]);

  // 2) N arrives from LEFT (n-tam -> docks seamlessly into n-docked)
  const nX = useTransform(p, [0.28, 0.48], ["-60%", "0%"]);
  const nTamOp = useTransform(p, [0.27, 0.32, 0.47, 0.49], [0, 1, 1, 0]);
  const nDockOp = useTransform(p, [0.47, 0.49, 0.77, 0.81], [0, 1, 1, 0]);

  // 3) E arrives from RIGHT (e-tam -> docks seamlessly into e-docked)
  const eX = useTransform(p, [0.52, 0.72], ["60%", "0%"]);
  const eTamOp = useTransform(p, [0.51, 0.56, 0.71, 0.73], [0, 1, 1, 0]);
  const eDockOp = useTransform(p, [0.71, 0.73, 0.77, 0.81], [0, 1, 1, 0]);

  // 4) Unified full masterpiece crossfade when all three have docked!
  const ekipOp = useTransform(p, [0.77, 0.81], [1, 0]);
  const fullOp = useTransform(p, [0.76, 0.81], [0, 1]);
  const stageScale = useTransform(p, [0, 1], [1, 1]);

  // Non-overlapping torn-paper note cards timed to each character's arrival
  const noteUOp = useTransform(p, [0.05, 0.14, 0.98, 1], [0, 1, 1, 1]);
  const noteUY = useTransform(p, [0.09, 0.20], [32, 0]);
  const noteNOp = useTransform(p, [0.28, 0.37, 0.98, 1], [0, 1, 1, 1]);
  const noteNX = useTransform(p, [0.34, 0.45], [-36, 0]);
  const noteEOp = useTransform(p, [0.51, 0.60, 0.98, 1], [0, 1, 1, 1]);
  const noteEX = useTransform(p, [0.60, 0.71], [36, 0]);

  const phaseLabels = ["01 · EKİPMAN", "02 · U GELİR", "03 · N GELİR", "04 · E GELİR", "05 · NUE TAM"];

  return (
    <>
      {/* DESKTOP STICKY ROASTER CHOREOGRAPHY */}
      <section
        ref={ref}
        id="kavurma-sahnesi"
        className="relative hidden md:block h-[340vh] greek-coffee-wallpaper border-y-2 border-bordo/15"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between pt-20 pb-8 px-6 lg:px-10">
          {/* Authentic Greek temple top pediment arch watermark */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-14 left-1/2 -translate-x-1/2 w-[780px] max-w-[92vw] h-[540px] border-t-2 border-x border-bordo/15 rounded-t-[390px] bg-gradient-to-b from-parchment/45 via-transparent to-transparent"
          />

          {/* Sculpted flanking Greek Ionic columns (authentic antique Athenian coffeehouse mood!) */}
          <motion.img
            src="/media/collage/greek-column-cream.webp"
            alt=""
            style={{ x: colLeftX }}
            className="pointer-events-none select-none absolute left-1 xl:left-4 bottom-0 h-[84vh] w-auto opacity-80 z-[2] will-change-transform"
          />
          <motion.img
            src="/media/collage/greek-column-cream.webp"
            alt=""
            style={{ x: colRightX }}
            className="pointer-events-none select-none absolute right-1 xl:right-4 bottom-0 h-[84vh] w-auto opacity-80 z-[2] will-change-transform"
          />

          <RoastEmbersCanvas className="absolute inset-0 w-full h-full z-[3] opacity-40" tone="bordo" />

          {/* Top Header + Live Phase Tracker */}
          <div className="relative z-20 max-w-[1340px] w-full mx-auto flex items-center justify-between gap-4">
            <div>
              <GreekCrest label="KAVURMA MERKEZİ · ANKARA" tone="bordo" />
              <h2 className="font-display text-3xl lg:text-4xl font-bold text-bordo mt-1">
                Üç Harf, Bir Kavurma Makinesi.
              </h2>
            </div>
            <div className="hidden lg:flex items-center gap-2">
              {phaseLabels.map((lbl, idx) => (
                <span
                  key={lbl}
                  className={`px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.18em] font-semibold border transition-all duration-300 ${
                    phase >= idx
                      ? "bg-bordo text-cream border-bordo shadow-sm"
                      : "bg-cream/80 text-bordo/55 border-bordo/20"
                  }`}
                >
                  {lbl}
                </span>
              ))}
            </div>
          </div>

          {/* MAIN STAGE GRID: Outer Torn-Paper Notes NEVER obscure the center illustration! */}
          <div className="relative z-10 max-w-[1380px] w-full mx-auto flex-1 grid grid-cols-12 items-center gap-4 my-2">
            {/* LEFT MARGIN: U & N TORN-NEWSPAPER COLLAGE CARDS */}
            <div className="col-span-3 flex flex-col justify-center gap-5 z-20">
              <motion.div style={{ opacity: noteUOp, y: noteUY }}>
                <TornNewspaperCard
                  eyebrow={CHARACTER_SCENE_NOTES[0].eyebrow}
                  title={CHARACTER_SCENE_NOTES[0].headline}
                  body={CHARACTER_SCENE_NOTES[0].body}
                  footerTag={CHARACTER_SCENE_NOTES[0].tag}
                  rotate={-2.2}
                />
              </motion.div>
              <motion.div style={{ opacity: noteNOp, x: noteNX }}>
                <TornNewspaperCard
                  eyebrow={CHARACTER_SCENE_NOTES[1].eyebrow}
                  title={CHARACTER_SCENE_NOTES[1].headline}
                  body={CHARACTER_SCENE_NOTES[1].body}
                  footerTag={CHARACTER_SCENE_NOTES[1].tag}
                  rotate={1.8}
                  altClip
                />
              </motion.div>
            </div>

            {/* CENTER 6 COLS: PIXEL-ALIGNED ROASTER & CHARACTER ASSEMBLY */}
            <div className="col-span-6 relative flex items-center justify-center">
              <motion.div
                style={{ scale: stageScale }}
                className="relative h-[56vh] max-h-[520px] min-h-[380px] aspect-[1200/1094] mx-auto will-change-transform"
              >
                {/* Warm antique medallion backing behind roaster */}
                <div
                  aria-hidden="true"
                  className="absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(250,246,238,0.96)_45%,rgba(232,220,200,0.45)_78%,transparent_100%)]"
                />

                {/* U arriving from TOP (-tam -> -docked behind hopper) */}
                <motion.img
                  src="/media/scene/ana-sahne-u-tam.webp"
                  alt="U karakteri üstten kahve çekirdeği ekliyor"
                  style={{ y: uY, opacity: uTamOp }}
                  className="absolute inset-0 w-full h-full object-contain z-[11] will-change-transform select-none"
                />
                <motion.img
                  src="/media/scene/ana-sahne-u-docked.webp"
                  alt=""
                  style={{ opacity: uDockOp }}
                  className="absolute inset-0 w-full h-full object-contain z-[11] select-none"
                />

                {/* N arriving from LEFT (-tam -> -docked behind sack) */}
                <motion.img
                  src="/media/scene/ana-sahne-n-tam.webp"
                  alt="N karakteri soldan kavurma makinesine geliyor"
                  style={{ x: nX, opacity: nTamOp }}
                  className="absolute inset-0 w-full h-full object-contain z-[12] will-change-transform select-none"
                />
                <motion.img
                  src="/media/scene/ana-sahne-n-docked.webp"
                  alt=""
                  style={{ opacity: nDockOp }}
                  className="absolute inset-0 w-full h-full object-contain z-[12] select-none"
                />

                {/* E arriving from RIGHT (-tam -> -docked behind bag crate) */}
                <motion.img
                  src="/media/scene/ana-sahne-e-tam.webp"
                  alt="E karakteri sağdan kahve paketleriyle geliyor"
                  style={{ x: eX, opacity: eTamOp }}
                  className="absolute inset-0 w-full h-full object-contain z-[13] will-change-transform select-none"
                />
                <motion.img
                  src="/media/scene/ana-sahne-e-docked.webp"
                  alt=""
                  style={{ opacity: eDockOp }}
                  className="absolute inset-0 w-full h-full object-contain z-[13] select-none"
                />

                {/* Roaster Equipment centered foreground */}
                <motion.img
                  src="/media/scene/ana-sahne-ekipman.webp"
                  alt="NUE kahve kavurma makinesi ve çekirdek çuvalı"
                  style={{ opacity: ekipOp }}
                  className="absolute inset-0 w-full h-full object-contain z-[14] select-none"
                />

                {/* Final unified ana-sahne-bordo.png */}
                <motion.img
                  src="/media/scene/ana-sahne-full.webp"
                  alt="NUE N, U ve E karakterleri kavurma makinesi başında"
                  style={{ opacity: fullOp }}
                  className="absolute inset-0 w-full h-full object-contain z-[15] drop-shadow-[0_14px_24px_rgba(86,28,38,0.16)] select-none"
                />

                <CollageStar className="w-8 h-8 absolute -top-2 right-12 z-20" spin />
                <CollageStar className="w-6 h-6 absolute bottom-10 -left-2 z-20" spin />
              </motion.div>
            </div>

            {/* RIGHT MARGIN: E TORN-NEWSPAPER COLLAGE CARD + VINTAGE DETAIL */}
            <div className="col-span-3 flex flex-col justify-center gap-5 z-20">
              <motion.div style={{ opacity: noteEOp, x: noteEX }}>
                <TornNewspaperCard
                  eyebrow={CHARACTER_SCENE_NOTES[2].eyebrow}
                  title={CHARACTER_SCENE_NOTES[2].headline}
                  body={CHARACTER_SCENE_NOTES[2].body}
                  footerTag={CHARACTER_SCENE_NOTES[2].tag}
                  rotate={2.4}
                />
              </motion.div>
              <motion.div
                style={{ opacity: fullOp }}
                className="p-4 rounded-2xl bg-bordo text-cream shadow-xl border border-gold/40 space-y-2"
              >
                <p className="text-[10px] uppercase tracking-[0.22em] text-gold-bright font-semibold flex items-center gap-1.5">
                  <Sparkles size={12} /> Birlikte Üretim
                </p>
                <p className="text-xs leading-relaxed text-cream/90">
                  Biri hazırlar, biri fincanları getirir, biri hikâyeyi başlatır. Şimdi sıra sizde: kahvenizi nasıl alırsınız?
                </p>
              </motion.div>
            </div>
          </div>

          <GreekMeanderRule tone="bordo" className="relative z-20 opacity-65" />
        </div>
      </section>

      {/* MOBILE CLEAN STACKED VERSION OF SCENE 1 */}
      <section className="md:hidden py-16 px-5 greek-coffee-wallpaper border-y-2 border-bordo/15 space-y-7">
        <div className="text-center space-y-2">
          <GreekCrest label="KAVURMA MERKEZİ · ANKARA" tone="bordo" />
          <h2 className="font-display text-3xl font-bold text-bordo">Üç Harf, Bir Kavurma Makinesi.</h2>
        </div>
        <div className="relative max-w-md mx-auto">
          <img
            src="/media/scene/ana-sahne-full.webp"
            alt="NUE N, U ve E karakterleri kavurma makinesi başında"
            className="w-full h-auto collage-shadow-soft"
          />
        </div>
        <div className="space-y-5">
          {CHARACTER_SCENE_NOTES.map((note, idx) => (
            <TornNewspaperCard
              key={note.key}
              eyebrow={note.eyebrow}
              title={note.headline}
              body={note.body}
              footerTag={note.tag}
              rotate={idx % 2 === 0 ? -1.2 : 1.2}
              altClip={idx === 1}
            />
          ))}
        </div>
      </section>
    </>
  );
}

/* ============================================================================
   SCENE 2: SPINNING CRIMSON VINYL RECORD + METALLIC TONEARM + 4 COFFEES
            (ONLY FRONT POUCH ON INDEX -> CLICK TO OPEN DEDICATED COFFEE PAGE!)
   ============================================================================ */
export function VinylCoffeeShowcaseStage() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pouchWrapRef = useRef<HTMLDivElement>(null);
  const cardWrapRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const smoothP = useSpring(scrollYProgress, { stiffness: 100, damping: 24, mass: 0.4 });

  // Continuous smooth 360-degree crimson vinyl rotation tied directly to scroll!
  const vinylRotate = useTransform(smoothP, [0, 1], [0, 360]);

  useEffect(() => {
    return scrollYProgress.on("change", (v) => {
      const idx = v < 0.25 ? 0 : v < 0.5 ? 1 : v < 0.75 ? 2 : 3;
      setActiveIdx((prev) => (prev === idx ? prev : idx));
    });
  }, [scrollYProgress]);

  // Anime.js v5 tactile entrance impulse on coffee pouch & torn-paper collage card every time the record changes track!
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (pouchWrapRef.current) {
      animate(pouchWrapRef.current, {
        scale: [0.84, 1],
        rotate: [-10, 0],
        opacity: [0.2, 1],
        duration: 700,
        ease: "outElastic(1, .72)",
      });
    }
    if (cardWrapRef.current) {
      animate(cardWrapRef.current, {
        translateX: [28, 0],
        opacity: [0.15, 1],
        duration: 620,
        ease: "outQuart",
      });
    }
  }, [activeIdx]);

  const jumpToTrack = (idx: number) => {
    setActiveIdx(idx);
    const sec = sectionRef.current;
    if (!sec) return;
    const top = sec.offsetTop;
    const scrollable = sec.offsetHeight - window.innerHeight;
    if (scrollable > 0) {
      const targetY = top + scrollable * (idx * 0.25 + 0.08);
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  const activeCoffee = COFFEES[activeIdx];

  return (
    <>
      {/* DESKTOP STICKY CRIMSON VINYL TURNTABLE STAGE */}
      <section
        ref={sectionRef}
        id="plak-seckisi"
        className="relative hidden md:block h-[330vh] bordo-roast-wallpaper text-cream border-b-4 border-gold/40"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between py-20 px-6 lg:px-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_52%,rgba(165,24,38,0.34)_0%,rgba(52,16,24,0.88)_74%)]"
          />
          <RoastEmbersCanvas className="absolute inset-0 w-full h-full z-[1] opacity-65" tone="gold" />

          {/* Decorative Greek Collage Accents around Vinyl Stage */}
          <img
            src="/media/collage/greek-cloud-left.webp"
            alt=""
            className="pointer-events-none select-none absolute -left-8 top-24 w-44 opacity-45 z-[2]"
          />
          <img
            src="/media/collage/greek-sun.webp"
            alt=""
            className="pointer-events-none select-none absolute right-8 top-24 w-28 opacity-70 z-[2]"
          />
          <img
            src="/media/collage/greek-column-bordo.webp"
            alt=""
            className="pointer-events-none select-none absolute -right-10 bottom-0 h-[70vh] w-auto opacity-30 z-[2]"
          />

          {/* Top Bar: Title & 4 Clickable Vinyl Track Selectors */}
          <div className="relative z-20 max-w-[1360px] w-full mx-auto flex flex-wrap items-end justify-between gap-4">
            <div>
              <GreekCrest label="DÖRT KAHVE · DÖRT HİKÂYE" tone="gold" />
              <h2 className="font-display text-3xl lg:text-5xl font-bold text-cream mt-1">
                Kırmızı Plak Kahve Seçkisi
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {COFFEES.map((coffee, idx) => (
                <button
                  key={coffee.id}
                  type="button"
                  onClick={() => jumpToTrack(idx)}
                  className={`px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.18em] font-semibold border transition-all duration-300 cursor-pointer flex items-center gap-2 ${
                    activeIdx === idx
                      ? "bg-cream text-bordo border-cream shadow-lg scale-[1.03]"
                      : "bg-bordo-night/45 text-cream/75 border-cream/25 hover:border-gold-bright hover:text-cream"
                  }`}
                >
                  <Disc3 size={13} className={activeIdx === idx ? "animate-spin" : ""} />
                  <span>{coffee.trackNo}</span>
                  <span className="hidden xl:inline">· {coffee.shortName}</span>
                </button>
              ))}
            </div>
          </div>

          {/* CENTER TURNTABLE & TORN-PAPER COLLAGE SHOWCASE */}
          <div className="relative z-10 max-w-[1360px] w-full mx-auto flex-1 grid grid-cols-12 items-center gap-6 lg:gap-10">
            {/* LEFT 7 COLS: SPINNING RED VINYL + METALLIC TONEARM + FRONT COFFEE POUCH */}
            <div className="col-span-7 relative flex items-center justify-center h-full max-h-[580px]">
              {/* Subtle brushed brass turntable plinth ring */}
              <div className="relative w-[430px] h-[430px] lg:w-[500px] lg:h-[500px] xl:w-[540px] xl:h-[540px] flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="absolute -inset-4 rounded-full border-2 border-dashed border-gold/45 bg-bordo-night/55 shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
                />

                {/* SPINNING CRIMSON VINYL RECORD (scroll-driven 0->360 deg!) */}
                <motion.div
                  style={{ rotate: vinylRotate }}
                  className="relative w-full h-full will-change-transform"
                >
                  <img
                    src="/media/vinyl/crimson-vinyl.webp"
                    alt="NUE kırmızı kahve plağı"
                    className="w-full h-full object-contain drop-shadow-[0_22px_50px_rgba(0,0,0,0.68)] select-none"
                  />
                  {/* Subtle orbital track markers printed right along outer vinyl edge */}
                  {COFFEES.map((c, i) => (
                    <span
                      key={c.id}
                      style={{ transform: `rotate(${i * 90}deg) translateY(-205px)` }}
                      className="pointer-events-none absolute left-1/2 top-1/2 -ml-3 -mt-3 w-6 h-6 rounded-full bg-cream/90 text-bordo text-[9px] font-bold flex items-center justify-center shadow"
                    >
                      {c.trackNo}
                    </span>
                  ))}
                </motion.div>

                {/* METALLIC TURNTABLE TONEARM (needle resting on vinyl groove!) */}
                <TurntableTonearm
                  trackIndex={activeIdx}
                  className="absolute -top-8 -right-12 lg:-right-16 w-44 lg:w-52 h-auto z-30"
                />

                {/* CLICKABLE FRONT COFFEE POUCH ONLY (Index shows front; click goes to full Front+Back coffee page!) */}
                <div
                  ref={pouchWrapRef}
                  className="absolute z-20 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                >
                  <Link
                    to={`/kahve/${activeCoffee.slug}`}
                    className="group relative block focus:outline-none"
                    aria-label={`${activeCoffee.name} detay sayfasına git`}
                  >
                    <div
                      aria-hidden="true"
                      className="absolute -inset-6 rounded-full opacity-55 blur-2xl transition-colors duration-500 -z-10"
                      style={{ backgroundColor: activeCoffee.accentHex }}
                    />
                    <img
                      src={activeCoffee.frontImg}
                      alt={`${activeCoffee.name} ön yüz paketi`}
                      className="h-[295px] lg:h-[345px] xl:h-[375px] w-auto object-contain drop-shadow-[0_26px_42px_rgba(12,4,6,0.72)] transition-transform duration-500 group-hover:scale-[1.06] group-hover:-rotate-2"
                    />
                    <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-1.5 rounded-full bg-cream text-bordo text-[10px] uppercase tracking-[0.2em] font-bold shadow-xl border border-gold/50 group-hover:bg-gold-bright group-hover:text-ink transition-colors">
                      Pakete Tıkla · İncele →
                    </span>
                  </Link>
                </div>

                <CollageStar className="w-9 h-9 absolute -bottom-2 left-4 z-20" spin />
              </div>
            </div>

            {/* RIGHT 5 COLS: GREEK-FRAMED TORN NEWSPAPER COLLAGE INFO SHEET */}
            <div ref={cardWrapRef} className="col-span-5 relative z-20">
              <div className="relative p-2 border-2 border-gold/45 rounded-2xl bg-bordo-night/35 backdrop-blur-xs shadow-2xl">
                <TornNewspaperCard
                  eyebrow={`PLAK ${activeCoffee.trackNo} / 04 · ${activeCoffee.weightLabel} · ${activeCoffee.formLabel.toUpperCase()}`}
                  title={activeCoffee.name}
                  rotate={-1.2}
                  altClip={activeIdx % 2 === 1}
                >
                  <p className="font-script text-2xl sm:text-3xl text-bordo leading-snug pt-0.5">
                    {activeCoffee.quote}
                  </p>
                  <p className="text-xs sm:text-sm text-ink/85 leading-relaxed">
                    {activeCoffee.shortDescription}
                  </p>
                  <div className="grid grid-cols-2 gap-2.5 pt-2">
                    <div className="p-2.5 rounded-lg bg-cream/85 border border-bordo/15">
                      <span className="block text-[9px] uppercase tracking-[0.2em] text-bordo font-bold">İçindekiler</span>
                      <span className="text-xs font-semibold text-ink">{activeCoffee.ingredients}</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-cream/85 border border-bordo/15">
                      <span className="block text-[9px] uppercase tracking-[0.2em] text-bordo font-bold">Net Miktar</span>
                      <span className="text-xs font-semibold text-ink">{activeCoffee.weightLabel} · {BRAND.originCountry}</span>
                    </div>
                  </div>
                  <p className="text-[11px] italic text-bordo/90 pt-1">
                    {activeCoffee.characterRole}</p><p className="text-[11px] text-ink/65 pt-0.5">Not: Paketlerdeki ambalaj ve etiket rengi değişiklik gösterebilir.</p>
                  <div className="pt-3 flex flex-wrap items-center gap-2.5">
                    <Link
                      to={`/kahve/${activeCoffee.slug}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-bordo text-cream text-[11px] uppercase tracking-[0.18em] font-bold hover:bg-bordo-deep transition-colors shadow-md"
                    >
                      Kahveyi İncele <ArrowRight size={14} />
                    </Link>
                    <a
                      href={buildWhatsAppUrl(
                        `Merhaba NUE, ${activeCoffee.name} (${activeCoffee.weightLabel}) hakkında bilgi ve sipariş talebi oluşturmak istiyorum.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-bordo/40 text-bordo text-[11px] uppercase tracking-[0.16em] font-bold hover:bg-bordo hover:text-cream transition-colors"
                    >
                      <MessageCircle size={13} /> Sipariş
                    </a>
                  </div>
                </TornNewspaperCard>
              </div>
            </div>
          </div>

          <GreekMeanderRule tone="cream" className="relative z-20 opacity-55" />
        </div>
      </section>

      {/* MOBILE INTERACTIVE CRIMSON VINYL & 4-COFFEE DECK */}
      <section id="plak-seckisi-mobil" className="md:hidden py-16 px-5 bordo-roast-wallpaper text-cream space-y-8">
        <div className="text-center space-y-2">
          <GreekCrest label="DÖRT KAHVE · DÖRT HİKÂYE" tone="gold" />
          <h2 className="font-display text-3xl font-bold">Kırmızı Plak Kahve Seçkisi</h2>
          <p className="text-xs text-cream/80">Bir plak parçası seçin veya pakete dokunun.</p>
        </div>

        {/* Interactive Rotating Crimson Vinyl + Front Pouch */}
        <div className="relative max-w-[320px] mx-auto aspect-square flex items-center justify-center">
          <img
            src="/media/vinyl/crimson-vinyl.webp"
            alt="Kırmızı plak"
            style={{ transform: `rotate(${activeIdx * 90}deg)`, transition: "transform 700ms cubic-bezier(0.22,1,0.36,1)" }}
            className="w-full h-full object-contain drop-shadow-2xl"
          />
          <TurntableTonearm trackIndex={activeIdx} className="absolute -top-6 -right-8 w-28 h-auto z-30" />
          <Link to={`/kahve/${activeCoffee.slug}`} className="absolute z-20">
            <img
              src={activeCoffee.frontImg}
              alt={`${activeCoffee.name} ön yüz`}
              className="h-56 w-auto object-contain drop-shadow-[0_18px_30px_rgba(0,0,0,0.7)]"
            />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {COFFEES.map((coffee, idx) => (
            <button
              key={coffee.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`px-3 py-2 rounded-xl text-[11px] uppercase tracking-[0.14em] font-semibold border cursor-pointer ${
                activeIdx === idx
                  ? "bg-cream text-bordo border-cream"
                  : "bg-bordo-night/50 text-cream/80 border-cream/25"
              }`}
            >
              {coffee.trackNo} · {coffee.shortName}
            </button>
          ))}
        </div>

        <TornNewspaperCard
          eyebrow={`${activeCoffee.weightLabel} · ${activeCoffee.formLabel}`}
          title={activeCoffee.name}
          body={activeCoffee.shortDescription}
          rotate={0}
        >
          <p className="font-script text-2xl text-bordo">{activeCoffee.quote}</p>
          <div className="pt-2 flex flex-wrap gap-2">
            <Link
              to={`/kahve/${activeCoffee.slug}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-bordo text-cream text-xs uppercase tracking-[0.16em] font-bold"
            >
              Kahveyi İncele <ArrowRight size={14} />
            </Link>
          </div>
        </TornNewspaperCard>
      </section>
    </>
  );
}



