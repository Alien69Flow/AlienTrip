# Project memory

## Product intent & audience

- App de planificación y reserva de viajes **"A Trip"**: búsqueda de destinos, itinerarios, presupuestos, favoritos y reservas.
- Comparadores de partners: 80+ (vuelos, hoteles, trenes, actividades, coliving, eSIM, cruceros, camping, consignas de equipajes, etc.), logos oficiales verificados por dominio. Portada con insignia "70+ providers" y marquee de partners.
- Asistente "AiTor" con módulos reales: Agents, Alien, Cosmos, Globe, Games, Markets, Predictions, System (sin LLM externo por ahora).
- Multiidioma (6 idiomas) con **inglés como idioma oficial/base**; traducciones deben revisarse. SEO intacto.
- Marca vinculada a AlienFlowSpace DAO (Web 3/4/5: BioFi, DeFi, DePIN, DeSci, ReFi, RWA).
- Página `/events` dedicada: cursos, talleres y retos de Academy, Clubs y CoNetWorKing (fecha, hora, modo online/presencial).
- Chat comunitario en tiempo real (widget flotante global, tabla Supabase con RLS, nombre de usuario elegible).

## Brand personality & voice

- Tono cercano y directo; orientado a acción; sin exagerar cifras ni promesas falsas.
- Dirección "Cosmic Luxury": lujo de viaje, elegante, cinematográfica, editorial.
- Icono de marca: **ovni 🛸** (ya sin cara de alien) en nav y footer.
- AlienFlowSpace = **organización autónoma y descentralizada** (nunca "propiedad comunitaria").
- Descripciones del ecosistema basadas en las apps/páginas reales de la DAO: ACE incluye arte/creatividad, competiciones esports y GameFi con premios reales, y merch; ADEX incluye ingresos, rendimientos, predicciones, mercados, activos y swap sin custodia.

## Visual design & UX direction

- Paleta: verde neón (acción), dorado champán (acentos de lujo), fondo azul noche con estrellas; modo claro/oscuro estilo papel cálido según preferencia del dispositivo.
- Tipografías: Fraunces (titulares), Space Grotesk (UI), mono (etiquetas, precios, cifras).
- Portada cinematográfica: 4 fotos reales fullscreen en cross-fade + zoom lento (14 s), capa de contraste, `prefers-reduced-motion` respetado.
- "Everything you need": todas las categorías (13, incluye Trip Planner y AI Planner) **ordenadas alfabéticamente por idioma activo**; patrón de orden alfabético también en menús, partners y listas.
- Footer: columna "Ecosistema DAO" y "Comunidad"; redes con iconos de marca reales (X, Telegram, ambos LinkedIn, YouTube, Instagram, GitHub, Farcaster, Reddit, TikTok, Threads, Facebook); GitBook y LinkedIn nunca "Soon"; sin duplicación entre columnas.
- Sección de confianza del footer: 5 sellos (pago cifrado, sin comisiones ocultas, soporte 24/7, 80+ proveedores, precio final); identificada como mejorable — seguir puliéndola.
- Testimonios en portada (6 opiniones: comparadores, Academy, ADEX; estrellas y banderas).
- Estética de referencia: más "jugo" al diseño tipo Kern Studio; fondos inspirados en infinite canvas gallery y space tourism; destinos trending con fotos reales (Pexels) y precios "desde" (Santorini, NY, Bangkok + 6 anteriores).

## Decisions, constraints & rationale

- Backend Supabase (viajes, reservas, favoritos, búsquedas, chat_Aitor, tabla de chat comunitario; RLS activado). Panel de usuario: Reservas y Perfil con preferencias persistidas.
- Mantener funcionalidad existente en cada rediseño; build sin errores; cambios en lotes escalonados.
- Verde neón conservado por preferencia del usuario; dorado/verde sobre fondo oscuro validado.
- Añadir siempre campos de traducción i18n en los 6 idiomas para secciones nuevas.
- Logos: favicons de DuckDuckGo; verificar dominio exacto y reemplazar los que fallan.

## Open questions & assumptions

- ¿Conectar LLM real a AiTor? Pendiente.
- Verificar que todos los logos de partners cargan tras sustituciones.
- Pendiente: enlazar `/events` desde menú/footer; persistir suscripciones al boletín en BD (ahora vía email).
- Validar el set actual de categorías/comparadores; probable añadir más.
- Asumido: inglés como base y español como idioma principal del usuario; búsquedas registradas para analytics/recomendaciones.