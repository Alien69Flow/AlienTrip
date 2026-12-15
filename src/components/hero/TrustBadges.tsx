import { Shield, Clock, Award, Sparkles, Layers } from "lucide-react";
import { useI18n } from "@/lib/i18n";

const badges = [
  { icon: Layers, key: "how.stats.services" },
  { icon: Shield, text: { en: "Secure booking", es: "Reserva segura", fr: "Réservation sécurisée", pt: "Reserva segura", zh: "安全预订", hi: "सुरक्षित बुकिंग" } },
  { icon: Clock, text: { en: "24/7", es: "24/7", fr: "24/7", pt: "24/7", zh: "全天候", hi: "24/7" } },
  { icon: Award, text: { en: "Best price", es: "Mejor precio", fr: "Meilleur prix", pt: "Melhor preço", zh: "最优价格", hi: "सर्वोत्तम कीमत" } },
  { icon: Sparkles, text: { en: "Aitor AI", es: "Aitor AI", fr: "Aitor AI", pt: "Aitor AI", zh: "Aitor AI", hi: "Aitor AI" } },
];

const TrustBadges = () => {
  const { t, lang } = useI18n();

  return (
    <div className="flex flex-wrap justify-center gap-4 mt-6">
      {badges.map((b, i) => (
        <div key={i} className="flex items-center gap-1.5 text-muted-foreground">
          <b.icon className="w-3.5 h-3.5 text-gold" />
          <span className="font-mono-tech text-[11px] tracking-wide">
            {b.key ? t(b.key).toUpperCase() : b.text[lang]}
          </span>
        </div>
      ))}
    </div>
  );
};

export default TrustBadges;
