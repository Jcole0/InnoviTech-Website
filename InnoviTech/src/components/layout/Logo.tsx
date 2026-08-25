import { Link } from 'react-router-dom'

export function Logo() {
  return (
    <Link to="/" className="logo" aria-label="InoviTech home">
      <img
        src="/brand/Innovitech logo.png"
        alt="InoviTech"
        className="logo__img"
      />
    </Link>
  )
}
