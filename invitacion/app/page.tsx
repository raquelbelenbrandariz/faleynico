import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Nav from "@/components/Nav";
import Countdown from "@/components/Countdown";
import Reveal from "@/components/Reveal";
import Gallery from "@/components/Gallery";
import RsvpForm from "@/components/RsvpForm";
import CopyButton from "@/components/CopyButton";
import { SECCIONES, FECHA_LIMITE_RSVP } from "@/lib/config";
import { HOTELES } from "@/lib/hoteles";

const FOTOS_DIR = path.join(process.cwd(), "public", "fotos");

/** Devuelve la URL de una foto si el archivo existe en public/fotos */
function foto(nombre: string) {
  return fs.existsSync(path.join(FOTOS_DIR, nombre)) ? `/fotos/${nombre}` : null;
}

/** Todas las imágenes de public/fotos/galeria, ordenadas por nombre */
function fotosGaleria() {
  const dir = path.join(FOTOS_DIR, "galeria");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f))
    .sort((a, b) => a.localeCompare(b, "es", { numeric: true }))
    .map((f) => `/fotos/galeria/${f}`);
}

const PhotoPh = ({ texto = "Foto aquí" }: { texto?: string }) => (
  <div className="photo-ph">
    <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="1" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21,15 16,10 5,21" /></svg>
    {texto}
  </div>
);

const AZULES = ["#D8E8F2", "#A1BFDD", "#B8CCDD", "#799CBF", "#91AABF", "#42678B", "#62809A", "#244667"];

