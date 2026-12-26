export function getTranslations(locale: 'es' | 'en') {
  const translations = locale === 'es' ? require('@/locales/es.json') : require('@/locales/en.json')

  return (key: string) => {
    const keys = key.split('.')
    let value = translations

    for (const k of keys) {
      value = value?.[k]
    }

    return value
  }
}
