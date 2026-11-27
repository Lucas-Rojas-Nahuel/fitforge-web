import { useState } from 'react'
import { getWhatsAppUrl, NAV_ITEMS } from '../data/gymData'
import { Icon } from './Icon'
import { Logo } from './Logo'

/* Componente para renderizar la barra de navegación */
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const whatsappUrl = getWhatsAppUrl()

  return (
    <nav className="navbar">
      <div className="nav-inner">
        <Logo />
        <div className="nav-links">
          {NAV_ITEMS.map(({ label, href }) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </div>
        <a
          className="button button--yellow nav-cta rounded-sm"
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
        >
          Empezar hoy <Icon name="arrow" size={18} />
        </a>
        <button
          type="button"
          className="menu-button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Abrir menú"
          aria-expanded={menuOpen}
        >
          <Icon name={menuOpen ? 'x' : 'menu'} />
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          {NAV_ITEMS.map(({ label, href }) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <a
            className="button button--yellow"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            Empezar hoy
          </a>
        </div>
      )}
    </nav>
  )
}