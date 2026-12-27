import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { animate, svg } from "animejs";

/** Animated Greek Key Meander Frieze using Anime.js v5 SVG path drawing */
export function GreekMeanderRule({
  className = "",
  tone = "bordo",
}: {
  className?: string;
  tone?: "bordo" | "cream" | "gold";
}) {
  const pathRef = useRef<SVGPathElement>(null);
  const stroke = tone === "cream" ? "#FAF6EE" : tone === "gold" ? "#B8925A" : "#782C38";

  useEffect(() => {
    const el = pathRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          try {
            animate(svg.createDrawable(el), {
              draw: ["0 0", "0 1"],
              duration: 1350,
              ease: "outQuart",
            });
          } catch {
            // graceful fallback
          }
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className={`w-full flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <div className="flex-1 h-px" style={{ background: `linear-gradient(90deg, transparent, ${stroke}70)` }} />
      <svg width="168" height="16" viewBox="0 0 168 16" fill="none" className="shrink-0 opacity-85">
        <path
          ref={pathRef}
          d="M0 13H14V3H26V11H19V7H22M32 13H46V3H58V11H51V7H54M64 13H78V3H90V11H83V7H86M96 13H110V3H122V11H115V7H118M128 13H142V3H154V11H147V7H150M160 13H168"
          stroke={stroke}
          strokeWidth="1.45"
          strokeLinecap="square"
        />
      </svg>
      <div className="flex-1 h-px" style={{ background: `linear-gradient(90deg, ${stroke}70, transparent)` }} />
    </div>
  );
}

/** Classical Greek-Roastery Eyebrow Crest */
export function GreekCrest({
  label,
  tone = "bordo",
}: {
  label: string;
  tone?: "bordo" | "cream" | "gold";
}) {
  const cls =
    tone === "cream"
      ? "text-cream/90"
      : tone === "gold"
        ? "text-gold-bright"
        : "text-bordo";
  return (
    <div className={`inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.26em] font-semibold ${cls}`}>
      <span className="inline-block w-7 h-px bg-current opacity-60" />
      <svg width="11" height="11" viewBox="0 0 12 12" fill="currentColor" className="opacity-85 shrink-0">
        <path d="M6 0L7.5 4.5L12 6L7.5 7.5L6 12L4.5 7.5L0 6L4.5 4.5L6 0Z" />
      </svg>
      <span>{label}</span>
      <svg width="11" height="11" viewBox="0 0 12 12" fill="currentColor" className="opacity-85 shrink-0">
        <path d="M6 0L7.5 4.5L12 6L7.5 7.5L6 12L4.5 7.5L0 6L4.5 4.5L6 0Z" />
      </svg>
      <span className="inline-block w-7 h-px bg-current opacity-60" />
    </div>
  );
}

/** Hand-cut golden star sticker inspired by 985e9b01144adb72d7721099f59f5c53.jpg */
export function CollageStar({ className = "w-8 h-8", spin = false }: { className?: string; spin?: boolean }) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !spin || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const anim = animate(el, {
      rotate: [-9, 9],
      scale: [0.94, 1.06],
      duration: 2800,
      alternate: true,
      loop: true,
      ease: "inOutSine",
    });
    return () => { anim.pause(); };
  }, [spin]);

  return (
    <svg ref={ref} viewBox="0 0 64 64" className={`pointer-events-none select-none ${className}`} aria-hidden="true">
      <path
        d="M32 4 L39 22 L59 23 L43 35 L49 55 L32 44 L15 55 L21 35 L5 23 L25 22 Z"
        fill="#E5C07B"
        stroke="#22191A"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path d="M32 13 L35 25 L47 26 L37 33 L41 44 L32 37 L23 44 L27 33 L17 26 L29 25 Z" fill="#FAF6EE" opacity="0.55" />
    </svg>
  );
}

/** Torn vintage newspaper scrap collage card (985e9b01144adb72d7721099f59f5c53.jpg aesthetic) */
export function TornNewspaperCard({
  eyebrow,
  title,
  body,
  footerTag,
  rotate = -2,
  altClip = false,
  className = "",
  children,
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  footerTag?: string;
  rotate?: number;
  altClip?: boolean;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      style={{ transform: `rotate(${rotate}deg)` }}
      className={`relative collage-shadow-soft ${className}`}
    >
      {/* Translucent vintage masking tape strip at top */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 z-20 w-20 h-6 bg-[#DFCFAF]/75 backdrop-blur-[1px] border border-[#B8925A]/30 -rotate-2 shadow-xs"
      />
      <div
        className={`${altClip ? "torn-paper-alt" : "torn-paper"} newsprint-bg relative px-6 py-6 sm:px-7 sm:py-7 text-ink border border-ink/10 overflow-hidden`}
      >
        {/* Subtle vintage Turkish coffee newspaper column backdrop text */}
        <p
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-2 text-[9px] leading-[1.35] font-serif text-ink/[0.09] columns-2 gap-3 overflow-hidden"
        >
          NUE Craft Coffee Roastery Ankara Keçiören kavurma atölyesi çekirdek ısı zaman çıplak kahve kavurma sanatı
          cezve fincan öğütücü sabahın ilk espressosu kakule menengiç dibek filtre demlik taze kavrulmuş aroma
          çekirdeğin rengi koyulaşır kokusu dönüşür ilk çıtırtı duyulur fincandaki denge ustalık açıklık birlikte üretim.
          NUE Craft Coffee Roastery Ankara kavurma günlüğü çekirdek seçimi öğütme derecesi paketleme tazelik.
        </p>

        <div className="relative z-10 space-y-2.5">
          {eyebrow && (
            <p className="text-[10px] uppercase tracking-[0.24em] font-bold text-bordo">
              {eyebrow}
            </p>
          )}
          <h3 className="font-display text-xl sm:text-2xl font-bold leading-[1.08] text-ink tracking-tight">
            {title}
          </h3>
          {body && (
            <p className="text-xs sm:text-[13px] leading-relaxed text-ink/85 font-medium">
              {body}
            </p>
          )}
          {children}
          {footerTag && (
            <div className="pt-2 border-t border-ink/15 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] font-semibold text-bordo">
              <span>{footerTag}</span>
              <span className="font-script text-base normal-case tracking-normal text-bordo/90">NUE Roastery</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/** Lightweight 60fps floating roast aroma wisps & golden embers */
export function RoastEmbersCanvas({
  className = "",
  tone = "gold",
}: {
  className?: string;
  tone?: "gold" | "bordo";
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    const resize = () => {
      cv.width = cv.offsetWidth * Math.min(window.devicePixelRatio || 1, 1.5);
      cv.height = cv.offsetHeight * Math.min(window.devicePixelRatio || 1, 1.5);
    };
    resize();
    window.addEventListener("resize", resize);

    const motes = Array.from({ length: 30 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1.0 + Math.random() * 2.4,
      vx: (Math.random() - 0.5) * 0.00022,
      vy: -0.00012 - Math.random() * 0.00028,
      a: 0.14 + Math.random() * 0.36,
      p: Math.random() * Math.PI * 2,
    }));

    const colorRgb = tone === "bordo" ? "120, 44, 56" : "228, 194, 134";
    const draw = (t: number) => {
      const w = cv.width;
      const h = cv.height;
      ctx.clearRect(0, 0, w, h);
      for (const m of motes) {
        m.x += m.vx + Math.sin(t * 0.0008 + m.p) * 0.00008;
        m.y += m.vy;
        if (m.y < -0.04) { m.y = 1.04; m.x = Math.random(); }
        if (m.x < -0.04) m.x = 1.04;
        if (m.x > 1.04) m.x = -0.04;
        const alpha = m.a * (0.6 + 0.4 * Math.sin(t * 0.0015 + m.p));
        ctx.beginPath();
        ctx.arc(m.x * w, m.y * h, m.r * (w / 1100 + 0.75), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${colorRgb}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [tone]);

  return <canvas ref={ref} className={`pointer-events-none ${className}`} aria-hidden="true" />;
}

/** Sculpted Brushed-Steel & Brass Turntable Tonearm (plak.png inspired) with Anime.js needle-track */
export function TurntableTonearm({
  trackIndex,
  className = "",
}: {
  trackIndex: number;
  className?: string;
}) {
  const armRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const el = armRef.current;
    if (!el) return;
    // Slight realistic inward angle per coffee track (0 -> 3)
    const targetDeg = 18 + trackIndex * 6.5;
    animate(el, {
      rotate: targetDeg,
      duration: 850,
      ease: "outElastic(1, .68)",
    });
  }, [trackIndex]);

  return (
    <svg
      viewBox="0 0 220 420"
      fill="none"
      className={`pointer-events-none select-none overflow-visible ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="steelGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5EFE3" />
          <stop offset="45%" stopColor="#B8A995" />
          <stop offset="100%" stopColor="#4F443A" />
        </linearGradient>
        <linearGradient id="brassGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#E6C68A" />
          <stop offset="50%" stopColor="#B8925A" />
          <stop offset="100%" stopColor="#6D4E26" />
        </linearGradient>
        <radialGradient id="basePlinth" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#D6C8B4" />
          <stop offset="72%" stopColor="#8C7E6D" />
          <stop offset="100%" stopColor="#3B312B" />
        </radialGradient>
        <filter id="armShadow" x="-30%" y="-15%" width="160%" height="140%">
          <feDropShadow dx="6" dy="14" stdDeviation="7" floodColor="#1E080D" floodOpacity="0.45" />
        </filter>
      </defs>

      {/* Perforated Metallic Gimbal Base (directly echoes plak.png upper right!) */}
      <g filter="url(#armShadow)">
        <circle cx="152" cy="76" r="56" fill="url(#basePlinth)" stroke="#FAF6EE" strokeOpacity="0.45" strokeWidth="2" />
        <circle cx="152" cy="76" r="46" fill="none" stroke="#22191A" strokeOpacity="0.32" strokeWidth="1.5" strokeDasharray="3 4" />
        <circle cx="152" cy="76" r="34" fill="#2A201D" stroke="url(#brassGrad)" strokeWidth="2.5" />
      </g>

      {/* Rotating Tonearm Assembly */}
      <g
        ref={armRef}
        style={{ transformOrigin: "152px 76px", transform: "rotate(18deg)" }}
        filter="url(#armShadow)"
      >
        {/* Counterweight cylinder behind pivot */}
        <rect x="137" y="14" width="30" height="36" rx="5" fill="#2A201D" stroke="url(#brassGrad)" strokeWidth="2" />
        <line x1="139" y1="26" x2="165" y2="26" stroke="#D6B47E" strokeWidth="1.5" />
        {/* Pivot gimbal cap */}
        <circle cx="152" cy="76" r="21" fill="url(#steelGrad)" stroke="#22191A" strokeWidth="2" />
        <circle cx="152" cy="76" r="8" fill="url(#brassGrad)" />
        {/* Curved S-shaped steel tonearm tube reaching onto red vinyl */}
        <path
          d="M152 94 L150 232 C149 278 134 308 106 340"
          stroke="url(#steelGrad)"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M152 94 L150 232 C149 278 134 308 106 340"
          stroke="#FAF6EE"
          strokeOpacity="0.65"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Headshell + Finger lift + Ruby Cartridge */}
        <g transform="translate(104, 342) rotate(36)">
          <path d="M10 -12 C28 -10 34 2 24 14" stroke="url(#brassGrad)" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          <rect x="-15" y="-12" width="30" height="58" rx="4" fill="#1F1718" stroke="url(#steelGrad)" strokeWidth="2.2" />
          <rect x="-9" y="8" width="18" height="24" rx="2" fill="#782C38" stroke="#E6C68A" strokeWidth="1.2" />
          {/* Two tiny silver mounting screws */}
          <circle cx="-6" cy="1" r="2.2" fill="#FAF6EE" />
          <circle cx="6" cy="1" r="2.2" fill="#FAF6EE" />
          {/* Stylus ruby needle tip touching groove */}
          <polygon points="-3,46 3,46 0,55" fill="#E6C68A" />
        </g>
      </g>
    </svg>
  );
}

