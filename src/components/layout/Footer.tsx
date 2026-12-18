import { Link } from "react-router-dom";
import { useI18n } from "@/lib/i18n";
import {
  Bot, Bus, Car, Compass, Home, Hotel,
  Package, Plane, Shield, Smartphone,
  TrainFront, UtensilsCrossed, Globe,
  CreditCard, Lock, Headphones, Mail, BookOpen, CalendarDays,
} from "lucide-react";
import { ECOSYSTEM } from "@/lib/ecosystem";

const serviceLinks = [
  { to: "/activities", label: "Actividades", icon: Compass },
  { to: "/stays", label: "Alojamiento", icon: Hotel },
  { to: "/rentals", label: "Alquileres", icon: Car },
  { to: "/coliving", label: "Coliving", icon: Home },
  { to: "/esim", label: "eSIM", icon: Smartphone },
  { to: "/packages", label: "Paquetes", icon: Package },
];

const moreServiceLinks = [
  { to: "/events", label: "Eventos", icon: CalendarDays },
  { to: "/restaurants", label: "Restaurantes", icon: UtensilsCrossed },
  { to: "/insurance", label: "Seguros", icon: Shield },
  { to: "/transfers", label: "Transfers", icon: Bus },
  { to: "/trains", label: "Trenes", icon: TrainFront },
  { to: "/flights", label: "Vuelos", icon: Plane },
  { to: "/ai-planner", label: "AI Planner", icon: Bot },
].sort((a, b) => a.label.localeCompare(b.label));

const legalLinks = [
  { label: "Privacidad", href: "#" },
  { label: "Términos de uso", href: "#" },
  { label: "Cookies", href: "#" },
].sort((a, b) => a.label.localeCompare(b.label));

// Official social channels — icon paths are inline SVG brand marks.
const socialLinks: { name: string; href: string; svg: React.ReactNode }[] = [
  {
    name: "X",
    href: "https://x.com/alien69flow",
    svg: <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />,
  },
  {
    name: "Instagram",
    href: "https://instagram.com/alien69flow",
    svg: <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />,
  },
  {
    name: "Telegram",
    href: "https://t.me/AlienFlow",
    svg: <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm4.962 7.224c.1-.002.321.023.465.14a.5.5 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />,
  },
  {
    name: "GitHub",
    href: "https://github.com/Alien69Flow",
    svg: <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />,
  },
  {
    name: "Farcaster",
    href: "https://warpcast.com/alien69flow",
    svg: <path d="M4 2h16v20l-2.667-2.588H6.667L4 22zm9.778 6.174h1.533v5.957h-1.533v2.014c0 .537-.435.972-.972.972h-3.717a.972.972 0 0 1-.972-.972V8.174h3.23v3.611a1.21 1.21 0 0 0 2.43 0V8.174z" />,
  },
  {
    name: "YouTube",
    href: "https://youtube.com/@alienflowspace",
    svg: <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />,
  },
  {
    name: "LinkedIn — Aitor",
    href: "https://www.linkedin.com/in/alienflow",
    svg: <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452z" />,
  },
  {
    name: "LinkedIn — Empresa",
    href: "https://www.linkedin.com/company/alienflowspace",
    svg: <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452z" />,
  },
  {
    name: "Reddit",
    href: "https://reddit.com/u/Alien69Flow",
    svg: <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z" />,
  },
  {
    name: "TikTok",
    href: "https://tiktok.com/@alien69flow",
    svg: <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />,
  },
  {
    name: "Threads",
    href: "https://threads.net/@alien69flow",
    svg: <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.471 12.01v-.016c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.7-3.73 1.792-1.202.067-2.362-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.066-1.19.408-2.285 1.329-3.082.88-.76 2.119-1.207 3.583-1.291a13.053 13.053 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.566-.646-1.427-.975-2.56-.985-.008 0-.016 0-.024 0-.905 0-2.139.249-2.925 1.018l-1.44-1.44c1.28-1.282 3.033-1.742 4.37-1.742l.024.001c2.353.022 4.127.914 5.274 2.653.91 1.388 1.375 3.197 1.417 5.53.03.17.24.78.735 1.485.26.368.577.754.986 1.184l.002.002c1.287 1.346 2.13 3.353 1.564 5.453-.5 1.86-1.85 3.24-3.5 3.855l.001-.001c-1.38.51-2.83.5-4.29.5h-.001zm1.453-11.126c-.42 0-.84.024-1.26.072-1.478.166-2.388.904-2.334 1.927.023.432.23.798.599 1.06.378.268.907.403 1.532.367 1.366-.077 2.277-.932 2.503-2.659a10.478 10.478 0 0 0-1.04-.267z" />,
  },
  {
    name: "Facebook",
    href: "https://facebook.com/Alien69Flow",
    svg: <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />,
  },
];

const trustBadges = [
  { icon: Lock, key: "trust.secure" },
  { icon: CreditCard, key: "trust.nofees" },
  { icon: Headphones, key: "trust.support" },
  { icon: Globe, key: "trust.providers" },
  { icon: BookOpen, key: "trust.finalprice" },
];

