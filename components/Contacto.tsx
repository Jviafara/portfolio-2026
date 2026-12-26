'use client'

import * as motion from 'motion/react-client'
import { IoIosSend } from 'react-icons/io'
import { getTranslations } from '@/lib/translations'
import { usePathname } from 'next/navigation'

const Contacto = () => {
  const pathname = usePathname()
  const t = getTranslations(!pathname.startsWith('/en') ? 'es' : 'en')
  return (
    <motion.div
      id='contacto'
      initial={{ opacity: 0, x: 100 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-200px' }}
      transition={{ duration: 0.5 }}
      className='flex flex-col space-y-4 justify-center items-center w-full h-full'
    >
      <p className='text-lg text-primary uppercase'>{t('contacto.contacto')}</p>
      <p className='text-muted'>{t('contacto.mensaje1')}</p>
      <div className='flex justify-center items-center w-full'>
        <form
          action='https://getform.io/f/986d3bba-f0d0-44f6-a1a2-6c31b80fab9c'
          method='post'
          className='flex flex-col items-end space-y-4 w-full '
        >
          <section className='flex flex-col md:flex-row gap-4 w-full'>
            <input
              type='text'
              name='name'
              required
              placeholder={t('contacto.nombre')}
              className='w-full p-2 bg-transparent border-2 rounded-md border-black focus:outline-none placeholder-gray-500'
            />
            <input
              type='email'
              name='Email'
              required
              placeholder={t('contacto.emailAddress')}
              className='w-full p-2 bg-transparent border-2 rounded-md border-black focus:outline-none placeholder-gray-500'
            />
            <input
              type='text'
              name='asunto'
              required
              placeholder={t('contacto.asunto')}
              className='w-full p-2 bg-transparent border-2 rounded-md border-black focus:outline-none placeholder-gray-500'
            />
          </section>

          <textarea
            name='message'
            required
            rows={5}
            placeholder={t('contacto.mensaje2')}
            className='w-full p-2 bg-transparent border-2 rounded-md border-black focus:outline-none placeholder-gray-500'
          />
          <button
            type='submit'
            className='btn-outline-primary hover:btn-primary w-fit  hover:bg-primary-hover cursor-pointer flex items-center justify-center gap-2 text-nowrap'
          >
            {t('contacto.enviarMensaje')} <IoIosSend size={24} />
          </button>
        </form>
      </div>
    </motion.div>
  )
}

export default Contacto