/** 3D Perspective Tilt Collage Card */
export function TiltCollageCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hot: false });
  return (
    <div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        setTilt({ rx: (0.5 - py) * 7, ry: (px - 0.5) * 9, gx: px * 100, gy: py * 100, hot: true });
      }}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hot: false })}
      style={{ perspective: "1100px" }}
      className={className}
    >
      <div
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.hot ? 1.015 : 1})`,
          transition: tilt.hot ? "transform 110ms ease-out" : "transform 500ms cubic-bezier(0.22,1,0.36,1)",
          transformStyle: "preserve-3d",
        }}
        className="relative h-full w-full will-change-transform"
      >
        {children}
        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: tilt.hot ? 0.18 : 0,
            background: `radial-gradient(400px circle at ${tilt.gx}% ${tilt.gy}%, rgba(250,246,238,0.85), transparent 60%)`,
          }}
        />
      </div>
    </div>
  );
}

/** Anime.js v5 scroll-triggered stagger entrance hook */
export function useAnimeStagger(selector: string, deps: unknown[] = []) {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = containerRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets = root.querySelectorAll(selector);
    if (!targets.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          animate(targets, {
            opacity: [0, 1],
            translateY: [28, 0],
            rotate: [-2.5, 0],
            duration: 820,
            delay: (_el, i) => (i ?? 0) * 95,
            ease: "outQuart",
          });
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(root);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return containerRef;
}

/** Smooth Reveal wrapper */
export function RevealBlock({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
