# Project memory

## Product intent & audience

- App de planificación y reserva de viajes, ahora con nombre **"A Trip"** (antes AlienTrip; renombrado en logo, pie, metadatos y ficha compartida).
- Usuario final busca destinos, consulta itinerarios y presupuestos, marca favoritos y realiza reservas.
- Asistente conversacional "Aitor" para recomendaciones (respuestas preparadas, sin LLM externo por ahora).
- Soporte multiidioma (6 idiomas) y comparadores/SEO que deben mantenerse intactos.

## Brand personality & voice

- Tono cercano y directo en español; comunicación orientada a acción.
- Dirección "Cosmic Luxury": lujo de viaje, elegante, cinematográfica, editorial.

## Visual design & UX direction

- Rediseño "Cosmic Luxury" implementado y compilando, fusionando KERN Studio, Infinite Canvas/Void, Astralis y Maison Voyage.
- Paleta final: verde neón = acción (botones, precios, indicadores); dorado champán = acento de lujo (titulares, estrellas, etiquetas, bordes hover); naranja quemado descartado; fondo azul noche profundo con textura de estrellas sutil.
- Modo claro/oscuro con interruptor sol/luna; modo claro estilo papel cálido; recuerda preferencia y respeta la del dispositivo.
- Tipografías por rol: Fraunces (titulares serif editorial), Space Grotesk (UI), mono (etiquetas, cifras, precios).
- Portada con fondo cósmico animado estilo Astralis: planeta con brillo dorado/verde, anillos de órbita con satélites, cometas y nebulosas pulsantes; se atenúa a cielo diurno en modo claro. Sobre él, héroe con titular serif gigante, pasos numerados 01–04, estadísticas en serif dorado, destino destacado a sangre completa (Bali).
- Pie de página ampliado: columna "Ecosistema" con enlaces a subdominios de la DAO (AlienFlow, Aitor, ADEX, ACE, A Trip); columnas de comunidad, desarrollo y legal ordenadas alfabéticamente. Nav con selector de idioma y modo claro/oscuro.
- Menús (top, desplegable "Más", móvil) ordenados alfabéticamente según idioma.
- 11 páginas interiores con cabecera unificada (etiqueta mono dorada + titular serif + subtítulo) y tarjetas con elevación y borde dorado al hover.
- Aitor: panel y burbuja con borde dorado, nombre en serif, mensajes en tipografía editorial.
- Patrones preferidos: imágenes de fondo animadas cósmicas (planeta/singularidad, grandes paisajes) — el usuario valora mucho este recurso.

## Decisions, constraints & rationale

- Backend: Supabase (cliente central). Tablas: viajes, reservas, favoritos, búsquedas, chat_Aitor. RLS activado.
- Panel de usuario: pestaña "Reservas" separa reservas actuales/próximas del historial de pasadas, con detalle (tipo, fecha, precio, estado, viaje asociado). Pestaña "Perfil" permite editar nombre, foto, email y preferencias de viaje (etiquetas: playa, aventura, cultura, gastronomía, nómada digital…), persistidas en Supabase.
- Favicon oficial: añadir dominio a cada proveedor y usar el servicio de favicons de Google para mostrar el logo real de partners (65 proveedores); inicial de color como respaldo si no carga.
- Mantener toda la funcionalidad existente (comparadores de 65 proveedores, 6 idiomas, SEO, Aitor, favoritos/reservas/viajes persistentes) durante el rediseño.
- Build debe compilar sin errores tras cada cambio; cambios en lotes escalonados.
- Verde neón se conserva por preferencia del usuario; combinación dorado/verde sobre fondo oscuro validada.

## Open questions & assumptions

- ¿Conectar un LLM real para Aitor? Próximo paso sugerido, pendiente de confirmación.
- Sugerido y pendiente: añadir páginas propias para los subdominios del ecosistema (enlaces con logo en el pie ya existen).
- Asumido: español como idioma principal; búsquedas registradas se usarán para analytics/recomendaciones.