import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { speakName } from "@/lib/sounds";
import {
  Bot, Bus, Car, Compass, Home, Hotel,
  Package, Plane, Route, Shield, Smartphone,
  TrainFront, UtensilsCrossed,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";

const categories = [
  { to: "/activities", icon: Compass, descKey: "cat.desc.activities", iconColor: "text-rose-400" },
  { to: "/ai-planner", icon: Bot, descKey: "cat.desc.aiPlanner", iconColor: "text-primary", isNew: true },
  { to: "/coliving", icon: Home, descKey: "cat.desc.coliving", iconColor: "text-green-400" },
  { to: "/esim", icon: Smartphone, descKey: "cat.desc.esim", iconColor: "text-teal-400", isNew: true },
  { to: "/flights", icon: Plane, descKey: "cat.desc.flights", iconColor: "text-blue-400" },
  { to: "/insurance", icon: Shield, descKey: "cat.desc.insurance", iconColor: "text-emerald-400", isNew: true },
  { to: "/packages", icon: Package, descKey: "cat.desc.packages", iconColor: "text-violet-400" },
  { to: "/rentals", icon: Car, descKey: "cat.desc.rentals", iconColor: "text-purple-400" },
  { to: "/restaurants", icon: UtensilsCrossed, descKey: "cat.desc.restaurants", iconColor: "text-orange-400", isNew: true },
  { to: "/stays", icon: Hotel, descKey: "cat.desc.stays", iconColor: "text-amber-400" },
  { to: "/transfers", icon: Bus, descKey: "cat.desc.transfers", iconColor: "text-indigo-400", isNew: true },
  { to: "/trains", icon: TrainFront, descKey: "cat.desc.trains", iconColor: "text-sky-400", isNew: true },
  { to: "/trip-planner", icon: Route, descKey: "cat.desc.tripPlanner", iconColor: "text-gold" },
];

const CategoryShowcase = () => {
  const { t, lang } = useI18n();
  const catKey = (to: string) =>
    `nav.${to === "/ai-planner" ? "aiPlanner" : to === "/trip-planner" ? "tripPlanner" : to.slice(1)}`;

  const sorted = [...categories].sort((a, b) =>
    t(catKey(a.to)).localeCompare(t(catKey(b.to)))
  );

  return (
    <section className="py-20 px-4 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground mb-2 text-center">
          {t("categories.title")}
        </h2>
        <p className="text-sm text-muted-foreground mb-12 text-center max-w-lg mx-auto">
          {t("categories.subtitle")}
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {sorted.map((cat, i) => (
            <motion.div
              key={cat.to}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(i, 12) * 0.04 }}
            >
              <Link
                to={cat.to}
                onMouseEnter={() => speakName(t(catKey(cat.to)), lang)}
                className="block p-5 rounded-xl bg-card border border-border hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-0.5 group transition-all duration-300 relative"
              >
                {cat.isNew && (
                  <span className="absolute top-3 right-3 px-1.5 py-0.5 rounded text-[10px] font-bold bg-primary/15 text-primary">
                    NEW
                  </span>
                )}
                <cat.icon
                  size={28}
                  className={`${cat.iconColor} mb-3 group-hover:scale-110 transition-transform`}
                />
                <h3 className="font-display font-semibold text-foreground text-sm mb-0.5">
                  {t(catKey(cat.to))}
                </h3>
                <p className="text-xs text-muted-foreground">{t(cat.descKey)}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryShowcase;
