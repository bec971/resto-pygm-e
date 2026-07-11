export default function SectionHeading({ title, subtitle, align = 'center', dark = false }) {
  const alignment = align === 'center' ? 'text-center items-center' : 'text-left items-start'
  const titleColor = dark ? 'text-gold' : 'text-espresso'
  const subtitleColor = dark ? 'text-ivory/70' : 'text-espresso/70'

  return (
    <div className={`flex flex-col gap-3 ${alignment}`}>
      <div className="flex items-center gap-3">
        <span className="h-px w-8 bg-gold-dark" />
        <h2 className={`font-serif text-3xl sm:text-4xl ${titleColor}`}>{title}</h2>
        <span className="h-px w-8 bg-gold-dark" />
      </div>
      {subtitle && <p className={`max-w-xl ${subtitleColor}`}>{subtitle}</p>}
    </div>
  )
}
