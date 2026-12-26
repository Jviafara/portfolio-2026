'use client'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { PROYECTOS_EN, PROYECTOS_ES } from '@/lib/const'
import ProjectCard from '@/components/ProjectCard'
import { usePathname } from 'next/navigation'

const Projects = () => {
  const pathname = usePathname()
  const proyectos = !pathname.startsWith('/en') ? PROYECTOS_ES : PROYECTOS_EN
  return (
    <div className='max-w-screen min-h-screen overflow-hidden flex flex-col items-center justify-between'>
      <Navbar />
      <main className='w-full max-w-[90%] md:max-w-[85%] xl:max-w-[70%] overflow-visible flex flex-col items-start my-30 space-y-8'>
        <h1 className='text-xl text-primary text-nowrap'>Todos mis Proyectos Personales</h1>
        <section className='w-full  grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
          {proyectos.map((project, index) => (
            <ProjectCard
              key={index}
              project={project}
            />
          ))}
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default Projects
