export function getLang(i18n) {
  return i18n.language?.startsWith('en') ? 'en' : 'fr'
}

export function localized(obj, field, lang) {
  return obj[`${field}_${lang}`] ?? obj[`${field}_fr`] ?? ''
}

export function dishName(dish, lang) {
  return localized(dish, 'name', lang)
}

export function dishDescription(dish, lang) {
  return localized(dish, 'description', lang)
}

export function categoryName(category, lang) {
  return localized(category, 'name', lang)
}
