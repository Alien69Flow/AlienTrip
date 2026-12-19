import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Bot, Bus, Car, Compass, Home, Hotel,
  Menu, Package, Plane, Route, Shield, Smartphone,
  TrainFront, UtensilsCrossed, X, ChevronDown, User, Globe, Sun, Moon, CalendarDays, Volume2, VolumeX, Waves, Hand, Heart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { useI18n, LANGS } from "@/lib/i18n";
import { useTheme } from "@/contexts/ThemeContext";
import { playSound, isSoundMuted, setSoundMuted, getVolumes, setAmbientVolume, setInteractionVolume, speakName } from "@/lib/sounds";

const Navbar = () => {
  const location = useLocation();
  const { t, lang, setLang } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [muted, setMuted] = useState(isSoundMuted());
  const [volOpen, setVolOpen] = useState(false);
  const [ambient, setAmbient] = useState(getVolumes().ambient);
  const [interaction, setInteraction] = useState(getVolumes().interaction);

  const changeAmbient = (v: number) => { setAmbient(v); setAmbientVolume(v); };
  const changeInteraction = (v: number) => { setInteraction(v); setInteractionVolume(v); };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    setSoundMuted(next);
    if (!next) playSound("chime");
  };
  const toggleMore = () => {
    playSound(moreOpen ? "close" : "open");
    setMoreOpen(!moreOpen);
  };
  const toggleLang = () => {
    playSound(langOpen ? "close" : "open");
    setLangOpen(!langOpen);
  };
  const toggleMobile = () => {
    playSound(mobileOpen ? "close" : "open");
    setMobileOpen(!mobileOpen);
  };
  const pickLang = (code: typeof lang) => {
    playSound("chime");
    setLang(code);
    setLangOpen(false);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const allLinks = [
    { to: "/activities", label: t("nav.activities"), icon: Compass },
    { to: "/ai-planner", label: t("nav.aiPlanner"), icon: Bot },
    { to: "/coliving", label: t("nav.coliving"), icon: Home },
    { to: "/esim", label: t("nav.esim"), icon: Smartphone },
    { to: "/events", label: t("nav.events"), icon: CalendarDays },
    { to: "/favorites", label: t("nav.favorites"), icon: Heart },
    { to: "/flights", label: t("nav.flights"), icon: Plane },
    { to: "/insurance", label: t("nav.insurance"), icon: Shield },
    { to: "/packages", label: t("nav.packages"), icon: Package },
    { to: "/rentals", label: t("nav.rentals"), icon: Car },
    { to: "/restaurants", label: t("nav.restaurants"), icon: UtensilsCrossed },
    { to: "/stays", label: t("nav.stays"), icon: Hotel },
    { to: "/transfers", label: t("nav.transfers"), icon: Bus },
    { to: "/trains", label: t("nav.trains"), icon: TrainFront },
    { to: "/trip-planner", label: t("nav.tripPlanner"), icon: Route },
  ].sort((a, b) => a.label.localeCompare(b.label));
  const mainLinks = allLinks.slice(0, 7);
  const moreLinks = allLinks.slice(7);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/85 backdrop-blur-2xl border-b border-border/50 shadow-lg shadow-background/40"
          : "bg-gradient-to-b from-background/80 to-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between transition-all duration-300 ${scrolled ? "h-14" : "h-16"}`}>
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
            <span className="w-9 h-9 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center group-hover:scale-105 transition-transform overflow-hidden">
              <img
                src="https://alienflow.space/lovable-uploads/ALogo.png"
                alt="AlienFlowSpace DAO"
                className="w-6 h-6 object-contain"
              />
            </span>
            <span className="text-xl font-editorial font-medium tracking-tight text-foreground group-hover:text-primary transition-colors">
              A Trip
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-0.5">
            {mainLinks.map((link) => {
              const active = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => playSound("click")}
                  onMouseEnter={() => speakName(link.label, "es")}
                  className="relative px-3 py-1.5 text-[12px] uppercase tracking-[0.12em] font-mono-tech transition-all duration-200"
                >
                  <span className={active ? "text-primary" : "text-muted-foreground hover:text-foreground"}>
                    {link.label}
                  </span>
                  {active && (
                    <motion.span
                      layoutId="navbar-pill"
                      className="absolute inset-x-2 -bottom-0.5 h-px bg-gold"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}

            {/* More dropdown */}
            <div className="relative">
              <button onClick={toggleMore}
                className={`flex items-center gap-1 px-3 py-1.5 text-[12px] uppercase tracking-[0.12em] font-mono-tech transition-all duration-200 rounded-full ${
                  moreLinks.some(l => location.pathname === l.to)
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                }`}
              >
                {t("nav.more")} <ChevronDown size={11} className={`transition-transform duration-200 ${moreOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {moreOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setMoreOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: -4, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -4, scale: 0.97 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-full mt-2 w-56 bg-popover/95 backdrop-blur-xl border border-gold/20 rounded-2xl shadow-2xl shadow-background/50 p-2 z-50"
                    >
                      {moreLinks.map((link) => {
                        const active = location.pathname === link.to;
                        return (
                          <Link
                            key={link.to}
                            to={link.to}
                            onClick={() => { playSound("click"); setMoreOpen(false); }}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium transition-all duration-150 ${
                              active
                                ? "bg-primary/10 text-primary"
                                : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                            }`}
                          >
                            <link.icon size={16} className={active ? "text-primary" : "text-muted-foreground"} />
                            {link.label}
                          </Link>
                        );
                      })}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Auth buttons, language & Dashboard */}
          <div className="hidden lg:flex items-center gap-1.5">
            {/* Language switcher */}
            <div className="relative">
              <button
                onClick={toggleLang}
                className="flex items-center gap-1.5 px-2.5 h-8 rounded-full text-[12px] font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors"
              >
                <Globe size={14} />
                {LANGS.find((l) => l.code === lang)?.flag}
                <ChevronDown size={10} className={`transition-transform ${langOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {langOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setLangOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: -4, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -4, scale: 0.97 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-full mt-2 w-44 bg-popover/95 backdrop-blur-xl border border-border/50 rounded-2xl shadow-2xl p-2 z-50"
                    >
                      {LANGS.map((l) => (
                        <button
                          key={l.code}
                          onClick={() => pickLang(l.code)}
                          className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-[13px] font-medium transition-colors ${
                            lang === l.code ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                          }`}
                        >
                          <span className="w-5 text-center text-[11px] font-bold">{l.flag}</span>
                          {l.label}
                        </button>
                      ))}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
            {/* Sound: mute + independent volume sliders */}
            <div className="relative">
              <button
                onClick={() => setVolOpen(!volOpen)}
                aria-label="Volume controls"
                className="p-2 text-muted-foreground hover:text-gold hover:bg-secondary/50 rounded-full transition-colors"
              >
                {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
              </button>
              <AnimatePresence>
                {volOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setVolOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: -4, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -4, scale: 0.97 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-full mt-2 w-60 bg-popover/95 backdrop-blur-xl border border-border/50 rounded-2xl shadow-2xl p-4 z-50 space-y-4"
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-2 text-muted-foreground">
                          <Waves size={13} className="text-gold" />
                          <span className="text-[11px] font-medium uppercase tracking-wider">Ambiente</span>
                        </div>
                        <input
                          type="range" min={0} max={1} step={0.05}
                          value={ambient}
                          onChange={(e) => changeAmbient(parseFloat(e.target.value))}
                          className="w-full accent-gold"
                          aria-label="Ambient volume"
                        />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-2 text-muted-foreground">
                          <Hand size={13} className="text-primary" />
                          <span className="text-[11px] font-medium uppercase tracking-wider">Interacción</span>
                        </div>
                        <input
                          type="range" min={0} max={1} step={0.05}
                          value={interaction}
                          onChange={(e) => changeInteraction(parseFloat(e.target.value))}
                          className="w-full accent-gold"
                          aria-label="Interaction volume"
                        />
                      </div>
                      <p className="text-[10px] text-muted-foreground leading-snug">
                        La voz del cursor también sigue el volumen de interacción.
                      </p>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
            <button
              onClick={toggleMute}
              aria-label={muted ? "Enable sounds" : "Mute sounds"}
              className="p-2 text-muted-foreground hover:text-gold hover:bg-secondary/50 rounded-full transition-colors"
            >
              {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
            </button>
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 text-muted-foreground hover:text-gold hover:bg-secondary/50 rounded-full transition-colors"
            >
              {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <Link to="/dashboard" aria-label="Panel de usuario" className="p-2 text-muted-foreground hover:text-foreground hover:bg-secondary/50 rounded-full transition-colors">
              <User size={19} />
            </Link>
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground text-[12px] h-8 rounded-full px-3.5">
              {t("nav.signin")}
            </Button>
            <Button size="sm" className="neon-glow h-8 text-[12px] rounded-full px-4">
              {t("nav.signup")}
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden text-foreground p-2 rounded-xl hover:bg-secondary/50 transition-colors"
            onClick={toggleMobile}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-background/95 backdrop-blur-xl border-t border-border/50 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1 max-h-[75vh] overflow-y-auto">
              {allLinks.map((link) => {
                const active = location.pathname === link.to;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => { playSound("click"); setMobileOpen(false); }}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      active
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/30"
                    }`}
                  >
                    <link.icon size={18} className={active ? "text-primary" : ""} />
                    {link.label}
                  </Link>
                );
              })}
              <div className="pt-4 flex flex-col gap-2 border-t border-border/50 mt-3">
                <div className="flex flex-wrap gap-1.5 pb-2 mb-1 border-b border-border/50">
                  {LANGS.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => { playSound("chime"); setLang(l.code); }}
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-colors ${
                        lang === l.code ? "bg-primary/15 text-primary" : "bg-secondary/50 text-muted-foreground"
                      }`}
                    >
                      {l.flag}
                    </button>
                  ))}
                </div>
                <Link to="/dashboard" onClick={() => { playSound("click"); setMobileOpen(false); }} className="flex items-center justify-center gap-2 w-full py-2 text-sm text-foreground hover:bg-secondary/50 rounded-xl mb-2">
                  <User size={18} /> {t("nav.profile")}
                </Link>
                <Button variant="ghost" className="w-full justify-center text-sm rounded-xl">{t("nav.signin")}</Button>
                <Button className="w-full justify-center neon-glow text-sm rounded-xl">{t("nav.signup")}</Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
