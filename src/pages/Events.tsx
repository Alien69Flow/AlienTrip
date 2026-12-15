import { CalendarDays, Clock, MapPin, Users, ArrowUpRight, GraduationCap, Beer, Network, Video } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { ECOSYSTEM } from "@/lib/ecosystem";

type EventItem = {
  title: string;
  kind: "Academy" | "Clubs" | "CoNetWorKing";
  date: string;
  time: string;
  place: string;
  mode: "Online" | "Presencial" | "Híbrido";
  desc: string;
};

const events: EventItem[] = [
  {
    title: "Curso intensivo: Blockchain y DeFi desde cero",
    kind: "Academy",
    date: "2027-01-14",
    time: "18:00 — 20:00 CET",
    place: "alienflow.space/academy",
    mode: "Online",
    desc: "Cuatro sesiones para entender wallets, pools de liquidez y rendimientos: desde los fundamentos hasta operar en ADEX con seguridad.",
  },
  {
    title: "Taller: automatiza tu vida con los Agents de AiTor",
    kind: "Academy",
    date: "2027-01-21",
    time: "17:30 — 19:00 CET",
    place: "alienflow.space/academy",
    mode: "Online",
    desc: "Aprende a montar flujos de trabajo con los módulos Agents y System: investigación automática, informes y alertas de viajes.",
  },
  {
    title: "Retos del club de juegos: torneo de minijuegos ACE",
    kind: "Clubs",
    date: "2027-01-24",
    time: "20:00 — 23:00 CET",
    place: "ace.alienflow.space",
    mode: "Online",
    desc: "Competiciones de esports y GameFi con dinero y premios reales. Abierto a todos los miembros; inscripción gratuita desde el club.",
  },
  {
    title: "Club de viajes: rutas y destinos con A Trip",
    kind: "Clubs",
    date: "2027-02-04",
    time: "19:00 — 20:30 CET",
    place: "alienflow.space/clubs",
    mode: "Online",
    desc: "Compartimos itinerarios reales, trucos de comparación y destinos trending. Votamos el próximo travel hacking grupal.",
  },
  {
    title: "CoNetWorKing: presenta tu proyecto al ecosistema",
    kind: "CoNetWorKing",
    date: "2027-02-11",
    time: "18:00 — 21:00 CET",
    place: "alienflow.space/conetworking",
    mode: "Híbrido",
    desc: "Sesión de pitch abierto: presenta tu idea, encuentra colaboradores y accede a oportunidades con partners de la DAO.",
  },
  {
    title: "Charla: ReFi y sostenibilidad aplicada al turismo",
    kind: "Academy",
    date: "2027-02-18",
    time: "18:30 — 20:00 CET",
    place: "alienflow.space/academy",
    mode: "Online",
    desc: "Cómo la economía regenerativa se aplica a los viajes: proyectos ReFi reales, tokenización de activos ambientales y casos de uso.",
  },
];

const kindStyles: Record<EventItem["kind"], string> = {
  Academy: "bg-primary/15 text-primary border-primary/30",
  Clubs: "bg-gold/15 text-gold border-gold/30",
  CoNetWorKing: "bg-sky-500/15 text-sky-400 border-sky-500/30",
};

const kindIcon = {
  Academy: GraduationCap,
  Clubs: Beer,
  CoNetWorKing: Network,
};

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

const Events = () => {
  const revealRef = useScrollReveal();

  return (
    <div className="min-h-screen py-12 px-4">
      <div ref={revealRef} className="max-w-6xl mx-auto">
        <PageHeader
          icon={CalendarDays}
          eyebrow="AlienFlowSpace DAO"
          title="Eventos de la comunidad"
          subtitle="Próximos cursos, talleres y sesiones de networking de la Academy, los Clubs y CoNetWorKing. Abiertos a toda la comunidad."
        />

        <div className="grid gap-5 md:grid-cols-2 mt-12">
          {events.map((ev, i) => {
            const Icon = kindIcon[ev.kind];
            return (
              <article
                key={ev.title}
                className="reveal-blur lux-card glass rounded-2xl p-6 flex flex-col border border-border"
                style={{ transitionDelay: `${(i % 2) * 80}ms` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-mono-tech uppercase tracking-[0.15em] border ${kindStyles[ev.kind]} flex items-center gap-1.5`}>
                    <Icon size={12} /> {ev.kind}
                  </span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <Video size={13} /> {ev.mode}
                  </span>
                </div>
                <h2 className="font-editorial text-2xl text-foreground mb-3 leading-snug">{ev.title}</h2>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">{ev.desc}</p>
                <ul className="space-y-2 text-xs text-muted-foreground mb-5">
                  <li className="flex items-center gap-2">
                    <CalendarDays size={14} className="text-gold shrink-0" />
                    <span className="capitalize">{formatDate(ev.date)}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Clock size={14} className="text-gold shrink-0" /> {ev.time}
                  </li>
                  <li className="flex items-center gap-2">
                    <MapPin size={14} className="text-gold shrink-0" /> {ev.place}
                  </li>
                </ul>
                <div className="flex items-center justify-between gap-3 pt-4 border-t border-border/40">
                  <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <Users size={13} className="text-primary" /> Inscripción gratuita para miembros
                  </span>
                  <a
                    href={ECOSYSTEM.pages.find((p) => p.name.toLowerCase().includes(ev.kind.toLowerCase()))?.url ?? ECOSYSTEM.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:text-gold transition-colors"
                  >
                    Apúntate <ArrowUpRight size={13} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* CTA to DAO pages */}
        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {ECOSYSTEM.pages
            .filter((p) => ["Academy", "Clubs", "CoNetWorKing"].includes(p.name))
            .map((p) => (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-gold/25 bg-gold/5 hover:bg-gold/10 transition-colors p-5 text-center"
              >
                <span className="block font-editorial text-xl text-foreground">{p.name}</span>
                <span className="mt-1 inline-flex items-center gap-1 text-xs text-gold">
                  Visitar página oficial <ArrowUpRight size={12} />
                </span>
              </a>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Events;
