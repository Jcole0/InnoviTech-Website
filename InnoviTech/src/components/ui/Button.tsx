import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost'

type BaseProps = {
  children: ReactNode
  variant?: Variant
  className?: string
}

type ButtonProps = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: never
  }

type LinkButtonProps = BaseProps & {
  to: string
  external?: boolean
}

export function Button(props: ButtonProps | LinkButtonProps) {
  const {
    children,
    variant = 'primary',
    className = '',
    ...rest
  } = props
  const classes = `btn btn--${variant} ${className}`.trim()

  if ('to' in props && props.to) {
    const { to, external } = props
    if (external) {
      return (
        <a href={to} className={classes} target="_blank" rel="noreferrer">
          {children}
        </a>
      )
    }
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    )
  }

  const buttonRest = rest as Omit<ButtonProps, 'children' | 'variant' | 'className'>
  return (
    <button type="button" className={classes} {...buttonRest}>
      {children}
    </button>
  )
}
