const fs = require('fs');
const filePath = 'components/Experiencia.tsx';
let content = fs.readFileSync(filePath, 'utf8');

// Add translation import
content = content.replace(
  "import Tag from './Tag'",
  "import Tag from './Tag'\nimport { getTranslations } from '@/lib/translations'"
);

// Add translation function
content = content.replace(
  "const Experiencia = () => {",
  "const Experiencia = () => {\n  const t = getTranslations(!pathname.startsWith('/en') ? 'es' : 'en')"
);

// Replace text
content = content.replace(
  'Experiencia Laboral',
  "t('experiencia.experienciaLaboral')"
);
content = content.replace(
  'Mi trayectoria profesional',
  "t('experiencia.miTrayectoriaProfesional')"
);
content = content.replace(
  'Practicante de Desarrollo de Software',
  "t('experiencia.pragmaTitle')"
);
content = content.replace(
  'Pragma S.A.',
  "t('experiencia.pragmaEmpresa')"
);

fs.writeFileSync(filePath, content);
console.log('Experiencia updated with translations');
