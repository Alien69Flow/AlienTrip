# Project memory

## Product intent & audience

- App de planificación y reserva de viajes "AlienTrip".
- Usuario final busca destinos, consulta itinerarios y presupuestos, marca favoritos y realiza reservas.
- Asistente conversacional "Aitor" para recomendaciones (respuestas preparadas, sin LLM externo por ahora).
- Soporte multiidioma (6 idiomas) y comparadores/SEO que deben mantenerse intactos.

## Brand personality & voice

- Tono cercano y directo en español; comunicación orientada a acción.
- Marca asociada al asistente "Aitor".
- Dirección "Cosmic Luxury": lujo de viaje, elegante, cinematográfica, editorial.

## Visual design & UX direction

- Rediseño "Cosmic Luxury" implementado y compilando, fusionando KERN Studio, Infinite Canvas/Void, Astralis y Maison Voyage.
- Paleta final confirmada: verde neón = color de acción (botones, precios, indicadores); dorado champán = acento de lujo (titulares destacados, estrellas, etiquetas, detalles); naranja quemado descartado; fondo azul noche profundo tipo Astralis con textura de estrellas sutil.
- Modo claro y oscuro con interruptor sol/luna en la barra superior; modo claro estilo papel cálido elegante; recuerda preferencia y respeta la del dispositivo.
- Tipografías por rol: Fraunces (serif editorial, titulares), Space Grotesk (UI), mono (etiquetas, cifras, precios).
- Portada: héroe cinematográfico a pantalla completa con titular serif gigante (línea destacada en dorado), pasos numerados 01–04, estadísticas en serif dorado, cierre con destino destacado a sangre completa (Bali).
- Pie con logotipo tipográfico gigante y columnas con etiquetas mono doradas; nav con selector de idioma y modo claro/oscuro.
- 11 páginas interiores con cabecera unificada (etiqueta mono dorada + titular serif + subtítulo) y tarjetas con elevación y borde dorado al hover.
- Aitor: panel y burbuja con borde dorado, nombre en serif, mensajes en tipografía editorial.

## Decisions, constraints & rationale

- Backend: Supabase (cliente central). Tablas: viajes, reservas, favoritos, búsquedas, chat_Aitor. RLS activado.
- Mantener toda la funcionalidad existente (comparadores de 65 proveedores, 6 idiomas, SEO, Aitor, estado persistente de favoritos/reservas/viajes) durante el rediseño.
- Build debe compilar sin errores tras cada cambio; cambios en lotes escalonados.
- Verde neón se conserva por preferencia del usuario; dorado como acento de lujo; combinación dorado/verde sobre fondo oscuro validada.

## Open questions & assumptions

- ¿Conectar un LLM real para Aitor? Próximo paso sugerido, pendiente de confirmación.
- Asumido: español como idioma principal; búsquedas registradas se usarán para analytics/recomendaciones.