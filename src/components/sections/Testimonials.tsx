import { Star } from "lucide-react";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

type Testimonial = {
  name: string;
  role: string;
  text: string;
  rating: number;
  flag: string;
};

const testimonials: Testimonial[] = [
  {
    name: "Marta G.",
    role: "Comparó vuelos con A Trip",
    text: "Encontré un vuelo a Tokio 180 € más barato que en cualquier otra web. Todo en una búsqueda y con el precio final sin sorpresas.",
    rating: 5,
    flag: "🇪🇸",
  },
  {
    name: "Lukas M.",
    role: "Miembro de la DAO · DeFi club",
    text: "Lo que más valoro es el ecosistema: reservo mis viajes con A Trip y gestiono mis rendimientos en ADEX con la misma cuenta.",
    rating: 5,
    flag: "🇩🇪",
  },
  {
    name: "Sofía R.",
    role: "Nómada digital en Lisboa",
    text: "El coliving + eSIM + seguro en un solo sitio me ahorra horas cada mes. Aitor me avisó de una huelga de trenes y cambié el billete al instante.",
    rating: 5,
    flag: "🇦🇷",
  },
  {
    name: "James O.",
    role: "Comparó hoteles con A Trip",
    text: "Comparé 10 webs de hoteles en segundos. El filtro de precio final con impuestos incluidos es lo que le faltaba a internet.",
    rating: 4,
    flag: "🇬🇧",
  },
  {
    name: "Yuki T.",
    role: "Academy · taller de IA",
    text: "Los talleres de la Academy son de otro nivel: aprendí a automatizar mis investigaciones con los Agents de Aitor.",
    rating: 5,
    flag: "🇯🇵",
  },
  {
    name: "Ana P.",
    role: "Reservó actividades en Roma",
    text: "Salté del comparador de vuelos a las visitas guiadas sin salir de la app. Pagué en seguridad y con soporte real 24/7.",
    rating: 5,
    flag: "🇧🇷",
  },
];

const Testimonials = () => {
  const { t } = useI18n();
  const revealRef = useScrollReveal();

  return (
    <section ref={revealRef} className="py-20 px-4 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <p className="font-mono-tech text-[11px] tracking-[0.3em] uppercase gold-text mb-4 text-center">
          {t("testimonials.eyebrow")}
        </p>
        <h2 className="font-editorial text-3xl sm:text-5xl font-light text-foreground leading-[1.1] mb-3 text-center">
          {t("testimonials.title")}
        </h2>
        <p className="text-sm text-muted-foreground mb-12 text-center max-w-lg mx-auto">
          {t("testimonials.subtitle")}
        </p>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((tm, i) => (
            <motion.figure
              key={tm.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.08 }}
              className="lux-card glass rounded-2xl p-6 flex flex-col border border-border"
            >
              <div className="flex items-center gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star
                    key={s}
                    size={14}
                    className={s < tm.rating ? "text-gold fill-gold" : "text-muted-foreground/30"}
                  />
                ))}
              </div>
              <blockquote className="text-sm text-foreground/90 leading-relaxed flex-1">
                “{tm.text}”
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-secondary/60 border border-border flex items-center justify-center text-base">
                  {tm.flag}
                </span>
                <span>
                  <span className="block text-sm font-medium text-foreground">{tm.name}</span>
                  <span className="block text-xs text-muted-foreground">{tm.role}</span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
