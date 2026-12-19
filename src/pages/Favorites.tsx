import { Link } from "react-router-dom";
import { Heart, Star, Trash2, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/layout/PageHeader";
import { useUser } from "@/contexts/UserContext";
import { useI18n } from "@/lib/i18n";
import { speakName } from "@/lib/sounds";

const typeLabels: Record<string, string> = {
  activity: "Actividad",
  stay: "Alojamiento",
  flight: "Vuelo",
  restaurant: "Restaurante",
  transfer: "Transfer",
};

const Favorites = () => {
  const { favorites, toggleFavorite } = useUser();
  const { t, lang } = useI18n();

  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <PageHeader
          icon={Heart}
          eyebrow={t("inspiration")}
          title={t("favorites.title")}
          subtitle={t("favorites.subtitle")}
        />

        {favorites.length === 0 ? (
          <div className="text-center py-24">
            <SearchX size={52} className="mx-auto mb-4 opacity-30 text-muted-foreground" />
            <p className="text-foreground font-medium mb-2">{t("favorites.empty")}</p>
            <p className="text-sm text-muted-foreground mb-8">{t("favorites.emptyHint")}</p>
            <Button className="rounded-full neon-glow gap-2" asChild>
              <Link to="/">{t("favorites.explore")}</Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {favorites.map((fav) => (
              <div
                key={fav.id}
                onMouseEnter={() => speakName(fav.title, lang)}
                className="group lux-card rounded-2xl overflow-hidden bg-card border border-border hover:border-gold/40 transition-colors"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={fav.image ?? "/placeholder.svg"}
                    alt={fav.title}
                    className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700"
                    loading="lazy"
                    onError={(e) => { (e.target as HTMLImageElement).src = "/placeholder.svg"; }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full glass text-foreground/90">
                    {typeLabels[fav.type] ?? fav.type}
                  </span>
                  <button
                    onClick={() => toggleFavorite(fav)}
                    aria-label="Quitar de favoritos"
                    className="absolute top-3 right-3 p-2 rounded-full bg-red-500/15 text-red-400 hover:bg-red-500/25 transition-colors"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
                <div className="p-5">
                  <h3 className="font-editorial text-xl text-foreground mb-2">{fav.title}</h3>
                  <div className="flex items-center justify-between">
                    {fav.rating ? (
                      <span className="flex items-center gap-1">
                        <Star className="text-gold fill-gold" size={13} />
                        <span className="text-xs text-foreground font-medium">{fav.rating}</span>
                      </span>
                    ) : <span />}
                    <span className="text-primary font-semibold text-sm">{fav.price}€</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Favorites;
