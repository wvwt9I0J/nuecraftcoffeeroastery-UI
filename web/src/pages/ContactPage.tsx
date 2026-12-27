import { useState } from "react";
import {
  Camera,
  ChevronDown,
  ExternalLink,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { BRAND, FAQS, buildWhatsAppUrl } from "../data/nueData";
import {
  CollageStar,
  GreekCrest,
  GreekMeanderRule,
  RevealBlock,
  TornNewspaperCard,
} from "../components/CollageMotifs";

export function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const directWpHref = buildWhatsAppUrl(
    "Merhaba NUE Craft Coffee & Roastery, kahve siparişi vermek istiyorum."
  );

  return (
    <div className="w-full overflow-x-clip pt-20 sm:pt-24">
      <section className="relative py-14 sm:py-20 px-5 sm:px-10 greek-coffee-wallpaper border-b-2 border-bordo/15 overflow-hidden">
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
          className="pointer-events-none select-none absolute top-8 right-12 w-24 sm:w-32 opacity-65"
        />

        <div className="max-w-[1320px] mx-auto relative z-10 space-y-12">
          <RevealBlock className="text-center max-w-3xl mx-auto space-y-3">
            <GreekCrest label="İLETİŞİM & KAVURMA MERKEZİ" tone="bordo" />
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-bordo">
              {BRAND.collabLine}
            </h1>
            <p className="text-sm sm:text-base text-ink/80 leading-relaxed">
              Ankara Keçiören’deki kavurma merkezimize ulaşın ya da tek tıkla WhatsApp üzerinden siparişinizi oluşturun.
            </p>
          </RevealBlock>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <TornNewspaperCard
                eyebrow="ANKARA · KEÇİÖREN"
                title={BRAND.name}
                footerTag={`KAYIT NO: ${BRAND.registrationNo}`}
                rotate={-1}
              >
                <div className="space-y-3.5 pt-2 text-sm">
                  <a
                    href={BRAND.phoneHref}
                    className="flex items-center gap-3 p-3 rounded-xl bg-cream/85 border border-bordo/15 hover:border-bordo transition-colors"
                  >
                    <Phone size={18} className="text-bordo shrink-0" />
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.2em] text-bordo font-bold">Telefon &amp; WhatsApp</span>
                      <span className="font-semibold text-ink">{BRAND.phoneDisplay}</span>
                    </div>
                  </a>

                  <a
                    href={BRAND.emailHref}
                    className="flex items-center gap-3 p-3 rounded-xl bg-cream/85 border border-bordo/15 hover:border-bordo transition-colors"
                  >
                    <Mail size={18} className="text-bordo shrink-0" />
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.2em] text-bordo font-bold">E-posta</span>
                      <span className="font-semibold text-ink">{BRAND.email}</span>
                    </div>
                  </a>

                  <a
                    href={BRAND.instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl bg-cream/85 border border-bordo/15 hover:border-bordo transition-colors"
                  >
                    <Camera size={18} className="text-bordo shrink-0" />
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.2em] text-bordo font-bold">Instagram</span>
                      <span className="font-semibold text-ink">{BRAND.instagramHandle}</span>
                    </div>
                  </a>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-cream/85 border border-bordo/15">
                    <MapPin size={18} className="text-bordo shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.2em] text-bordo font-bold">Üretim Adresi</span>
                      <span className="font-semibold text-ink">{BRAND.fullAddress}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex flex-wrap gap-3">
                  <a
                    href={directWpHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-bordo text-cream text-xs uppercase tracking-[0.18em] font-bold hover:bg-bordo-deep transition-colors shadow-lg"
                  >
                    <MessageCircle size={15} /> Sipariş Ver (WhatsApp)
                  </a>
                  <a
                    href={BRAND.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full border-2 border-bordo text-bordo text-xs uppercase tracking-[0.18em] font-bold hover:bg-bordo hover:text-cream transition-colors"
                  >
                    <Phone size={15} /> Bizi Ara
                  </a>
                </div>

                <div className="mt-3 p-3 rounded-xl bg-bordo/8 border border-bordo/15 flex items-start gap-2 text-xs text-ink/80">
                  <Info size={14} className="text-bordo shrink-0 mt-0.5" />
                  <span>Paketlerdeki ambalaj ve etiket rengi değişiklik gösterebilir.</span>
                </div>
              </TornNewspaperCard>

              <div className="relative flex items-center justify-center gap-4 pt-2">
                <img
                  src="/media/collage/poster-kahvekedi.webp"
                  alt="Kahve posteri kolaj"
                  className="w-32 sm:w-36 h-auto -rotate-6 collage-shadow"
                />
                <img
                  src="/media/collage/poster-espresso.webp"
                  alt="Espresso posteri kolaj"
                  className="w-32 sm:w-36 h-auto rotate-4 collage-shadow"
                />
                <CollageStar className="w-8 h-8 absolute -top-2 right-12" spin />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="relative flex-1 min-h-[420px] rounded-3xl overflow-hidden border-4 border-bordo/80 shadow-[0_24px_60px_rgba(86,28,38,0.18)] bg-parchment">
                <iframe
                  title="NUE Craft Coffee & Roastery Konum Haritası"
                  src={BRAND.mapsEmbedUrl}
                  className="w-full h-full min-h-[420px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-bordo text-cream shadow-lg">
                <div className="flex items-center gap-3">
                  <MapPin size={18} className="text-gold-bright shrink-0" />
                  <span className="text-xs sm:text-sm font-medium">{BRAND.fullAddress}</span>
                </div>
                <a
                  href={BRAND.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cream text-bordo text-xs uppercase tracking-[0.18em] font-bold hover:bg-gold-bright hover:text-ink transition-colors"
                >
                  Google Maps’te Yol Tarifi Al <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-5 sm:px-10 bg-cream">
        <div className="max-w-[960px] mx-auto space-y-8">
          <div className="text-center space-y-2">
            <GreekCrest label="SIK SORULAN SORULAR" tone="bordo" />
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-bordo">
              Merak Edilenler
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const open = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl border border-bordo/20 bg-cream-soft overflow-hidden transition-shadow hover:shadow-md"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-display text-lg sm:text-xl font-bold text-bordo">{item.q}</span>
                    <ChevronDown
                      size={18}
                      className={`text-bordo shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                    />
                  </button>
                  {open && (
                    <div className="px-6 pb-5 text-sm text-ink/80 leading-relaxed border-t border-bordo/10 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <GreekMeanderRule tone="bordo" className="pt-4" />
        </div>
      </section>
    </div>
  );
}
