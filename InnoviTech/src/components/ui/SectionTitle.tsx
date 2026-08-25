type SectionTitleProps = {
  overline?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
}

export function SectionTitle({
  overline,
  title,
  subtitle,
  align = 'center',
}: SectionTitleProps) {
  return (
    <div className={`section-title section-title--${align}`}>
      {overline && <span className="section-title__overline">{overline}</span>}
      <h2 className="section-title__heading">{title}</h2>
      {subtitle && <p className="section-title__subtitle">{subtitle}</p>}
    </div>
  )
}
