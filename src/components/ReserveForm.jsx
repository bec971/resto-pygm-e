import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { SendIcon } from '../assets/icons/Icons.jsx'
import { WHATSAPP_PRIMARY, buildWhatsAppLink, buildReservationMessage } from '../lib/whatsapp.js'

export default function ReserveForm() {
  const { t } = useTranslation()
  const [form, setForm] = useState({ name: '', date: '', time: '', guests: 2, notes: '' })

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const message = buildReservationMessage(t, form)
    window.open(buildWhatsAppLink(WHATSAPP_PRIMARY, message), '_blank', 'noreferrer')
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto flex w-full max-w-2xl flex-col gap-5">
      <label className="flex flex-col gap-1.5 text-sm font-medium text-espresso">
        {t('reserve.name')}
        <input
          required
          type="text"
          value={form.name}
          placeholder={t('reserve.namePlaceholder')}
          onChange={(e) => update('name', e.target.value)}
          className="rounded-xl border border-gold-dark/30 bg-white px-4 py-2.5 outline-none focus:border-terracotta"
        />
      </label>

      <div className="grid grid-cols-2 gap-4">
        <label className="flex flex-col gap-1.5 text-sm font-medium text-espresso">
          {t('reserve.date')}
          <input
            required
            type="date"
            value={form.date}
            onChange={(e) => update('date', e.target.value)}
            className="rounded-xl border border-gold-dark/30 bg-white px-4 py-2.5 outline-none focus:border-terracotta"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-medium text-espresso">
          {t('reserve.time')}
          <input
            required
            type="time"
            value={form.time}
            onChange={(e) => update('time', e.target.value)}
            className="rounded-xl border border-gold-dark/30 bg-white px-4 py-2.5 outline-none focus:border-terracotta"
          />
        </label>
      </div>

      <label className="flex flex-col gap-1.5 text-sm font-medium text-espresso">
        {t('reserve.guests')}
        <input
          required
          type="number"
          min={1}
          max={30}
          value={form.guests}
          onChange={(e) => update('guests', e.target.value)}
          className="rounded-xl border border-gold-dark/30 bg-white px-4 py-2.5 outline-none focus:border-terracotta"
        />
      </label>

      <label className="flex flex-col gap-1.5 text-sm font-medium text-espresso">
        {t('reserve.notes')}
        <textarea
          rows={3}
          value={form.notes}
          placeholder={t('reserve.notesPlaceholder')}
          onChange={(e) => update('notes', e.target.value)}
          className="resize-none rounded-xl border border-gold-dark/30 bg-white px-4 py-2.5 outline-none focus:border-terracotta"
        />
      </label>

      <button
        type="submit"
        className="mt-2 flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-ivory transition-transform hover:scale-[1.02]"
      >
        <SendIcon className="h-4 w-4" /> {t('reserve.submit')}
      </button>
    </form>
  )
}