export default function Home() {
  const fotoNosotros = foto("nosotros.jpg");
  const fotoDress = foto("dresscode.jpg");
  const galeria = fotosGaleria();

  return (
    <>
      <Nav />

      <div id="inicio">
        <div className="hero-img-wrap">
          <Image className="hero-img" src="/fotos/hero.jpg" alt="Fale y Nico — Save the Date" fill priority sizes="(max-width:520px) 100vw, 520px" />
          <span className="scroll-hint" aria-hidden="true" />
        </div>
        <Countdown />
      </div>

      {SECCIONES.nosotros && (
        <section id="nosotros">
          <div className="container">
            <div className="story-grid">
              <div className="story-text reveal">
                <p className="s-eye">Nuestra historia</p>
                <h2 className="s-title">Dos caminos,<br />un mismo destino</h2>
                <div className="s-line" />
                <p>Nos conocimos en un vuelo Montevideo – Buenos Aires… Sentados de casualidad uno al lado del otro, nos pusimos a charlar. Al llegar, gracias a una tormenta eléctrica, tuvimos unos minutos más de charla.</p>
                <p>Nos intercambiamos Instagram y luego pasamos a WhatsApp. Después de un mes y medio de charla diaria, nos dimos cuenta de que teníamos muchas cosas en común y no dudamos en encontrarnos en Colonia, como punto medio: ella en un buque, él manejando hasta allá para buscarla.</p>
                <p>Desde ese fin de semana no pasó más de una semana sin vernos, y antes de mitad de año ya estábamos sacando pasajes para viajar juntos a España.</p>
                <p>Exactamente un año después de conocernos, nos tomamos el mismo vuelo y, entre las copas de champagne que conseguimos para festejar, apareció el anillo… y la propuesta.</p>
                <p className="story-close">¡Ahora vamos a festejar nuestro compromiso y queremos que sigas siendo parte de nuestra historia!</p>
              </div>
              <div className="story-photo reveal" style={{ ["--d" as string]: ".15s" }}>
                {fotoNosotros ? <Image src={fotoNosotros} alt="Fale y Nico" fill sizes="(max-width:768px) 100vw, 420px" /> : <PhotoPh />}
              </div>
            </div>
          </div>
        </section>
      )}

      {SECCIONES.evento && (
        <section id="evento">
          <div className="container">
            <p className="s-eye reveal">El gran día</p>
            <h2 className="s-title reveal">Detalles del evento</h2>

            <div className="date-card reveal">
              <svg className="icon" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>
              <p className="label">Fecha</p>
              <p className="val">Sábado 06 de Marzo · 2027</p>
            </div>

            <div className="two-col reveal">
              <div className="event-card">
                <svg className="icon" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" /></svg>
                <p className="label">Ceremonia religiosa</p>
                <p className="val">Catedral de San Isidro</p>
                <p className="sub">Av. del Libertador 16200 · San Isidro</p>
                <p className="hour">17:15 hs</p>
                <p className="sub" style={{ fontStyle: "italic", marginTop: ".2rem" }}>* horario a confirmar</p>
              </div>
              <div className="event-card">
                <svg className="icon" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                <p className="label">Fiesta</p>
                <p className="val">Espacio Arena Golf</p>
                <p className="sub">Tortuguitas · Buenos Aires</p>
                <p className="hour">21:00 hs</p>
              </div>
            </div>

            <div className="two-col reveal" style={{ borderTop: "none" }}>
              <div>
                <p className="map-title">Catedral · San Isidro</p>
                <div className="map-wrap">
                  <iframe src="https://maps.google.com/maps?q=Catedral+de+San+Isidro,+Av.+del+Libertador+16200,+San+Isidro&output=embed" loading="lazy" title="Catedral de San Isidro" />
                </div>
              </div>
              <div>
                <p className="map-title">Arena Golf · Tortuguitas</p>
                <div className="map-wrap">
                  <iframe src="https://maps.google.com/maps?q=Espacio+Arena+Golf+Tortuguitas&output=embed" loading="lazy" title="Espacio Arena Golf" />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {SECCIONES.dresscode && (
        <section id="dresscode">
          <div className="container">
            <p className="s-eye reveal">Vestimenta</p>
            <h2 className="s-title reveal">Dress Code · Formal Elegante</h2>
            <div className="dress-grid reveal">
              <div className="dress-card"><p className="dtitle">Ellas</p><p>Vestido largo o cóctel elegante.</p></div>
              <div className="dress-card"><p className="dtitle">Ellos</p><p>Traje formal con corbata o moño.</p></div>
            </div>
            <div className="avoid-block reveal">
              <p className="avoid-title">Colores a evitar — Ellas</p>
              <div className="avoid-row">
                {fotoDress && (
                  <div className="avoid-photo"><Image src={fotoDress} alt="Azules a evitar" fill sizes="72px" /></div>
                )}
                <div>
                  <p className="avoid-text">Esta gama de azules está reservada para la decoración y el cortejo.</p>
                  <div className="avoid-sws">
                    {AZULES.map((c) => <div key={c} className="avoid-sw" style={{ background: c }} title={c} />)}
                  </div>
                </div>
              </div>
            </div>
            <p className="dress-note reveal">También evitar el blanco, crema e ivori en toda su escala.<br />¡Gracias por acompañarnos con tanto estilo! 🤍</p>
          </div>
        </section>
      )}

      {SECCIONES.galeria && (
        <section id="galeria">
          <div className="container">
            <p className="s-eye reveal">Nosotros</p>
            <h2 className="s-title reveal">Galería de fotos</h2>
            <Gallery fotos={galeria} />
          </div>
        </section>
      )}

      {SECCIONES.rsvp && (
        <section id="rsvp">
          <div className="container">
            <div className="rsvp-inner">
              <p className="s-eye reveal">Confirmación</p>
              <h2 className="s-title reveal">¿Venís?</h2>
              <div className="s-line reveal" />
              <p className="reveal">Confirmá tu asistencia antes del <strong style={{ color: "var(--white)" }}>{FECHA_LIMITE_RSVP}</strong>.</p>
              <div className="reveal"><RsvpForm /></div>
            </div>
          </div>
        </section>
      )}

      {SECCIONES.regalos && (
        <section id="regalos">
          <div className="container">
            <p className="s-eye reveal">Lista de regalos</p>
            <h2 className="s-title reveal">El mejor regalo es tu presencia</h2>
            <div className="s-line reveal" />
            <p className="gift-intro reveal">Si querés hacernos un regalo, podés transferir a cualquiera de nuestras cuentas:</p>
            <div className="gift-grid reveal">
              <div className="gift-card">
                <svg className="icon" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
                <p className="gtitle">Uruguay</p>
                <p>Banco Itaú · Dólares (USD)</p>
                <p className="account">Titular: Nicolás Lettieri<br />Caja de ahorro: 3151841</p>
                <CopyButton text="3151841" label="Copiar n.º de cuenta" />
              </div>
              <div className="gift-card">
                <svg className="icon" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
                <p className="gtitle">Argentina</p>
                <p>Banco Galicia · Dólares (USD)</p>
                <p className="account">Alias: faleynico.laboda<br />CBU: 0070051130004044620391</p>
                <div className="copy-row">
                  <CopyButton text="faleynico.laboda" label="Copiar alias" />
                  <CopyButton text="0070051130004044620391" label="Copiar CBU" />
                </div>
              </div>
            </div>
            <p className="gift-note reveal">&quot;Su compañía en este día especial es el regalo más grande que podemos recibir.&quot;</p>
          </div>
        </section>
      )}

      {SECCIONES.comoLlegar && (
        <section id="como-llegar">
          <div className="container">
            <p className="s-eye reveal">Logística</p>
            <h2 className="s-title reveal">Cómo llegar</h2>
            <div className="travel-grid">
              <div className="travel-card hi reveal">
                <svg className="icon" viewBox="0 0 24 24"><rect x="1" y="3" width="15" height="13" /><polygon points="16,8 20,8 23,11 23,16 16,16 16,8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></svg>
                <p className="ttitle">En auto</p>
                <p>Espacio Arena Golf, Tortuguitas. Estacionamiento interno + alternativo para 600 autos.</p>
              </div>
              <div className="travel-card reveal" style={{ ["--d" as string]: ".12s" }}>
                <svg className="icon" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="13" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" /><line x1="12" y1="12" x2="12" y2="16" /><line x1="10" y1="14" x2="14" y2="14" /></svg>
                <p className="ttitle">Remís / Uber</p>
                <p>Coordinar la vuelta con anticipación. Zona de espera disponible para conductores.</p>
              </div>
              <div className="travel-card reveal" style={{ ["--d" as string]: ".24s" }}>
                <svg className="icon" viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9,22 9,12 15,12 15,22" /></svg>
                <p className="ttitle">Alojamiento</p>
                <p>Opciones en Tigre y Pilar. <a href="#hoteles" className="inline-link">Ver hoteles sugeridos</a>.</p>
              </div>
            </div>

            <div id="hoteles" className="hotels">
              <p className="s-eye reveal">Dónde hospedarse</p>
              <h3 className="h-title reveal">Hoteles sugeridos</h3>
              {HOTELES.length === 0 ? (
                <div className="hotel-grid">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="hotel-card hotel-ph reveal" style={{ ["--d" as string]: `${i * 0.12}s` }}>
                      <p className="hname">Próximamente</p>
                      <p className="hzona">Estamos armando la lista</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="hotel-grid">
                  {HOTELES.map((h, i) => (
                    <div key={h.nombre} className="hotel-card reveal" style={{ ["--d" as string]: `${(i % 3) * 0.12}s` }}>
                      <p className="hname">{h.nombre}</p>
                      <p className="hzona">{h.zona}{h.distancia ? ` · ${h.distancia}` : ""}</p>
                      {h.nota && <p className="hnota">{h.nota}</p>}
                      {h.telefono && <a className="hlink" href={`tel:${h.telefono.replace(/[^\d+]/g, "")}`}>{h.telefono}</a>}
                      {h.link && <a className="hlink" href={h.link} target="_blank" rel="noopener noreferrer">Ver sitio →</a>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      <footer>
        <p className="foot-names">Fale &amp; Nico</p>
        <p className="foot-date">06 · 03 · 2027 · Buenos Aires</p>
        <p className="foot-contact">faleynico.vercel.app</p>
      </footer>

      <Reveal />
    </>
  );
}
