# Boga Swim Academy — Plataforma web oficial

Sitio web oficial de **Boga Swim Academy**, academia de natación cristiana ubicada en Santo Domingo Oeste, República Dominicana. La experiencia digital combina el rigor técnico de la natación con la formación de carácter, principios bíblicos y un diseño editorial de alto nivel orientado a la conversión y confianza familiar.

---

## Concepto e identidad de marca

* **Inspiración del nombre:** Lucas 5:4 (*«Boga mar adentro»*), que representa ir más profundo, atreverse a avanzar, confiar en Dios y superar límites con propósito.
* **Misión:** levantar una generación de líderes capaces de desarrollar sus habilidades de nado.
* **Visión:** ser un medio de expansión para glorificar a Dios en virtud de la natación.
* **Valores:** fe, paz, amor y temor de Dios.
* **Paleta visual:**
  * Color primario: azul marino (`#124285`).
  * Colores secundarios: amarillo sol (`#FBB034`), rojo coral (`#EE4036`) y azul cielo (`#00AEEF`).

---

## Programas y etapas formativas

1. **Mekaddesh (1 a 3 años | Símbolo: foca):** etapa «Descubrir». Adaptación al agua, locomoción asistida, flotación y juegos de afecto.
2. **Hidékel (4 a 7 años | Símbolo: delfín):** etapa «Confiar». Consolidación de confianza, sumersión, saltos e iniciación al estilo crol.
3. **Maranatha (8 a 13 años | Símbolo: tiburón):** etapa «Dominar». Perfeccionamiento de crol e incorporación de dorso, pecho y mariposa.
4. **Ebenezer (14+ años y adultos | Símbolo: pez vela):** etapa «Perfeccionar». Rendimiento, optimización postural, acondicionamiento y salvamento acuático.

---

## Distinciones oficiales

* **Honor Fares:** reconocimiento de nivel avanzado para «abridores de brechas».
* **Honor Josué:** distinción al esfuerzo, la valentía y la perseverancia en el agua.

---

## Estructura técnica y pedagógica

* **Temporada anual:** 10 meses al año (febrero a noviembre, 43 semanas de transformación).
* **Frecuencia:** 1 hora semanal estructurada en inicio (oración y calentamiento), desarrollo técnico intensivo y cierre lúdico.
* **10 principios bíblicos:** un principio trabajado de forma práctica en la piscina durante cada mes del año escolar.

---

## Tecnologías y arquitectura

* **Framework:** React 18 con TypeScript y Vite.
* **Estilos:** Tailwind CSS con paleta temática oficial y animaciones sutiles.
* **Iconografía:** Lucide React.
* **Recursos reales:** fotografías originales de la academia, siluetas de animales oficiales y logotipo vectorial/alta resolución.

---

---

## Historial de mejoras recientes

* **Rediseño visual estético y balance de color:**
  * Se redujo el protagonismo masivo del azul marino en tarjetas y secciones completas.
  * Incorporación de neutros cálidos (`stone-50`, `stone-100`, blancos puros) y acentos en amarillo dorado y pizarra elegante (`slate-900`).
  * Ritmo visual refinado con mayor jerarquía editorial y transiciones armónicas.
* **Tarjeta de previsualización para WhatsApp y redes sociales (Open Graph):**
  * Creación de imagen de previsualización en alta definición (1200 x 630 px) con fondo sólido limpio para visualización perfecta tanto en modo oscuro como claro.
  * Etiquetas de metadatos absolutas (`og:image`, `og:image:secure_url`, `og:image:width`, `og:image:height`, `og:site_name`) compatibles con el crawler de WhatsApp.
* **Sistema de favicons de alta legibilidad:**
  * Generación de favicons adaptados (`favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`) con el imagotipo Boga destacado sobre tarjeta redondeada de alto contraste, visible en cualquier navegador y pestaña.
