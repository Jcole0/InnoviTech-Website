import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { navLinks } from '../../data/content'
import { Button } from '../ui/Button'
import { Logo } from './Logo'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="header">
      <div className="container header__inner">
        <Logo />

        <button
          type="button"
          className="header__toggle"
          aria-expanded={menuOpen}
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`header__nav ${menuOpen ? 'header__nav--open' : ''}`}>
          <ul className="header__links">
            {navLinks.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="header__actions">
            <Button to="/office/login" variant="ghost" className="header__office-btn">
              Virtual Office
            </Button>
            <Button to="/contact" className="header__cta">
              Start a Project
            </Button>
          </div>
        </nav>
      </div>
    </header>
  )
}
