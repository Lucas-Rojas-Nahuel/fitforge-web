import { getWhatsAppUrl, GYM_LINKS, NAV_ITEMS } from "../data/gymData";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
 

/* Componente para renderizar el pie de página */
export function Footer() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <>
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
            {NAV_ITEMS.slice(0, 4).map(({ label, href }) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </div>
          <div className="footer-nav">
            <b>CONTACTO</b>
            <a href={whatsappUrl} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            <a href={GYM_LINKS.instagram} target="_blank" rel="noreferrer">
              @fit.forge25
            </a>
            <a href="#ubicacion">Cómo llegar</a>
          </div>
          <div className="footer-cta">
            <b>¿LISTO PARA EMPEZAR?</b>
            <a
              className="button button--yellow"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              Hablemos <Icon name="arrow" size={18} />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          {/*   <span>© 2026 FITFORGE. TODOS LOS DERECHOS RESERVADOS.</span>
            <span>ESQUINA · CORRIENTES · ARGENTINA</span> */}
          <span>© 2026 FITFORGE · PROPUESTA WEB</span>
          <span>
            DISEÑO Y DESARROLLO POR LUCAS ROJAS{" "}
            <a
              href="https://github.com/Lucas-Rojas-Nahuel"
              target="_blank"
              className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
                GitHub
            </a>
          </span>
        </div>
      </footer>

      <a
        className="floating-whatsapp"
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Contactar por WhatsApp"
      >
        <Icon name="whatsapp" size={28} />
      </a>
    </>
  );
}
