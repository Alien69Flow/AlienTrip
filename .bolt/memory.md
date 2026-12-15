# Project memory

## Product intent & audience

- App de planificación y reserva de viajes "AlienTrip".
- Usuario final busca destinos, consulta itinerarios y presupuestos, marca favoritos y realiza reservas.
- Asistente conversacional "Aitor" para recomendaciones de destinos, itinerarios y presupuestos (respuestas preparadas, sin LLM externo por ahora).
- Soporte multiidioma (6 idiomas) y funcionalidad de comparadores/SEO que debe mantenerse intacta.

## Brand personality & voice

- Tono cercano y directo en español; comunicación orientada a acción (bullets, pasos concretos).
- Marca asociada al asistente "Aitor".
- Nueva dirección aspiracional: lujo de viaje / "Cosmic Luxury" (elegante, cinematográfica, editorial).

## Visual design & UX direction

- Rediseño en curso fusionando 4 plantillas: KERN Studio (tipografía brutalista, scroll suave con inercia, acento naranja quemado #ff4d00), Infinite Canvas/Void (estética tech, mono para etiquetas), Astralis Space Tourism (fondo azul noche profundo, dorado champán, héroe cinematográfico) y Maison Voyage (serif editorial Fraunces/Cormorant, modo oscuro/claro).
- Paleta propuesta: sustituir verde neón por dorado champán como color principal; naranja quemado reservado para CTAs y precios; texto blanco cálido.
- Tipografías por roles: serif elegante para titulares, Space Grotesk para UI, mono para etiquetas/precios/códigos.
- Fondo con textura de estrellas sutil; animaciones de revelado (líneas, blur→foco); micro-interacciones en tarjetas (elevación, zoom de imagen, borde dorado).
- Portada: héroe a pantalla completa con palabra destacada en dorado, buscador flotante en tarjeta de cristal, secciones editoriales numeradas (01, 02…), cierre con destino destacado a sangre completa.
- Nav minimalista + panel editorial desplegable con imágenes de categorías; pie con logotipo tipográfico grande.
- Cabecera estándar en páginas interiores (etiqueta mono + titular serif + subtítulo); Aitor y paneles con el nuevo estilo.
- Verificar compilación, escritorio/móvil, cambio de idioma y reservas tras el rediseño.

## Decisions, constraints & rationale

- Backend: Supabase (cliente central). Tablas: viajes, reservas, favoritos, búsquedas, chat_Aitor. RLS activado.
- Mantener toda la funcionalidad existente (comparadores, 6 idiomas, SEO, Aitor, estado persistente de favoritos/reservas/viajes) durante el rediseño.
- Build debe compilar sin errores tras cada cambio; cambios aplicados en lotes.
- Dorado elegido como identidad para transmitir lujo de viaje; naranja solo como "señal de oferta" (pendiente confirmación).

## Open questions & assumptions

- Pendiente confirmar por el usuario: (1) cambio de verde neón a dorado champán, (2) mantener solo modo oscuro o añadir modo claro, (3) usar naranja quemado para ofertas o todo en dorado.
- ¿Conectar un LLM real para Aitor? Próximo paso sugerido, pendiente de confirmación.
- Asumido: español como idioma principal del producto; búsquedas registradas se usarán para analytics/recomendaciones.