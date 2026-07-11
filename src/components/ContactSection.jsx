import { useTranslation } from 'react-i18next'
import { WhatsAppIcon, LocationIcon, ClockIcon } from '../assets/icons/Icons.jsx'
import { WHATSAPP_PRIMARY, WHATSAPP_SECONDARY, buildWhatsAppLink } from '../lib/whatsapp.js'

const MAP_EMBED_SRC =
  'https://www.openstreetmap.org/export/embed.html?bbox=13.66%2C4.56%2C13.72%2C4.60&layer=mapnik&marker=4.58%2C13.69'

export default function ContactSection() {
  const { t } = useTranslation()

  return (
    <div className="grid gap-10 md:grid-cols-2">
      <div className="flex flex-col gap-6">
        <div className="flex items-start gap-3">
          <LocationIcon className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" />
          <div>
            <p className="font-serif text-lg text-espresso">{t('contact.address')}</p>
            <p className="text-espresso/70">{t('contact.addressText')}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" />
          <div>
            <p className="font-serif text-lg text-espresso">{t('contact.hours')}</p>
            <p className="text-espresso/70">{t('contact.hoursText')}</p>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <a
            href={buildWhatsAppLink(WHATSAPP_PRIMARY, t('common.orderOnWhatsApp'))}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 rounded-xl border border-forest/30 bg-white p-4 transition-colors hover:bg-forest/5"
          >
            <WhatsAppIcon className="h-5 w-5 text-forest" />
            <div>
              <p className="text-sm font-semibold text-espresso">{t('contact.whatsappPrimary')}</p>
              <p className="text-sm text-espresso/70">+{WHATSAPP_PRIMARY}</p>
            </div>
          </a>
          <a
            href={buildWhatsAppLink(WHATSAPP_SECONDARY, t('common.orderOnWhatsApp'))}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 rounded-xl border border-forest/30 bg-white p-4 transition-colors hover:bg-forest/5"
          >
            <WhatsAppIcon className="h-5 w-5 text-forest" />
            <div>
              <p className="text-sm font-semibold text-espresso">{t('contact.whatsappSecondary')}</p>
              <p className="text-sm text-espresso/70">+{WHATSAPP_SECONDARY}</p>
            </div>
          </a>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gold-dark/20">
        <iframe
          title={t('contact.mapTitle')}
          src={MAP_EMBED_SRC}
          className="h-full min-h-[320px] w-full"
          loading="lazy"
        />
      </div>
    </div>
  )
}
