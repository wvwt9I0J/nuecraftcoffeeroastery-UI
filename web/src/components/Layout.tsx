import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Phone, Mail, MapPin, Camera, MessageCircle, ExternalLink } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { BRAND, COFFEES, buildWhatsAppUrl } from "../data/nueData";
import { GreekMeanderRule } from "./CollageMotifs";

const NAV_ITEMS = [
  { to: "/", label: "Ana Sayfa" },
  { to: "/kahve/turk-kahvesi", label: "Türk Kahvesi" },
  { to: "/kahve/platinum-espresso", label: "Espresso" },
  { to: "/kahve/filtre-kahve", label: "Filtre" },
  { to: "/kahve/dibek-kahvesi", label: "Dibek" },
  { to: "/iletisim", label: "İletişim" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const isHome = location.pathname === "/";
  const solidHeader = scrolled || !isHome || drawerOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [location.pathname]);

  const quickWpHref = buildWhatsAppUrl(
    "Merhaba NUE Craft Coffee & Roastery, kahve çeşitleriniz ve sipariş seçenekleri hakkında bilgi almak istiyorum."
  );

  return (
    <div className="min-h-screen flex flex-col bg-cream text-ink paper-grain relative">
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          solidHeader
            ? "bg-cream/94 backdrop-blur-md border-b border-bordo/15 py-2.5 shadow-[0_8px_32px_rgba(86,28,38,0.08)]"
            : "bg-gradient-to-b from-bordo-night/75 via-bordo-deep/35 to-transparent py-4"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 group shrink-0" aria-label={BRAND.name}>
            <img
              src={solidHeader ? "/media/brand/nue-logo-bordo.webp" : "/media/brand/nue-logo-beyaz.webp"}
              alt={BRAND.name}
              className="h-9 sm:h-11 w-auto transition-transform duration-500 group-hover:scale-[1.04]"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-6 xl:gap-7" aria-label="Ana menü">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `text-[12px] uppercase tracking-[0.18em] font-semibold transition-colors relative pb-1 ${
                    solidHeader
                      ? isActive
                        ? "text-bordo"
                        : "text-ink/75 hover:text-bordo"
                      : isActive
                        ? "text-cream"
                        : "text-cream/80 hover:text-cream"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nue-nav-underline"
                        className={`block h-[2px] mt-0.5 rounded-full ${solidHeader ? "bg-bordo" : "bg-gold-bright"}`}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href={quickWpHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] font-semibold rounded-full transition-all duration-300 shadow-sm ${
                solidHeader
                  ? "bg-bordo text-cream hover:bg-bordo-deep"
                  : "bg-cream text-bordo hover:bg-parchment"
              }`}
            >
              <MessageCircle size={14} />
              Sipariş Ver
            </a>
          </div>

          <button
            type="button"
            onClick={() => setDrawerOpen((v) => !v)}
            className={`lg:hidden p-2 rounded-full border transition-colors cursor-pointer ${
              solidHeader ? "border-bordo/35 text-bordo" : "border-cream/45 text-cream"
            }`}
            aria-label="Menüyü aç veya kapat"
          >
            {drawerOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-[62px] z-40 bg-cream/98 backdrop-blur-lg border-b border-bordo/20 px-6 py-8 lg:hidden shadow-2xl"
          >
            <nav className="flex flex-col gap-4 text-center">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `font-display text-2xl ${isActive ? "text-bordo font-bold" : "text-ink/80"}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <GreekMeanderRule tone="bordo" className="my-2" />
              <a
                href={quickWpHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-bordo text-cream text-xs uppercase tracking-[0.2em] font-semibold"
              >
                <MessageCircle size={15} /> WhatsApp Sipariş
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1 w-full overflow-x-clip">{children}</main>

      <footer className="bordo-roast-wallpaper text-cream relative overflow-hidden pt-16 pb-10 border-t-4 border-gold/50">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-10 relative z-10">
          <GreekMeanderRule tone="cream" className="mb-12 opacity-70" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-cream/20 items-start">
            {/* Brand & Identity */}
            <div className="lg:col-span-4 space-y-4">
              <img
                src="/media/brand/nue-logo-beyaz.webp"
                alt={BRAND.name}
                className="h-14 w-auto"
              />
              <p className="font-script text-3xl text-gold-bright leading-none">{BRAND.slogan}</p>
              <p className="text-sm text-cream/85 leading-relaxed">
                NUE, Ankara’da evler ve işletmeler için kahve kavuran, kahve seçiminden paketlemeye kadar üretimi ihtiyaçlarınıza göre planlayan bir kahve kavurma merkezidir.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {COFFEES.map((c) => (
                  <Link
                    key={c.id}
                    to={`/kahve/${c.slug}`}
                    className="px-3 py-1 rounded-full bg-cream/10 hover:bg-cream/20 border border-cream/20 text-[11px] uppercase tracking-[0.14em] text-cream transition-colors"
                  >
                    {c.shortName}
                  </Link>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-4 space-y-3.5 text-sm">
              <h3 className="text-xs uppercase tracking-[0.26em] text-gold-bright font-semibold mb-4">
                Üretmek İçin Buluşalım
              </h3>
              <a href={BRAND.phoneHref} className="flex items-center gap-3 text-cream/90 hover:text-gold-bright transition-colors">
                <Phone size={16} className="text-gold-bright shrink-0" />
                <span>{BRAND.phoneDisplay}</span>
              </a>
              <a href={BRAND.emailHref} className="flex items-center gap-3 text-cream/90 hover:text-gold-bright transition-colors">
                <Mail size={16} className="text-gold-bright shrink-0" />
                <span>{BRAND.email}</span>
              </a>
              <a
                href={BRAND.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-cream/90 hover:text-gold-bright transition-colors"
              >
                <Camera size={16} className="text-gold-bright shrink-0" />
                <span>{BRAND.instagramHandle}</span>
              </a>
              <p className="flex items-start gap-3 text-cream/85">
                <MapPin size={16} className="text-gold-bright shrink-0 mt-0.5" />
                <span>{BRAND.fullAddress}</span>
              </p>
              <div className="pt-3 flex flex-wrap gap-3">
                <a
                  href={quickWpHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cream text-bordo text-xs uppercase tracking-[0.18em] font-semibold hover:bg-parchment transition-colors"
                >
                  <MessageCircle size={14} /> WhatsApp’tan Yaz
                </a>
                <Link
                  to="/iletisim"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-cream/40 text-cream text-xs uppercase tracking-[0.18em] font-semibold hover:bg-cream/10 transition-colors"
                >
                  İletişim & Konum
                </Link>
              </div>
            </div>

            {/* Live Google Maps Location Card */}
            <div className="lg:col-span-4 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs uppercase tracking-[0.26em] text-gold-bright font-semibold">
                  Kavurma Merkezi Konumu
                </h3>
                <a
                  href={BRAND.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.16em] text-cream/85 hover:text-gold-bright transition-colors"
                >
                  Yol Tarifi <ExternalLink size={12} />
                </a>
              </div>
              <div className="rounded-2xl overflow-hidden border-2 border-gold/45 shadow-2xl bg-bordo-night h-52">
                <iframe
                  title="NUE Craft Coffee & Roastery Google Maps"
                  src={BRAND.mapsEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <p className="text-[11px] text-cream/65 tracking-wide">
                İşletme Kayıt No: {BRAND.registrationNo} · Menşe: {BRAND.originCountry}
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] tracking-[0.16em] text-cream/65 uppercase">
            <span>© {new Date().getFullYear()} {BRAND.name}</span>
            <span>{BRAND.web} · Ankara, Türkiye</span>
          </div>
        </div>
      </footer>
    </div>
  );
}


