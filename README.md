# ConduSmart

Sitio comercial de la escuela de conducción en Apartadó. El monorepo usa Bun 1.3.0 para los workspaces y Node 22.19 o superior para las herramientas de desarrollo.

## Inicio local

Ejecuta los comandos desde la raíz. Usa dos terminales para mantener la web y el panel abiertos al mismo tiempo.

| Comando                 | Función                                                              |
| ----------------------- | -------------------------------------------------------------------- |
| `bun install`           | Instalar las dependencias de las dos aplicaciones                    |
| `bun run dev`           | Iniciar Astro en http://localhost:4321                               |
| `bun run studio`        | Iniciar Sanity Studio en http://localhost:3333                       |
| `bun run sanity:check`  | Verificar lectura pública y detectar si la portada está publicada    |
| `bun run test`          | Probar las ocho páginas con contenido local y simulado               |
| `bun run indexnow`      | Simular el aviso de páginas a Bing y otros participantes de IndexNow |
| `bun run build`         | Compilar la web                                                      |
| `bun run build:studio`  | Compilar el panel                                                    |
| `bun run preview:local` | Crear apps/web/vista-local/index.html para abrir directamente        |

## Estructura

- `apps/web/src/pages` contiene las rutas, sitemap.xml y llms.txt. Las guías informativas de apps/web/src/data/guides.ts son independientes de los trámites publicados en Sanity. Mantén las rutas de ambos índices en apps/web/src/lib/routes.ts. Los componentes, layouts y estilos están en sus propias carpetas.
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
- **Combos y tarifas** permite publicar A2 + B1 y A2 + B1 + C1. Escribe los importes en COP sin separadores. Deja en blanco el valor para retirar ese combo. C1 y el combo con C1 muestran la exclusión del examen médico.
- **Imágenes de inicio** mantiene el documento homepage. Las fotos vacías usan los archivos locales.
- **Promociones** sustituye el aviso anterior al publicar. Se elige el primer aviso activo y vigente al solicitar la página. La campaña aparece junto a los cursos durante su vigencia. Sin título se usa la descripción de la imagen. El aviso flotante adicional aparece una vez cada 24 horas por navegador con almacenamiento disponible. En compilaciones estáticas hay que regenerar la web al iniciar la campaña.
- **Contacto y redes** permite modificar el celular con prefijo 57, el correo, la ubicación y las redes. Los campos vacíos mantienen los datos locales. El horario, las coordenadas y el enlace de Maps en apps/web/src/data/content.ts corresponden a la sede de barrio Ortiz. Cambiar la dirección en Studio oculta esos datos hasta actualizar la sede local.
- **Trámites** sustituye la lista local por la lista publicada, en el orden del panel.

Ejecuta `bun run sanity:check` y recarga la web. Si la consulta falla, la página usa imágenes locales y omite los precios y el aviso. No almacenes tokens ni datos privados en el dataset público.

## Despliegue

La compilación estática requiere reconstruir después de publicar contenido. Para Cloudflare Workers define CLOUDFLARE_BUILD=1 durante la compilación y verifica el renderizado por solicitud antes de migrar el dominio. Evita cachear el HTML indefinidamente. OFFLINE_PREVIEW=1 permite probar Astro sin el plugin de Tailwind.

## Publicación e indexación

En producción omite PUBLIC_PREVIEW y comprueba las ocho URL del sitemap. Conserva el TXT de Search Console al migrar DNS. Envía el sitemap al publicar y comprueba la indexación en Search Console y Bing Webmaster Tools. El directorio llms.txt es experimental.

Después de publicar, usa `bun run indexnow --send / /cursos/licencia-moto-a2/` para avisar solo de las rutas que cambiaron. Sin rutas se incluyen todas. El comando comprueba la clave pública en la raíz, el sitemap y las URL canónicas antes de enviar. Sin --send no usa la red.

## Medición y campañas

Configura las variables públicas en apps/web/.env o en el entorno de compilación de Cloudflare. Vuelve a compilar después de cambiarlas.

- PUBLIC_PREVIEW=1 excluye la web de la indexación y desactiva las etiquetas de Google. Añade PUBLIC_SHOW_OFFERS=1 para revisar promociones y precios publicados en esa vista.
- PUBLIC_GOOGLE_SITE_VERIFICATION recibe solo el valor content de la etiqueta de verificación de Search Console para el prefijo https://condusmart.com/. Si ya verificaste por DNS, omítela. Comprueba el dominio definitivo y envía https://condusmart.com/sitemap.xml al publicar.
- PUBLIC_GA4_ID recibe el identificador G-… del flujo web de ConduSmart. Tras aceptar cookies, comprueba click_whatsapp en Tiempo real. Registra course y section como dimensiones de evento y marca click_whatsapp como evento clave.
- Con consentimiento, ai_referral registra referencias reconocibles de asistentes. La dimensión de evento Asistente de IA usa assistant_name en GA4. Las visitas sin referente no se atribuyen a un asistente.
- PUBLIC_ADS_WHATSAPP recibe el destino completo AW-…/etiqueta de la conversión de Google Ads. Si importas el mismo evento de GA4 como conversión principal, deja este campo vacío para evitar duplicados.

Antes de invertir, verifica teléfono, dirección, política de privacidad y recepción de eventos en el dominio final. Mide el costo por clic de contacto y contrástalo con conversaciones y matrículas confirmadas por la escuela.

### Borrador de búsqueda local en Apartadó

Un grupo por curso. Usa el texto de cada anuncio con la página de su categoría y confirma presupuesto y fechas antes de activar.

| Grupo | Título                     | Descripción                                                                     | Destino                                                                                                                          |
| ----- | -------------------------- | ------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| A2    | Curso de moto en Apartadó  | Practica curvas y frenado. Pregunta por horarios y precios por WhatsApp.        | https://condusmart.com/cursos/licencia-moto-a2/?utm_source=google&utm_medium=cpc&utm_campaign=apartado_licencias&utm_content=a2  |
| B1    | Curso de carro en Apartadó | Aprende a parquear y a conducir en ciudad. Consulta la tarifa B1 por WhatsApp.  | https://condusmart.com/cursos/licencia-carro-b1/?utm_source=google&utm_medium=cpc&utm_campaign=apartado_licencias&utm_content=b1 |
| C1    | Curso C1 en Apartadó       | Prepárate para conducir vehículos de servicio público. Consulta los requisitos. | https://condusmart.com/cursos/licencia-c1/?utm_source=google&utm_medium=cpc&utm_campaign=apartado_licencias&utm_content=c1       |
