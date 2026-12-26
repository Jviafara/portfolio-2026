const fs = require('fs');
const filePath = 'components/Habilidades.tsx';
let content = fs.readFileSync(filePath, 'utf8');

// Add translation import
content = content.replace(
  "import { SwiperSlide } from 'swiper/react'",
  "import { SwiperSlide } from 'swiper/react'\nimport { getTranslations } from '@/lib/translations'"
);

// Add translation function
content = content.replace(
  "const Habilidades = () => {",
  "const Habilidades = () => {\n  const t = getTranslations(!pathname.startsWith('/en') ? 'es' : 'en')"
);

// Replace text
content = content.replace(
  'HABILIDADES',
  "t('habilidades.habilidades')"
);
content = content.replace(
  'Tecnologías que uso',
  "t('habilidades.tecnologiasQueUso')"
);

fs.writeFileSync(filePath, content);
console.log('Habilidades updated with translations');
