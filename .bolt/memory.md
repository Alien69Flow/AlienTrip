# Project memory

## Product intent & audience

- App de planificación y reserva de viajes **"A Trip"** (antes AlienTrip): búsqueda de destinos, itinerarios, presupuestos, favoritos y reservas.
- Comparadores de partners: 80+ tras el último lote (vuelos, hoteles, trenes, actividades, coliving, eSIM, y ahora también **cruceros, camping y consignas de equipajes**), con logos oficiales verificados por dominio.
- Asistente conversacional "AiTor" (respuestas preparadas, sin LLM externo por ahora); en la DAO se presenta como IA polivalente (análisis, automatización, investigación).
- Multiidioma (6 idiomas), SEO y comparadores deben mantenerse intactos.
- Marca vinculada a AlienFlowSpace DAO (ecosistema Web 3/4/5: BioFi, DeFi, DePIN, DeSci, ReFi, RWA).

## Brand personality & voice

- Tono cercano y directo en español; comunicación orientada a acción. Nunca exagerar cifras ni promesas falsas ("out of tokens" rechazado).
- Dirección "Cosmic Luxury": lujo de viaje, elegante, cinematográfica, editorial.
- AlienFlowSpace debe describirse como **organización autónoma y descentralizada**; evitar "propiedad comunitaria".

## Visual design & UX direction

- Paleta: verde neón = acción; dorado champán = acento de lujo (titulares, bordes hover, etiquetas); fondo azul noche con textura de estrellas. Modo claro/oscuro estilo papel cálido, respeta preferencia del dispositivo.
- Tipografías: Fraunces (titulares serif), Space Grotesk (UI), mono (etiquetas, cifras, precios).
- Portada: fondo cinematográfico con 4 fotos reales a pantalla completa en cross-fade + zoom lento (14 s), capa de contraste para legibilidad, `prefers-reduced-motion` respetado. Lección: asegurar capa de contraste/z-index sobre fondos animados.
- Insignia de portada con número de providers ordenado alfabéticamente en los 6 idiomas; debajo marquee de partners con **logos oficiales reales** (favicons de DuckDuckGo; Google bloqueado por redirects; inicial de color como respaldo). Verificar dominio exacto de cada logo: reemplazar los que fallan por equivalentes verificados.
- **Pie de página rediseñado**: columna "Ecosistema DAO" (proyectos + Documentación GitBook + Contacto) y columna "Comunidad" (páginas oficiales, foros DoraHacks/HackMD, boletín/newsletter con caja de email). Redes con iconos de marca reales: X, Telegram, LinkedIn personal (linkedin.com/in/alienflow), LinkedIn de empresa (linkedin.com/company/alienflowspace), YouTube, Instagram, GitHub, Farcaster, Reddit, TikTok, Threads, Facebook. GitBook y LinkedIn existen — nunca marcarlos "Soon". Columnas ordenadas alfabéticamente.
- Página `/ecosystem`: tarjetas por subdominio basadas en las webs reales de la DAO — ACE = juegos y minijuegos con recompensas; ADEX = generación de ingresos, rendimientos, predicciones, activos y mercados; AlienFlow = organización autónoma y descentralizada con gobernanza de miembros. Incluye sección "Aprende, conecta, participa" con tarjetas detalladas de **Academy** (cursos blockchain/DeFi, talleres de IA, sostenibilidad, recursos descargables), **Clubs** (grupos temáticos, eventos, retos, proyectos colaborativos) y **CoNetWorKing** (presentación de proyectos, colaboración, oportunidades con partners), cada una enlazada a su página real.
- Menú editorial: logo con caja de icono y nombre en serif, enlaces en mayúsculas monoespaciadas con subrayado dorado animado en sección activa, barra compacta al scroll (64→56 px), translúcida sobre el fondo cinematográfico, desplegables con borde dorado sutil.
- Patrones preferidos: fondos cósmicos animados con imágenes reales; orden alfabético en menús y listas según idioma.

## Decisions, constraints & rationale

- Backend Supabase (tablas: viajes, reservas, favoritos, búsquedas, chat_Aitor; RLS activado). Panel de usuario: pestañas Reservas (actuales/próximas vs. historial) y Perfil (nombre, foto, email, preferencias de viaje persistidas).
- Mantener toda la funcionalidad existente durante el rediseño; build sin errores tras cada cambio; cambios en lotes escalonados.
- Descripciones del ecosistema siempre basadas en las páginas reales de la DAO, no en suposiciones.
- Verde neón conservado por preferencia del usuario; dorado/verde sobre fondo oscuro validado.
- Evitar duplicación de contenido entre columnas del pie: fusionar "La DAO" y "Ecosistema" en una estructura limpia.

## Open questions & assumptions

- ¿Conectar un LLM real para AiTor? Pendiente de confirmación.
- Confirmar con el usuario si algún logo de partner sigue sin cargar tras las sustituciones.
- ¿Añadir más comparadores/categorías adicionales? Sugerido y en curso; validar el set actual.
- Asumido: español como idioma principal; búsquedas registradas para analytics/recomendaciones.