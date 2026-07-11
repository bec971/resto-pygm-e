import { useTranslation } from 'react-i18next'
import SectionHeading from '../components/SectionHeading.jsx'
import DishCard from '../components/DishCard.jsx'
import { useMenu } from '../lib/useMenu.js'
import { getLang, categoryName } from '../lib/localize.js'

export default function Menu() {
  const { t, i18n } = useTranslation()
  const lang = getLang(i18n)
  const { categories, dishes, loading } = useMenu()

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <SectionHeading title={t('menu.title')} subtitle={t('menu.subtitle')} />

      {loading && <p className="mt-10 text-center text-espresso/60">{t('common.loading')}</p>}

      <div className="mt-12 flex flex-col gap-16">
        {categories.map((category) => {
          const categoryDishes = dishes.filter((d) => d.category_id === category.id)
          if (!categoryDishes.length) return null

          return (
            <section key={category.id}>
              <h3 className="mb-6 border-b border-gold-dark/30 pb-2 font-serif text-2xl text-terracotta">
                {categoryName(category, lang)}
              </h3>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {categoryDishes.map((dish) => (
                  <DishCard key={dish.id} dish={dish} showQuickOrder />
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
