import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import type { LucideIcon } from "lucide-react";

type Props = {
  icon: LucideIcon;
  eyebrow: string;
  title: string;
  subtitle: string;
  iconClass?: string;
  children?: React.ReactNode;
};

// Standard interior page header: mono eyebrow + editorial serif title.
const PageHeader = ({ icon: Icon, eyebrow, title, subtitle, iconClass = "text-primary", children }: Props) => {
  const revealRef = useScrollReveal();

  return (
    <div ref={revealRef} className="mb-10">
      <div className="reveal-blur flex items-center gap-3 mb-3">
        <div className="w-11 h-11 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center">
          <Icon size={20} className={iconClass} />
        </div>
        <p className="font-mono-tech text-[11px] tracking-[0.3em] uppercase gold-text">{eyebrow}</p>
      </div>
      <h1 className="reveal-blur font-editorial text-4xl sm:text-5xl font-light text-foreground leading-[1.05] mb-3" style={{ transitionDelay: "80ms" }}>
        {title}
      </h1>
      <p className="reveal-blur text-sm sm:text-base text-muted-foreground max-w-xl" style={{ transitionDelay: "160ms" }}>
        {subtitle}
      </p>
      {children}
    </div>
  );
};

export default PageHeader;
