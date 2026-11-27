import { getWhatsAppUrl, PRICING_PLANS } from '../data/gymData'
import { Icon } from './Icon'
import { SectionHeading } from './SectionHeading'

/* Componente para renderizar los planes de precios */
export function Pricing() {
  return (
    <section className="section pricing-section" id="planes">
      <SectionHeading eyebrow="Simple. Claro. Sin vueltas." center>
        VALORES DE <em>CUOTAS</em>
      </SectionHeading>
      <p className="pricing-intro">
        Elegí el plan que se adapte a vos. Sin matrícula ni costos ocultos.
      </p>

      <div className="pricing-grid">
        {PRICING_PLANS.map((plan) => (
          <article
            key={plan.id}
            className={`price-card ${plan.featured ? 'price-card--featured' : ''}`}
          >
            {plan.badge && <div className="popular">{plan.badge}</div>}
            <div className="plan-icon">
              <Icon name={plan.icon} />
            </div>
            <p>{plan.tag}</p>
            <h3>{plan.title}</h3>
            <div className="price">
              <small>$</small>
              {plan.price}
            </div>
            <ul>
              {plan.features.map((feature) => (
                <li key={feature}>
                  <Icon name="check" size={16} /> {feature}
                </li>
              ))}
            </ul>
            <a
              href={getWhatsAppUrl(plan.whatsappMessage)}
              target="_blank"
              rel="noreferrer"
              className={`button ${plan.featured ? 'button--yellow' : 'button--outline'}`}
            >
              {plan.featured && <Icon name="whatsapp" size={18} />}
              {plan.ctaLabel}
              {!plan.featured && <Icon name="arrow" size={18} />}
            </a>
          </article>
        ))}
      </div>

      <p className="price-disclaimer">
        * Valores vigentes. Consultá por promociones y medios de pago.
      </p>
    </section>
  )
}