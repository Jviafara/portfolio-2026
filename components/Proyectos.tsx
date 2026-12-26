'use client'
import { PROYECTOS_EN, PROYECTOS_ES } from '@/lib/const'
import * as motion from 'motion/react-client'
import Link from 'next/link'
import { FaArrowRightLong } from 'react-icons/fa6'
import { getTranslations } from '@/lib/translations'
import ProjectCard from './ProjectCard'
import { usePathname } from 'next/navigation'

const Proyectos = () => {
  const pathname = usePathname()
  const t = getTranslations(!pathname.startsWith('/en') ? 'es' : 'en')
  const proyectos = !pathname.startsWith('/en') ? PROYECTOS_ES : PROYECTOS_EN
  return (
    <motion.div
      id='proyectos'
      initial={{ opacity: 0, x: 100 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-200px' }}
      transition={{ duration: 0.5 }}
      className='w-full flex flex-col space-y-4'
    >
      <section className='w-full flex items-center justify-between '>
        <h1 className='uppercase text-primary text-lg'>{t('proyectos.proyectosDestacados')}</h1>
        <Link
          href={pathname.startsWith('/en') ? 'en/projects' : 'es/proyectos'}
          className='flex flex-col md:flex-row items-center md:gap-4 w-fit text-primary text-nowrap'
        >
          {t('proyectos.verTodosLosProyectos')} <FaArrowRightLong />
        </Link>
      </section>
      <section className='w-full grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
        {proyectos.slice(0, 3).map((project, index) => (
          <div
            key={index}
            className='h-full'
          >
            <ProjectCard project={project} />
          </div>
        ))}
      </section>
    </motion.div>
  )
}

export default Proyectos
