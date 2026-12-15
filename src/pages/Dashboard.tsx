import { useEffect, useState } from "react";
import { useUser, type Booking } from "@/contexts/UserContext";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import TripCard from "@/components/trip/TripCard";
import { User, Heart, Calendar, Check, MapPin, Plane, Route, Clock, Euro, Tag } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const TRIP_PREFERENCES = [
  "Playa", "Aventura", "Cultura", "Gastronomía", "Naturaleza",
  "Ciudad", "Relax", "Fiestas", "Nómada digital", "Lujo",
];

const statusStyles: Record<Booking["status"], string> = {
  confirmed: "bg-green-500/20 text-green-400",
  pending: "bg-yellow-500/20 text-yellow-400",
  completed: "bg-secondary text-muted-foreground",
};

const statusLabel: Record<Booking["status"], string> = {
  confirmed: "Confirmada",
  pending: "Pendiente",
  completed: "Completada",
};

const typeLabel: Record<Booking["type"], string> = {
  flight: "Vuelo",
  stay: "Alojamiento",
  activity: "Actividad",
  coliving: "Coliving",
  restaurant: "Restaurante",
  rental: "Alquiler",
  package: "Paquete",
  transfer: "Transfer",
  train: "Tren",
  esim: "eSIM",
  insurance: "Seguro",
};

