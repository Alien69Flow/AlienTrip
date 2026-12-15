# Project memory

## Product intent & audience

- App de planificación y reserva de viajes, ahora con nombre **"A Trip"** (antes AlienTrip; renombrado en logo, pie, metadatos y ficha compartida).
- Usuario final busca destinos, consulta itinerarios y presupuestos, marca favoritos y realiza reservas.
- Asistente conversacional "Aitor" (respuestas preparadas, sin LLM externo por ahora).
- Soporte multiidioma (6 idiomas) y comparadores/SEO que deben mantenerse intactos.

## Brand personality & voice

- Tono cercano y directo en español; comunicación orientada a acción.
- Dirección "Cosmic Luxury": lujo de viaje, elegante, cinematográfica, editorial.

## Visual design & UX direction

- Rediseño "Cosmic Luxury" implementado, fusionando KERN Studio, Infinite Canvas/Void, Astralis y Maison Voyage.
- Paleta final: verde neón = acción (botones, precios, indicadores); dorado champán = acento de lujo (titulares, estrellas, etiquetas, bordes hover); naranja quemado descartado; fondo azul noche profundo con textura de estrellas sutil.
- Modo claro/oscuro con interruptor sol/luna; modo claro estilo papel cálido; recuerda preferencia y respeta la del dispositivo.
- Tipografías por rol: Fraunces (titulares serif editorial), Space Grotesk (UI), mono (etiquetas, cifras, precios).
- Portada: fondo cinematográfico con cuatro fotografías reales a pantalla completa (Tierra de noche, Vía Láctea sobre montañas, auroras boreales, desierto estrellado) en cross-fade + zoom lento cada 14 s, con textura de estrellas y capa de contraste para garantizar legibilidad del texto. Respeta `prefers-reduced-motion`. En modo claro mantiene foto con tinte claro. Sustituyó a la animación anterior de planeta/anillos, que tapaba los textos (lección: asegurar capa de contraste/z-index sobre fondos animados).
- Héroe sobre el fondo: titular serif gigante, pasos numerados 01–04, estadísticas en serif dorado, destino destacado a sangre completa (Bali).
- Pie de página: columna "Ecosistema" con enlaces a subdominios de la DAO (AlienFlow, Aitor, ADEX, ACE, A Trip) con descripciones explicativas (no de una palabra); columnas de comunidad, desarrollo y legal ordenadas alfabéticamente. Nav con selector de idioma y modo claro/oscuro.
- Menús (top, desplegable "Más", móvil) ordenados alfabéticamente según idioma.
- 11 páginas interiores con cabecera unificada (etiqueta mono dorada + titular serif + subtítulo) y tarjetas con elevación y borde dorado al hover.
- Aitor: panel y burbuja con borde dorado, nombre en serif, mensajes en tipografía editorial.
- Patrones preferidos: fondos animados cósmicos con imágenes reales de gran paisaje/espacio — el usuario valora mucho este recurso.

## Decisions, constraints & rationale

- Backend: Supabase (cliente central). Tablas: viajes, reservas, favoritos, búsquedas, chat_Aitor. RLS activado.
- Panel de usuario: pestaña "Reservas" separa reservas actuales/próximas del historial de pasadas, con detalle (tipo, fecha, precio, estado, viaje asociado). Pestaña "Perfil" permite editar nombre, foto, email y preferencias de viaje (etiquetas: playa, aventura, cultura, gastronomía, nómada digital…), persistidas en Supabase.
- Logos de partners (65): favicons de DuckDuckGo elegidos porque el servicio de Google daba redirecciones que algunos navegadores bloquean. Inicial de color como respaldo si no carga.
- Nueva página `/ecosystem` con tarjeta dedicada por subdominio: ACE (estudio creativo y arte digital), ADEX (exchange descentralizado sin custodia con gobernanza DAO), AiTor (asistente de IA), AlienFlow (DAO madre); cada una con descripción mejorada, puntos clave, estadísticas y enlace directo. Enlazada desde el pie ("Ver todo el ecosistema →").
- Mantener toda la funcionalidad existente (comparadores de 65 proveedores, 6 idiomas, SEO, Aitor, favoritos/reservas/viajes persistentes) durante el rediseño.
- Build debe compilar sin errores tras cada cambio; cambios en lotes escalonados.
- Verde neón se conserva por preferencia del usuario; combinación dorado/verde sobre fondo oscuro validada.

## Open questions & assumptions

- ¿Conectar un LLM real para Aitor? Próximo paso sugerido, pendiente de confirmación.
- Verificar con el usuario si algún logo concreto de partner sigue sin cargar (pendiente de feedback).
- Asumido: español como idioma principal; búsquedas registradas se usarán para analytics/recomendaciones.