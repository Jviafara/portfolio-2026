const fs = require('fs');
const filePath = 'components/Navbar.tsx';
let content = fs.readFileSync(filePath, 'utf8');

// Add translation logic after useState
content = content.replace(
  "const [section, setSection] = useState('')",
  "const [section, setSection] = useState('')\n  const t = getTranslations(!pathname.startsWith('/en') ? 'es' : 'en')"
);

// Replace hardcoded labels with t()
const replacements = [
  { old: '{item.label}', new: "{t(`navbar.${item.label.toLowerCase()}`)}" },
];

replacements.forEach(({old, new: newText}) => {
  // Use a simple string replacement with context
  const regex = new RegExp(old.replace(/([.*+?^${}()|[\]\\])/g, '\\$1'), 'g');
  content = content.replace(regex, newText);
});

fs.writeFileSync(filePath, content);
console.log('Navbar updated with translations');
