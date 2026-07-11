import { useTranslation } from 'react-i18next'
import { GlobeIcon } from '../assets/icons/Icons.jsx'

const LANGS = [
  { code: 'fr', label: 'FR' },
  { code: 'en', label: 'EN' },
]

export default function LanguageSwitcher({ className = '' }) {
  const { i18n } = useTranslation()
  const current = i18n.language?.startsWith('en') ? 'en' : 'fr'

  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      <GlobeIcon className="h-4 w-4 text-espresso/70" />
      {LANGS.map(({ code, label }) => (
        <button
          key={code}
          type="button"
          onClick={() => i18n.changeLanguage(code)}
          aria-pressed={current === code}
          className={`rounded-full px-2 py-0.5 text-xs font-semibold tracking-wide transition-colors ${
            current === code
              ? 'bg-espresso text-gold'
              : 'text-espresso/60 hover:text-espresso'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
