import { GYM_RULES } from '../data/gymData'
import { SectionHeading } from './SectionHeading'

/* Componente para renderizar las reglas del gimnasio */
export function Rules() {
  return (
    <section className="section rules-section" id="reglamento">
      <SectionHeading eyebrow="Cuidamos nuestro espacio" center>
        REGLAMENTO DEL <em>GIMNASIO</em>
      </SectionHeading>
      <div className="rules-list">
        {GYM_RULES.map((rule, index) => (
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
  )
}