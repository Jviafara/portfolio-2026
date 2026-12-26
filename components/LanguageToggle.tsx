'use client'

import { usePathname, useRouter } from 'next/navigation'

export default function LanguageToggle() {
  const pathname = usePathname()
  const router = useRouter()

  const isSpanish = !pathname.startsWith('/en')

  const handleClick = (es: boolean) => {
    if (es && pathname.startsWith('/en')) {
      router.replace('/')
    } else if (!es && !pathname.startsWith('/en')) {
      router.replace('/en')
    }
  }

  return (
    <div className='flex items-center space-x-2 ml-4'>
      <button
        onClick={() => handleClick(true)}
        className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
          isSpanish ? 'bg-primary text-white' : 'bg-transparent text-muted hover:bg-muted/50'
        }`}
      >
        ES
      </button>
      <button
        onClick={() => handleClick(false)}
        className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
          !isSpanish ? 'bg-primary text-white' : 'bg-transparent text-muted hover:bg-muted/50'
        }`}
      >
        EN
      </button>
    </div>
  )
}
