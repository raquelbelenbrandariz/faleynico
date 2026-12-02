# Invitación Fale & Nico (Next.js)

## Correr en tu compu

```
npm install
npm run dev
```

Abrí http://localhost:3000

## Fotos

Todo va en `public/fotos/`:

| Archivo | Dónde aparece |
| --- | --- |
| `hero.jpg` | Portada (Save the Date) |
| `nosotros.jpg` | Sección "Nuestra historia" (si no está, se ve un recuadro vacío) |
| `dresscode.jpg` | Miniatura de los azules a evitar |
| `galeria/*.jpg` | Galería: se muestran **todas** las fotos de la carpeta, ordenadas por nombre (`01.jpg`, `02.jpg`…). La primera sale grande. |

Para sumar fotos a la galería solo hay que copiarlas en `public/fotos/galeria/`. Se aceptan .jpg, .png, .webp y .avif.

## Mostrar u ocultar secciones

En `lib/config.ts`, poné `true` o `false` en `SECCIONES`. Ahí también están la fecha de la boda y la fecha límite para confirmar.

## RSVP → Google Drive

Las respuestas del formulario se guardan en una Hoja de cálculo de Google (se descarga como Excel desde Archivo → Descargar → .xlsx).

1. Seguí los pasos que están arriba de todo en `apps-script/Code.gs`.
2. Copiá `.env.local.example` como `.env.local` y completá `GOOGLE_SCRIPT_URL` y `RSVP_SECRET`.
3. Cuando lo subas a Vercel (u otro hosting), cargá esas dos variables en el panel del proyecto.