* **Integración de fotografías reales auténticas (Google Drive):**
  * Descarga y optimización de 16 fotografías de alta resolución tomadas en la sede de Boga Swim Academy.
  * Renovación de la portada con la fotografía de oración comunitaria de entrenadores y alumnos, y el acompañamiento afectivo a bebés.
  * Actualización de los 4 programas formativos (Mekaddesh, Hidékel, Maranatha, Ebenezer) con imágenes reales de cada etapa.
  * Expansión de la galería editorial a 12 momentos auténticos de valores, ternura, flotación, juego y técnica deportiva.

* **Integración del rediseño oficial desde Google Stitch:**
  * Incorporación del sistema de diseño completo de Google Stitch (`DESIGN.md` y `code.html`).
  * Configuración de la paleta náutica luminosa en `tailwind.config.js` (`primary`, `secondary`, `surface`, `surface-container-*`, `sun-amber`, `aquatic-emerald`, `surface-ice`).
  * Integración de Google Material Symbols Outlined y Plus Jakarta Sans.
  * Selector interactivo de programas formativos por etapas de edad con fotografías reales y metas pedagógicas.
  * Módulo dinámico del ciclo mensual de principios bíblicos: sincronización automática con la fecha corriente (`new Date()`), destacando en tiempo real el mes activo, estados completados y próximos, con navegación interactiva.
  * Mosaico bento auténtico de registro fotográfico real y sección de distinciones de mérito (Honor Fares y Honor Josué).
  * Enlaces directos a WhatsApp oficial de admisiones (`849-879-1012`) y geolocalización en Google Maps.
  * Cumplimiento estricto del estándar de redacción en tipo oración (sentence case).
* **Ajustes de precisión visual y experiencia móvil:**
  * Actualización de la fotografía principal del encabezado con la imagen auténtica del círculo de oración comunitaria en el agua (`hero-prayer-circle.jpg`), corrigiendo el encuadre en móviles (`aspect-[4/5]`, `object-[center_6%]`) para garantizar que ninguna persona ni detalle quede cortado.
  * Corrección del espaciado vertical excesivo en las tarjetas de metodología (cubos de métricas y seguridad).
  * Desduplicación total de fotografías en todo el sitio: sustitución de imágenes repetidas en filosofía (`Storytelling.tsx`) y galería (`EditorialGallery.tsx`) por fotografías auténticas de alta resolución (`girls-praying-boga.jpg`, `coach-baby-learning.jpg`, `kids-row-prayer.jpg`, `girl-pink-cap-edge.jpg`).
  * Actualización del número oficial de WhatsApp y teléfono a `849-879-1012` en toda la plataforma.
  * Actualización del horario oficial de clases: sábados de 8:30 am a 2:00 pm y miércoles de 4:30 pm a 7:00 pm.
  * Refinamiento pedagógico de la definición de «Bogar» en filosofía (`Storytelling.tsx`), sustituyendo el término «remar» por la acción más amplia y formativa «avanzar hacia lo profundo».
* **Ajustes de horario y actualización de fotografía principal:**
  * Reordenamiento del horario de clases en el pie de página (`Footer.tsx`) y sección de ubicación (`LocationSection.tsx`), presentando los miércoles primero que los sábados manteniendo intactos los horarios oficiales.
  * Integración en la portada principal (`Hero.tsx`) de la fotografía auténtica de alta resolución de los alumnos al borde de la piscina pateando agua (`hero-kids-kicking.jpg`), extraída directamente del repositorio de recursos de Google Drive.
* **Cabeceras de seguridad HTTP y archivo de divulgación de seguridad:**
  * Implementación de directivas estrictas de seguridad web en `_headers` para Cloudflare Pages: Content-Security-Policy (CSP), Strict-Transport-Security (HSTS con precarga y subdominios), X-Frame-Options (`SAMEORIGIN`), X-Content-Type-Options (`nosniff`), Referrer-Policy, Permissions-Policy, Cross-Origin-Opener-Policy (COOP), Cross-Origin-Resource-Policy (CORP) y Cross-Origin-Embedder-Policy (COEP en modo `credentialless`).
  * Creación del archivo estándar de seguridad y divulgación de vulnerabilidades `/.well-known/security.txt` según la especificación RFC 9116.
  * Migración y almacenamiento local de la textura visual del mapa en `/assets/branding/map-preview.jpg`, eliminando dependencias externas de terceros y garantizando total aislamiento y cumplimiento de CORP.
