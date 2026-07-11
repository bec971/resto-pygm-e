import { useTranslation } from 'react-i18next'
import { LeafCategoryIcon, BowlCategoryIcon, StarBadgeIcon, LocationIcon, ClockIcon } from '../assets/icons/Icons.jsx'

export default function AboutSection() {
  const { t } = useTranslation()

  const values = [
    { icon: StarBadgeIcon, title: t('about.value1Title'), text: t('about.value1Text') },
    { icon: LeafCategoryIcon, title: t('about.value2Title'), text: t('about.value2Text') },
    { icon: BowlCategoryIcon, title: t('about.value3Title'), text: t('about.value3Text') },
  ]

  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
      <div className="flex flex-col gap-4 text-ivory/80">
        <p>{t('about.p1')}</p>
        <p>{t('about.p2')}</p>
        <p>{t('about.p3')}</p>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {values.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex flex-col gap-2 rounded-2xl border border-ivory/10 bg-ivory/5 p-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold/15 text-gold">
                <Icon className="h-5 w-5" />
              </span>
              <p className="font-serif text-base text-gold">{title}</p>
              <p className="text-xs text-ivory/60">{text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-4 rounded-2xl bg-ivory/5 p-6">
        <div className="flex items-center gap-3">
          <LocationIcon className="h-5 w-5 shrink-0 text-gold" />
          <div>
            <p className="font-semibold text-gold">{t('home.locationTitle')}</p>
            <p className="text-sm text-ivory/70">{t('home.locationText')}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <ClockIcon className="h-5 w-5 shrink-0 text-gold" />
          <div>
            <p className="font-semibold text-gold">{t('contact.hours')}</p>
            <p className="text-sm text-ivory/70">{t('contact.hoursText')}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
