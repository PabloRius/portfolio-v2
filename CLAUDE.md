# Portfolio · pablogrius.com

Astro 5 + Tailwind v4, desplegado en Vercel (`@astrojs/vercel`). Páginas estáticas salvo `/api/contact`.

## Dónde está cada cosa
- `src/data/content.ts`: **todo el contenido** (perfil, experiencia, proyectos, formación, textos de la interfaz) en en/es/fr. Para cambiar un texto, solo se toca este fichero.
- `src/components/Home.astro`: la página principal (hero, experiencia, proyectos, formación, contacto).
- `src/components/CV.astro`: el CV en una hoja A4 (`/cv`, `/es/cv`, `/fr/cv`).
- `src/pages/api/contact.ts`: formulario de contacto → Resend.
- `src/styles/global.css`: colores (modo oscuro por defecto, claro automático) y tipografías.

## Idiomas
Inglés en `/`, español en `/es/`, francés en `/fr/`. En la primera visita a `/`, si el navegador está en es/fr, se redirige una vez.

## Foto
Pon la imagen en `public/` y su ruta en `profile.photo` (content.ts).

## CV en PDF
Tras cambiar el contenido: `npm run build && npm run cv` regenera `public/cv/*.pdf` (necesita Playwright + Chromium).

## Variables de entorno (Vercel)
- `RESEND_API_KEY` (obligatoria para el formulario)
- `CONTACT_TO` (opcional; por defecto el email del perfil)
- `CONTACT_FROM` (opcional; remitente de un dominio verificado en Resend, p. ej. `Portfolio <web@pablogrius.com>`)
