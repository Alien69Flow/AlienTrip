import { ArrowUpRight, Bot, Coins, Sparkles, Globe, Route, ShieldCheck, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import PageHeader from "@/components/layout/PageHeader";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { ECOSYSTEM } from "@/lib/ecosystem";

const projects = [
  {
    name: "ACE",
    tagline: "A Cash Energy",
    url: "https://ace.alienflow.space",
    icon: Sparkles,
    desc: "La capa creativa y económica del ecosistema AlienFlow: energía, arte y valor circulando entre los miembros de la comunidad.",
    features: ["Arte y creatividad", "Economía comunitaria", "Eventos y experiencias"],
  },
  {
    name: "ADEX",
    tagline: "Exchange descentralizado",
    url: "https://adex.alienflow.space",
    icon: Coins,
    desc: "Intercambia tokens del ecosistema sin intermediarios y sin custodia: tus claves, tus activos. Gobernado por la DAO y con comisiones mínimas.",
    features: ["Swap sin custodia", "Gobernanza DAO", "Bajas comisiones"],
  },
  {
    name: "AiTor",
    tagline: "Inteligencia artificial",
    url: "https://aitor.alienflow.space",
    icon: Bot,
    desc: "Nuestro asistente de IA. El mismo cerebro que te aconseja aquí en A Trip, disponible como chatbot independiente para responder a tus preguntas 24/7.",
    features: ["Chat inteligente", "Recomendaciones de viaje", "Siempre activo"],
  },
  {
    name: "AlienFlow",
    tagline: "La DAO madre · Web 3/4/5",
    url: "https://alienflow.space",
    icon: Globe,
    desc: "Organización de propiedad comunitaria que une BioFi, DeFi, DePIN, DeSci, ReFi y RWA en un solo ecosistema, con gobernanza abierta a los miembros.",
    features: ["Academy", "Clubs", "CoNetWorKing"],
  },
];

const ecosystemFacts = [
  { icon: Globe, value: "5", label: "proyectos conectados" },
  { icon: ShieldCheck, value: "6", label: "ejes: BioFi · DeFi · DePIN · DeSci · ReFi · RWA" },
  { icon: Zap, value: "24/7", label: "servicios siempre activos" },
];

const Ecosystem = () => {
  const revealRef = useScrollReveal();

  return (
    <div className="min-h-screen py-12 px-4">
      <div ref={revealRef} className="max-w-6xl mx-auto">
        <PageHeader
          icon={Globe}
          eyebrow="AlienFlowSpace DAO"
          title="Un universo, cinco proyectos"
          subtitle="A Trip forma parte de AlienFlowSpace: una DAO de propiedad comunitaria que construye herramientas de viaje, economía, creatividad e inteligencia artificial."
        />

        <div className="grid gap-6 md:grid-cols-3 mt-12">
          {projects.map((p, i) => (
            <a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="reveal-blur lux-card glass rounded-2xl p-6 flex flex-col"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <p.icon size={22} className="text-primary" />
                </div>
                <ArrowUpRight size={18} className="text-muted-foreground group-hover:text-gold transition-colors" />
              </div>
              <h2 className="font-editorial text-2xl text-foreground mb-1">{p.name}</h2>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.25em] text-gold mb-3">{p.tagline}</p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">{p.desc}</p>
              <ul className="space-y-1.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="w-1 h-1 rounded-full bg-gold" /> {f}
                  </li>
                ))}
              </ul>
            </a>
          ))}
        </div>

        {/* Stats band */}
        <div className="reveal-blur grid grid-cols-3 gap-6 mt-16 py-10 border-y border-border/40">
          {ecosystemFacts.map((f) => (
            <div key={f.label} className="text-center">
              <f.icon size={18} className="text-gold mx-auto mb-2" />
              <div className="font-editorial text-3xl sm:text-4xl gold-text mb-1">{f.value}</div>
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{f.label}</div>
            </div>
          ))}
        </div>

        {/* Official DAO links */}
        <div className="reveal-blur mt-12 glass rounded-2xl p-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="font-mono-tech text-[10px] uppercase tracking-[0.25em] text-gold mb-3">Páginas oficiales de la DAO</h3>
              <div className="flex flex-wrap gap-2">
                {ECOSYSTEM.pages.map((p) => (
                  <a
                    key={p.name}
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-full bg-secondary/60 text-xs text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                  >
                    {p.name}
                  </a>
                ))}
                <a
                  href={ECOSYSTEM.docs}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-full bg-secondary/60 text-xs text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                >
                  Documentación
                </a>
              </div>
            </div>
            <div>
              <h3 className="font-mono-tech text-[10px] uppercase tracking-[0.25em] text-gold mb-3">Redes oficiales de la DAO</h3>
              <div className="flex flex-wrap gap-2">
                {ECOSYSTEM.socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-full bg-secondary/60 text-xs text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                  >
                    {s.name}
                  </a>
                ))}
                <a
                  href={`mailto:${ECOSYSTEM.email}`}
                  className="px-3 py-1.5 rounded-full bg-secondary/60 text-xs text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                >
                  Contacto
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* CTA back to trip planning */}
        <div className="text-center mt-16">
          <p className="text-sm text-muted-foreground mb-4">¿Listo para tu próxima aventura?</p>
          <Link
            to="/trip-planner"
            className="inline-flex items-center gap-2 px-8 h-12 rounded-full bg-primary text-primary-foreground font-semibold text-sm neon-glow hover:opacity-90 transition-opacity"
          >
            <Route size={16} /> Planificar un viaje
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Ecosystem;
