import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowDownRight, Bot } from "lucide-react";
import UnifiedSearch from "@/components/search/UnifiedSearch";
import TrustBadges from "@/components/hero/TrustBadges";
import TrendingDestinations from "@/components/sections/TrendingDestinations";
import CategoryShowcase from "@/components/sections/CategoryShowcase";
import Testimonials from "@/components/sections/Testimonials";
import InterplanetarySelector from "@/components/sections/InterplanetarySelector";
import PartnerMarquee from "@/components/sections/PartnerMarquee";
import HowItWorks from "@/components/sections/HowItWorks";
import { useI18n } from "@/lib/i18n";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import CosmicBackground from "@/components/hero/CosmicBackground";
import { Button } from "@/components/ui/button";

const FEATURED_SLIDES = [
  {
    name: "Bali",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1600&auto=format&fit=crop",
    desc: "Arrozales infinitos, templos entre la niebla y el mejor coliving del planeta para nómadas.",
  },
  {
    name: "Santorini",
    image: "https://images.pexels.com/photos/37844509/pexels-photo-37844509.jpeg?auto=compress&cs=tinysrgb&w=1600",
    desc: "Cúpulas azules sobre el Egeo, calas volcánicas y los atardeceres más fotografiados del mundo.",
  },
  {
    name: "Tokio",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1600&auto=format&fit=crop",
    desc: "Neones de Shibuya, templos milenarios en Asakusa y la comida más precisa del planeta.",
  },
  {
    name: "Dubai",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1600&auto=format&fit=crop",
    desc: "Rascacielos imposibles, desiertos dorados y un lujo que parece de otro planeta.",
  },
  {
    name: "Nueva York",
    image: "https://images.pexels.com/photos/8569166/pexels-photo-8569166.jpeg?auto=compress&cs=tinysrgb&w=1600",
    desc: "La skyline que reconoces al instante, parques enormes y cinco mundos en una sola isla.",
  },
];

const FeaturedDestination = () => {
  const { t } = useI18n();
  const revealRef = useScrollReveal();
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setSlide((s) => (s + 1) % FEATURED_SLIDES.length), 6000);
    return () => clearInterval(id);
  }, []);

  const dest = FEATURED_SLIDES[slide];

  return (
    <section ref={revealRef} className="relative px-4 pb-24">
      <div className="max-w-7xl mx-auto">
        <div className="reveal-blur relative overflow-hidden rounded-3xl">
          {FEATURED_SLIDES.map((s, i) => (
            <img
              key={s.name}
              src={s.image}
              alt={s.name}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${i === slide ? "opacity-100" : "opacity-0"}`}
              loading="lazy"
            />
          ))}
          <div className="relative h-[60vh] w-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
          <div className="absolute top-6 right-6 flex gap-2 z-10">
            {FEATURED_SLIDES.map((s, i) => (
              <button
                key={s.name}
                onClick={() => setSlide(i)}
                aria-label={s.name}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === slide ? "w-8 bg-gold" : "w-3 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-14">
            <p className="font-mono-tech text-[11px] tracking-[0.3em] uppercase gold-text mb-3">
              {t("inspiration")}
            </p>
            <h2 className="font-editorial text-4xl sm:text-6xl text-foreground mb-4 max-w-2xl leading-[1.05]">
              {dest.name}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-lg mb-6">
              {dest.desc}
            </p>
            <Button variant="outline" className="rounded-full border-gold/40 text-foreground hover:bg-gold/10 gap-2" asChild>
              <Link to={`/search-results?destination=${encodeURIComponent(dest.name)}`}>
                {t("trending.title")} <ArrowDownRight size={15} />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

const fadeUp = (loaded: boolean, delay: string) =>
  `transition-all duration-1000 ease-out ${delay} ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`;

const Index = () => {
  const [loaded, setLoaded] = useState(false);
  const { t } = useI18n();
  const revealRef = useScrollReveal();
  useEffect(() => setLoaded(true), []);

  return (
    <div className="relative">
      {/* Cinematic hero */}
      <div className="starfield relative min-h-[95vh] overflow-hidden flex items-center">
        <CosmicBackground />
        <div className="absolute inset-0 bg-background/45" aria-hidden />
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center max-w-6xl mx-auto space-y-8">
            <div className={fadeUp(loaded, "")}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass font-mono-tech text-[11px] tracking-[0.25em] uppercase text-foreground/80">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse-neon" />
                {t("hero.badge")}
              </span>
            </div>

            <h1
              className={`font-hero text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-tight text-foreground leading-[1.04] drop-shadow-[0_3px_24px_rgba(0,0,0,0.55)] ${fadeUp(loaded, "delay-100")}`}
            >
              {t("hero.title1")}
              <br />
              <em className="gold-text not-italic">{t("hero.title2")}</em>
            </h1>

            <p
              className={`text-base sm:text-lg text-foreground/80 max-w-xl mx-auto drop-shadow-[0_1px_10px_rgba(0,0,0,0.4)] ${fadeUp(loaded, "delay-200")}`}
            >
              {t("hero.subtitle")}
            </p>

            <div className={fadeUp(loaded, "delay-300")}>
              <UnifiedSearch />
            </div>

            <div className={fadeUp(loaded, "delay-[500ms]")}>
              <TrustBadges />
            </div>
          </div>
        </div>
      </div>

      <PartnerMarquee />
      <HowItWorks />
      <TrendingDestinations />
      <InterplanetarySelector />
      <CategoryShowcase />
      <Testimonials />
      <FeaturedDestination />

      {/* Final CTA */}
      <section className="px-4 pb-28">
        <div ref={revealRef} className="max-w-5xl mx-auto relative overflow-hidden rounded-3xl border border-gold/25 bg-gradient-to-br from-gold/10 via-card to-card p-10 sm:p-20 text-center">
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-gold/10 blur-3xl" />
          <div className="absolute -bottom-28 -left-20 w-72 h-72 rounded-full bg-primary/10 blur-3xl" />
          <div className="reveal-blur relative">
            <div className="w-14 h-14 mx-auto mb-6 rounded-2xl bg-gold/15 flex items-center justify-center">
              <Bot size={26} className="text-gold" />
            </div>
            <h2 className="font-editorial text-3xl sm:text-5xl font-light text-foreground mb-4 leading-tight">
              {t("cta.title")}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto mb-10">
              {t("cta.subtitle")}
            </p>
            <Button size="lg" className="neon-glow rounded-full px-10 h-12 text-sm font-semibold gap-2" asChild>
              <Link to="/ai-planner">
                {t("cta.button")} <ArrowRight size={16} />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
