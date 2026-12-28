# ConduSmart

Sitio comercial de la escuela de conducción en Apartadó. El monorepo usa Bun 1.3.0 para los workspaces y Node 22.19 o superior para las herramientas de desarrollo.

## Inicio local

Ejecuta los comandos desde la raíz. Usa dos terminales para mantener la web y el panel abiertos al mismo tiempo.

| Comando | Función |
| --- | --- |
| `bun install` | Instalar las dependencias de las dos aplicaciones |
| `bun run dev` | Iniciar Astro en http://localhost:4321 |
| `bun run studio` | Iniciar Sanity Studio en http://localhost:3333 |
| `bun run sanity:check` | Verificar lectura pública y detectar si la portada está publicada |
| `bun run test` | Probar las cuatro rutas con contenido local y simulado |
| `bun run build` | Compilar la web |
| `bun run build:studio` | Compilar el panel |
| `bun run preview:local` | Crear apps/web/vista-local/index.html para abrir directamente |

## Estructura

- `apps/web/src/pages` contiene las rutas y el sitemap. Los componentes, layouts y estilos están en sus propias carpetas.
- `apps/web/src/data/content.ts` contiene cursos, trámites y contactos. `apps/web/src/lib/sanity.ts` consulta el contenido publicado.
- `apps/web/public` contiene imágenes optimizadas y robots.txt.
- `apps/studio/schemaTypes` define los campos del panel. El Studio y su CLI se configuran en apps/studio.
- `assets/brand` conserva los originales de marca fuera del contenido público.
- `config/sanity.json` fija el proyecto público y el dataset compartidos. Las variables opcionales de cada .env.example permiten usar otro entorno.
- `scripts` contiene comprobaciones compartidas. Las pruebas de Astro están en apps/web/tests.

## Primera publicación en Sanity

El Studio ya está configurado para el proyecto uw99vill y el dataset production. Evita generar otro Studio. En [Sanity Manage](https://www.sanity.io/manage/project/uw99vill), comprueba que production permite lectura pública y que http://localhost:3333 es un origen CORS autorizado con credenciales para Studio.

Abre Studio y publica únicamente el módulo que quieras actualizar.

- **Cursos y tarifas** permite editar A2, B1 y C1 por separado. Antes de publicar cada curso se usa su tarifa anterior de la portada. Al publicarlo sin precio se oculta el importe. Los enlaces de cada categoría se conservan.
- **Imágenes de inicio** mantiene el documento homepage. Las fotos vacías usan los archivos locales.
- **Promociones** sustituye el aviso anterior al publicar. Se elige el primer aviso activo y vigente al solicitar la página. Cada aviso se muestra una vez cada 24 horas por navegador con almacenamiento disponible. En compilaciones estáticas hay que regenerar la web al iniciar la campaña.
- **Contacto y redes** permite modificar el celular con prefijo 57, el correo, la ubicación y las redes. Los campos vacíos mantienen los datos locales.
- **Trámites** sustituye la lista local por la lista publicada, en el orden del panel.

Ejecuta `bun run sanity:check` y recarga la web. Si la consulta falla, la página usa imágenes locales y omite los precios y el aviso. No almacenes tokens ni datos privados en el dataset público.

## Despliegue

La compilación estática requiere reconstruir después de publicar contenido. Para Cloudflare Workers define CLOUDFLARE_BUILD=1 durante la compilación y verifica el renderizado por solicitud antes de migrar el dominio. Evita cachear el HTML indefinidamente. OFFLINE_PREVIEW=1 permite probar Astro sin el plugin de Tailwind.

El evento click_whatsapp se envía al dataLayer local. Queda configurar la medición y verificar la dirección y el número antes de publicar.
