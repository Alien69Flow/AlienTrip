import { Search, GitCompare, Bot, TicketCheck } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const HowItWorks = () => {
  const { t, lang } = useI18n();
  const revealRef = useScrollReveal();
  const stepLabel = lang === "es" ? "PASO" : lang === "pt" ? "PASSO" : "STEP";

  const steps = [
    { icon: Search, num: "01", title: t("how.step1"), desc: t("how.step1.desc") },
    { icon: GitCompare, num: "02", title: t("how.step2"), desc: t("how.step2.desc") },
    { icon: Bot, num: "03", title: t("how.step3"), desc: t("how.step3.desc") },
    { icon: TicketCheck, num: "04", title: t("how.step4"), desc: t("how.step4.desc") },
  ];
  const stats = [
    { value: "60+", label: t("how.stats.providers") },
    { value: "12", label: t("how.stats.services") },
    { value: "0 €", label: t("how.stats.fees") },
    { value: "24/7", label: t("how.stats.assistant") },
  ];

  return (
    <section ref={revealRef} className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 max-w-2xl">
          <p className="font-mono-tech text-[11px] tracking-[0.3em] uppercase gold-text mb-4">
            {t("how.title")}
          </p>
          <h2 className="font-editorial text-3xl sm:text-5xl font-light text-foreground leading-[1.1]">
            {t("how.subtitle")}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 mb-20">
          {steps.map((s) => (
            <div key={s.num} className="reveal-blur border-t border-border pt-6">
              <div className="flex items-baseline justify-between mb-4">
                <span className="font-editorial text-5xl font-light text-gold/60">{s.num}</span>
                <s.icon size={20} className="text-primary" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-2">{s.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px rounded-2xl overflow-hidden bg-border/50 border border-border/50">
          {stats.map((s) => (
            <div key={s.label} className="bg-card px-6 py-10 text-center">
              <p className="font-editorial text-4xl sm:text-5xl font-light gold-text">{s.value}</p>
              <p className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-muted-foreground mt-2">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
