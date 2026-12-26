const fs = require('fs');
const filePath = 'components/Introduction.tsx';
let content = fs.readFileSync(filePath, 'utf8');

// Add translation import
content = content.replace(
  "import { IoMailUnreadOutline } from 'react-icons/io5'",
  "import { IoMailUnreadOutline } from 'react-icons/io5'\nimport { getTranslations } from '@/lib/translations'"
);

// Replace text
content = content.replace(
  'Hola! Soy',
  "t('inicio.holaSoy')"
);
content = content.replace(
  'Jesús Viafara',
  "t('inicio.jesusViafara')"
);
content = content.replace(
  'Desarrollador de Software',
  "t('inicio.desarrolladorDeSoftware')"
);
content = content.replace(
  'Construyo aplicaciones web modernas, rápidas y escalables con tecnologías de vanguardia. Apasionado por resolver problemas y crear experiencias increíbles!',
  "t('inicio.descripcion')"
);
content = content.replace(
  'Ver mis Proyectos',
  "t('inicio.verMisProyectos')"
);
content = content.replace(
  'Contactarme',
  "t('inicio.contactarme')"
);

fs.writeFileSync(filePath, content);
console.log('Introduction updated with translations');
