// Real, live market search deep-links per provider.
// These open the provider's own search with the user's criteria prefilled,
// so prices and availability are always real and live.

export type SearchCriteria = {
  destination: string;
  dates?: string;
  travelers?: string;
};

const enc = encodeURIComponent;

export type Provider = {
  id: string;
  name: string;
  color: string;
  build: (c: SearchCriteria) => string;
  domain: string;
};

// DuckDuckGo favicon service — serves each provider's official logo/icon.
export const providerFavicon = (domain: string, size = 64) =>
  `https://icons.duckduckgo.com/ip3/${domain}.ico`;

export const flightProviders: Provider[] = [
  {
    id: "kayak",
    name: "Kayak",
    color: "#FF690F",
    domain: "kayak.com",
    build: (c) => `https://www.kayak.es/flights${c.destination ? `/${enc(c.destination)}` : ""}`,
  },
  { id: "skyscanner", name: "Skyscanner", color: "#0770E3", domain: "skyscanner.net", build: (c) => `https://www.skyscanner.es/transporte/vuelos/${enc(c.destination || "espana")}.html` },
  { id: "vueling", name: "Vueling", color: "#F5B600", domain: "vueling.com", build: () => "https://www.vueling.com/es/vuelos-baratos" },
  { id: "googleflights", name: "Google Vuelos", color: "#4285F4", domain: "google.com", build: (c) => `https://www.google.com/travel/flights?q=vuelos%20a%20${enc(c.destination)}` },
  { id: "ryanair", name: "Ryanair", color: "#073590", domain: "ryanair.com", build: () => "https://www.ryanair.com/es/es/vuelos-baratos" },
  { id: "momondo", name: "Momondo", color: "#E62A7B", domain: "momondo.es", build: (c) => `https://www.momondo.es/flight-search/${enc(c.destination)}` },
  { id: "trivago", name: "trivago", color: "#007FA3", domain: "trivago.es", build: (c) => `https://www.trivago.es/sr?query=${enc(c.destination)}` },
  { id: "jetcost", name: "Jetcost", color: "#1E40AF", domain: "jetcost.com", build: (c) => `https://www.jetcost.com/vuelos/baratos?aeropuerto_origen=&aeropuerto_destino=${enc(c.destination)}` },
  { id: "kiwi", name: "Kiwi.com", color: "#00A991", domain: "kiwi.com", build: (c) => `https://www.kiwi.com/es/search/flights/${enc(c.destination)}` },
  { id: "wayaway", name: "WayAway", color: "#0EA5E9", domain: "wayaway.io", build: (c) => `https://www.wayaway.io/flights?destination=${enc(c.destination)}` },
  { id: "opodo", name: "Opodo", color: "#0B3B8C", domain: "opodo.es", build: (c) => `https://www.opodo.es/vuelos/?destino=${enc(c.destination)}` },
  { id: "edreams", name: "eDreams", color: "#E60A76", domain: "edreams.es", build: (c) => `https://www.edreams.es/vuelos/${enc(c.destination)}/` },
  { id: "volagratis", name: "Volagratis", color: "#F6821F", domain: "volagratis.com", build: (c) => `https://www.volagratis.com/vuelos/${enc(c.destination)}/` },
  { id: "lastminute-flights", name: "lastminute.com", color: "#E60A76", domain: "lastminute.es", build: (c) => `https://www.lastminute.es/vuelos/${enc(c.destination)}/` },
  { id: "idealo-flights", name: "idealo vuelos", color: "#7C3AED", domain: "idealo.es", build: (c) => `https://www.idealo.es/vuelos/?q=${enc(c.destination)}` },
  { id: "travelpirata", name: "Aviasales", color: "#059669", domain: "aviasales.com", build: (c) => `https://www.aviasales.com/?destination=${enc(c.destination)}` },
  { id: "easyjet", name: "easyJet", color: "#FF6600", domain: "easyjet.com", build: () => "https://www.easyjet.com/es/flights" },
  { id: "wizzair", name: "Wizz Air", color: "#C6007E", domain: "wizzair.com", build: () => "https://www.wizzair.com/es-es" },
  { id: "volotea", name: "Volotea", color: "#003D74", domain: "volotea.com", build: () => "https://www.volotea.com/es" },
  { id: "iberia", name: "Iberia", color: "#D71920", domain: "iberia.com", build: () => "https://www.iberia.com/es/" },
  { id: "airfrance", name: "Air France", color: "#002157", domain: "airfrance.es", build: () => "https://www.airfrance.es/" },
  { id: "lufthansa", name: "Lufthansa", color: "#05164D", domain: "lufthansa.com", build: () => "https://www.lufthansa.com/es/es" },
  { id: "turkishairlines", name: "Turkish Airlines", color: "#C90010", domain: "turkishairlines.com", build: () => "https://www.turkishairlines.com/es-es/" },
];

