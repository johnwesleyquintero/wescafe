const fs = require('fs');
const path = require('path');

const filesToProcess = [
  'App.tsx',
  'index.html',
  ...fs.readdirSync('components').map(f => path.join('components', f))
].filter(f => f.endsWith('.tsx') || f.endsWith('.html'));

const replacements = [
  // First, handle the primary buttons (were white bg with dark text)
  { from: /bg-white text-navy-900/g, to: 'bg-red-600 text-white' },
  { from: /hover:bg-gray-100/g, to: 'hover:bg-red-700' },
  { from: /hover:bg-gray-200/g, to: 'hover:bg-red-700' },
  
  // Backgrounds
  { from: /bg-navy-950/g, to: 'bg-stone-100' },
  { from: /bg-navy-800/g, to: 'bg-stone-200' },
  { from: /bg-navy-700/g, to: 'bg-stone-300' },
  { from: /bg-paper/g, to: 'bg-stone-100' },
  
  // Gradients
  { from: /from-navy-900/g, to: 'from-stone-50' },
  { from: /via-navy-900/g, to: 'via-stone-50' },
  { from: /to-navy-900/g, to: 'to-stone-50' },
  { from: /from-navy-950/g, to: 'from-stone-100' },
  { from: /via-navy-950/g, to: 'via-stone-100' },
  { from: /to-navy-950/g, to: 'to-stone-100' },
  { from: /from-navy-800/g, to: 'from-stone-200' },
  { from: /via-navy-800/g, to: 'via-stone-200' },
  { from: /to-navy-800/g, to: 'to-stone-200' },

  // Borders
  { from: /border-navy-900/g, to: 'border-stone-900' },
  { from: /border-white/g, to: 'border-stone-900' },
  
  // Text colors
  { from: /text-navy-900/g, to: 'text-stone-900' },
  // Be careful with text-white: we want to change it to text-stone-900 EXCEPT if it's inside a red button.
  // Since we already changed the red buttons to `text-white`, we can temporarily change `text-white` to `text-stone-900`, 
  // but wait, that would overwrite the red buttons too!
  // Let's use a placeholder for the red button text.
];

filesToProcess.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  
  // 1. Protect red button text
  content = content.replace(/bg-red-600 text-white/g, 'bg-red-600 TEXT_WHITE_PLACEHOLDER');
  
  // 2. Apply all other replacements
  replacements.forEach(r => {
    content = content.replace(r.from, r.to);
  });
  
  // 3. Replace remaining text-white with text-stone-900
  content = content.replace(/text-white/g, 'text-stone-900');
  
  // 4. Restore red button text
  content = content.replace(/TEXT_WHITE_PLACEHOLDER/g, 'text-white');
  
  // 5. Fix some specific contrast issues
  content = content.replace(/text-gray-300/g, 'text-stone-600');
  content = content.replace(/text-gray-400/g, 'text-stone-500');
  content = content.replace(/text-gray-200/g, 'text-stone-700');
  content = content.replace(/bg-white\/10/g, 'bg-stone-900/10');
  content = content.replace(/bg-white\/5/g, 'bg-stone-900/5');
  content = content.replace(/bg-white\/20/g, 'bg-stone-900/20');
  content = content.replace(/bg-white\/50/g, 'bg-stone-900/50');
  
  // Fix index.html body background
  if (file === 'index.html') {
    content = content.replace(/background-color: #001f3f;/g, 'background-color: #f5f5f0;');
    content = content.replace(/color: white;/g, 'color: #1c1917;');
  }

  fs.writeFileSync(file, content);
});

console.log('Done replacing colors');
