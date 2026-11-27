import { useRef, useState } from 'react'
import { EXPERIENCE_HIGHLIGHTS, GYM_LINKS, MEDIA_ASSETS } from '../data/gymData'
import { Icon } from './Icon'
import { SectionHeading } from './SectionHeading'

/* Componente para renderizar la experiencia de los miembros */
export function Experience() {
    /* Estado para controlar la reproducción del video */
  const [vlogPlaying, setVlogPlaying] = useState(false)
  /* Referencia para el elemento de video */
  const vlogRef = useRef<HTMLVideoElement | null>(null)

  /* Función para reproducir el video */
  const handlePlayVlog = () => {
    setVlogPlaying(true)
    requestAnimationFrame(() => {
      vlogRef.current?.play().catch(() => {})
    })
  }

  return (
    <section className="experience" id="experiencia">
      <div className="section experience-grid">
        <div className="experience-reel">
          {vlogPlaying ? (
            <video
              ref={vlogRef}
              src={MEDIA_ASSETS.vlogVideo}
              poster={MEDIA_ASSETS.poster}
              controls
              playsInline
              preload="metadata"
              className="h-full w-full object-cover"
            />
          ) : (
            <>
              <img src={MEDIA_ASSETS.poster} alt="Comunidad FITFORGE entrenando" />
              <div className="reel-shade" />
              <button
                type="button"
                onClick={handlePlayVlog}
                className="play-button"
                aria-label="Reproducir experiencia de miembros"
              >
                <Icon name="play" size={32} />
              </button>
              <div className="vlog-tag">
                MEMBER VLOG <span>00:45</span>
              </div>
            </>
          )}
        </div>

        <div className="experience-copy">
          <SectionHeading eyebrow="Más que un gimnasio">
            VIVÍ LA EXPERIENCIA <em>FITFORGE</em>
          </SectionHeading>
          <p>
            Acá no venís solo a entrenar. Venís a ser parte de una comunidad que te
            impulsa, te acompaña y celebra cada progreso.
          </p>
          <div className="highlights">
            {EXPERIENCE_HIGHLIGHTS.map((item) => (
              <div key={item.index}>
                <span>{item.index}</span>
                <p>
                  <strong>{item.title}</strong>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
          <a
            className="instagram-link"
            href={GYM_LINKS.instagram}
            target="_blank"
            rel="noreferrer"
          >
            <Icon name="instagram" /> Seguinos en <b>@fit.forge25</b>{' '}
            <Icon name="arrow" size={18} />
          </a>
        </div>
      </div>
    </section>
  )
}