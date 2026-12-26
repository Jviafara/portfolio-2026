const fs = require('fs');
const filePath = 'components/Footer.tsx';
let content = fs.readFileSync(filePath, 'utf8');

// Add translation import
content = content.replace(
  "import { FaGithub, FaLinkedin, FaRegCopyright } from 'react-icons/fa6'",
  "import { FaGithub, FaLinkedin, FaRegCopyright } from 'react-icons/fa6'\nimport { getTranslations } from '@/lib/translations'"
);

// Add translation function
content = content.replace(
  "const router = useRouter()",
  "const router = useRouter()\n  const t = getTranslations(!pathname.startsWith('/en') ? 'es' : 'en')"
);

// Replace hardcoded text
content = content.replace(
  "Codigo que genera <span>Impacto</span> 🚀.",
  "t('footer.codigoQueGeneraImpacto')"
);
content = content.replace(
  "NAVEGACION",
  "t('footer.navegacion')"
);
content = content.replace(
  "Socials",
  "t('footer.socials')"
);
content = content.replace(
  "GitHub",
  "t('github')"
);
content = content.replace(
  "LinkedIn",
  "t('linkedin')"
);
content = content.replace(
  "2026 Jesús Viafara. Todos los derechos reservados.",
  "t('footer.copyright')"
);

fs.writeFileSync(filePath, content);
console.log('Footer updated with translations');
