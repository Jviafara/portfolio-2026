'use client'

import { createContext, useContext, useEffect, useState, ReactNode } from 'react'

type Language = 'es' | 'en'

interface LocaleContextType {
  locale: Language
  setLocale: (locale: Language) => void
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined)

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Language>('es')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Try to get locale from URL path first
    const pathLocale = window.location.pathname.startsWith('/en') ? 'en' : 'es'
    setLocaleState(pathLocale)

    // Try to get locale from localStorage
    const storedLocale = localStorage.getItem('locale') as Language
    if (storedLocale && (storedLocale === 'es' || storedLocale === 'en')) {
      setLocaleState(storedLocale)
    }
  }, [])

  const setLocale = (newLocale: Language) => {
    setLocaleState(newLocale)
    localStorage.setItem('locale', newLocale)

    // Update URL path without triggering new navigation
    if (window.location.pathname.startsWith('/en')) {
      window.history.replaceState({}, '', `/${newLocale}`)
    } else {
      window.history.replaceState({}, '', `/en/${newLocale === 'en' ? 'page' : ''}`)
    }
  }

  if (!mounted) {
    return <>{children}</>
  }

  return <LocaleContext.Provider value={{ locale, setLocale }}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  const context = useContext(LocaleContext)
  if (context === undefined) {
    throw new Error('useLocale must be used within a LocaleProvider')
  }
  return context
}

export function useTranslations() {
  const { locale } = useLocale()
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
