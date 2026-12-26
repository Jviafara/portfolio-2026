export const NAVBARMENU = [
  { label: 'Inicio', href: 'inicio' },
  { label: 'sobremi', href: 'sobre-mi' },
  { label: 'Habilidades', href: 'habilidades' },
  { label: 'Experiencia', href: 'experiencia' },
  { label: 'Proyectos', href: 'proyectos' },
  { label: 'Contacto', href: 'contacto' },
]

export const SECTIONS = ['inicio', 'sobre-mi', 'habilidades', 'experiencia', 'proyectos', 'contacto']

export const SAMPLECODE_ES = `const developer = {
  name: 'Jesús Viafara',
  role: 'Desarrollador de Software',
  skills: ['React', 'TypeScript', 'Node.js'],
  building: 'Soluciones digitales'
};

function createImpact() {
  return 'Código que genera impacto 🚀';
}`
export const SAMPLECODE_EN = `const developer = {
  name: 'Jesús Viafara',
  role: 'Software Developer',
  skills: ['React', 'TypeScript', 'Node.js'],
  building: 'Digital Solutions'
};

function createImpact() {
  return 'Code to reshape the future🚀';
}`

export const TECNOLOGIAS = [
  {
    name: 'AngularJS',
    icon: '/skills/angular.png',
    level: 70,
  },
  {
    name: 'React',
    icon: '/skills/react.png',
    level: 90,
  },
  {
    name: 'Next.js',
    icon: '/skills/next.png',
    level: 85,
  },
  {
    name: 'Node.js',
    icon: '/skills/node.png',
    level: 70,
  },
  {
    name: 'Express',
    icon: '/skills/express.png',
    level: 70,
  },
  {
    name: 'TypeScript',
    icon: '/skills/typescript.png',
    level: 90,
  },
  {
    name: 'JavaScript',
    icon: '/skills/javascript.png',
    level: 90,
  },
  {
    name: 'HTML',
    icon: '/skills/html.png',
    level: 100,
  },
  {
    name: 'CSS',
    icon: '/skills/css.png',
    level: 100,
  },
  {
    name: 'Tailwind CSS',
    icon: '/skills/tailwind.png',
    level: 90,
  },
  {
    name: 'MongoDB',
    icon: '/skills/mongo.png',
    level: 80,
  },
  {
    name: 'MySQL',
    icon: '/skills/mysql.png',
    level: 50,
  },
  {
    name: 'Git',
    icon: '/skills/Git.png',
    level: 90,
  },
]

export interface Proyecto {
  name: string
  description: string
  tecnologias: string[]
  image: string
  gitLink: string
  url: string
}

export const PROYECTOS_ES: Proyecto[] = [
  {
    name: 'Rubik Store',
    description:
      'Tienda web demo originalmente desarrollada con el stack MERN y posteriormente migrada a Next.js implementando el servicio de autenticación BetterAuth.',
    tecnologias: ['Next.js', 'TypeScript', 'Tailwind CSS', 'MongoDB', 'BetterAuth'],
    image: '/projects/RubikStore.png',
    gitLink: 'https://github.com/Jviafara/rubick-store-nextjs',
    url: 'https://rubick-store-nextjs.vercel.app/',
  },
  {
    name: 'MovieNest',
    description:
      'Biblioteca de series y películas originalmente desarrollada con el stack MERN y posteriormente migrada a Next.js implementando el servicio de autenticación BetterAuth.',
    tecnologias: ['Next.js', 'TypeScript', 'Tailwind CSS', 'MongoDB', 'BetterAuth'],
    image: '/projects/MovieNest.png',
    gitLink: 'https://github.com/Jviafara/movie-nest-nextjs',
    url: 'https://movie-nest-nextjs.vercel.app/',
  },
  {
    name: 'Job Tracker',
    description:
      'Aplicación web diseñada para organizar y gestionar la búsqueda de empleo de forma sencilla y visual. Incluye un tablero estilo Kanban para el seguimiento de postulaciones en distintas etapas mediante una interfaz Drag and Drop.',
    tecnologias: ['Next.js', 'TypeScript', 'Tailwind CSS', 'MongoDB', 'Better Auth', 'shadcn/ui', 'dnd-kit'],
    image: '/projects/job-application-tracker.jpg',
    gitLink: 'https://github.com/Jviafara/job-application-tracker',
    url: 'https://job-application-tracker-pi-weld.vercel.app/',
  },
  {
    name: 'Weather App',
    description:
      'Aplicación web de una sola página (SPA) basada en React para consultar las condiciones meteorológicas actuales y el pronóstico del tiempo de cualquier ciudad del mundo utilizando la API de OpenWeatherMap.',
    tecnologias: ['React', 'JavaScript', 'Tailwind CSS'],
    image: '/projects/WeatherApp.png',
    gitLink: 'https://github.com/Jviafara/weatherApp',
    url: 'https://weatherappjv.netlify.app/',
  },
]

export const PROYECTOS_EN: Proyecto[] = [
  {
    name: 'Rubik Store',
    description:
      'Demo storefront originally built with the MERN stack and later migrated to Next.js with BetterAuth authentication.',
    tecnologias: ['Next.js', 'TypeScript', 'Tailwind CSS', 'MongoDB', 'BetterAuth'],
    image: '/projects/RubikStore.png',
    gitLink: 'https://github.com/Jviafara/rubick-store-nextjs',
    url: 'https://rubick-store-nextjs.vercel.app/',
  },
  {
    name: 'MovieNest',
    description:
      'TV shows and movies library originally built with the MERN stack and later migrated to Next.js with BetterAuth authentication.',
    tecnologias: ['Next.js', 'TypeScript', 'Tailwind CSS', 'MongoDB', 'BetterAuth'],
    image: '/projects/MovieNest.png',
    gitLink: 'https://github.com/Jviafara/movie-nest-nextjs',
    url: 'https://movie-nest-nextjs.vercel.app/',
  },
  {
    name: 'Job Tracker',
    description:
      'Web application designed to organize and manage your job search simply and visually. It features a Kanban-style board for tracking applications across stages with a Drag and Drop interface.',
    tecnologias: ['Next.js', 'TypeScript', 'Tailwind CSS', 'MongoDB', 'Better Auth', 'shadcn/ui', 'dnd-kit'],
    image: '/projects/job-application-tracker.jpg',
    gitLink: 'https://github.com/Jviafara/job-application-tracker',
    url: 'https://job-application-tracker-pi-weld.vercel.app/',
  },
  {
    name: 'Weather App',
    description:
      'React-based single-page application (SPA) for checking current weather conditions and forecasts for any city in the world using the OpenWeatherMap API.',
    tecnologias: ['React', 'JavaScript', 'Tailwind CSS'],
    image: '/projects/WeatherApp.png',
    gitLink: 'https://github.com/Jviafara/weatherApp',
    url: 'https://weatherappjv.netlify.app/',
  },
]
