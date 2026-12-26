const fs = require('fs');
const filePath = 'components/Proyectos.tsx';
let content = fs.readFileSync(filePath, 'utf8');

// Add translation import
content = content.replace(
  "import { FaArrowRightLong } from 'react-icons/fa6'",
  "import { FaArrowRightLong } from 'react-icons/fa6'\nimport { getTranslations } from '@/lib/translations'"
);

// Add translation function
content = content.replace(
  "const Proyectos = () => {",
  "const Proyectos = () => {\n  const t = getTranslations(!pathname.startsWith('/en') ? 'es' : 'en')"
);

// Replace text
content = content.replace(
  'Proyectos destacados',
  "t('proyectos.proyectosDestacados')"
);
content = content.replace(
  'Ver todos los Proyectos',
  "t('proyectos.verTodosLosProyectos')"
);

fs.writeFileSync(filePath, content);
console.log('Proyectos updated with translations');
