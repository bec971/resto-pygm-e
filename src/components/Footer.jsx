import { NavLink, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import LanguageSwitcher from './LanguageSwitcher.jsx'
import { WhatsAppIcon, LocationIcon } from '../assets/icons/Icons.jsx'
import { WHATSAPP_PRIMARY, WHATSAPP_SECONDARY, buildWhatsAppLink } from '../lib/whatsapp.js'
import logoMark from '../assets/icons/logo-mark.svg'

export default function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-gold-dark/20 bg-espresso text-ivory">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
        <div>
          <img src={logoMark} alt={t('common.restaurantName')} className="h-14 w-14" />
          <p className="mt-3 font-serif text-lg">{t('common.restaurantName')}</p>
          <p className="mt-1 text-sm text-ivory/70">{t('common.tagline')}</p>
        </div>

        <div>
          <h3 className="font-serif text-base text-gold">{t('footer.quickLinks')}</h3>
          <nav className="mt-3 flex flex-col gap-2 text-sm text-ivory/80">
            <NavLink to="/menu" className="hover:text-gold">{t('nav.menu')}</NavLink>
            <Link to="/#reserver" className="hover:text-gold">{t('nav.reserve')}</Link>
            <NavLink to="/commander" className="hover:text-gold">{t('nav.order')}</NavLink>
            <Link to="/#a-propos" className="hover:text-gold">{t('nav.about')}</Link>
            <Link to="/#contact" className="hover:text-gold">{t('nav.contact')}</Link>
          </nav>
        </div>

        <div>
          <h3 className="font-serif text-base text-gold">{t('footer.contact')}</h3>
          <div className="mt-3 flex flex-col gap-2 text-sm text-ivory/80">
            <a
              className="flex items-center gap-2 hover:text-gold"
              href={buildWhatsAppLink(WHATSAPP_PRIMARY, t('common.orderOnWhatsApp'))}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon className="h-4 w-4" /> +{WHATSAPP_PRIMARY}
            </a>
            <a
              className="flex items-center gap-2 hover:text-gold"
              href={buildWhatsAppLink(WHATSAPP_SECONDARY, t('common.orderOnWhatsApp'))}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon className="h-4 w-4" /> +{WHATSAPP_SECONDARY}
            </a>
            <p className="flex items-center gap-2">
              <LocationIcon className="h-4 w-4" /> {t('contact.addressText')}
            </p>
          </div>
          <LanguageSwitcher className="mt-4 text-ivory [&_button]:text-ivory/70" />
        </div>
      </div>

      <div className="border-t border-ivory/10 px-4 py-4 text-center text-xs text-ivory/60 sm:px-6">
        {t('footer.legalText', { year })}
      </div>
    </footer>
  )
}