export const stayProviders: Provider[] = [
  {
    id: "airbnb",
    name: "Airbnb",
    color: "#FF5A5F",
    domain: "airbnb.com",
    build: (c) => `https://es.airbnb.es/s/${enc(c.destination || "cualquier-lugar")}/homes`,
  },
  {
    id: "booking",
    name: "Booking.com",
    color: "#003B95",
    domain: "booking.com",
    build: (c) => `https://www.booking.com/searchresults.es.html?ss=${enc(c.destination)}`,
  },
  { id: "expedia", name: "Expedia", color: "#0F5E8C", domain: "expedia.es", build: (c) => `https://www.expedia.es/hoteles/${enc(c.destination)}` },
  { id: "hostelworld", name: "Hostelworld", color: "#F4511E", domain: "hostelworld.com", build: (c) => `https://www.hostelworld.com/find/hoteles/es/${enc(c.destination)}` },
  { id: "hotels", name: "Hotels.com", color: "#D32F2F", domain: "hotels.com", build: (c) => `https://es.hotels.com/search.do?q-destination=${enc(c.destination)}` },
  { id: "paradiserefound", name: "Google Hoteles", color: "#34A853", domain: "google.com", build: (c) => `https://www.google.com/travel/hotels/${enc(c.destination)}?hl=es` },
  { id: "trivagohotels", name: "trivago Hoteles", color: "#007FA3", domain: "trivago.es", build: (c) => `https://www.trivago.es/hoteles/?query=${enc(c.destination)}` },
  { id: "hotellook", name: "Aviasales Hoteles", color: "#F97316", domain: "aviasales.com", build: (c) => `https://www.aviasales.com/hotels?destination=${enc(c.destination)}` },
  { id: "hotelscombined", name: "HotelsCombined", color: "#0EA5E9", domain: "hotelscombined.com", build: (c) => `https://www.hotelscombined.com/es/hotels/${enc(c.destination)}` },
  { id: "agoda", name: "Agoda", color: "#FF4742", domain: "agoda.com", build: (c) => `https://www.agoda.com/es/es/search?city=${enc(c.destination)}` },
  { id: "lastminute-hotels", name: "lastminute Hoteles", color: "#E60A76", domain: "lastminute.es", build: (c) => `https://www.lastminute.es/hoteles/${enc(c.destination)}/` },
  { id: "travelta-hotels", name: "Travelta Hoteles", color: "#2563EB", domain: "travelta.es", build: (c) => `https://www.travelta.es/hoteles?q=${enc(c.destination)}` },
  { id: "marriott", name: "Marriott", color: "#001C33", domain: "marriott.com", build: (c) => `https://www.marriott.com/es-es/search.mi?destination=${enc(c.destination)}` },
  { id: "hilton", name: "Hilton", color: "#104C8C", domain: "hilton.com", build: (c) => `https://www.hilton.com/es-es/search/${enc(c.destination)}/` },
  { id: "ihg", name: "IHG Hotels", color: "#5B0F66", domain: "ihg.com", build: (c) => `https://www.ihg.com/hotels/es/es/find-hotels/hotel/list?qDest=${enc(c.destination)}` },
];

