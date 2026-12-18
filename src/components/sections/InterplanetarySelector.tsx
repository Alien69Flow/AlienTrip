import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Rocket } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { speakName } from "@/lib/sounds";
import { providerFavicon, flightProviders, stayProviders, activityProviders } from "@/lib/partnerLinks";

type PlanetDestination = {
  id: string;
  emoji: string;
  nameKey: string;
  earthName: string;
  descKey: string;
  price: string;
};

const PLANETS: PlanetDestination[] = [
  {
    id: "mars",
    emoji: "🔴",
    nameKey: "planets.mars.name",
    earthName: "Wadi Rum, Jordania",
    descKey: "planets.mars.desc",
    price: "349€",
  },
  {
    id: "titan",
    emoji: "🟠",
    nameKey: "planets.titan.name",
    earthName: "Salar de Uyuni, Bolivia",
    descKey: "planets.titan.desc",
    price: "899€",
  },
  {
    id: "europa",
    emoji: "🧊",
    nameKey: "planets.europa.name",
    earthName: "Islandia",
    descKey: "planets.europa.desc",
    price: "549€",
  },
  {
    id: "kepler",
    emoji: "🌊",
    nameKey: "planets.kepler.name",
    earthName: "Palawan, Filipinas",
    descKey: "planets.kepler.desc",
    price: "749€",
  },
  {
    id: "luna",
    emoji: "🌕",
    nameKey: "planets.luna.name",
    earthName: "Atacama, Chile",
    descKey: "planets.luna.desc",
    price: "449€",
  },
  {
    id: "neptuno",
    emoji: "🔵",
    nameKey: "planets.neptuno.name",
    earthName: "Fiordos de Noruega",
    descKey: "planets.neptuno.desc",
    price: "649€",
  },
];

const InterplanetarySelector = () => {
  const { t } = useI18n();
  const [selected, setSelected] = useState<PlanetDestination>(PLANETS[0]);

  // Real partner searches prefilled with the destination's Earth twin
  const d = selected.earthName.split(",")[0];
  const flight = flightProviders.find((p) => p.id === "skyscanner");
  const stay = stayProviders.find((p) => p.id === "booking");
  const activity = activityProviders.find((p) => p.id === "getyourguide");

  const links = [
    flight && { provider: flight, url: flight.build({ destination: d }) },
    stay && { provider: stay, url: stay.build({ destination: d }) },
    activity && { provider: activity, url: activity.build({ destination: d }) },
  ].filter(Boolean) as { provider: typeof flight; url: string }[];

  return (
    <section className="relative py-24 px-4 overflow-hidden border-t border-border">
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[36rem] h-[36rem] rounded-full bg-primary/5 blur-3xl" />
      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="font-mono-tech text-[11px] tracking-[0.3em] uppercase gold-text mb-4">
            {t("planets.eyebrow")}
          </p>
          <h2 className="font-hero text-3xl sm:text-5xl font-bold text-foreground leading-tight mb-3">
            {t("planets.title")}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto">
            {t("planets.subtitle")}
          </p>
        </div>

        {/* Planet selector */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {PLANETS.map((p) => (
            <button
              key={p.id}
              onClick={() => setSelected(p)}
              onMouseEnter={() => speakName(t(p.nameKey), "es")}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full border text-sm transition-all duration-200 ${
                selected.id === p.id
                  ? "border-gold/60 bg-gold/10 text-foreground shadow-lg shadow-gold/10"
                  : "border-border/60 bg-card/60 text-muted-foreground hover:border-gold/30 hover:text-foreground"
              }`}
            >
              <span className="text-lg leading-none">{p.emoji}</span>
              <span className="font-medium">{t(p.nameKey)}</span>
            </button>
          ))}
        </div>

        {/* Selected destination detail */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="lux-card glass rounded-3xl border border-gold/25 p-8 sm:p-10 max-w-3xl mx-auto text-center"
          >
            <span className="text-6xl block mb-4">{selected.emoji}</span>
            <h3 className="font-hero text-3xl sm:text-4xl font-bold text-foreground mb-1">
              {t(selected.nameKey)}
            </h3>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.25em] text-gold mb-4">
              {t("planets.twin")} · {selected.earthName}
            </p>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl mx-auto mb-6">
              {t(selected.descKey)}
            </p>
            <p className="text-xs text-muted-foreground mb-6">
              {t("planets.from")} <span className="text-primary font-semibold text-base">{selected.price}</span>
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              {links.map(({ provider, url }) => (
                <a
                  key={provider!.id}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-card border border-border hover:border-gold/40 hover:shadow-lg hover:shadow-gold/5 transition-all"
                >
                  <img
                    src={providerFavicon(provider!.domain)}
                    alt=""
                    className="w-4 h-4 rounded-sm bg-white object-contain"
                    onError={(e) => { (e.target as HTMLImageElement).style.visibility = "hidden"; }}
                  />
                  <span className="text-xs font-medium text-foreground">{provider!.name}</span>
                  <ArrowUpRight size={12} className="text-gold" />
                </a>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <p className="flex items-center justify-center gap-2 mt-8 text-[11px] text-muted-foreground">
          <Rocket size={13} className="text-gold" />
          {t("planets.note")}
        </p>
      </div>
    </section>
  );
};

export default InterplanetarySelector;
