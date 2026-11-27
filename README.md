# Venezuela NOW — Guía Técnica y Editorial del Proyecto

Sitio web oficial bilingüe (**Inglés / Español**) de **Venezuela NOW, Inc.** (organización 501(c)(3)), construido con **Astro 7** estático, **Tailwind CSS v4** y un sistema de interfaz e interacciones fluidas inspirado en el lenguaje de diseño de **Apple** (*Designing Fluid Interfaces*).

---

## Índice

1. [Requisitos y comandos rápidos](#1-requisitos-y-comandos-rápidos)
2. [Cómo publicar Noticias, Historias e Informes](#2-cómo-publicar-noticias-historias-e-informes)
   - [Dónde viven los artículos](#21-dónde-viven-los-artículos)
   - [Campos obligatorios y opcionales (Frontmatter)](#22-campos-obligatorios-y-opcionales-frontmatter)
   - [Plantilla lista para copiar y pegar](#23-plantilla-lista-para-copiar-y-pegar)
   - [Cómo enlazar Inglés y Español (`translationKey`)](#24-cómo-enlazar-inglés-y-español-translationkey)
   - [Cómo subir imágenes con máxima nitidez](#25-cómo-subir-imágenes-con-máxima-nitidez)
   - [Cómo adjuntar PDFs en informes (`kind: "report"`)](#26-cómo-adjuntar-pdfs-en-informes-kind-report)
   - [Cómo enriquecer el contenido del artículo (videos, citas, subtítulos)](#27-cómo-enriquecer-el-contenido-del-artículo-videos-citas-subtítulos)
3. [Arquitectura y detalles técnicos realizados](#3-arquitectura-y-detalles-técnicos-realizados)
   - [Estructura de carpetas](#31-estructura-de-carpetas)
   - [Tipografía y paleta de diseño](#32-tipografía-y-paleta-de-diseño)
   - [Componentes interactivos y física de resortes (*Springs*)](#33-componentes-interactivos-y-física-de-resortes-springs)
   - [Internacionalización (i18n) y SEO](#34-internacionalización-i18n-y-seo)
   - [Video documental de "Quiénes somos"](#35-video-documental-de-quiénes-somos)
   - [Compilación y despliegue en producción](#36-compilación-y-despliegue-en-producción)

---

## 1. Requisitos y comandos rápidos

- **Node.js:** `>= 22.12.0`
- **Gestor de paquetes:** `pnpm`

```bash
# Instalar dependencias
pnpm install

# Levantar servidor de desarrollo (http://localhost:4321)
pnpm run dev

# Compilar sitio estático de producción en ./dist
pnpm run build

# Previsualizar el build de producción localmente
pnpm run preview
```

> **Nota de arquitectura:** El sitio es **100% estático pre-renderizado** (`output: "static"`). No depende de Sanity, bases de datos externas ni servidores SSR, lo que garantiza carga instantánea, cero errores `500` y mantenimiento mínimo.

---

## 2. Cómo publicar Noticias, Historias e Informes

Toda la sección de noticias está unificada bajo una **única colección nativa de Astro**. Al agregar un archivo `.md` nuevo, se actualizan automáticamente **4 lugares del sitio**:
1. El carrusel inferior de noticias del **Hero** principal (`Hero.astro`).
2. La sección **Stories and news** del Home (`NewsSection.astro`) y su filtro interactivo por categorías.
3. Las páginas de archivo `/news` y `/es/noticias` (`NewsListPage.astro`) y sus páginas individuales de lectura.
4. El mapa del sitio bilingüe `/sitemap-news.xml` con etiquetas SEO `hreflang`.

### 2.1 Dónde viven los artículos

```text
src/content/news/
├── en/   # Artículos en inglés → generan la URL /news/<nombre-del-archivo>
│   ├── earthquake-2024.md
│   ├── medical-convoy-expansion.md
│   └── flood-response-report.md
└── es/   # Artículos en español → generan la URL /es/noticias/<nombre-del-archivo>
    ├── terremoto-2024.md
    ├── expansion-convoy-medico.md
    └── informe-respuesta-inundaciones.md
```

El **nombre del archivo** (sin `.md`, en minúsculas y separado por guiones) define automáticamente el `slug` de la URL:
- `src/content/news/en/nueva-jornada-medica.md` → `/news/nueva-jornada-medica`
- `src/content/news/es/nueva-jornada-medica.md` → `/es/noticias/nueva-jornada-medica`

### 2.2 Campos obligatorios y opcionales (Frontmatter)

El esquema está validado automáticamente en `src/content.config.ts`:

| Campo | Tipo | Obligatorio | Descripción |
| :--- | :--- | :---: | :--- |
| `translationKey` | `string` | Sí | Identificador común (p. ej. `"medical-convoy-2026"`) que une la versión en inglés (`en/`) con su par en español (`es/`), aunque sus archivos tengan nombres distintos. |
| `kind` | `"news"` \| `"story"` \| `"report"` | Sí | Categoría del artículo: **Noticia** (`"news"`), **Historia/Testimonio** (`"story"`) o **Informe** (`"report"`). Controla los filtros deslizables y el punto de color. |
| `title` | `string` | Sí | Título principal del artículo (entre comillas). Si incluye comillas internas, escápalas con `\"`. |
| `excerpt` | `string` | Sí | Resumen de 1–2 oraciones que se muestra en las tarjetas y en la descripción SEO / Open Graph. |
| `publishedAt` | `YYYY-MM-DD` | Sí | Fecha de publicación (ej. `2026-11-27`). Ordena automáticamente del más reciente al más antiguo. |
| `featured` | `boolean` | No (`false`) | Si es `true`, fija este artículo como tarjeta horizontal principal en el Home. (Conviene dejar `true` solo en 1 artículo a la vez). |
| `image` | `string` (ruta relativa) | Sí | Ruta relativa hacia la fotografía en `src/assets/img/...` (ej. `"../../../assets/img/news/jornada-medica.webp"`). |
| `imageAlt` | `string` | Sí | Descripción accesible de la imagen en el idioma correspondiente. |
| `attachmentUrl` | `string` | No | Ruta pública a un PDF descargable en `public/reports/...` (ej. `"/reports/informe-2026.pdf"`). Cuando `kind: "report"` y existe `attachmentUrl`, aparece automáticamente el botón **Download report / Descargar informe**. |

### 2.3 Plantilla lista para copiar y pegar

**1. Crea el archivo en inglés (`src/content/news/en/mobile-clinic-la-guaira.md`):**

```markdown
---
translationKey: "mobile-clinic-la-guaira"
kind: "news"
title: "Mobile clinic reaches 800 families in La Guaira"
excerpt: "Pediatricians and volunteers delivered clean water, medicines, and nutrition kits across three shelters this week."
publishedAt: 2026-11-28
featured: false
image: "../../../assets/img/DSC01584.webp"
imageAlt: "Medical volunteer assisting a neighbor in La Guaira"
---

Over the course of four days, our mobile medical team visited three underserved communities in La Guaira, providing free consultations and essential medicines.

## Key outcomes on the ground

- **800+ patients** evaluated by internists and pediatricians.
- **12,000 liters** of clean drinking water distributed.
- Nutritional follow-up started for children under five.

> "Being present week after week is what restores trust and hope in each family."
```

**2. Crea su par en español (`src/content/news/es/clinica-movil-la-guaira.md`):**

```markdown
---
translationKey: "mobile-clinic-la-guaira"
kind: "news"
title: "Clínica móvil atiende a 800 familias en La Guaira"
excerpt: "Pediatras y voluntarios entregaron agua potable, medicinas y kits nutricionales en tres refugios esta semana."
publishedAt: 2026-11-28
featured: false
image: "../../../assets/img/DSC01584.webp"
imageAlt: "Voluntaria médica atendiendo a una vecina en La Guaira"
---

Durante cuatro jornadas continuas, nuestro equipo médico móvil recorrió tres comunidades de La Guaira brindando consultas gratuitas y medicamentos esenciales.

## Resultados clave en el terreno

- **Más de 800 pacientes** evaluados por internistas y pediatras.
- **12,000 litros** de agua potable distribuidos.
- Seguimiento nutricional iniciado para niños menores de cinco años.

> «Estar presentes semana tras semana es lo que devuelve la confianza y la esperanza a cada familia.»
```

### 2.4 Cómo enlazar Inglés y Español (`translationKey`)

- **Con traducción completa (recomendado):** Ambos archivos comparten exactamente el mismo `translationKey`. El selector de idioma `EN | ES` del menú superior cambiará automáticamente entre `/news/mobile-clinic-la-guaira` y `/es/noticias/clinica-movil-la-guaira` al leer la noticia.
- **Publicación rápida solo en inglés (respaldo automático):** Si necesitas publicar una noticia urgente en `en/` y aún no tienes la traducción en `es/`, **el sitio no se rompe**: en español aparecerá automáticamente usando la versión en inglés con un aviso discreto (*"Solo en inglés"*). En cuanto agregues el archivo en `es/` con el mismo `translationKey`, reemplazará al respaldo automáticamente.

### 2.5 Cómo subir imágenes con máxima nitidez

1. Guarda las fotografías nuevas dentro de `src/assets/img/` (puedes crear una subcarpeta `src/assets/img/news/` para mantener orden; en ese caso la ruta en el artículo será `"../../../assets/img/news/mi-foto.webp"`).
2. **Recomendaciones para evitar pixelación:**
   - Exporta en `.webp` o `.jpg` con al menos **`1920px` de ancho** (idealmente `1920×1280` o superior, calidad `85–92%`).
   - Evita subir imágenes pre-comprimidas por debajo de `100 KB`.
   - Astro procesa automáticamente cada foto de `src/assets/` con `sharp` generando múltiples tamaños (`srcset` hasta `1600w–2400w` a `quality={92}`) para pantallas Retina y móviles sin perder definición.

### 2.6 Cómo adjuntar PDFs en informes (`kind: "report"`)

1. Copia el archivo PDF dentro de `public/reports/` (por ejemplo: `public/reports/informe-anual-2026.pdf`).
2. En el archivo `.md` del artículo usa:
   ```yaml
   kind: "report"
   attachmentUrl: "/reports/informe-anual-2026.pdf"
   ```
3. La página del artículo mostrará automáticamente el botón **Download report / Descargar informe** abriendo el PDF en una pestaña nueva.

### 2.7 Cómo enriquecer el contenido del artículo (videos, citas, subtítulos)

Dentro del cuerpo de cualquier `.md` puedes usar Markdown estándar y también bloques HTML limpios cuando quieras un diseño más rico:

- **Subtítulos:** `## Subtítulo de sección` y `### Subtítulo menor`
- **Listas y negritas:** `- **Cifra clave:** explicación`
- **Citas destacadas:** `> Texto de testimonio o cita`
- **Imágenes intermedias:** `![Descripción](../../../assets/img/otra-foto.webp)`
- **Video de YouTube (respetando privacidad `youtube-nocookie.com`):**
  ```html
  <div style="aspect-ratio: 16 / 9; margin: 2rem 0; overflow: hidden; border-radius: 20px;">
    <iframe
      src="https://www.youtube-nocookie.com/embed/ID_DEL_VIDEO?rel=0"
      title="Descripción del video"
      loading="lazy"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen
      style="width: 100%; height: 100%; border: 0;"
    ></iframe>
  </div>
  ```

---

## 3. Arquitectura y detalles técnicos realizados

### 3.1 Estructura de carpetas

```text
venezuela-now/
├── public/
│   ├── fonts/InterVariable-latin.woff2  # Tipografía variable auto-hospedada (SIL OFL)
│   ├── reports/                         # PDFs descargables para artículos tipo "report"
│   ├── logo.webp / logo-dark.webp       # Logos para fondos oscuros y claros
│   └── _headers                         # Reglas de caché inmutable (1 año en /_astro/* y /fonts/*)
├── src/
│   ├── assets/img/                      # Fotografías originales en alta resolución procesadas por Astro
│   ├── components/
│   │   ├── Header.astro                 # Navegación fija adaptativa (hero transparente ↔ solid claro)
│   │   ├── Hero.astro                   # Portada con carrusel sincronizado a src/content/news/
│   │   ├── HomePage.astro               # Ensamblado completo del Home y sección #situacion
│   │   ├── ResponseCards.astro          # Grilla de 3 tarjetas de respuesta en terreno
│   │   ├── ImpactCard.astro             # Tarjetas con física de resortes Apple y cascada por renglón
│   │   ├── Aboutimpact.astro            # Bento Grid mineral estilo Mac mini + modal de video
│   │   ├── MinistriesShowcase.astro     # Acordeón interactivo desktop + carrusel táctil GPU móvil
│   │   ├── NewsSection.astro            # Sección Newsroom con pastilla deslizante in-situ
│   │   ├── CtaBand.astro                # Tarjeta arquitectónica de conversión (#involucrarse)
│   │   ├── Footer.astro                 # Pie de página claro (#F5F5F7) estilo Apple
│   │   └── news/                        # NewsCard, NewsListPage y NewsArticlePage
│   ├── content/news/{en,es}/            # Artículos bilingües en Markdown
│   ├── content.config.ts                # Esquema Zod de la colección `news`
│   ├── i18n/                            # Diccionario bilingüe (`ui.ts`) y helpers de rutas (`utils.ts`)
│   ├── layouts/Layout.astro             # SEO, Open Graph, hreflang, ClientRouter y preload de fuente
│   ├── lib/news.ts                      # Resolución de artículos, ordenamiento, fallbacks y sitemap
│   ├── pages/                           # Rutas en inglés (/ , /news, /about, /donate) y /es/*
│   └── styles/global.css                # Tokens de Tailwind v4 (@theme), fuente y utilidades globales
└── astro.config.mjs
```

### 3.2 Tipografía y paleta de diseño

- **Tipografía (`Inter Variable` auto-hospedada):**
  - Cargada desde `public/fonts/InterVariable-latin.woff2` con `<link rel="preload">` en `Layout.astro` (sin llamadas a Google Fonts ni CDNs externos).
  - La clase `.font-display` (`src/styles/global.css`) aplica `font-weight: 760`, `letter-spacing: -0.032em`, `font-optical-sizing: auto` y `tabular-nums` en métricas para lograr la estética limpia tipo *SF Pro Display*.
- **Ritmo de superficies estilo Apple:**
  - Las secciones del Home alternan limpiamente entre blanco puro (`#FFFFFF`) y gris arquitectónico Apple (`#F5F5F7`), reservando la tinta oscura `#0A0A23` (`--color-brand-ink`) para contenedores redondeados de alto contraste y el amarillo `#FEED23` (`--color-brand-yellow`) para llamadas a la acción y acentos puntuales.
  - En `Aboutimpact.astro`, las 4 celdas de métricas usan una paleta mineral suave (`#F4F1EC`, `#DFE6EF`, `#E6E3EE`, `#E1ECE7`) con tinta unificada `#1D1D1F`.

### 3.3 Componentes interactivos y física de resortes (*Springs*)

Siguiendo las guías de `.agents/skills/apple-design/SKILL.md`:
1. **`ImpactCard.astro` (`#respuesta`):**
   - Motor de resortes en tiempo real parametrizado por `(damping, response)` que preserva la velocidad al interrumpir la apertura/cierre en cualquier milisegundo.
   - El *eyebrow* superior es compartido (no parpadea), el cristal esmerilado anima progresivamente `backdrop-filter: blur(0px → 28px)`, el párrafo se divide automáticamente en renglones visuales (`ResizeObserver`) que suben en cascada y la línea amarilla de la cita se dibuja con `scaleY(0 → 1)`.
2. **`MinistriesShowcase.astro` (`#ministerios-showcase`):**
   - **Desktop (`>= 1024px`):** Acordeón lateral sobre fotografías de ancho completo.
   - **Móvil (`< 1024px`):** Escenario `4:5` con fotografía casi 90% despejada en reposo, arrastre táctil `1:1` con *rubber-banding* y proyección de inercia, y píldoras inferiores con `+` que crecen en GPU (`clip-path: inset(... round)` sobre una única capa `backdrop-filter`) sin recalcular el texto.
3. **`NewsSection.astro` y `NewsListPage.astro`:**
   - Control segmentado (`All · News · Story · Report`) con pastilla blanca deslizante animada por resortes (`x` y `width`) que filtra las noticias **en el mismo lugar** con transición suave de altura y entrada escalonada, sin navegar a otra página salvo al pulsar *View all news*.
4. **Accesibilidad:** Todos los motores respetan `@media (prefers-reduced-motion: reduce)` y `@media (prefers-reduced-transparency: reduce)`, gestionan `inert` / `aria-expanded` / `aria-selected` y permiten cerrar paneles con `Escape`.

### 3.4 Internacionalización (i18n) y SEO

- Todos los textos fijos de interfaz viven en **`src/i18n/ui.ts`** bajo `ui.en` (idioma primario, sin prefijo en la URL: `/`, `/news`, `/donate`) y `ui.es` (con prefijo `/es`: `/es/`, `/es/noticias`, `/es/donar`).
- `Layout.astro` genera automáticamente etiquetas `<link rel="canonical">` y `<link rel="alternate" hreflang="...">` para cada página, mientras que `NewsArticlePage.astro` inyecta datos estructurados `NewsArticle` (`JSON-LD`).

### 3.5 Video documental de "Quiénes somos"

En **`src/components/Aboutimpact.astro`** (línea ~25) se encuentra la constante:

```ts
const VIDEO_ID = "TODO_VIDEO_ID";
```

Mientras tenga `"TODO_VIDEO_ID"`, el botón **Watch our story / Ver nuestra historia** abre un modal limpio anunciando que el documental está próximamente disponible (evitando mostrar un iframe roto). Cuando el cliente entregue el enlace definitivo de YouTube (ej. `https://www.youtube.com/watch?v=dQw4w9WgXcQ`), basta con reemplazar `"TODO_VIDEO_ID"` por el ID (`"dQw4w9WgXcQ"`) para que reproduzca automáticamente desde `youtube-nocookie.com`.

### 3.6 Compilación y despliegue en producción

Al ejecutar `pnpm run build`, Astro genera la carpeta estática **`dist/`** lista para subir a **Cloudflare Pages**, Netlify, Vercel o cualquier servidor estático:
- Incluye `sitemap-index.xml` y `sitemap-news.xml`.
- `public/_headers` aplica caché inmutable de 1 año (`max-age=31536000, immutable`) a las imágenes optimizadas (`/_astro/*`) y a las fuentes (`/fonts/*`).