export const activityProviders: Provider[] = [
  { id: "getyourguide", name: "GetYourGuide", color: "#FF5533", domain: "getyourguide.com", build: (c) => `https://www.getyourguide.es/s/?q=${enc(c.destination)}` },
  { id: "civitatis", name: "Civitatis", color: "#E63946", domain: "civitatis.com", build: (c) => `https://www.civitatis.com/es/buscar/?q=${enc(c.destination)}` },
  { id: "viator", name: "Viator", color: "#6B4FBB", domain: "viator.com", build: (c) => `https://www.viator.com/es-ES/searchResults?text=${enc(c.destination)}` },
  { id: "tiqets", name: "Tiqets", color: "#00A3E0", domain: "tiqets.com", build: (c) => `https://www.tiqets.com/es/?q=${enc(c.destination)}` },
  { id: "musement", name: "Musement", color: "#E91E63", domain: "musement.com", build: (c) => `https://www.musement.com/es/s/${enc(c.destination)}/` },
  { id: "tripadvisor", name: "TripAdvisor", color: "#34E0A1", domain: "tripadvisor.com", build: (c) => `https://www.tripadvisor.es/Attractions?q=${enc(c.destination)}` },
  { id: "klook", name: "Klook", color: "#FF5B00", domain: "klook.com", build: (c) => `https://www.klook.com/es/search/?q=${enc(c.destination)}` },
];

export const transportProviders: Provider[] = [
  { id: "trainline", name: "Trainline", color: "#24D36C", domain: "thetrainline.com", build: (c) => `https://www.thetrainline.com/es/resultados-tren?destino=${enc(c.destination)}` },
  { id: "renfe", name: "Renfe", color: "#B71C1C", domain: "renfe.com", build: () => "https://www.renfe.com/es/es/viajar" },
  { id: "flixbus", name: "FlixBus", color: "#73D700", domain: "flixbus.es", build: (c) => `https://www.flixbus.es/buscar?query=${enc(c.destination)}` },
  { id: "omio", name: "Omio", color: "#0A7EFE", domain: "omio.es", build: (c) => `https://www.omio.es/autocomplete?q=${enc(c.destination)}` },
  { id: "blablacar", name: "BlaBlaCar", color: "#00B4C8", domain: "blablacar.es", build: (c) => `https://www.blablacar.es/search?q=${enc(c.destination)}` },
  { id: "trenitalia", name: "Trenitalia", color: "#C62828", domain: "trenitalia.com", build: () => "https://www.trenitalia.com/it.html" },
  { id: "ouigo", name: "Ouigo", color: "#E2001A", domain: "ouigo.com", build: () => "https://www.ouigo.com/es" },
  { id: "eurostar", name: "Eurostar", color: "#003366", domain: "eurostar.com", build: () => "https://www.eurostar.com/es" },
  { id: "sncf", name: "SNCF", color: "#1A1A2E", domain: "sncf-connect.com", build: () => "https://www.sncf-connect.com/" },
];

export const carRentalProviders: Provider[] = [
  { id: "rentalcars", name: "Rentalcars", color: "#EC6B0D", domain: "rentalcars.com", build: (c) => `https://www.rentalcars.com/es/busqueda?query=${enc(c.destination)}` },
  { id: "sixt", name: "Sixt", color: "#0F0F0F", domain: "sixt.es", build: () => "https://www.sixt.es/" },
  { id: "europcar", name: "Europcar", color: "#D71920", domain: "europcar.es", build: () => "https://www.europcar.es/" },
  { id: "hertz", name: "Hertz", color: "#C4A000", domain: "hertz.es", build: () => "https://www.hertz.es/" },
  { id: "avis", name: "Avis", color: "#D01919", domain: "avis.es", build: () => "https://www.avis.es/" },
  { id: "turo", name: "Turo", color: "#5B4BF5", domain: "turo.com", build: (c) => `https://turo.com/es/search?location=${enc(c.destination)}` },
  { id: "getaround", name: "Getaround", color: "#00B36B", domain: "getaround.com", build: () => "https://es.getaround.com/" },
  { id: "enterprise", name: "Enterprise", color: "#00A94F", domain: "enterprise.es", build: () => "https://www.enterprise.es/es/" },
];

