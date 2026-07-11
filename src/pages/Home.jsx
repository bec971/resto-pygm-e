import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading.jsx'
import DishCard from '../components/DishCard.jsx'
import OpenStatusBadge from '../components/OpenStatusBadge.jsx'
import HowItWorks from '../components/HowItWorks.jsx'
import Testimonials from '../components/Testimonials.jsx'
import AboutSection from '../components/AboutSection.jsx'
import ReserveForm from '../components/ReserveForm.jsx'
import ContactSection from '../components/ContactSection.jsx'
import { ChevronRightIcon } from '../assets/icons/Icons.jsx'
import { useMenu } from '../lib/useMenu.js'

export default function Home() {
  const { t } = useTranslation()
  const { dishes, loading } = useMenu()

  const dishesOfDay = dishes.filter((d) => d.est_plat_du_jour)
  const preview = dishes.filter((d) => d.disponible).slice(0, 3)

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-b from-gold/20 via-ivory to-ivory">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-20 text-center sm:px-6">
          <span className="rounded-full border border-gold-dark/40 bg-white/60 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-terracotta">
            {t('common.tagline')}
          </span>
          <OpenStatusBadge />
          <h1 className="max-w-2xl font-serif text-4xl leading-tight text-espresso sm:text-5xl">
            {t('home.heroTitle')}
          </h1>
          <p className="max-w-xl text-espresso/70">{t('home.heroSubtitle')}</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/commander"
              className="rounded-full bg-gold px-6 py-3 text-sm font-semibold text-espresso transition-transform hover:scale-[1.02] hover:bg-gold-dark"
            >
              {t('home.orderNow')}
            </Link>
            <a
              href="#reserver"
              className="rounded-full border-2 border-espresso px-6 py-3 text-sm font-semibold text-espresso transition-colors hover:bg-espresso hover:text-gold"
            >
              {t('home.reserveTable')}
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionHeading title={t('home.howItWorksTitle')} />
        <div className="mt-10">
          <HowItWorks />
        </div>
      </section>

      <section id="plat-du-jour" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6">
        <SectionHeading title={t('dishOfDay.title')} subtitle={t('dishOfDay.subtitle')} />

        {loading && <p className="mt-10 text-center text-espresso/60">{t('common.loading')}</p>}

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {dishesOfDay.length ? (
            dishesOfDay.map((dish) => <DishCard key={dish.id} dish={dish} showQuickOrder />)
          ) : (
            <p className="col-span-full text-center text-espresso/60">{t('dishOfDay.empty')}</p>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionHeading title={t('home.menuPreviewTitle')} />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {preview.map((dish) => (
            <DishCard key={dish.id} dish={dish} />
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <Link
            to="/menu"
            className="inline-flex items-center gap-1 rounded-full border-2 border-espresso px-6 py-3 text-sm font-semibold text-espresso hover:bg-espresso hover:text-gold"
          >
            {t('common.seeMenu')} <ChevronRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section id="a-propos" className="scroll-mt-16 bg-espresso py-16 text-ivory">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading title={t('about.title')} dark align="left" />
          <div className="mt-10">
            <AboutSection />
          </div>
        </div>
      </section>

      <section id="reserver" className="scroll-mt-16 mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading title={t('reserve.title')} subtitle={t('reserve.subtitle')} />
        <div className="mt-10">
          <ReserveForm />
        </div>
      </section>

      <section id="contact" className="scroll-mt-16 mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading title={t('contact.title')} subtitle={t('contact.subtitle')} />
        <div className="mt-12">
          <ContactSection />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <SectionHeading title={t('home.testimonialsTitle')} />
        <div className="mt-10">
          <Testimonials />
        </div>
      </section>
    </div>
  )
}
