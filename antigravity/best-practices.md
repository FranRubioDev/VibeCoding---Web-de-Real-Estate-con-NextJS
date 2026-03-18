# Buenas Prácticas para Aplicaciones de Bienes Raíces en Next.js

Esta guía documenta las mejores prácticas, ideas y estrategias arquitectónicas específicas para desarrollar aplicaciones de venta/alquiler de propiedades utilizando Next.js.

## Rendimiento y Arquitectura (App Router)
*   **React Server Components (RSC) por defecto:** Utiliza Server Components para listar propiedades, páginas de detalles y landing pages. Mantén el JavaScript del lado del cliente al mínimo para mejorar los tiempos de carga.
*   **Client Components estratégicos:** Reserva el uso de `"use client"` estrictamente para componentes interactivos como:
    *   Carruseles/galerías de imágenes de propiedades.
    *   Mapas interactivos (Google Maps, Mapbox, Leaflet).
    *   Formularios de contacto o filtrado dinámico.
    *   Botones de "Guardar en favoritos".
*   **Lazy Loading de Mapas y Componentes Pesados:** Usa `next/dynamic` para cargar componentes pesados (como mapas o recorridos 3D/VR) solo cuando el usuario haga scroll hacia ellos o los solicite.

## Optimización de Imágenes y Recursos
*   **Aprovechar `next/image`:** Las aplicaciones inmobiliarias dependen en gran medida de las fotos. Siempre usa `<Image />` para asegurar formato WebP/AVIF, redimensionamiento automático y lazy loading.
*   **Priorizar (LCP) Imágenes Clave:** En la página de detalle de una propiedad, la foto principal (Hero) debe tener la propiedad `priority={true}` para mejorar el Largest Contentful Paint.
*   **Galerías Optimizadas:** Evita cargar versiones en alta resolución para los *thumbnails* (miniaturas). Carga la versión en alta resolución solo cuando la foto se visualiza en pantalla completa.

## SEO (Search Engine Optimization)
*   **Metadatos Dinámicos:** Utiliza la API `generateMetadata` para crear títulos, descripciones y etiquetas Open Graph dinámicas según la propiedad.
    *   *Ejemplo de Título:* "Casa con piscina en Venta en Madrid - 3 Habitaciones | TuInmobiliaria"
*   **Open Graph y Twitter Cards:** Esencial para que al compartir por WhatsApp, Facebook o X, se genere una tarjeta visual atractiva con la foto principal de la propiedad y su precio.
*   **Sitemap Dinámico:** Implementa un `sitemap.xml` dinámico que se actualice automáticamente con las nuevas propiedades habilitadas para ser indexadas rápidamente por Google.
*   **URLs Descriptivas y Amigables:** Construye rutas legibles (ej. `/propiedades/venta/madrid/chalet-lujoso-id-123`) en lugar de usar solo IDs o UUIDs.

## Gestión de Estado y URLs
*   **Estado en la URL (Filtros y Búsqueda):** Mantén los filtros (precio, ciudad, habitaciones) en los Search Parameters (parámetros de la URL, ej. `?city=valencia&minPrice=200000`).
    *   *Beneficio:* Permite que los usuarios compartan los resultados de sus búsquedas exactas con otros.
    *   Lee los filtros nativamente en los Server Components a través del prop `searchParams`.
*   **Paginación del Lado del Servidor:** Realiza la paginación a nivel de base de datos (ej. usando `limit` y `offset` en Supabase o SQL) en lugar de cargar todas las propiedades y paginarlas en el cliente.

## Estrategias de Caché y Renderizado
*   **Incremental Static Regeneration (ISR) / Revalidación:** Los datos inmobiliarios cambian (una casa se vende o cambia de precio), pero rara vez requieren actualización en tiempo real estricto para las vistas públicas.
    *   Usa `revalidate` en fetch (ej. cada 60 o 300 segundos).
    *   Mejor aún: usa **Revalidación bajo demanda** (On-demand Revalidation). Cuando una propiedad se actualice en el panel de admin / Supabase, dispara una función que limpie la caché específicamente para esa ruta y la página de inicio.

## UI / UX e Interacción
*   **Estados de Carga (Loading States):** Implementa archivos `loading.tsx` con "Skeleton Screens" (pantallas esqueleto) para que el usuario sepa que el listado de propiedades está cargando, sin bloquear la UI.
*   **Manejo de Errores Vistoso:** Usa `error.tsx` y `not-found.tsx` para mostrar mensajes amigables ("Propiedad no encontrada o vendida") acompañados de un botón para volver al buscador y ofrecer propiedades sugeridas/similares.
*   **Diseño "Mobile-First":** La mayoría de compras y consultas inmobiliarias inician desde dispositivos móviles. Optimiza botones flotantes de "Contactar" en la parte inferior de la pantalla o íconos de WhatsApp siempre listos para tocar.

## Base de Datos (Supabase) y Seguridad
*   **Fetch en el Servidor:** Consulta tu base de datos (Supabase) de manera segura directamente desde tus archivos `page.tsx` del lado del servidor. Esto evita enviar llaves expuestas y lógica de consultas al cliente.
*   **Row Level Security (RLS) en Supabase:** Si permites que usuarios suban sus propias propiedades o las guarden en favoritos, asegúrate de tener políticas RLS robustas para que un usuario no pueda modificar o ver datos privados que no le corresponden.

## Ideas Extras para Valor Agregado
*   **Vistas Recientes:** Guarda localmente en el cliente (LocalStorage o Zustand) las propiedades recientes que el usuario ha visitado para crear una sección de "Vistos recientemente".
*   **Calculadora de Hipotecas Integrada:** En la página del detalle de propiedad, agrega un pequeño componente interactivo (`"use client"`) para calcular cuotas mensuales basándose en el precio de esa propiedad.
*   **Propiedades Similares:** Al final de una propiedad, siempre muestra de 3 a 5 propiedades similares en precio y ubicación para mantener al usuario enganchado navegando.
