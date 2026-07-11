import { useTranslation } from 'react-i18next'
import {
  LeafCategoryIcon,
  SkewerCategoryIcon,
  BowlCategoryIcon,
  CupCategoryIcon,
  PlusIcon,
  CheckIcon,
  StarBadgeIcon,
  WhatsAppIcon,
} from '../assets/icons/Icons.jsx'
import { getLang, dishName, dishDescription } from '../lib/localize.js'
import { useCart } from '../context/CartContext.jsx'
import { useState } from 'react'
import { WHATSAPP_PRIMARY, buildWhatsAppLink } from '../lib/whatsapp.js'

const CATEGORY_ICONS = {
  sauces: LeafCategoryIcon,
  viandes: SkewerCategoryIcon,
  fufu: BowlCategoryIcon,
  boissons: CupCategoryIcon,
}

export default function DishCard({ dish, showAddButton = true, showQuickOrder = false }) {
  const { t, i18n } = useTranslation()
  const lang = getLang(i18n)
  const { addDish } = useCart()
  const [justAdded, setJustAdded] = useState(false)
  const CategoryIcon = CATEGORY_ICONS[dish.category_id] ?? LeafCategoryIcon

  function handleAdd() {
    addDish(dish)
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 1500)
  }

  const quickOrderMessage = `${t('order.messageIntro')}\n\n1x ${dishName(dish, lang)} — ${dish.prix} ${t(
    'common.currency'
  )}`

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-gold-dark/20 bg-white shadow-sm transition-shadow hover:shadow-md">
      <div className="relative flex h-40 items-center justify-center bg-gradient-to-br from-gold/25 to-terracotta/10">
        {dish.image_url ? (
          <img
            src={dish.image_url}
            alt={dishName(dish, lang)}
            className="h-full w-full object-cover"
          />
        ) : (
          <CategoryIcon className="h-12 w-12 text-terracotta/60" />
        )}
        {dish.est_plat_du_jour && (
          <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-espresso px-2.5 py-1 text-[11px] font-semibold text-gold">
            <StarBadgeIcon className="h-3 w-3" /> {t('dishOfDay.title')}
          </span>
        )}
        {!dish.disponible && (
          <span className="absolute right-3 top-3 rounded-full bg-espresso/80 px-2.5 py-1 text-[11px] font-semibold text-ivory">
            {t('menu.unavailable')}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-serif text-lg leading-snug text-espresso">{dishName(dish, lang)}</h3>
        <p className="flex-1 text-sm text-espresso/70">{dishDescription(dish, lang)}</p>
        <div className="mt-2 flex items-center justify-between gap-2">
          <span className="font-semibold text-terracotta">
            {dish.prix} {t('common.currency')}
          </span>
          {dish.disponible && (
            <div className="flex items-center gap-2">
              {showQuickOrder && (
                <a
                  href={buildWhatsAppLink(WHATSAPP_PRIMARY, quickOrderMessage)}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={t('common.orderOnWhatsApp')}
                  title={t('common.orderOnWhatsApp')}
                  className="flex items-center justify-center rounded-full border border-forest/40 p-2 text-forest transition-colors hover:bg-forest hover:text-ivory"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                </a>
              )}
              {showAddButton && (
                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex items-center gap-1.5 rounded-full bg-gold px-3 py-1.5 text-sm font-semibold text-espresso transition-colors hover:bg-gold-dark"
                >
                  {justAdded ? (
                    <>
                      <CheckIcon className="h-4 w-4" /> {t('common.added')}
                    </>
                  ) : (
                    <>
                      <PlusIcon className="h-4 w-4" /> {t('common.addToOrder')}
                    </>
                  )}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  )
}
