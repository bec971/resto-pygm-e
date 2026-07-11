import { WhatsAppIcon } from '../assets/icons/Icons.jsx'

export default function WhatsAppButton({ href, children, variant = 'primary', className = '' }) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform hover:scale-[1.02]'
  const variants = {
    primary: 'bg-gold text-espresso hover:bg-gold-dark',
    secondary: 'border-2 border-espresso text-espresso bg-transparent hover:bg-espresso hover:text-gold',
    dark: 'bg-espresso text-gold hover:bg-espresso/90',
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`${base} ${variants[variant]} ${className}`}
    >
      <WhatsAppIcon className="h-4 w-4" />
      {children}
    </a>
  )
}
