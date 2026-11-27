/* Props para el encabezado de sección */
interface SectionHeadingProps {
  eyebrow: string
  children: React.ReactNode
  center?: boolean
}

/* Componente para renderizar el encabezado de sección */
export function SectionHeading({
  eyebrow,
  children,
  center = false,
}: SectionHeadingProps) {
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