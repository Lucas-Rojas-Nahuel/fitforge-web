import { getWhatsAppUrl, GYM_LINKS } from '../data/gymData'
import { Icon } from './Icon'
import { SectionHeading } from './SectionHeading'

/* Componente para renderizar la ubicación del gimnasio */
export function Location() {
  return (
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
            <a href={getWhatsAppUrl()} target="_blank" rel="noreferrer">
              <Icon name="whatsapp" />
              <span>
                <small>WHATSAPP</small>3777-695257
              </span>
            </a>
            <a href={GYM_LINKS.instagram} target="_blank" rel="noreferrer">
              <Icon name="instagram" />
              <span>
                <small>INSTAGRAM</small>@fit.forge25
              </span>
            </a>
          </div>
          <a
            className="button button--yellow"
            href={GYM_LINKS.maps}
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
  )
}