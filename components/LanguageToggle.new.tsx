'use client'

import { useLocale } from '@/context/LocaleContext'
import { usePathname, useRouter } from 'next/navigation'
import { useSearchParams } from 'next/navigation'

export default function LanguageToggle() {
  const { locale, setLocale } = useLocale()
  const pathname = usePathname()
  const router = useRouter()
  const searchParams = useSearchParams()

  const handleClick = (newLocale: 'es' | 'en') => {
    if (newLocale === locale) return

    // Update locale state
    setLocale(newLocale)

    // Update URL path
    const newUrl = new URL(window.location.href)
    newUrl.pathname = `/${newLocale}`

    // Preserve search params
    const params = new URLSearchParams(searchParams.toString())
    params.forEach((value, key) => {
      newUrl.searchParams.set(key, value)
    })

    router.replace(newUrl.pathname + newUrl.searchParams.toString())
  }

  return (
    <div className="flex items-center space-x-2 ml-4">
      <button
        onClick={() => handleClick('es')}
        className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
          locale === 'es'
            ? 'bg-primary text-white'
            : 'bg-transparent text-muted hover:bg-muted/50'
        }`}
      >
        ES
      </button>
      <button
        onClick={() => handleClick('en')}
        className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
          locale === 'en'
            ? 'bg-primary text-white'
            : 'bg-transparent text-muted hover:bg-muted/50'
        }`}
      >
        EN
      </button>
    </div>
  )
}
