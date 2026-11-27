import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Location } from './components/Location'
import { Modalities } from './components/Modalities'
import { Navbar } from './components/Navbar'
import { Pricing } from './components/Pricing'
import { Rules } from './components/Rules'
import { Schedule } from './components/Schedule'

export default function App() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Modalities />
      <Schedule />
      <Pricing />
      <Experience />
      <Rules />
      <Location />
      <Footer />
    </main>
  )
}


/* import { useRef, useState } from 'react'
 

const whatsapp =
  'https://wa.me/5493777695257?text=Hola%20FITFORGE%2C%20quiero%20m%C3%A1s%20informaci%C3%B3n'
const instagramUrl = 'https://www.instagram.com/fit.forge25/'
const mapsUrl =
  'https://maps.google.com/?q=Sargento+Cabral+y+Los+Aromos,+Esquina,+Corrientes'

const TOUR_VIDEO_SRC = '/videos/tour-fitforge.mp4'
const VLOG_VIDEO_SRC = '/videos/vlog-fitforge.mp4'
const POSTER_SRC = '/fitforge-gym.avif'

type IconName =
  | 'arrow'
  | 'barbell'
  | 'calendar'
  | 'check'
  | 'clock'
  | 'coach'
  | 'instagram'
  | 'map'
  | 'menu'
  | 'play'
  | 'user'
  | 'whatsapp'
  | 'x'

function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    barbell: (
      <>
        <path d="M6 7v10M3.5 9v6M18 7v10M20.5 9v6M6 12h12" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    coach: (
      <>
        <circle cx="12" cy="7" r="3" />
        <path d="M6 21v-3a6 6 0 0 1 12 0v3M4 10l3 3M20 10l-3 3" />
      </>
    ),
    instagram: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5h.01" />
      </>
    ),
    map: (
      <>
        <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z" />
        <path d="M9 3v15M15 6v15" />
      </>
    ),
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    play: <path d="m9 7 8 5-8 5V7Z" />,
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </>
    ),
    whatsapp: (
      <>
        <path d="M20 11.5a8.4 8.4 0 0 1-9 8.4 8.5 8.5 0 0 1-3.7-1.2L3 20l1.3-4.1A8.5 8.5 0 1 1 20 11.5Z" />
        <path d="M8.3 8c.3 3 2 4.7 4.9 5.7" />
      </>
    ),
    x: <path d="m6 6 12 12M18 6 6 18" />,
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}

const navItems = [
  ['Modalidades', '#modalidades'],
  ['Horarios', '#horarios'],
  ['Planes', '#planes'],
  ['Reglamento', '#reglamento'],
  ['Ubicación', '#ubicacion'],
]

const rules = [
  'Uso estricto de toalla en las máquinas para mantener la higiene.',
  'Acomodar las pesas en su lugar después de usarlas.',
  'Limitar el tiempo en máquinas durante las horas pico.',
  'Compartir el espacio y los equipos con respeto.',
  'Tiempo máximo de entrenamiento diario: 2 horas.',
]

function Logo() {
  return (
    <a href="#" className="logo" aria-label="FITFORGE, inicio">
      FITF
      <span className="logo-o">
        O<span className="barbell-mark" />
      </span>
      RGE
    </a>
  )
}

function SectionHeading({
  eyebrow,
  children,
  center = false,
}: {
  eyebrow: string
  children: React.ReactNode
  center?: boolean
}) {
  return (
    <div className={`section-heading ${center ? 'section-heading--center' : ''}`}>
      <div className="eyebrow">
        <span />
        {eyebrow}
        <span />
      </div>
      <h2>{children}</h2>
    </div>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [tourMuted, setTourMuted] = useState(true)
  const [vlogPlaying, setVlogPlaying] = useState(false)
  const vlogRef = useRef<HTMLVideoElement | null>(null)

  const handlePlayVlog = () => {
    setVlogPlaying(true)
    requestAnimationFrame(() => {
      vlogRef.current?.play().catch(() => {})
    })
  }

  return (
    <main>
      <nav className="navbar">
        <div className="nav-inner">
          <Logo />
          <div className="nav-links">
            {navItems.map(([label, href]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </div>
          <a
            className="button button--yellow nav-cta rounded-sm"
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
          >
            Empezar hoy <Icon name="arrow" size={18} />
          </a>
          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menú"
            aria-expanded={menuOpen}
          >
            <Icon name={menuOpen ? 'x' : 'menu'} />
          </button>
        </div>
        {menuOpen && (
          <div className="mobile-menu">
            {navItems.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
            <a
              className="button button--yellow"
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
            >
              Empezar hoy
            </a>
          </div>
        )}
      </nav>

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
            Entrenamiento libre o guiado con seguimiento de Coach.{' '}
            <strong>Abierto de lunes a domingo.</strong>
          </p>
          <div className="hero-actions">
            <a
              className="button button--yellow"
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="whatsapp" size={20} /> Consultar por WhatsApp
            </a>
            <a className="button button--outline" href="#planes">
              Ver planes <Icon name="arrow" size={18} />
            </a>
          </div>
          <div className="social-proof">
            <div className="avatar-stack">
              <span>JM</span>
              <span>LC</span>
              <span>+38</span>
            </div>
            <div>
              <div className="stars">★★★★★</div>
              <p>
                “Terrible la manera de crecer en menos de 1 año —{' '}
                <b>el mejor gym en Esquina.</b>”
              </p>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-number">01</div>
          <div className="reel-frame">
            <video
              src={TOUR_VIDEO_SRC}
              poster={POSTER_SRC}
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
                {tourMuted ? 'ACTIVAR AUDIO' : 'SILENCIAR'}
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
          FUERZA <span>✦</span> DISCIPLINA <span>✦</span> COMUNIDAD <span>✦</span>{' '}
          PROGRESO <span>✦</span> FUERZA <span>✦</span> DISCIPLINA
        </div>
      </div>

      <section className="section" id="modalidades">
        <SectionHeading eyebrow="Entrená a tu manera">
          MODALIDADES DE <em>ENTRENAMIENTO</em>
        </SectionHeading>
        <div className="modalities-grid">
          <article className="modality-card">
            <div className="card-index">01</div>
            <div className="icon-box">
              <Icon name="barbell" size={32} />
            </div>
            <h3>
              Entrenamiento
              <br />
              Libre
            </h3>
            <p>
              Acceso completo a zona de musculación, pesos libres y máquinas guiadas a tu
              propio ritmo.
            </p>
            <a href={whatsapp} target="_blank" rel="noreferrer">
              Quiero entrenar <Icon name="arrow" size={18} />
            </a>
          </article>
          <article className="modality-card modality-card--image">
            <img src={POSTER_SRC} alt="" />
            <div className="card-overlay" />
            <div className="card-index">02</div>
            <div className="card-content">
              <div className="icon-box">
                <Icon name="coach" size={32} />
              </div>
              <h3>
                Entrenamiento
                <br />
                Guiado <i>(Coach)</i>
              </h3>
              <p>
                Planificación personalizada, seguimiento técnico y acompañamiento constante
                para alcanzar tus objetivos.
              </p>
              <a href={whatsapp} target="_blank" rel="noreferrer">
                Hablar con un coach <Icon name="arrow" size={18} />
              </a>
            </div>
          </article>
        </div>
      </section>

      <section className="schedule-section" id="horarios">
        <div className="section schedule-layout">
          <div>
            <SectionHeading eyebrow="Abrimos todos los días">
              HORARIOS DE <em>ENTRENAMIENTO</em>
            </SectionHeading>
            <p className="section-copy">
              Organizá tu rutina como más te convenga. Somos uno de los gimnasios con
              mayor amplitud horaria de la ciudad.
            </p>
            <div className="sunday-badge">
              <Icon name="calendar" />
              <span>
                <small>También entrenamos</small>ABIERTO LOS DOMINGOS
              </span>
            </div>
          </div>
          <div className="schedule-card">
            <div className="schedule-row">
              <div>
                <span>01</span>
                <strong>LUNES A VIERNES</strong>
              </div>
              <div className="times">
                <b>08:00 — 12:00</b>
                <b className="highlight-time">14:00 — 23:30</b>
              </div>
              <small>HORARIO EXTENDIDO</small>
            </div>
            <div className="schedule-row">
              <div>
                <span>02</span>
                <strong>SÁBADOS</strong>
              </div>
              <div className="times">
                <b>10:00 — 12:00</b>
                <b>14:00 — 17:00</b>
              </div>
            </div>
            <div className="schedule-row">
              <div>
                <span>03</span>
                <strong>DOMINGOS</strong>
              </div>
              <div className="times">
                <b className="highlight-time">14:00 — 17:30</b>
              </div>
              <small>¡SÍ, DOMINGOS!</small>
            </div>
            <div className="schedule-note">
              <Icon name="clock" size={17} /> Los horarios pueden variar en días feriados.
            </div>
          </div>
        </div>
      </section>

      <section className="section pricing-section" id="planes">
        <SectionHeading eyebrow="Simple. Claro. Sin vueltas." center>
          VALORES DE <em>CUOTAS</em>
        </SectionHeading>
        <p className="pricing-intro">
          Elegí el plan que se adapte a vos. Sin matrícula ni costos ocultos.
        </p>
        <div className="pricing-grid">
          <article className="price-card">
            <div className="plan-icon">
              <Icon name="user" />
            </div>
            <p>PLAN FLEXIBLE</p>
            <h3>POR DÍA</h3>
            <div className="price">
              <small>$</small>4.500
            </div>
            <ul>
              <li>
                <Icon name="check" size={16} /> Pase diario libre
              </li>
              <li>
                <Icon name="check" size={16} /> Todas las máquinas
              </li>
              <li>
                <Icon name="check" size={16} /> Sin permanencia
              </li>
            </ul>
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="button button--outline"
            >
              Elegir pase <Icon name="arrow" size={18} />
            </a>
          </article>
          <article className="price-card">
            <div className="plan-icon">
              <Icon name="calendar" />
            </div>
            <p>PLAN SEMANAL</p>
            <h3>7 DÍAS</h3>
            <div className="price">
              <small>$</small>8.000
            </div>
            <ul>
              <li>
                <Icon name="check" size={16} /> Acceso por 7 días
              </li>
              <li>
                <Icon name="check" size={16} /> Horario completo
              </li>
              <li>
                <Icon name="check" size={16} /> Ideal para probar
              </li>
            </ul>
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="button button--outline"
            >
              Elegir pase <Icon name="arrow" size={18} />
            </a>
          </article>
          <article className="price-card price-card--featured">
            <div className="popular">MÁS ELEGIDO</div>
            <div className="plan-icon">
              <Icon name="barbell" />
            </div>
            <p>PLAN FULL</p>
            <h3>MENSUAL</h3>
            <div className="price">
              <small>$</small>25.000
            </div>
            <ul>
              <li>
                <Icon name="check" size={16} /> Acceso todo el mes
              </li>
              <li>
                <Icon name="check" size={16} /> Libre o guiado
              </li>
              <li>
                <Icon name="check" size={16} /> Seguimiento de Coach
              </li>
            </ul>
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="button button--yellow"
            >
              <Icon name="whatsapp" size={18} /> Empezar ahora
            </a>
          </article>
        </div>
        <p className="price-disclaimer">
          * Valores vigentes. Consultá por promociones y medios de pago.
        </p>
      </section>

      <section className="experience" id="experiencia">
        <div className="section experience-grid">
          <div className="experience-reel">
            {vlogPlaying ? (
              <video
                ref={vlogRef}
                src={VLOG_VIDEO_SRC}
                poster={POSTER_SRC}
                controls
                playsInline
                preload="metadata"
                className="h-full w-full object-cover"
              />
            ) : (
              <>
                <img src={POSTER_SRC} alt="Comunidad FITFORGE entrenando" />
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
              <div>
                <span>01</span>
                <p>
                  <strong>COMUNIDAD REAL</strong>Un ambiente donde todos suman.
                </p>
              </div>
              <div>
                <span>02</span>
                <p>
                  <strong>ENERGÍA QUE CONTAGIA</strong>Música, actitud y motivación.
                </p>
              </div>
              <div>
                <span>03</span>
                <p>
                  <strong>RESULTADOS VISIBLES</strong>Constancia y guía para avanzar.
                </p>
              </div>
            </div>
            <a
              className="instagram-link"
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="instagram" /> Seguinos en <b>@fit.forge25</b>{' '}
              <Icon name="arrow" size={18} />
            </a>
          </div>
        </div>
      </section>

      <section className="section rules-section" id="reglamento">
        <SectionHeading eyebrow="Cuidamos nuestro espacio" center>
          REGLAMENTO DEL <em>GIMNASIO</em>
        </SectionHeading>
        <div className="rules-list">
          {rules.map((rule, index) => (
            <div className="rule" key={rule}>
              <span className={index % 2 ? 'light' : ''}>
                {String(index + 1).padStart(2, '0')}
              </span>
              <p>{rule}</p>
            </div>
          ))}
        </div>
        <p className="rules-note">EL RESPETO Y EL ORDEN TAMBIÉN SE ENTRENAN.</p>
      </section>

      <section className="location-section" id="ubicacion">
        <div className="map-bg">
          <div className="street street-1" />
          <div className="street street-2" />
          <div className="street street-3" />
          <div className="street street-4" />
          <span className="street-name name-1">SARGENTO CABRAL</span>
          <span className="street-name name-2">LOS AROMOS</span>
        </div>
        <div className="section location-content">
          <div>
            <SectionHeading eyebrow="Te esperamos">
              DÓNDE <em>ESTAMOS</em>
            </SectionHeading>
            <p className="address">
              Sargento Cabral y Los Aromos
              <br />
              <span>Esquina, Corrientes · CP 3196</span>
            </p>
            <div className="contact-links">
              <a href={whatsapp} target="_blank" rel="noreferrer">
                <Icon name="whatsapp" />
                <span>
                  <small>WHATSAPP</small>3777-695257
                </span>
              </a>
              <a href={instagramUrl} target="_blank" rel="noreferrer">
                <Icon name="instagram" />
                <span>
                  <small>INSTAGRAM</small>@fit.forge25
                </span>
              </a>
            </div>
            <a
              className="button button--yellow"
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="map" /> Cómo llegar
            </a>
          </div>
          <div className="map-pin">
            <div>
              <Icon name="barbell" size={31} />
            </div>
            <span>FITFORGE</span>
            <small>ESTÁS ACÁ</small>
          </div>
        </div>
      </section>

      <footer>
        <div className="footer-main">
          <div>
            <Logo />
            <p>
              FORJÁ TU MEJOR VERSIÓN.
              <br />
              TODOS LOS DÍAS.
            </p>
          </div>
          <div className="footer-nav">
            <b>EXPLORÁ</b>
            {navItems.slice(0, 4).map(([l, h]) => (
              <a key={h} href={h}>
                {l}
              </a>
            ))}
          </div>
          <div className="footer-nav">
            <b>CONTACTO</b>
            <a href={whatsapp} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            <a href={instagramUrl} target="_blank" rel="noreferrer">
              @fit.forge25
            </a>
            <a href="#ubicacion">Cómo llegar</a>
          </div>
          <div className="footer-cta">
            <b>¿LISTO PARA EMPEZAR?</b>
            <a
              className="button button--yellow"
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
            >
              Hablemos <Icon name="arrow" size={18} />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 FITFORGE. TODOS LOS DERECHOS RESERVADOS.</span>
          <span>ESQUINA · CORRIENTES · ARGENTINA</span>
        </div>
      </footer>

      <a
        className="floating-whatsapp"
        href={whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="Contactar por WhatsApp"
      >
        <Icon name="whatsapp" size={28} />
      </a>
    </main>
  )
}


 */