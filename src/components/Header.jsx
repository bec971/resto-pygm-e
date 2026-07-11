import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import LanguageSwitcher from './LanguageSwitcher.jsx'
import { useCart } from '../context/CartContext.jsx'
import { CartIcon, MenuIcon, CloseIcon } from '../assets/icons/Icons.jsx'
import logoHorizontal from '../assets/icons/logo-horizontal.svg'
import logoMark from '../assets/icons/logo-mark.svg'

const navItems = [
  { to: '/', key: 'home' },
  { to: '/menu', key: 'menu' },
  { to: '/#plat-du-jour', key: 'dishOfDay', anchor: true },
  { to: '/#reserver', key: 'reserve', anchor: true },
  { to: '/commander', key: 'order' },
  { to: '/#a-propos', key: 'about', anchor: true },
  { to: '/#contact', key: 'contact', anchor: true },
]

export default function Header() {
  const { t } = useTranslation()
  const { count } = useCart()
  const [open, setOpen] = useState(false)

  const linkClass = ({ isActive }) =>
    `text-sm font-medium tracking-wide transition-colors ${
      isActive ? 'text-terracotta' : 'text-espresso/80 hover:text-terracotta'
    }`
  const anchorClass = 'text-sm font-medium tracking-wide text-espresso/80 transition-colors hover:text-terracotta'

  return (
    <header className="sticky top-0 z-40 border-b border-gold-dark/20 bg-ivory/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <NavLink to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <img src={logoMark} alt={t('common.restaurantName')} className="h-10 w-10 sm:hidden" />
          <img
            src={logoHorizontal}
            alt={t('common.restaurantName')}
            className="hidden h-12 w-auto sm:block"
          />
        </NavLink>

        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) =>
            item.anchor ? (
              <Link key={item.to} to={item.to} className={anchorClass}>
                {t(`nav.${item.key}`)}
              </Link>
            ) : (
              <NavLink key={item.to} to={item.to} className={linkClass} end={item.to === '/'}>
                {t(`nav.${item.key}`)}
              </NavLink>
            )
          )}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher className="hidden sm:flex" />
          <NavLink
            to="/commander"
            className="relative rounded-full bg-espresso p-2 text-gold transition-transform hover:scale-105"
            aria-label={t('nav.order')}
          >
            <CartIcon className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-terracotta text-[10px] font-bold text-ivory">
                {count}
              </span>
            )}
          </NavLink>
          <button
            type="button"
            className="rounded-md p-2 text-espresso lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={t('nav.menu')}
            aria-expanded={open}
          >
            {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-gold-dark/20 bg-ivory px-4 py-3 lg:hidden">
          {navItems.map((item) =>
            item.anchor ? (
              <Link key={item.to} to={item.to} className={anchorClass} onClick={() => setOpen(false)}>
                <span className="block py-2">{t(`nav.${item.key}`)}</span>
              </Link>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={linkClass}
                onClick={() => setOpen(false)}
              >
                <span className="block py-2">{t(`nav.${item.key}`)}</span>
              </NavLink>
            )
          )}
          <LanguageSwitcher className="pt-2" />
        </nav>
      )}
    </header>
  )
}
