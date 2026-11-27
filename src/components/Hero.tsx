import { useState } from "react";
import { getWhatsAppUrl, MEDIA_ASSETS, GYM_LINKS } from "../data/gymData";
import { Icon } from "./Icon";

/* Componente para renderizar la sección principal */
export function Hero() {
  const [tourMuted, setTourMuted] = useState(true);

  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <div className="kicker">
            <span className="pulse" /> GIMNASIO · ESQUINA, CORRIENTES
          </div>
          <h1>
            FORJÁ TU
            <br />
            MEJOR <span>VERSIÓN</span>
            <br />
            EN ESQUINA
          </h1>
          <p className="hero-subtitle">
            Entrenamiento libre o guiado con seguimiento de Coach.{" "}
            <strong>Abierto de lunes a domingo.</strong>
          </p>
          <div className="hero-actions">
            <a
              className="button button--yellow"
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="whatsapp" size={20} /> Consultar por WhatsApp
            </a>
            <a className="button button--outline" href="#planes">
              Ver planes <Icon name="arrow" size={18} />
            </a>
            <a
              className="button button--outline"
              href={GYM_LINKS.writeReview}
              target="_blank"
              rel="noreferrer"
            >
              Dejar reseña en Google <Icon name="arrow" size={18} />
            </a>
          </div>
          <div className="social-proof ">
            <div className="avatar-stack">
              <span>JM</span>
              <span>LC</span>
              <span>+38</span>
            </div>
            <div>
              <div className="stars">★★★★★</div>
              <p>
                “Terrible la manera de crecer en menos de 1 año —{" "}
                <b>el mejor gym en Esquina.</b>”
              </p>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-number">01</div>
          <div className="reel-frame">
            <video
              src={MEDIA_ASSETS.tourVideo}
              poster={MEDIA_ASSETS.poster}
              autoPlay
              loop
              muted={tourMuted}
              playsInline
              preload="metadata"
              className="h-full w-full object-cover grayscale contrast-110"
            />
            <div className="reel-shade" />
            <div className="reel-top">
              <span>REC · TOUR</span>
              <button
                type="button"
                onClick={() => setTourMuted((prev) => !prev)}
                className="uppercase tracking-wider text-white/90 hover:text-[var(--yellow)]"
              >
                {tourMuted ? "ACTIVAR AUDIO" : "SILENCIAR"}
              </button>
            </div>
            <div className="reel-caption">
              <span>RECORRÉ</span>
              <strong>NUESTRO ESPACIO</strong>
            </div>
          </div>
          <div className="vertical-copy">NO EXCUSES · JUST PROGRESS</div>
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div>
          FUERZA <span>✦</span> DISCIPLINA <span>✦</span> COMUNIDAD{" "}
          <span>✦</span> PROGRESO <span>✦</span> FUERZA <span>✦</span>{" "}
          DISCIPLINA
        </div>
      </div>
    </>
  );
}
