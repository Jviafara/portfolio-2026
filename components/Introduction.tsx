'use client'
import Link from 'next/link'
import { BsWhatsapp } from 'react-icons/bs'
import { FaArrowRightLong, FaGithub, FaLinkedin } from 'react-icons/fa6'
import { IoMailUnreadOutline } from 'react-icons/io5'
import { getTranslations } from '@/lib/translations'
import { usePathname } from 'next/navigation'

const Introduction = () => {
  const pathname = usePathname()
  const t = getTranslations(!pathname.startsWith('/en') ? 'es' : 'en')
  return (
    <section className='w-full lg:w-1/2 flex flex-col space-y-12'>
      <div className='space-y-2'>
        <p className='text-primary-hover text-lg font-heading'>{t('inicio.holaSoy')}</p>
        <h1 className='text-3xl md:text-4xl xl:text-5xl font-bold text-foreground'>{t('inicio.jesusViafara')}</h1>
        <h2 className='w-fit text-2xl md:text-3xl xl:text-4xl font-semibold bg-linear-to-r from-accent to-primary bg-clip-text text-transparent font-heading'>
          {t('inicio.desarrolladorDeSoftware')}
        </h2>
        <p className='text-muted'>{t('inicio.descripcion')}</p>
      </div>
      <div className='flex flex-col space-y-4 w-full xs:w-1/2 sm:space-y-0 sm:space-x-4 sm:flex-row text-nowrap'>
        <button className='bg-primary rounded-xl group hover:bg-primary-hover cursor-pointer'>
          <a
            href='#proyectos'
            className='flex justify-between items-center space-x-2 w-full h-fit py-4 px-6 text-nowrap '
          >
            <p>{t('inicio.verMisProyectos')}</p>
            <FaArrowRightLong
              size={24}
              className='group-hover:rotate-90 transition-all duration-500 ease-out'
            />
          </a>
        </button>
        <button className='bg-transparent border border-primary rounded-xl group hover:bg-primary-hover cursor-pointer'>
          <a
            href='#contacto'
            className='flex items-center justify-between space-x-2 w-full h-fit py-4 px-6 '
          >
            <p>{t('inicio.contactarme')}</p>
            <IoMailUnreadOutline size={24} />
          </a>
        </button>
      </div>
      <div className='flex justify-center md:justify-start space-x-8'>
        <Link
          href={'https://github.com/Jviafara'}
          target='_blank'
        >
          <FaGithub
            size={28}
            className='text-muted'
          />
        </Link>
        <Link
          href={'https://www.linkedin.com/in/jesusviafara/'}
          target='_blank'
        >
          <FaLinkedin
            size={28}
            className='text-muted'
          />
        </Link>
        <Link
          href={'https://web.whatsapp.com/send?phone=573016288717'}
          target='_blank'
        >
          <BsWhatsapp
            size={28}
            className='text-muted'
          />
        </Link>
      </div>
    </section>
  )
}

export default Introduction
