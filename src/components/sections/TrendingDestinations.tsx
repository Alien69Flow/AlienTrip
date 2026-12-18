import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { playSound, speakName } from "@/lib/sounds";

const PLACEHOLDER = "/placeholder.svg";
const ROTATE_MS = 5000;

const destinations = [
  {
    id: "bali",
    name: "Bali, Indonesia",
    desc: "Arrozales enniublados, templos milenarios y playa a un paso: la isla que lo tiene todo.",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&auto=format&fit=crop",
    rating: 4.9,
    price: "Desde 899€",
    tag: "🔥 Trending",
    flag: "🇮🇩",
  },
  {
    id: "tokyo",
    name: "Tokio, Japón",
    desc: "Neones de Shibuya, templos de Asakusa y el mejor sushi del planeta.",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&auto=format&fit=crop",
    rating: 4.8,
    price: "Desde 1.199€",
    tag: "⭐ Popular",
    flag: "🇯🇵",
  },
  {
    id: "lisbon",
    name: "Lisboa, Portugal",
    desc: "Tranvías de época, miradores sobre el Tajo y pasteles de nata recién hechos.",
    image: "https://images.unsplash.com/photo-1585208798174-6cedd86e019a?w=600&auto=format&fit=crop",
    rating: 4.7,
    price: "Desde 399€",
    tag: "💰 Oferta",
    flag: "🇵🇹",
  },
  {
    id: "tulum",
    name: "Tulum, México",
    desc: "Cenotes turquesa, ruinas mayas junto al mar y la escena coliving del Caribe.",
    image: "https://images.unsplash.com/photo-1510097467424-192d713fd8b2?w=600&auto=format&fit=crop",
    rating: 4.8,
    price: "Desde 749€",
    tag: "🏖️ Coliving",
    flag: "🇲🇽",
  },
  {
    id: "dubai",
    name: "Dubai, EAU",
    desc: "Rascacielos imposibles, desiertos dorados y lujo de otro planeta.",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&auto=format&fit=crop",
    rating: 4.9,
    price: "Desde 999€",
    tag: "✨ Premium",
    flag: "🇦🇪",
  },
  {
    id: "barcelona",
    name: "Barcelona, España",
    desc: "Gaudí, tapas y playa en la misma postcode: la ciudad que nunca duerme (ni llueve).",
    image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=600&auto=format&fit=crop",
    rating: 4.7,
    price: "Desde 349€",
    tag: "🎨 Cultura",
    flag: "🇪🇸",
  },
  {
    id: "santorini",
    name: "Santorini, Grecia",
    desc: "Cúpulas azules sobre el Egeo y los atardeceres más fotografiados del mundo.",
    image: "https://images.pexels.com/photos/37844509/pexels-photo-37844509.jpeg?auto=compress&cs=tinysrgb&w=940",
    rating: 4.9,
    price: "Desde 549€",
    tag: "🌅 Escapada",
    flag: "🇬🇷",
  },
  {
    id: "newyork",
    name: "Nueva York, EE. UU.",
    desc: "La skyline que reconoces al instante y cinco mundos en una sola isla.",
    image: "https://images.pexels.com/photos/8569166/pexels-photo-8569166.jpeg?auto=compress&cs=tinysrgb&w=940",
    rating: 4.8,
    price: "Desde 1.349€",
    tag: "🏙️ City break",
    flag: "🇺🇸",
  },
  {
    id: "bangkok",
    name: "Bangkok, Tailandia",
    desc: "Templos dorados, tuk-tuks y street food que cambia tu vida por 2€.",
    image: "https://images.pexels.com/photos/30540817/pexels-photo-30540817.jpeg?auto=compress&cs=tinysrgb&w=940",
    rating: 4.6,
    price: "Desde 749€",
    tag: "🍜 Street food",
    flag: "🇹🇭",
  },
];

