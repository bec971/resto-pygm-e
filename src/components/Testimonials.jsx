/*
  Contenu d'exemple en attendant de vrais avis clients — à remplacer par le
  restaurant avant mise en ligne (voir README).
*/
import { useTranslation } from 'react-i18next'

export default function Testimonials() {
  const { t } = useTranslation()

  const testimonials = [1, 2, 3].map((n) => ({
    quote: t(`home.testimonial${n}`),
    author: t(`home.testimonial${n}Author`),
  }))

  return (
    <div className="grid gap-6 sm:grid-cols-3">
      {testimonials.map(({ quote, author }) => (
        <blockquote
          key={author}
          className="flex flex-col gap-3 rounded-2xl border border-gold-dark/20 bg-white p-6"
        >
          <p className="font-serif text-lg leading-snug text-espresso">“{quote}”</p>
          <footer className="text-sm font-semibold text-terracotta">{author}</footer>
        </blockquote>
      ))}
    </div>
  )
}