const Dashboard = () => {
  const { profile, updateProfile, bookings, favorites, trips } = useUser();
  const [editProfile, setEditProfile] = useState(profile);
  const [savedFlash, setSavedFlash] = useState(false);

  useEffect(() => setEditProfile(profile), [profile]);

  const now = new Date();
  const currentBookings = bookings.filter(
    (b) => b.status !== "completed" && new Date(b.date) >= now
  );
  const pastBookings = bookings.filter(
    (b) => b.status === "completed" || new Date(b.date) < now
  );

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(editProfile);
    setSavedFlash(true);
    setTimeout(() => setSavedFlash(false), 2000);
  };

  const togglePreference = (pref: string) => {
    const has = editProfile.preferences.includes(pref);
    setEditProfile({
      ...editProfile,
      preferences: has
        ? editProfile.preferences.filter((p) => p !== pref)
        : [...editProfile.preferences, pref],
    });
  };

  const BookingRow = ({ booking, i }: { booking: Booking; i: number }) => (
    <motion.div
      key={booking.id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: i * 0.06 }}
    >
      <Card className="glass border-none overflow-hidden lux-card">
        <div className="flex flex-col md:flex-row">
          {booking.image && (
            <div className="w-full md:w-48 h-32 md:h-auto">
              <img src={booking.image} alt={booking.title} className="w-full h-full object-cover" />
            </div>
          )}
          <CardHeader className="flex-1">
            <div className="flex justify-between items-start gap-4">
              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-gold mb-1">
                  {typeLabel[booking.type]}
                </div>
                <CardTitle className="text-xl mb-1">{booking.title}</CardTitle>
                <CardDescription className="flex flex-wrap items-center gap-4 mt-2">
                  <span className="flex items-center gap-1">
                    <Calendar size={14} /> {new Date(booking.date).toLocaleDateString("es-ES", {
                      day: "numeric", month: "long", year: "numeric",
                    })}
                  </span>
                  <span className="flex items-center gap-1">
                    <Euro size={14} /> {booking.price}€
                  </span>
                  {booking.tripId && (
                    <span className="flex items-center gap-1">
                      <Route size={14} /> En un viaje guardado
                    </span>
                  )}
                </CardDescription>
              </div>
              <div className="text-right shrink-0 flex flex-col items-end gap-2">
                <span className={`text-xs px-2 py-1 rounded-full ${statusStyles[booking.status]}`}>
                  {statusLabel[booking.status]}
                </span>
                <div className="font-bold text-lg text-primary">{booking.price}€</div>
              </div>
            </div>
          </CardHeader>
        </div>
      </Card>
    </motion.div>
  );
  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 rounded-full overflow-hidden bg-primary/10 border-2 border-gold/30">
            <img src={profile.avatar} alt={profile.name} className="w-full h-full object-cover" />
          </div>
          <div>
            <h1 className="text-3xl font-editorial font-light text-foreground">Hola, {profile.name}</h1>
            <p className="text-sm text-muted-foreground">{profile.email}</p>
          </div>
        </div>

        <Tabs defaultValue="bookings" className="w-full">
          <TabsList className="grid w-full grid-cols-4 max-w-lg mb-8">
            <TabsTrigger value="bookings" className="gap-2"><Plane size={16} /> Reservas</TabsTrigger>
            <TabsTrigger value="trips" className="gap-2"><Route size={16} /> Mis Viajes</TabsTrigger>
            <TabsTrigger value="favorites" className="gap-2"><Heart size={16} /> Favoritos</TabsTrigger>
            <TabsTrigger value="profile" className="gap-2"><User size={16} /> Perfil</TabsTrigger>
          </TabsList>

          <TabsContent value="bookings">
            <div className="space-y-10">
              <div>
                <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.25em] text-gold mb-4 flex items-center gap-2">
                  <Clock size={13} /> Reservas actuales y próximas ({currentBookings.length})
                </h2>
                {currentBookings.length === 0 ? (
                  <Card className="glass border-none text-center py-10">
                    <CardContent className="flex flex-col items-center gap-4 text-muted-foreground">
                      <Plane size={40} className="opacity-20" />
                      <p>No tienes reservas próximas.</p>
                      <Link to="/">
                        <Button variant="outline" className="gap-1.5">Explorar destinos</Button>
                      </Link>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="grid gap-4">
                    {currentBookings.map((b, i) => <BookingRow booking={b} i={i} />)}
                  </div>
                )}
              </div>

              <div>
                <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-4 flex items-center gap-2">
                  <Check size={13} /> Historial de reservas pasadas ({pastBookings.length})
                </h2>
                {pastBookings.length === 0 ? (
                  <p className="text-sm text-muted-foreground py-4">Todavía no hay reservas pasadas.</p>
                ) : (
                  <div className="grid gap-4 opacity-90">
                    {pastBookings.map((b, i) => <BookingRow booking={b} i={i} />)}
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="trips">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-display font-bold text-foreground">Mis Viajes</h2>
              <Link to="/trip-planner">
                <Button className="neon-glow gap-1.5">
                  <Route size={16} /> Crear Viaje
                </Button>
              </Link>
            </div>
            <div className="grid gap-4">
              {trips.length === 0 ? (
                <Card className="glass border-none text-center py-12">
                  <CardContent className="flex flex-col items-center gap-4 text-muted-foreground">
                    <Route size={48} className="opacity-20" />
                    <div>
                      <p className="mb-2">No tienes viajes planificados todavía.</p>
                      <p className="text-xs">Organiza tus reservas en itinerarios personalizados</p>
                    </div>
                    <Link to="/trip-planner">
                      <Button variant="outline" className="gap-1.5">
                        <Route size={16} /> Planificar primer viaje
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ) : (
                trips.map((trip, i) => (
                  <TripCard key={trip.id} trip={trip} index={i} />
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="favorites">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {favorites.length === 0 ? (
                <div className="col-span-full text-center py-12 text-muted-foreground">
                  <Heart size={48} className="mx-auto mb-4 opacity-20" />
                  <p>No tienes favoritos guardados todavía.</p>
                </div>
              ) : (
                favorites.map((fav, i) => (
                  <motion.div
                    key={fav.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="glass rounded-xl overflow-hidden group"
                  >
                    <div className="relative h-48">
                      {fav.image ? (
                        <img src={fav.image} alt={fav.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                      ) : (
                        <div className="w-full h-full bg-secondary flex items-center justify-center">
                          <MapPin size={32} className="text-muted-foreground" />
                        </div>
                      )}
                      <div className="absolute top-3 right-3">
                        <Heart className="w-6 h-6 text-red-500 fill-red-500" />
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="text-xs text-primary font-medium mb-1 uppercase tracking-wider">{fav.type}</div>
                      <h3 className="font-semibold text-lg mb-2">{fav.title}</h3>
                      <div className="flex justify-between items-center mt-4">
                        <div className="font-bold text-lg">{fav.price}€</div>
                        <Button size="sm" variant="secondary">Ver detalles</Button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="profile">
            <Card className="glass border-none max-w-2xl">
              <CardHeader>
                <CardTitle>Configuración de Perfil</CardTitle>
                <CardDescription>Actualiza tu información personal y tus preferencias de viaje</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleProfileSubmit} className="space-y-5">
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 rounded-full overflow-hidden bg-secondary shrink-0">
                      <img src={editProfile.avatar} alt="Vista previa" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 space-y-2">
                      <Label htmlFor="avatar">Foto de perfil (URL)</Label>
                      <Input
                        id="avatar"
                        value={editProfile.avatar}
                        onChange={(e) => setEditProfile({...editProfile, avatar: e.target.value})}
                        className="bg-background/50"
                        placeholder="https://..."
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="name">Nombre completo</Label>
                    <Input
                      id="name"
                      value={editProfile.name}
                      onChange={(e) => setEditProfile({...editProfile, name: e.target.value})}
                      className="bg-background/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={editProfile.email}
                      onChange={(e) => setEditProfile({...editProfile, email: e.target.value})}
                      className="bg-background/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <Tag size={13} className="text-gold" /> Preferencias de viaje
                    </Label>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {TRIP_PREFERENCES.map((pref) => {
                        const active = editProfile.preferences.includes(pref);
                        return (
                          <button
                            key={pref}
                            type="button"
                            onClick={() => togglePreference(pref)}
                            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                              active
                                ? "bg-primary/15 text-primary border border-primary/40"
                                : "bg-secondary/50 text-muted-foreground border border-transparent hover:text-foreground"
                            }`}
                          >
                            {pref}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <Button type="submit" className="w-full sm:w-auto mt-2 neon-glow gap-2">
                    {savedFlash ? <><Check size={15} /> Guardado</> : "Guardar Cambios"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Dashboard;