const Footer = () => {
  const { t } = useI18n();

  return (
    <footer className="border-t border-border/50 bg-card/30 backdrop-blur-sm overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16">
        {/* Trust badges bar — prominent guarantees */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 pb-12 mb-12 border-b border-border/30">
          {trustBadges.map((badge, i) => (
            <div
              key={i}
              className="flex items-center gap-2.5 rounded-xl border border-gold/20 bg-gold/[0.06] px-3.5 py-3 hover:border-gold/40 transition-colors"
            >
              <div className="w-8 h-8 shrink-0 rounded-full bg-primary/15 flex items-center justify-center">
                <badge.icon size={14} className="text-primary" />
              </div>
              <span className="text-xs font-medium text-foreground leading-snug">{t(badge.key)}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <span className="flex items-center gap-2 text-lg font-display font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              <img
                src="https://alienflow.space/lovable-uploads/ALogo.png"
                alt="AlienFlowSpace DAO"
                className="w-6 h-6 object-contain"
              />
              A Trip
            </span>
            <p className="mt-3 text-xs text-muted-foreground leading-relaxed">
              La super-app definitiva para viajeros. 12 servicios en un solo lugar.
            </p>
            <div className="flex flex-wrap gap-2 mt-5">
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  aria-label={s.name}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-secondary/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-200"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-[15px] h-[15px]">{s.svg}</svg>
                </a>
              ))}
            </div>
          </div>

          {/* Services col 1 */}
          <div>
            <h4 className="font-mono-tech text-[10px] uppercase tracking-[0.25em] text-gold mb-4">Explorar</h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-xs text-muted-foreground hover:text-primary transition-colors duration-200">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services col 2 */}
          <div>
            <h4 className="font-mono-tech text-[10px] uppercase tracking-[0.25em] text-gold mb-4">Servicios</h4>
            <ul className="space-y-2.5">
              {moreServiceLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-xs text-muted-foreground hover:text-primary transition-colors duration-200">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Ecosistema y DAO — combinado */}
          <div>
            <h4 className="font-mono-tech text-[10px] uppercase tracking-[0.25em] text-gold mb-4">Ecosistema DAO</h4>
            <ul className="space-y-2.5">
              <li>
                <Link to="/ecosystem" className="text-xs text-primary font-medium hover:text-gold transition-colors duration-200">
                  Ver todo el ecosistema →
                </Link>
              </li>
              {ECOSYSTEM.projects.map((p) => (
                <li key={p.name}>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-muted-foreground hover:text-primary transition-colors duration-200"
                  >
                    {p.name}
                  </a>
                </li>
              ))}
              <li className="pt-2 mt-2 border-t border-border/30">
                <a
                  href={ECOSYSTEM.docs}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-muted-foreground hover:text-primary transition-colors duration-200 flex items-center gap-1.5"
                >
                  <BookOpen size={12} /> Documentación GitBook
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${ECOSYSTEM.email}`}
                  className="text-xs text-muted-foreground hover:text-primary transition-colors duration-200 flex items-center gap-1.5"
                >
                  <Mail size={12} /> Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Páginas de la DAO */}
          <div>
            <h4 className="font-mono-tech text-[10px] uppercase tracking-[0.25em] text-gold mb-4">Comunidad</h4>
            <ul className="space-y-2.5">
              {ECOSYSTEM.pages.map((p) => (
                <li key={p.name}>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-muted-foreground hover:text-primary transition-colors duration-200"
                  >
                    {p.name}
                  </a>
                </li>
              ))}
              <li className="pt-2 mt-2 border-t border-border/30">
                <a
                  href="https://dorahacks.io/buidl/39208"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-muted-foreground hover:text-primary transition-colors duration-200"
                >
                  Foro — DoraHacks
                </a>
              </li>
              <li>
                <a
                  href="https://hackmd.io/@Alien69Flow"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-muted-foreground hover:text-primary transition-colors duration-200"
                >
                  Foro — HackMD
                </a>
              </li>
              <li>
                <Link to="/ecosystem" className="text-xs text-muted-foreground hover:text-primary transition-colors duration-200 flex items-center gap-1.5">
                  <Mail size={12} /> Boletín de la DAO
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-mono-tech text-[10px] uppercase tracking-[0.25em] text-gold mb-4">Legal</h4>
            <ul className="space-y-2.5">
              {legalLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-xs text-muted-foreground hover:text-primary transition-colors duration-200">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Official channels strip */}
        <div className="mt-10 flex flex-wrap justify-center items-center gap-x-4 gap-y-2">
          <span className="text-[11px] uppercase tracking-wider text-muted-foreground/70">Official Channels</span>
          {socialLinks.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] text-muted-foreground hover:text-primary transition-colors"
            >
              {s.name}
            </a>
          ))}
          <a
            href={ECOSYSTEM.website}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] text-gold hover:text-primary transition-colors"
          >
            AlienFlowSpace DAO
          </a>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-border/30">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[11px] text-muted-foreground">
              © 2026 A Trip · Ecosistema <span className="text-gold">AlienFlow</span>
            </p>
            <p className="text-[11px] text-muted-foreground">
              Powered by <span className="text-primary font-medium">AI Tor</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
