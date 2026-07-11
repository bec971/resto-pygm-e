import { useTranslation } from 'react-i18next'
import { useOpenStatus } from '../lib/useOpenStatus.js'

export default function OpenStatusBadge() {
  const { t } = useTranslation()
  const isOpen = useOpenStatus()

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold tracking-wide ${
        isOpen
          ? 'border-forest/40 bg-forest/10 text-forest'
          : 'border-terracotta/40 bg-terracotta/10 text-terracotta'
      }`}
    >
      <span className={`h-2 w-2 rounded-full ${isOpen ? 'bg-forest' : 'bg-terracotta'}`} />
      {isOpen ? t('home.openNow') : t('home.closedReopensAt')}
    </span>
  )
}
