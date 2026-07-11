export const WHATSAPP_PRIMARY = '237659502036'
export const WHATSAPP_SECONDARY = '237697420936'

export function buildWhatsAppLink(number, message) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

export function buildReservationMessage(t, { name, date, time, guests, notes }) {
  const lines = [
    t('reserve.messageIntro'),
    '',
    `${t('reserve.messageName')}: ${name}`,
    `${t('reserve.messageDate')}: ${date}`,
    `${t('reserve.messageTime')}: ${time}`,
    `${t('reserve.messageGuests')}: ${guests}`,
  ]
  if (notes) lines.push(`${t('reserve.messageNotes')}: ${notes}`)
  return lines.join('\n')
}

export function buildOrderMessage(t, items, getDishName) {
  const total = items.reduce((sum, item) => sum + item.dish.prix * item.quantity, 0)
  const lines = [
    t('order.messageIntro'),
    '',
    ...items.map(
      (item) => `${item.quantity}x ${getDishName(item.dish)} — ${item.dish.prix * item.quantity} ${t('common.currency')}`
    ),
    '',
    `${t('order.messageTotal')}: ${total} ${t('common.currency')}`,
  ]
  return lines.join('\n')
}