const TrendingDestinations = () => {
  const navigate = useNavigate();
  const { t } = useI18n();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((a) => (a + 1) % destinations.length);
      playSound("sparkle");
    }, ROTATE_MS);
    return () => clearInterval(id);
  }, []);

  const go = (name: string) =>
    navigate(`/search-results?destination=${encodeURIComponent(name.split(",")[0])}`);

  const featured = destinations[active];

  return (
    <section className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="font-mono-tech text-[11px] tracking-[0.3em] uppercase gold-text mb-4">
              {t("inspiration")}
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-light text-foreground leading-[1.1]">
              {t("trending.title")}
            </h2>
            <p className="text-sm text-muted-foreground mt-3">
              {t("trending.subtitle")}
            </p>
          </div>
        </div>

        {/* Featured rotating destination */}
        <AnimatePresence mode="wait">
          <motion.div
            key={featured.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.5 }}
            className="relative h-[26rem] sm:h-[30rem] rounded-3xl overflow-hidden cursor-pointer group mb-8 border border-border"
            onClick={() => go(featured.name)}
            onMouseEnter={() => speakName(featured.name, "es")}
          >
            <img
              src={featured.image}
              alt={featured.name}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-[2000ms]"
              onError={(e) => { (e.target as HTMLImageElement).src = PLACEHOLDER; }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
            <div className="absolute top-4 left-4">
              <span className="font-mono-tech text-[10px] uppercase tracking-wider px-3 py-1.5 rounded-full glass text-foreground">
                {t("trending.featured")} · {featured.tag}
              </span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
              <div className="text-4xl mb-2">{featured.flag}</div>
              <h3 className="font-editorial text-3xl sm:text-5xl font-light text-foreground mb-3 drop-shadow-lg">
                {featured.name}
              </h3>
              <p className="text-sm sm:text-base text-foreground/85 max-w-xl mb-5 leading-relaxed">
                {featured.desc}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <span className="flex items-center gap-1.5 text-sm text-foreground">
                  <Star className="text-gold fill-gold" size={14} />
                  {featured.rating}
                </span>
                <span className="text-primary font-semibold">{featured.price}</span>
                <span className="flex items-center gap-1.5 text-xs text-gold font-semibold uppercase tracking-wider px-4 py-2 rounded-full bg-gold/10 border border-gold/30 group-hover:bg-gold/20 transition-colors">
                  {t("trending.explore")} <ArrowRight size={13} />
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Dot pagination */}
        <div className="flex justify-center gap-1.5 mb-10">
          {destinations.map((d, i) => (
            <button
              key={d.id}
              onClick={() => { playSound("sparkle"); setActive(i); }}
              aria-label={d.name}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === active ? "w-6 bg-gold" : "w-1.5 bg-muted-foreground/40 hover:bg-muted-foreground/70"
              }`}
            />
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((dest, i) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 4) * 0.08 }}
              onMouseEnter={() => speakName(dest.name.split("|")[0], "es")}
              onClick={() => go(dest.name)}
              className={`group lux-card rounded-2xl overflow-hidden cursor-pointer bg-card border transition-colors ${
                i === active ? "border-gold/60" : "border-border"
              }`}
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-700"
                  loading="lazy"
                  onError={(e) => { (e.target as HTMLImageElement).src = PLACEHOLDER; }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
                <div className="absolute top-3 left-3">
                  <span className="font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full glass text-foreground/90">
                    {dest.tag}
                  </span>
                </div>
                <div className="absolute top-3 right-3 text-xl">{dest.flag}</div>
              </div>
              <div className="p-5">
                <h3 className="font-editorial text-xl text-foreground mb-2">
                  {dest.name}
                </h3>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Star className="text-gold fill-gold" size={13} />
                    <span className="text-xs text-foreground font-medium">{dest.rating}</span>
                  </div>
                  <span className="text-primary font-semibold text-sm">{dest.price}</span>
                </div>
                <div className="mt-3 flex items-center gap-1 text-xs text-gold font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  {t("trending.explore")} <ArrowRight size={12} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingDestinations;
