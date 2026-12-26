import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const links = [
  { label: 'WORK', href: '#work' },
  { label: 'SERVICES', href: '#services' },
  { label: 'ABOUT', href: '#about' },
  { label: 'CONTACT', href: '#contact' },
]

export default function SiteNavigation() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header page-container">
      <a className="wordmark" href="#top" aria-label="Solvian home" onClick={closeMenu}>
        <span className="wordmark__symbol" aria-hidden="true">S</span>
        <span>SOLVIAN</span>
      </a>

      <nav id="mobile-navigation" className={`site-nav${menuOpen ? ' site-nav--open' : ''}`} aria-label="Main navigation">
        <div className="site-nav__links">
          {links.map(({ label, href }, index) => (
            <a className="site-nav__link" href={href} key={label} onClick={closeMenu}>
              <span className="site-nav__index">0{index + 1}</span>
              {label}
            </a>
          ))}
        </div>
        <a className="button button--primary site-nav__cta" href="#contact" onClick={closeMenu}>
          <span>START A PROJECT</span>
          <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
        </a>
      </nav>

      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
    </header>
  )
}

