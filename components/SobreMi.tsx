'use client'
import Image from 'next/image'
import Link from 'next/link'
import { FaGraduationCap } from 'react-icons/fa6'
import { FiDownload } from 'react-icons/fi'
import { IoMailUnreadOutline } from 'react-icons/io5'
import { SiGooglemaps } from 'react-icons/si'
import { motion } from 'motion/react'
import { usePathname } from 'next/navigation'
import { getTranslations } from '@/lib/translations'

const SobreMi = () => {
  const pathname = usePathname()
  const t = getTranslations(!pathname.startsWith('/en') ? 'es' : 'en')
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-200px' }}
      transition={{ duration: 0.5 }}
      className='w-full'
    >
      <div
        className='w-full flex flex-col md:flex-row gap-8 justify-between border-b-2 pb-8 border-muted/10 '
        id='sobre-mi'
      >
        <section className='w-full md:w-1/2  flex flex-col space-y-3'>
          <h4 className='text-primary-hover text-lg font-heading'>{t('sobreMi.sobreMi')}</h4>
          <h1 className='text-primary-foreground font-bold text-4xl text-nowrap'>{t('sobreMi.unPocoSobreMi')}</h1>
          <p className='text-muted'>{t('sobreMi.bio')}</p>
          <p className='text-muted flex gap-2'>
            <span className='text-primary-foreground flex items-center gap-2'>
              <SiGooglemaps size={24} /> {t('sobreMi.ubicacion')}:
            </span>
            Valledupar, Colombia
          </p>
          <p className='text-muted flex gap-2'>
            <span className='text-primary-foreground flex items-center gap-2'>
              <IoMailUnreadOutline size={24} /> Email:
            </span>
            jealvito@gmail.com
          </p>
          <p className='text-muted flex gap-2'>
            <span className='text-primary-foreground flex items-center gap-2'>
              <FaGraduationCap size={24} /> {t('sobreMi.educacion')}:
            </span>
            {t('sobreMi.ingenieria')}
          </p>
          <div className='w-fit text-primary-foreground'>
            <Link
              href='/Jesús_Viafara_CV_ES.pdf'
              download={true}
              className='border border-primary px-4 lg:px-8 py-4 rounded-xl gap-2 flex justify-between items-center cursor-pointer text-primary-hover'
            >
              {t('navbar.descargarCv')} CV <FiDownload />
            </Link>
          </div>
        </section>
        <section className='w-full grow flex items-center justify-center'>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className='relative w-125 h-125 md:w-full md:h-full'
          >
            <Image
              src={'/set-up.jpg'}
              alt='Set-Up'
              fill
              sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vwc'
              loading='eager'
              className='rounded-4xl object-cover object-center'
            />
          </motion.div>
        </section>
      </div>
    </motion.div>
  )
}

export default SobreMi
