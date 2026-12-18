# Project memory

## Product intent & audience

- App de planificación y reserva de viajes **"A Trip"**: búsqueda de destinos, itinerarios, presupuestos, favoritos y reservas.
- Comparadores de partners: 80+ (vuelos, hoteles, trenes, actividades, coliving, eSIM, cruceros, camping, consignas de equipajes, etc.), logos oficiales verificados por dominio. Portada con insignia "70+ providers" y marquee de partners.
- Asistente "AiTor" con módulos reales: Agents, Alien, Cosmos, Globe, Games, Markets, Predictions, System (sin LLM externo por ahora).
- Multiidioma (6 idiomas) con **inglés como idioma oficial/base**; traducciones deben revisarse. SEO intacto.
- Marca vinculada a AlienFlowSpace DAO (Web 3/4/5: BioFi, DeFi, DePIN, DeSci, ReFi, RWA).
- Página `/events` (Academy, Clubs, CoNetWorKing) accesible desde menú principal y pie, orden alfabético, clave i18n `nav.events`.
- Chat unificado: **un solo widget flotante global con pestañas "Aitor IA" y "Comunidad"** (sustituye al antiguo AitorBubble). Pestaña Comunidad: usuario elige **nombre y avatar** (12 iconos: ovni, cohete, globo, avión…), persistentes junto a cada mensaje, botón "Cambiar"; mensajes previos al cambio muestran avatar por defecto (ovni). Tabla Supabase con RLS.

## Brand personality & voice

- Tono cercano y directo; orientado a acción; sin exagerar cifras ni promesas falsas.
- Dirección "Cosmic Luxury": lujo de viaje, elegante, cinematográfica, editorial; el usuario valora además acabados **comerciales/profesionales tipo top**.
- Icono de marca: **ovni 🛸** en nav y footer.
- AlienFlowSpace = **organización autónoma y descentralizada** (nunca "propiedad comunitaria").
- Descripciones del ecosistema basadas en las apps reales de la DAO (ACE: arte, esports/GameFi, merch; ADEX: ingresos, mercados, swap sin custodia).

## Visual design & UX direction

- Paleta: verde neón (acción), dorado champán (acentos), fondo azul noche con estrellas; modo claro/oscuro según preferencia del dispositivo.
- Tipografías: **Outfit extrabold para titulares** (sustituida Fraunces light por petición del usuario: era poco legible, quiere algo más comercial), Space Grotesk (UI), mono (etiquetas, precios).
- Portada como **experiencia interactiva**: primera escena tipo **Astralis space tourism** (plantilla de referencia: `template-astralis-space-tourism.bolt.host`) — **Tierra realista** (esfera azul, continentes, brillo atmosférico, deriva lenta) con **3 objetos orbitando** (satélite, ovni, cohete) sobre anillos orbitales punteados dorados; versión reducida en móvil. Tras el primer ciclo, **transición automática** al carrusel de fotos (Vía Láctea, aurora, desierto nocturno) con cross-fade + zoom lento (14 s). Capa de contraste + sombra suave en el titular ("We compare everything. / You just travel."); `prefers-reduced-motion` muestra la primera foto estática sin órbitas.
- **Footer sin wordmark "A Trip" gigante**; garantías convertidas en tarjetas destacadas con borde dorado (pago cifrado, sin comisiones ocultas, soporte 24/7, 80+ proveedores, precio final).
- "Everything you need": 13 categorías ordenadas alfabéticamente por idioma activo; patrón alfabético también en menús, partners y listas.
- Columnas footer "Ecosistema DAO" y "Comunidad"; redes con iconos de marca reales; GitBook y LinkedIn nunca "Soon"; sin duplicación.
- Testimonios en portada (6 opiniones con estrellas y banderas).
- Referencias estéticas: "jugo" tipo Kern Studio; fondos estilo infinite canvas gallery y space tourism; destinos trending con fotos reales (Pexels) y precios "desde".

## Decisions, constraints & rationale

- Backend Supabase (viajes, reservas, favoritos, búsquedas, chat_Aitor, chat comunitario con campo avatar en mensajes; RLS activado). Panel de usuario: Reservas y Perfil con preferencias persistidas.
- Mantener funcionalidad existente en cada rediseño; build sin errores; cambios en lotes escalonados.
- Verde neón conservado por preferencia del usuario; dorado/verde sobre fondo oscuro validado.
- Añadir siempre claves i18n en los 6 idiomas para secciones nuevas.
- Logos: favicons de DuckDuckGo; verificar dominio exacto y reemplazar los que fallan.
- El usuario da referencias por plantillas/URLs de Bolt y espera que la home sea una experiencia UI/UX inmersiva, no solo imágenes estáticas.

## Open questions & assumptions

- ¿Conectar LLM real a AiTor? Pendiente.
- Verificar que todos los logos de partners cargan tras sustituciones.
- Persistir suscripciones al boletín en BD (ahora vía email).
- Validar el set actual de categorías/comparadores; probable añadir más.
- Verificar en preview: escena Tierra (tamaño del planeta, velocidad de órbitas, duración de transición) puede requerir ajustes; widget unificado no debe heredar listeners del antiguo AitorBubble; titular legible sobre todas las escenas.
- Asumido: inglés como base y español como idioma principal del usuario; búsquedas registradas para analytics/recomendaciones.