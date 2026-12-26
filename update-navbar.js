const fs = require('fs');
const filePath = 'components/Navbar.tsx';
const constFilePath = 'lib/const.ts';

// Read NAVBARMENU from const file
const constContent = fs.readFileSync(constFilePath, 'utf8');
const NAVBARMENU = JSON.parse(constContent.match(/export const NAVBARMENU = (\[.*?\]);/)[1]);

let content = fs.readFileSync(filePath, 'utf8');

// Add import for useTranslations
content = content.replace(
  "import LanguageToggle from './LanguageToggle'\n",
  "import { useTranslations } from '@/context/LocaleContext'\nimport LanguageToggle from './LanguageToggle'\n"
);

// Add hook at top of Navbar function - before activeSection
content = content.replace(
  '  const [section, setSection] = useState(\'\')\n\n  const activeSection',
  '  const [section, setSection] = useState(\'\')\n  const t = useTranslations()\n\n  const activeSection'
);

// Update menu items - add index to map
content = content.replace(
  '{NAVBARMENU.map(item => (',
  '{NAVBARMENU.map((item, index) => ('
);

// Update menu item labels
NAVBARMENU.forEach(item => {
  const lowerLabel = item.label.toLowerCase().replace(/\s+/g, '');
  // Using regex with line context for uniqueness
  const pattern = new RegExp(`    {item.label}`, 'g');
  content = content.replace(pattern, `    {t(\`navbar.${lowerLabel}\`)}`);
});

fs.writeFileSync(filePath, content);
console.log('Navbar.tsx updated successfully');
