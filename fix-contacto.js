const fs = require('fs');
const filePath = 'components/Contacto.tsx';
let content = fs.readFileSync(filePath, 'utf8');

// Add translation import
content = content.replace(
  "import { IoIosSend } from 'react-icons/io'",
  "import { IoIosSend } from 'react-icons/io'\nimport { getTranslations } from '@/lib/translations'"
);

// Add translation function
content = content.replace(
  "const Contacto = () => {",
  "const Contacto = () => {\n  const t = getTranslations(!pathname.startsWith('/en') ? 'es' : 'en')"
);

// Replace text
content = content.replace(
  'Contacto',
  "t('contacto.contacto')"
);
content = content.replace(
  '¿Tienes una idea en ment o quieres colaborar? ¡Me encantaria saber de ti!',
  "t('contacto.mensaje1')"
);
content = content.replace(
  'Nombre',
  "t('contacto.nombre')"
);
content = content.replace(
  'Email Address',
  "t('contacto.emailAddress')"
);
content = content.replace(
  'Asunto',
  "t('contacto.asunto')"
);
content = content.replace(
  'Escribe tu mensaje...',
  "t('contacto.mensaje2')"
);
content = content.replace(
  'Enviar mensaje',
  "t('contacto.enviarMensaje')"
);

fs.writeFileSync(filePath, content);
console.log('Contacto updated with translations');