export const esimProviders: Provider[] = [
  { id: "airalo", name: "Airalo", color: "#1BAA6D", domain: "airalo.com", build: () => "https://www.airalo.com/es" },
  { id: "holafly", name: "Holafly", color: "#0FB5AE", domain: "holafly.com", build: () => "https://es.holafly.com/" },
  { id: "nomad", name: "Nomad eSIM", color: "#6C5CE7", domain: "getnomad.com", build: () => "https://es.getnomad.com/" },
  { id: "saily", name: "Saily", color: "#0EA5E9", domain: "saily.com", build: () => "https://saily.com/es/" },
  { id: "maya", name: "Maya Mobile", color: "#F43F5E", domain: "mayamobile.co", build: () => "https://www.mayamobile.co/" },
  { id: "gigsky", name: "GigSky", color: "#3B82F6", domain: "gigsky.com", build: () => "https://www.gigsky.com/" },
  { id: "simoptions", name: "SimOptions", color: "#0F766E", domain: "simoptions.com", build: () => "https://www.simoptions.com/es/" },
];

export const transferProviders: Provider[] = [
  { id: "gettransfer", name: "GetTransfer", color: "#F59E0B", domain: "gettransfer.com", build: () => "https://gettransfer.com/es" },
  { id: "welcomepickups", name: "Welcome Pickups", color: "#0F766E", domain: "welcomepickups.com", build: () => "https://www.welcomepickups.com/" },
  { id: "kiwitaxi", name: "Kiwitaxi", color: "#22C55E", domain: "kiwitaxi.com", build: (c) => `https://kiwitaxi.es/${enc(c.destination)}` },
  { id: "blacklane", name: "Blacklane", color: "#1F2937", domain: "blacklane.com", build: () => "https://www.blacklane.com/es" },
  { id: "suntransfers", name: "Suntransfers", color: "#F97316", domain: "suntransfers.com", build: () => "https://www.suntransfers.com/" },
  { id: "shuttledirect", name: "Shuttle Direct", color: "#64748B", domain: "shuttledirect.com", build: () => "https://www.shuttledirect.com/es/" },
  { id: "holidaytaxis", name: "HolidayTaxis", color: "#0EA5E9", domain: "holidaytaxis.com", build: () => "https://www.holidaytaxis.com/es/" },
];

export const restaurantProviders: Provider[] = [
  { id: "thefork", name: "TheFork", color: "#E11D48", domain: "thefork.es", build: (c) => `https://www.thefork.es/buscar?q=${enc(c.destination)}` },
  { id: "opentable", name: "OpenTable", color: "#DA3743", domain: "opentable.es", build: () => "https://www.opentable.es/" },
  { id: "tripadvisor", name: "TripAdvisor", color: "#34E0A1", domain: "tripadvisor.com", build: (c) => `https://www.tripadvisor.es/Restaurants?q=${enc(c.destination)}` },
  { id: "googlemaps", name: "Google Maps", color: "#4285F4", domain: "google.com", build: (c) => `https://www.google.com/maps/search/restaurantes+${enc(c.destination)}` },
];

export const packageProviders: Provider[] = [
  { id: "expediapackages", name: "Expedia Paquetes", color: "#0F5E8C", domain: "expedia.es", build: (c) => `https://www.expedia.es/paquetes-de-vacaciones/${enc(c.destination)}` },
  { id: "lastminute", name: "lastminute.com", color: "#E60A76", domain: "lastminute.es", build: (c) => `https://www.lastminute.es/vuelo-hotel/${enc(c.destination)}` },
  { id: "travelta", name: "Travelta", color: "#2563EB", domain: "travelta.es", build: (c) => `https://www.travelta.es/paquetes?q=${enc(c.destination)}` },
  { id: "kayakpackages", name: "Kayak Paquetes", color: "#FF690F", domain: "kayak.com", build: (c) => `https://www.kayak.es/packages?query=${enc(c.destination)}` },
];

export const insuranceProviders: Provider[] = [
  { id: "heymondo", name: "Heymondo", color: "#00A5A8", domain: "heymondo.com", build: () => "https://www.heymondo.es/" },
  { id: "iati", name: "IATI Seguros", color: "#F7941D", domain: "iatseguros.com", build: () => "https://www.iatseguros.es/" },
  { id: "chapka", name: "Chapka", color: "#E65100", domain: "chapkadirect.es", build: () => "https://www.chapkadirect.es/" },
  { id: "safetywing", name: "SafetyWing", color: "#F97316", domain: "safetywing.com", build: () => "https://safetywing.com/es" },
  { id: "worldnomads", name: "World Nomads", color: "#16A34A", domain: "worldnomads.com", build: () => "https://www.worldnomads.com/es" },
  { id: "axa", name: "AXA Assistance", color: "#0284C7", domain: "axa-assistance.es", build: () => "https://www.axa-assistance.es/" },
];

