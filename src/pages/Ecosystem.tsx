import { ArrowUpRight, Bot, Coins, Sparkles, Globe, Route, ShieldCheck, Zap, BookOpen, Users, Network } from "lucide-react";
import { Link } from "react-router-dom";
import PageHeader from "@/components/layout/PageHeader";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { ECOSYSTEM } from "@/lib/ecosystem";

const projects = [
  {
    name: "ACE",
    tagline: "A Cash Energy · Juegos, arte y GameFi",
    url: "https://ace.alienflow.space",
    icon: Sparkles,
    desc: "La capa de juego y energía del ecosistema: juegos y minijuegos, arte y creatividad, competiciones de esports y GameFi con dinero y premios reales, y merchandising oficial de la comunidad.",
    features: ["Juegos y minijuegos", "Arte y creatividad", "Esports y GameFi con premios reales", "Merch oficial"],
  },
  {
    name: "ADEX",
    tagline: "Exchange · Ingresos, mercados y predicciones",
    url: "https://adex.alienflow.space",
    icon: Coins,
    desc: "El motor financiero descentralizado: genera ingresos y rendimientos, opera con activos digitales, participa en predicciones y mercados, y comercia sin intermediarios con swap sin custodia.",
    features: ["Generación de rendimientos", "Predicciones y mercados", "Activos digitales", "Swap sin custodia"],
  },
  {
    name: "AiTor",
    tagline: "IA polivalente · Agents, Games, Markets y más",
    url: "https://aitor.alienflow.space",
    icon: Bot,
    desc: "Mucho más que un asistente de viajes: dentro de la app encontrarás módulos para todo — Agents, Alien, Cosmos, Globe, Games, Markets, Predictions y System. Análisis, automatización, investigación y juegos con el mismo cerebro que te aconseja aquí en A Trip, 24/7.",
    features: ["Agents y automatización", "Games y Cosmos", "Markets y Predictions", "System y Globe"],
  },
  {
    name: "AlienFlow",
    tagline: "La DAO madre · Web 3/4/5",
    url: "https://alienflow.space",
    icon: Globe,
    desc: "Organización autónoma y descentralizada que une BioFi, DeFi, DePIN, DeSci, ReFi y RWA en un solo ecosistema, con gobernanza abierta a los miembros.",
    features: ["Gobernanza on-chain", "BioFi · DeFi · DePIN · DeSci · ReFi · RWA", "Comunidad global"],
  },
];

const ecosystemFacts = [
  { icon: Globe, value: "5", label: "proyectos conectados" },
  { icon: ShieldCheck, value: "6", label: "ejes BioFi · DeFi · DePIN · DeSci · ReFi · RWA" },
  { icon: Zap, value: "24/7", label: "gobernanza y servicios siempre activos" },
];

const daoPrograms = [
  {
    name: "Academy",
    url: "https://alienflow.space/academy",
    icon: BookOpen,
    desc: "Formación continua de la DAO: cursos y talleres sobre blockchain, DeFi, inteligencia artificial, sostenibilidad y desarrollo personal. Recursos gratuitos para miembros y abiertos a toda la comunidad.",
    items: ["Cursos de blockchain y DeFi", "Talleres de IA y automatización", "Formación en sostenibilidad y ReFi", "Recursos y guías descargables"],
  },
  {
    name: "Clubs",
    url: "https://alienflow.space/clubs",
    icon: Users,
    desc: "Grupos temáticos dentro de la DAO donde los miembros se reúnen por intereses: inversiones, viajes, tecnología, arte, bienestar y más. Cada club organiza eventos, retos y proyectos propios.",
    items: ["Clubs por intereses", "Eventos y retos", "Proyectos colaborativos", "Networking interno"],
  },
  {
    name: "CoNetWorKing",
    url: "https://alienflow.space/conetworking",
    icon: Network,
    desc: "El espacio de conexión profesional de la DAO: presenta tu proyecto, encuentra colaboradores, forma equipos y accede a oportunidades dentro del ecosistema y con partners externos.",
    items: ["Presenta tu proyecto", "Encuentra colaboradores", "Oportunidades y partners", "Eventos de networking"],
  },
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
          subtitle="A Trip forma parte de AlienFlowSpace: una organización autónoma y descentralizada Web 3/4/5 que construye herramientas de viaje, economía, ocio e inteligencia artificial."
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

        {/* Academy / Clubs / CoNetWorKing — formación y comunidad */}
        <div className="mt-16">
          <h2 className="font-editorial text-3xl text-foreground mb-2">Aprende, conecta, participa</h2>
          <p className="text-sm text-muted-foreground mb-8">La formación y la vida comunitaria de la DAO, abiertas a todos los miembros.</p>
          <div className="grid gap-6 md:grid-cols-3">
            {daoPrograms.map((prog, i) => (
              <div key={prog.name} className="reveal-blur lux-card glass rounded-2xl p-6" style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center mb-4">
                  <prog.icon size={22} className="text-gold" />
                </div>
                <h3 className="font-editorial text-2xl text-foreground mb-2">{prog.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{prog.desc}</p>
                <ul className="space-y-1.5 mb-4">
                  {prog.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span className="w-1 h-1 rounded-full bg-gold" /> {item}
                    </li>
                  ))}
                </ul>
                <a
                  href={prog.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-primary hover:text-gold transition-colors"
                >
                  Visitar {prog.name} <ArrowUpRight size={13} />
                </a>
              </div>
            ))}
          </div>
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

      {/* Cosmic photo backdrop fixed section */}
      <section className="relative mt-24 py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/11032567/pexels-photo-11032567.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt=""
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-background/75" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <p className="font-mono-tech text-[11px] tracking-[0.3em] uppercase gold-text mb-4">Newsletter</p>
          <h2 className="font-editorial text-3xl sm:text-5xl text-foreground mb-4">Recibe las novedades de la DAO</h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto mb-8">
            Suscríbete al boletín de AlienFlowSpace para recibir cursos, anuncios de la comunidad y lanzamientos de nuevos proyectos antes que nadie.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="tu@email.com"
              className="flex-1 h-11 rounded-full bg-background/70 border border-border/60 px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <button
              type="button"
              onClick={() => window.open(`mailto:${ECOSYSTEM.email}?subject=Suscripción%20al%20boletín%20A%20Trip`, "_blank")}
              className="h-11 px-6 rounded-full bg-primary text-primary-foreground text-sm font-semibold neon-glow hover:opacity-90 transition-opacity"
            >
              Suscribirme
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Ecosystem;
