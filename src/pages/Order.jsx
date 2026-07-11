import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading.jsx'
import { useCart } from '../context/CartContext.jsx'
import { MinusIcon, PlusIcon, SendIcon, CartIcon } from '../assets/icons/Icons.jsx'
import { getLang, dishName } from '../lib/localize.js'
import { WHATSAPP_PRIMARY, buildWhatsAppLink, buildOrderMessage } from '../lib/whatsapp.js'

export default function Order() {
  const { t, i18n } = useTranslation()
  const lang = getLang(i18n)
  const { items, setQuantity, total } = useCart()

  function handleSubmit() {
    const message = buildOrderMessage(t, items, (dish) => dishName(dish, lang))
    window.open(buildWhatsAppLink(WHATSAPP_PRIMARY, message), '_blank', 'noreferrer')
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <SectionHeading title={t('order.title')} subtitle={t('order.subtitle')} />

      <div className="mt-10">
        {items.length === 0 ? (
          <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-gold-dark/40 py-16 text-center">
            <CartIcon className="h-10 w-10 text-gold-dark" />
            <p className="text-espresso/70">{t('order.empty')}</p>
            <Link
              to="/menu"
              className="rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-espresso hover:bg-gold-dark"
            >
              {t('common.seeMenu')}
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {items.map(({ dish, quantity }) => (
              <div
                key={dish.id}
                className="flex items-center justify-between gap-4 rounded-xl border border-gold-dark/20 bg-white p-4"
              >
                <div>
                  <p className="font-serif text-lg text-espresso">{dishName(dish, lang)}</p>
                  <p className="text-sm text-terracotta">
                    {dish.prix} {t('common.currency')}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setQuantity(dish.id, quantity - 1)}
                    className="rounded-full border border-espresso/30 p-1.5 text-espresso hover:bg-espresso hover:text-gold"
                    aria-label="-"
                  >
                    <MinusIcon className="h-4 w-4" />
                  </button>
                  <span className="w-6 text-center font-semibold">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(dish.id, quantity + 1)}
                    className="rounded-full border border-espresso/30 p-1.5 text-espresso hover:bg-espresso hover:text-gold"
                    aria-label="+"
                  >
                    <PlusIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}

            <div className="mt-4 flex items-center justify-between border-t border-gold-dark/30 pt-4">
              <span className="font-serif text-xl text-espresso">{t('order.total')}</span>
              <span className="font-serif text-xl text-terracotta">
                {total} {t('common.currency')}
              </span>
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              className="mt-2 flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-ivory transition-transform hover:scale-[1.02]"
            >
              <SendIcon className="h-4 w-4" /> {t('order.submit')}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
