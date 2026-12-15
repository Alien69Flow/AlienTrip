import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, TrendingUp, ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const PLACEHOLDER = "/placeholder.svg";

const destinations = [
  {
    id: "bali",
    name: "Bali, Indonesia",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&auto=format&fit=crop",
    rating: 4.9,
    price: "Desde 899€",
    tag: "🔥 Trending",
    flag: "🇮🇩",
  },
  {
    id: "tokyo",
    name: "Tokio, Japón",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&auto=format&fit=crop",
    rating: 4.8,
    price: "Desde 1.199€",
    tag: "⭐ Popular",
    flag: "🇯🇵",
  },
  {
    id: "lisbon",
    name: "Lisboa, Portugal",
    image: "https://images.unsplash.com/photo-1585208798174-6cedd86e019a?w=600&auto=format&fit=crop",
    rating: 4.7,
    price: "Desde 399€",
    tag: "💰 Oferta",
    flag: "🇵🇹",
  },
  {
    id: "tulum",
    name: "Tulum, México",
    image: "https://images.unsplash.com/photo-1510097467424-192d713fd8b2?w=600&auto=format&fit=crop",
    rating: 4.8,
    price: "Desde 749€",
    tag: "🏖️ Coliving",
    flag: "🇲🇽",
  },
  {
    id: "dubai",
    name: "Dubai, EAU",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&auto=format&fit=crop",
    rating: 4.9,
    price: "Desde 999€",
    tag: "✨ Premium",
    flag: "🇦🇪",
  },
  {
    id: "barcelona",
    name: "Barcelona, España",
    image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=600&auto=format&fit=crop",
    rating: 4.7,
    price: "Desde 349€",
    tag: "🎨 Cultura",
    flag: "🇪🇸",
  },
  {
    id: "santorini",
    name: "Santorini, Grecia",
    image: "https://images.pexels.com/photos/37844509/pexels-photo-37844509.jpeg?auto=compress&cs=tinysrgb&w=940",
    rating: 4.9,
    price: "Desde 549€",
    tag: "🌅 Escapada",
    flag: "🇬🇷",
  },
  {
    id: "newyork",
    name: "Nueva York, EE. UU.",
    image: "https://images.pexels.com/photos/8569166/pexels-photo-8569166.jpeg?auto=compress&cs=tinysrgb&w=940",
    rating: 4.8,
    price: "Desde 1.349€",
    tag: "🏙️ City break",
    flag: "🇺🇸",
  },
  {
    id: "bangkok",
    name: "Bangkok, Tailandia",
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
  const revealRef = useScrollReveal();

  return (
    <section ref={revealRef} className="py-24 px-4">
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((dest, i) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              onClick={() => navigate(`/activities?destination=${encodeURIComponent(dest.name)}`)}
              className="group lux-card rounded-2xl overflow-hidden cursor-pointer bg-card border border-border"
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
                  Explorar <ArrowRight size={12} />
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
