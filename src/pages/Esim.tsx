import { Smartphone, Wifi, Globe, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import ProviderGrid from "@/components/search/ProviderGrid";
import PageHeader from "@/components/layout/PageHeader";
import { esimProviders } from "@/lib/partnerLinks";

const mockEsims = [
  { id: 1, provider: "Holafly", region: "Europa", data: "Ilimitados", days: 15, price: 34, rating: 4.6 },
  { id: 2, provider: "Airalo", region: "Asia", data: "10 GB", days: 30, price: 26, rating: 4.4 },
  { id: 3, provider: "Nomad eSIM", region: "EE.UU.", data: "5 GB", days: 7, price: 12, rating: 4.3 },
  { id: 4, provider: "Holafly", region: "Latinoamérica", data: "Ilimitados", days: 10, price: 29, rating: 4.5 },
  { id: 5, provider: "Airalo", region: "Global", data: "3 GB", days: 30, price: 18, rating: 4.2 },
  { id: 6, provider: "Maya Mobile", region: "Japón", data: "Ilimitados", days: 14, price: 32, rating: 4.7 },
];

const Esim = () => (
  <div className="min-h-screen py-12 px-4">
    <div className="max-w-6xl mx-auto">
      <PageHeader
        icon={Smartphone}
        eyebrow="Connectivity"
        title="eSIM"
        subtitle="Conectividad instantánea en cualquier destino"
      />

      <ProviderGrid providers={esimProviders} />

      <div className="flex items-center gap-2 mt-14 mb-5">
        <h2 className="font-editorial text-2xl text-foreground">Planes de ejemplo</h2>
        <span className="font-mono-tech text-[10px] px-2 py-0.5 rounded-full bg-secondary/60 text-muted-foreground">demo</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockEsims.map((e, i) => (
          <motion.div
            key={e.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="glass rounded-xl p-5 hover:neon-border transition-all flex flex-col gap-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-teal-500/10 flex items-center justify-center">
                  <Wifi className="text-teal-400" size={18} />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{e.provider}</p>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Star size={12} className="text-yellow-400 fill-yellow-400" /> {e.rating}
                  </div>
                </div>
              </div>
              <span className="text-xl font-display font-bold text-primary">{e.price}€</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Globe size={14} /> {e.region} · {e.data} · {e.days} días
            </div>
            <Button size="sm" className="neon-glow w-full mt-auto">Comprar eSIM</Button>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

export default Esim;
