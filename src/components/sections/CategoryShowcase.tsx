import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Bot, Bus, Car, Compass, Home, Hotel,
  Package, Plane, Route, Shield, Smartphone,
  TrainFront, UtensilsCrossed,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";

const categories = [
  { to: "/activities", icon: Compass, desc: "Tours, museos y experiencias locales", iconColor: "text-rose-400" },
  { to: "/ai-planner", icon: Bot, desc: "Plan and book with your AI copilot", iconColor: "text-primary", isNew: true },
  { to: "/coliving", icon: Home, desc: "Live and work with global communities", iconColor: "text-green-400" },
  { to: "/esim", icon: Smartphone, desc: "Instant data in 190+ countries", iconColor: "text-teal-400", isNew: true },
  { to: "/flights", icon: Plane, desc: "Compare hundreds of airlines live", iconColor: "text-blue-400" },
  { to: "/insurance", icon: Shield, desc: "Travel medical and trip cover", iconColor: "text-emerald-400", isNew: true },
  { to: "/packages", icon: Package, desc: "Flight + hotel bundles, cheaper", iconColor: "text-violet-400" },
  { to: "/rentals", icon: Car, desc: "Cars, vans and bikes on demand", iconColor: "text-purple-400" },
  { to: "/restaurants", icon: UtensilsCrossed, desc: "Tables at the best tables in town", iconColor: "text-orange-400", isNew: true },
  { to: "/stays", icon: Hotel, desc: "Hotels, hostels and apartments", iconColor: "text-amber-400" },
  { to: "/transfers", icon: Bus, desc: "Airport and city transfers", iconColor: "text-indigo-400", isNew: true },
  { to: "/trains", icon: TrainFront, desc: "Trains and buses across Europe", iconColor: "text-sky-400", isNew: true },
  { to: "/trip-planner", icon: Route, desc: "Itineraries, budgets and maps", iconColor: "text-gold" },
];

const CategoryShowcase = () => {
  const { t } = useI18n();
  const catKey = (to: string) =>
    `nav.${to === "/ai-planner" ? "aiPlanner" : to.slice(1)}`;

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
                <p className="text-xs text-muted-foreground">{cat.desc}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryShowcase;
