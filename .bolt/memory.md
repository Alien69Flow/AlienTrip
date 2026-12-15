# Project memory

## Product intent & audience

- App de planificación y reserva de viajes **"A Trip"** (antes AlienTrip): búsqueda de destinos, itinerarios, presupuestos, favoritos y reservas.
- Comparadores de partners: ahora 70+ (65 originales + trivago, Jetcost, Kiwi.com, WayAway, Opodo, eDreams…), de vuelos, hoteles, trenes, actividades, coliving, eSIM, etc.
- Asistente conversacional "Aitor" (respuestas preparadas, sin LLM externo por ahora).
- Multiidioma (6 idiomas), SEO y comparadores deben mantenerse intactos.
- Marca vinculada a AlienFlowSpace DAO (ecosistema Web 3/4/5: BioFi, DeFi, DePIN, DeSci, ReFi, RWA).

## Brand personality & voice

- Tono cercano y directo en español; comunicación orientada a acción.
- Dirección "Cosmic Luxury": lujo de viaje, elegante, cinematográfica, editorial.

## Visual design & UX direction

- Paleta: verde neón = acción; dorado champán = acento de lujo (titulares, bordes hover, etiquetas); fondo azul noche con textura de estrellas. Modo claro/oscuro estilo papel cálido, respeta preferencia del dispositivo.
- Tipografías: Fraunces (titulares serif), Space Grotesk (UI), mono (etiquetas, cifras, precios).
- Portada: fondo cinematográfico con 4 fotos reales a pantalla completa en cross-fade + zoom lento (14 s), capa de contraste para legibilidad, `prefers-reduced-motion` respetado. Lección previa: siempre asegurar capa de contraste/z-index sobre fondos animados.
- Insignia de portada "60+ providers…" ordenada alfabéticamente en los 6 idiomas; debajo marquee de partners con **logos oficiales reales** (favicons de DuckDuckGo; Google bloqueado por redirects; inicial de color como respaldo).
- Pie de página: columna "La DAO" con páginas oficiales (Sobre la DAO, Academy, Clubs, CoNetWorKing, AlienTrip, Contacto, Documentación), redes sociales con iconos de marca reales (X, Telegram, Discord, Instagram, GitHub, Farcaster, Reddit, TikTok, Threads, Facebook), email de contacto y enlace destacado a AlienFlowSpace DAO. Columnas ordenadas alfabéticamente.
- Página `/ecosystem`: tarjetas por subdominio con descripciones basadas en las webs reales de la DAO (ACE = "A Cash Energy", no estudio creativo; AlienFlow = comunidad Web 3/4/5 con gobernanza de miembros) + páginas oficiales y redes.
- Menú rediseñado estilo editorial: logo con caja de icono y nombre en serif, enlaces en mayúsculas monoespaciadas con subrayado dorado animado en sección activa, barra compacta al scroll (64→56 px, fondo sólido y sombra), translúcida sobre el fondo cinematográfico, desplegables con borde dorado sutil.
- Patrones preferidos: fondos cósmicos animados con imágenes reales; orden alfabético en menús y listas según idioma.

## Decisions, constraints & rationale

- Backend Supabase (tablas: viajes, reservas, favoritos, búsquedas, chat_Aitor; RLS activado). Panel de usuario: pestañas Reservas (actuales/próximas vs. historial) y Perfil (nombre, foto, email, preferencias de viaje persistidas).
- Mantener toda la funcionalidad existente durante el rediseño; build sin errores tras cada cambio; cambios en lotes escalonados.
- Correcciones de descripciones del ecosistema deben basarse en las páginas reales de la DAO, no en suposiciones.
- Verde neón conservado por preferencia del usuario; dorado/verde sobre fondo oscuro validado.

## Open questions & assumptions

- ¿Conectar un LLM real para Aitor? Pendiente de confirmación.
- Verificar con el usuario si algún logo de partner sigue sin cargar.
- ¿Añadir más comparadores en categorías faltantes? Sugerido, sin respuesta aún.
- Asumido: español como idioma principal; búsquedas registradas para analytics/recomendaciones.