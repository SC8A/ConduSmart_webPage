# ConduSmart

Usa Node 22.19 o superior y Bun 1.3.0. Instala con `bun install` y ejecuta `bun run dev` desde la raíz. El sitio incluye contenido de muestra y fotos ilustrativas. Los cuatro recursos originales de marca están en la raíz.

## Contenido

Copia .env.example a .env dentro de cada aplicación y configura el mismo proyecto Sanity y conjunto público de datos en ambas. No incluyas tokens ni información privada. Registra el origen del Studio en Sanity y ejecuta `bun run studio`. Publica el documento homepage desde el panel. Los campos vacíos usan fotos locales y omiten importes. El aviso necesita fechas, imagen y estado activo. Los datos de contacto están en apps/web/src/content.ts.

## Entornos

`bun run build` crea una versión estática para inspección. Para Cloudflare Workers configura CLOUDFLARE_BUILD=1 en el entorno de compilación y las variables PUBLIC_SANITY_* del sitio. En ese modo se consulta Sanity con cada solicitud, sin reconstruir el sitio. Antes de publicar valida adaptador, Studio y cambios de precios en un entorno de prueba. No habilites caché HTML permanente. OFFLINE_PREVIEW=1 omite el plugin Tailwind para pruebas locales con Astro instalado.

El evento click_whatsapp se envía al dataLayer local. Falta configurar el contenedor de medición y las cuentas de publicidad. Verificar número de WhatsApp y dirección antes de lanzar.