* **Optimización de rendimiento, SEO, accesibilidad y endurecimiento de CSP:**
  * Creación de `robots.txt` y `sitemap.xml` para resolver los 82 errores detectados por Lighthouse y alcanzar la puntuación perfecta en SEO.
  * Corrección de la jerarquía secuencial de encabezados en `Methodology.tsx` (`h3` bajo `h2`), asegurando el 100% de cumplimiento en accesibilidad.
  * Eliminación de `unsafe-inline` en `script-src` dentro de `_headers`, alcanzando la máxima calificación en Mozilla HTTP Observatory sin scripts inseguros.
  * Carga asíncrona de tipografías de Google Fonts mediante `rel="preload"` y `media="print" onload="this.media='all'"`, eliminando más de 6,800 ms de bloqueo de renderizado inicial.
  * Optimización y compresión progresiva de todas las imágenes locales (ahorro de más de 2.2 MB de peso de red), incorporando `loading="lazy"`, `decoding="async"` y dimensiones explícitas `width` y `height` en todas las imágenes secundarias, y priorización `fetchpriority="high"` en la imagen de portada (LCP).
* **Pantalla de carga (preloader) con spinner y protección contra ligaduras de texto no estilizadas (FOUT):**
  * Implementación de preloader inicial institucional con logotipo de Boga Swim Academy, halo pulsante y anillo giratorio en colores náuticos oficiales (`#124285`, `#00AEEF`, `#FBB034`).
  * Protección total contra visualización de texto crudo en iconos (`verified_user`, `groups`, etc.) mediante ocultamiento inteligente hasta que `document.fonts.ready` confirma la disponibilidad de los glifos vectoriales.
  * Transición de salida suave con desvanecimiento de opacidad (`0.4s`) que revela la interfaz totalmente renderizada y sin saltos de diseño.
* **Formulario de inscripción oficial conectado con Resend:**
  * Implementación del componente `RegistrationForm.tsx` en `#formulario` con las 10 preguntas oficiales extraídas del Google Form de la academia.
  * Despacho automático de respuestas por correo electrónico mediante Cloudflare Pages Function en `/functions/api/send-registration.ts` utilizando la API de Resend (`RESEND_API_KEY`).
  * Plantilla HTML de correo electrónico con diseño corporativo oficial, desglose ordenado de datos del tutor y alumno, historial de salud y botón directo para abrir conversación en WhatsApp con el solicitante.
  * Botón de confirmación directa a WhatsApp (`849-879-1012`) y enlace alternativo al formato original de Google Forms.
* **Términos de servicio y política de privacidad (República Dominicana):**
  * Creación de `TermsOfServiceModal.tsx` regulado conforme a la Ley No. 358-05 (Protección de los Derechos del Consumidor), Ley No. 126-02 (Comercio Electrónico) y tribunales de la República Dominicana.
  * Creación de `PrivacyPolicyModal.tsx` con estricto apego a la Ley No. 172-13 sobre Protección de Datos de Carácter Personal de la República Dominicana, detallando derechos ARCO y confidencialidad total sin cesión a terceros.
  * Integración en el pie de página (`Footer.tsx`) con navegación accesible vía modales y soporte directo para enlaces `#terminos` y `#privacidad`.
* **Refinamiento de lema principal en la portada (Hero):**
  * Actualización del titular de portada y subtítulo institucional a: *«Natación que desarrolla habilidades, forma carácter y despierta propósito.»*
