import { getWhatsAppUrl, MEDIA_ASSETS } from "../data/gymData";
import { Icon } from "./Icon";
import { SectionHeading } from "./SectionHeading";

/* Componente para renderizar las modalidades de entrenamiento */
export function Modalities() {
  return (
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
          <p className="font-bold">
            Acceso completo a zona de musculación, pesos libres y máquinas
            guiadas a tu propio ritmo.
          </p>
          <a
            href={getWhatsAppUrl(
              "Hola FITFORGE, quiero consultar por Entrenamiento Libre.",
            )}
            target="_blank"
            rel="noreferrer"
          >
            Quiero entrenar <Icon name="arrow" size={18} />
          </a>
        </article>

        <article className="modality-card modality-card--image">
          <img src={MEDIA_ASSETS.poster} alt="" />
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
            <p className="font-bold">
              Planificación personalizada, seguimiento técnico y acompañamiento
              constante para alcanzar tus objetivos.
            </p>
            <a
              href={getWhatsAppUrl(
                "Hola FITFORGE, quiero consultar por Entrenamiento Guiado con Coach.",
              )}
              target="_blank"
              rel="noreferrer"
            >
              Hablar con un coach <Icon name="arrow" size={18} />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