export const colivingProviders: Provider[] = [
  { id: "outsite", name: "Outsite", color: "#0D9488", domain: "outsite.co", build: () => "https://outsite.co/" },
  { id: "colive", name: "Selina", color: "#F59E0B", domain: "selina.com", build: (c) => `https://www.selina.com/es/?q=${enc(c.destination)}` },
  { id: "flatio", name: "Flatio", color: "#6366F1", domain: "flatio.com", build: (c) => `https://flatio.com/es/${enc(c.destination)}` },
  { id: "nomador", name: "Nomador", color: "#84CC16", domain: "nomador.com", build: () => "https://nomador.com/" },
  { id: "spotahome", name: "Spotahome", color: "#FF4E50", domain: "spotahome.com", build: (c) => `https://www.spotahome.com/es/${enc(c.destination)}` },
  { id: "housinganywhere", name: "HousingAnywhere", color: "#0081C7", domain: "housinganywhere.com", build: (c) => `https://housinganywhere.com/es/s/${enc(c.destination)}` },
];

export const cruiseProviders: Provider[] = [
  { id: "costacruceros", name: "Costa Cruceros", color: "#004A99", domain: "costacruceros.com", build: (c) => `https://www.costacruceros.com/destinos/${enc(c.destination || "mediterraneo")}.html` },
  { id: "msccruises", name: "MSC Cruceros", color: "#002B5C", domain: "msccruises.es", build: (c) => `https://www.msccruises.es/destinos/?q=${enc(c.destination)}` },
  { id: "royalcaribbean", name: "Royal Caribbean", color: "#0B3D91", domain: "royalcaribbean.com", build: (c) => `https://www.royalcaribbean.com/es-es/cruises/${enc(c.destination)}` },
  { id: "norwegiancruise", name: "Norwegian Cruise Line", color: "#0B6E99", domain: "ncl.com", build: (c) => `https://www.ncl.com/es-es?destination=${enc(c.destination)}` },
  { id: "carnival", name: "Carnival", color: "#0A2D5E", domain: "carnival.com", build: (c) => `https://www.carnival.com/cruise-to/${enc(c.destination)}` },
];

export const campingProviders: Provider[] = [
  { id: "pitchup", name: "Pitchup", color: "#16A34A", domain: "pitchup.com", build: (c) => `https://www.pitchup.com/es/campsites/?q=${enc(c.destination)}` },
  { id: "campspace", name: "Campspace", color: "#65A30D", domain: "campspace.com", build: (c) => `https://campspace.com/es/campgrounds?q=${enc(c.destination)}` },
  { id: "hipcamp", name: "Hipcamp", color: "#3F7D3F", domain: "hipcamp.com", build: (c) => `https://hipcamp.com/es/discover/${enc(c.destination)}` },
  { id: "thedyrt", name: "The Dyrt", color: "#2E7D32", domain: "thedyrt.com", build: (c) => `https://thedyrt.com/es/campgrounds?location=${enc(c.destination)}` },
];

export const luggageStorageProviders: Provider[] = [
  { id: "radicalstorage", name: "Radical Storage", color: "#EF4444", domain: "radicalstorage.com", build: (c) => `https://radicalstorage.com/es/consignas/${enc(c.destination)}` },
  { id: "stasher", name: "Stasher", color: "#2563EB", domain: "stasher.com", build: (c) => `https://stasher.com/es/${enc(c.destination)}` },
  { id: "luggagehero", name: "LuggageHero", color: "#0D9488", domain: "luggagehero.com", build: (c) => `https://luggagehero.com/es/${enc(c.destination)}` },
  { id: "vertoe", name: "Idealo", color: "#7C3AED", domain: "idealo.es", build: (c) => `https://www.idealo.es/ofertas/${enc(c.destination)}` },
];