* **Página dedicada de inscripción (`/inscripcion`), separación de llamados a la acción y ampliación de galería:**
  * Creación de la página dedicada de inscripción en `/inscripcion` (`RegistrationPage.tsx`), con barra de retorno a la portada, soporte completo para refresco y acceso directo mediante regla SPA en `_redirects`.
  * Separación funcional de llamados a la acción (CTAs) en toda la plataforma: «Quiero información» conduce directamente a WhatsApp oficial con mensaje prellenado, mientras que «Quiero inscribirme» conduce al formulario nativo en `/inscripcion`.
  * Actualización del encabezado del formulario de inscripción a tres líneas estructuradas («¡Bienvenido a Boga Swim Academy!», «Completa este formulario para inscribirte en nuestras clases de natación.» y «Recopilamos los datos esenciales para ofrecerte una experiencia segura y adaptada al nivel de tu hijo.»).
  * Retiro del enlace externo hacia Google Forms, consolidando la experiencia y la captura de datos en el entorno protegido de la plataforma.
  * Actualización fotográfica en la galería viva: sustitución de la imagen en la fila 4 por la fotografía oficial de Google Drive (`child-floating-backstroke.jpg`) donde un alumno disfruta de la técnica de flotación de espaldas con flotador tubular y apoyo del instructor, acompañada de la leyenda en tipo oración «Confianza y alegría en la flotación de espaldas».
  * Verificación de singularidad: las 12 fotografías del mosaico editorial son 100% únicas, aprobadas y auténticas de la academia, sin duplicados ni material no autorizado.
* **Depuración de acciones en cabecera y fluidez de desplazamiento en mapa:**
  * Retiro del botón de llamada telefónica del encabezado Hero, manteniendo la jerarquía limpia con los dos botones de acción esenciales: «Quiero inscribirme» (formulario oficial) y «Quiero información» (WhatsApp).
  * Optimización de rendimiento en la sección de ubicación (`LocationSection.tsx`): eliminación de filtros CSS de desenfoque (`backdrop-blur`) en el contenedor del mapa y tarjeta de pin, sustitución del fondo CSS por una etiqueta de imagen nativa con decodificación asíncrona (`decoding="async"`, `loading="lazy"`), aceleración por hardware con `transform-gpu` y enlace interactivo a Google Maps, erradicando por completo el lagueo y saltos de fotogramas durante el scroll en dispositivos móviles.
* **Integración con Google Sheets para captura de inscripciones en tiempo real:**
  * Actualización de la función backend en Cloudflare Pages (`/functions/api/send-registration.ts`) para soportar despacho simultáneo a Google Sheets y correo electrónico vía Resend (`RESEND_API_KEY`).
  * Creación y despliegue del script oficial de Google Apps Script (`scripts/google-sheets-script.js`) con control de concurrencia mediante `LockService`, autoformateo de cabeceras en azul institucional `#124285`, fijación de fila superior y registro de marca temporal con la zona horaria oficial de República Dominicana (`America/Santo_Domingo`).
  * Conexión y verificación exitosa del Webhook de producción (`AKfycbzSsHQN5vXQBYLJDKY3lVpeLa6WqNBE93MqACws5i4tQ7BLAihAA2leSYru6KrCxL1h`), confirmando recepción inmediata (HTTP 200) y registro en la hoja de cálculo.
* **Migración a dominio propio `bogaswimacademy.com` en Cloudflare Pages:**
  * Despliegue del proyecto en Cloudflare Pages bajo la cuenta oficial de Boga Swim Academy (`bogaswimacademy`), manteniendo la propiedad y facturación del dominio directamente en la cuenta de la academia.
  * Vinculación nativa de los dominios personalizados `bogaswimacademy.com` y `www.bogaswimacademy.com` con registros DNS y certificados SSL automáticos.
  * Actualización de URLs canónicas, metadatos Open Graph / Twitter, datos estructurados Schema.org, `sitemap.xml`, `robots.txt`, `security.txt` y plantilla de correo de inscripción desde `boga-swim-academy.pages.dev` hacia `https://bogaswimacademy.com`.
