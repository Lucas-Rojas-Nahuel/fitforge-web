import { SCHEDULE_ROWS } from "../data/gymData";
import { Icon } from "./Icon";
import { SectionHeading } from "./SectionHeading";

/* Componente para renderizar los horarios de entrenamiento */
export function Schedule() {
  return (
    <section className="schedule-section" id="horarios">
      <div className="section schedule-layout">
        <div>
          <SectionHeading eyebrow="Abrimos todos los días">
            HORARIOS DE <em>ENTRENAMIENTO</em>
          </SectionHeading>
          <p className="section-copy">
            Organizá tu rutina como más te convenga. Somos uno de los gimnasios
            con mayor amplitud horaria de la ciudad.
          </p>
          <div className="sunday-badge">
            <Icon name="calendar" />
            <span>
              <small>También entrenamos</small>ABIERTO LOS DOMINGOS
            </span>
          </div>
        </div>

        <div className="schedule-card">
          {SCHEDULE_ROWS.map((row) => (
            <div className="schedule-row" key={row.index}>
              <div>
                <span>{row.index}</span>
                <strong>{row.days}</strong>
              </div>
              <div className="times">
                {row.slots.map((slot) => (
                  <b
                    key={slot.time}
                    className={slot.highlight ? "highlight-time" : undefined}
                  >
                    {slot.time}
                  </b>
                ))}
              </div>
              <div className="schedule-badge">
                {"badge" in row && row.badge && <small>{row.badge}</small>}
              </div>
            </div>
          ))}
          <div className="schedule-note">
            <Icon name="clock" size={17} /> Los horarios pueden variar en días
            feriados.
          </div>
        </div>
      </div>
    </section>
  );
}
