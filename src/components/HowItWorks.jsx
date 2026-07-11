import { useTranslation } from 'react-i18next'
import { CartIcon, WhatsAppIcon, LocationIcon } from '../assets/icons/Icons.jsx'

export default function HowItWorks() {
  const { t } = useTranslation()

  const steps = [
    { icon: CartIcon, title: t('home.step1Title'), text: t('home.step1Text') },
    { icon: WhatsAppIcon, title: t('home.step2Title'), text: t('home.step2Text') },
    { icon: LocationIcon, title: t('home.step3Title'), text: t('home.step3Text') },
  ]

  return (
    <div className="grid gap-8 sm:grid-cols-3">
      {steps.map(({ icon: Icon, title, text }, index) => (
        <div key={title} className="flex flex-col items-center gap-3 text-center">
          <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gold/20 text-terracotta">
            <Icon className="h-7 w-7" />
            <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-espresso text-xs font-bold text-gold">
              {index + 1}
            </span>
          </div>
          <p className="font-serif text-lg text-espresso">{title}</p>
          <p className="max-w-[220px] text-sm text-espresso/70">{text}</p>
        </div>
      ))}
    </div>
  )
}