* **Endurecimiento integral de seguridad, indexación (Google/Bing) y centrado absoluto del preloader:**
  * Configuración de seguridad en Cloudflare: TLS mínimo `1.2` con `TLS 1.3`, SSL `Full (Strict)`, `HSTS` de borde (`max-age=31536000; includeSubDomains; preload`), `Always Use HTTPS`, `Automatic HTTPS Rewrites`, `Early Hints`, `DNSSEC` activado y redirección canónica 301 de `www.bogaswimacademy.com` hacia `https://bogaswimacademy.com`.
  * Protección DNS anti-suplantación y emisión de certificados: registros `SPF` (`v=spf1 -all`), `DMARC` (`p=reject`), revocación `DKIM` (`*._domainkey`) y registros `CAA` autorizados para Universal SSL.
  * Creación de `public/llms.txt` (estándar `llmstxt.org`), actualización de `public/.well-known/security.txt` (RFC 9116 con correo oficial activo), `public/robots.txt` optimizado para Googlebot, Bingbot y buscadores de IA, enriquecimiento de `Schema.org` (`openingHoursSpecification`, `areaServed`, `logo`) e integración de **IndexNow** para indexación inmediata en Bing.
  * Excepción `Cross-Origin-Resource-Policy: cross-origin` exclusivamente en `/assets/branding/og-preview.png` para garantizar la previsualización del logotipo en WhatsApp, redes sociales y validadores externos manteniendo `same-origin` y calificación **A+ (145/145)** en MDN HTTP Observatory para todo el sitio.
  * Corrección de centrado absoluto del preloader en `index.html` y `src/index.css` (estilos críticos en `<head>`, `overflow-x: clip` y `scrollbar-gutter: stable` en `html`, precarga del logotipo y posicionamiento `top: 50%; left: 50%; transform: translate(-50%, -50%)`), eliminando desplazamientos horizontales al cargar la página.
* **Optimización crítica de rendimiento (Web-Check / Lighthouse), refinamiento de Open Graph y pie de página:**
  * Subconjunto optimizado de `Material Symbols Outlined` en `index.html` limitado a los 42 iconos utilizados en el sitio (`icon_names`), reduciendo la descarga de fuentes de **4.03 MB a 18.7 KB** (ahorro del 99.5%) y acelerando drásticamente el LCP y TTI.
  * Optimización del logotipo transparente (`public/assets/branding/logo-transparent.png`) a resolución retina `400×202 px` (**378 KB a 13.5 KB**, ahorro del 96.4%) con dimensiones explícitas coincidentes en `Navbar.tsx`, `Footer.tsx` y preloader, además de precarga prioritaria (`fetchpriority="high"`) de la imagen de portada (`hero-kids-kicking.jpg`) y transición de opacidad 100% acelerada por GPU en el preloader.
  * Eliminación de texto repetitivo en la tarjeta de enlace de WhatsApp y redes sociales (`og:description` y `twitter:description`): *«Clases desde 1 año hasta adultos que unen técnica acuática, carácter y valores de vida. ¡Inscripciones abiertas!»*.
  * Organización del aviso de derechos de autor en `Footer.tsx` en tres líneas independientes: `© 2026 Boga Swim Academy.`, `Todos los derechos reservados.` y `Excelencia en natación con propósito.`.
* **Alojamiento local de tipografías, optimización WebP y división de carga (Lighthouse / Web-Check):**
  * Descarga y alojamiento local en `public/assets/fonts/` de `Plus Jakarta Sans` (fuente variable `400–800`, 27.3 KB en rango latino) y del subconjunto de 42 iconos de `Material Symbols Outlined` (19.1 KB) con precarga en `index.html`, `@font-face` con `font-display: swap` y caché inmutable de 1 año en `/assets/*`, eliminando por completo las peticiones bloqueantes a Google Fonts (`~750 ms` ahorrados en FCP/LCP) y todos los rastreadores de terceros (`0 trackers`).
  * Conversión a WebP optimizado de las 4 fotografías principales de carga inicial (`hero-kids-kicking.webp`, `storytelling-right.webp`, `girls-praying-boga.webp`, `program-mekaddesh.webp`) y generación del logotipo retina `logo-nav.png` (`200×101 px`, 5.2 KB) para cabecera, pie de página y preloader, ahorrando **255.6 KB (-57.6 %)** sin pérdida visual y conservando `logo-transparent.png` para Schema.org.
  * División de carga diferida (`React.lazy` + `Suspense`) en `src/App.tsx` para la página de inscripción (`RegistrationPage`) y los modales legales (`TermsOfServiceModal`, `PrivacyPolicyModal`), reduciendo 34.8 KB de JavaScript no utilizado en la portada inicial y afinando el cierre suave del preloader tras la carga local de fuentes.
