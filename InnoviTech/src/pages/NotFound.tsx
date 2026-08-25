import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <section className="notfound">
      <div className="container notfound__inner">
        <div className="notfound__code">404</div>
        <h1 className="notfound__title">Page not found</h1>
        <p className="notfound__desc">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="notfound__actions">
          <Link to="/" className="btn btn--primary">Go Home</Link>
          <Link to="/contact" className="btn btn--ghost">Contact Us</Link>
        </div>
      </div>
    </section>
  )
}
