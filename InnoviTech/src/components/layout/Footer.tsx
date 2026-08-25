import { Link } from 'react-router-dom'
import { navLinks, site, socialLinks } from '../../data/content'
import { Logo } from './Logo'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo />
          <p className="footer__tagline">{site.tagline}</p>
          <p className="footer__desc">
            Building digital solutions for businesses across Africa and
            worldwide.
          </p>
        </div>

        <div>
          <h3 className="footer__heading">Quick links</h3>
          <ul className="footer__list">
            {navLinks.map(({ to, label }) => (
              <li key={to}>
                <Link to={to}>{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="footer__heading">Contact</h3>
          <ul className="footer__list footer__contact">
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>{site.address}</li>
          </ul>
        </div>

        <div>
          <h3 className="footer__heading">Follow us</h3>
          <ul className="footer__social">
            {socialLinks.map(({ label, href }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© {year} {site.name}. All rights reserved.</p>
        <p className="footer__phase">Web &middot; Mobile &middot; 3D &middot; Billboard &middot; Design</p>
      </div>
    </footer>
  )
}