* **Identidad visual y nombre de marca en resultados de Google Search:**
  * Generación del paquete completo de favicons múltiplos de 48 px (`favicon-48x48.png`, `favicon-96x96.png`, `favicon-192x192.png`, `favicon-512.png`, `apple-touch-icon.png` y `favicon.ico` multi-resolución) con margen seguro para el recorte circular de Google Search, junto con `public/site.webmanifest`.
  * Incorporación de datos estructurados `WebSite` en `index.html` (`@graph` con `WebSite` + `SportsActivityLocation` y logotipo cuadrado `512×512`) para reforzar el nombre oficial **Boga Swim Academy** en Google.
  * Actualización dinámica de `<meta name="description">` y `<link rel="canonical">` en `src/App.tsx` para diferenciar `/inscripcion` de la portada principal en buscadores.
  * Excepción `Cross-Origin-Resource-Policy: cross-origin` en `public/_headers` para los archivos de favicon y logotipo oficial, garantizando rastreo sin restricciones por `Googlebot-Image` y preservando `same-origin` y calificación **A+ (145/145)** en el resto del sitio.
* **Desactivación de inyección RUM y compatibilidad Agentic Resource Discovery (ARD):**
  * Desactivación en Cloudflare del ruleset implícito de Web Analytics / RUM (`static.cloudflareinsights.com/beacon.min.js`), eliminando los errores de violación CSP en la consola y el panel Issues de Chrome DevTools y restaurando `Best Practices` a **100/100** con **0 rastreadores externos**.
  * Creación del manifiesto oficial `public/.well-known/ard.json` (especificación ARD v0.91 con identificadores `urn:air:bogaswimacademy.com:...`, enlaces a `/llms.txt` y `/inscripcion`, consultas representativas y `trustManifest`), enlazado mediante `<link rel="ard">` en `index.html` y servido con `Content-Type: application/json; charset=utf-8` y CORS en `public/_headers` para alcanzar **4/4 en Agentic Browsing**.
* **Eliminación total de bloqueo de renderizado CSS (PageSpeed Insights):**
  * Incorporación del plugin `inlineMainCssPlugin` en `vite.config.ts` para incrustar automáticamente la hoja de estilos compilada (`~8.1 kB` gzip) dentro de `dist/index.html` en producción (`11.17 kB` gzip totales), eliminando la última solicitud bloqueante de renderizado (`~150 ms`) y acortando la ruta crítica de red sin modificar el diseño visual ni debilitar la política CSP.

---

## Flujo de despliegue en Cloudflare Pages

El flujo definitivo de despliegue para este proyecto sigue el estándar establecido:

1. Compilar el código de producción:
   ```bash
   npm run build
   ```

2. Documentar las mejoras en este archivo `README.md`.

3. Registrar los cambios en el control de versiones:
   ```bash
   git add .
   git commit -m "chore: migrar URLs y despliegue a dominio propio bogaswimacademy.com"
   ```

4. Desplegar directamente a Cloudflare Pages (en la cuenta de Boga Swim Academy):
   ```bash
   npx wrangler pages deploy dist --project-name=bogaswimacademy
   ```

---

## Contacto y ubicación

* **Dirección:** Calle 10 de Arroyo Bonito de Manoguayabo #16, Santo Domingo Oeste, República Dominicana.
* **Horario de clases:** sábados de 8:30 am a 2:00 pm y miércoles de 4:30 pm a 7:00 pm.
* **WhatsApp / teléfono:** 849-879-1012.
* **Instagram:** [@bogaswimacademy](https://instagram.com/bogaswimacademy).
