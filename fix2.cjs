const fs = require('fs');
const path = require('path');

const filesToProcess = [
  'App.tsx',
  'index.html',
  ...fs.readdirSync('components').map(f => path.join('components', f))
].filter(f => f.endsWith('.tsx') || f.endsWith('.html'));

filesToProcess.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  
  // Replace all remaining navy classes
  content = content.replace(/bg-navy-950/g, 'bg-stone-100');
  content = content.replace(/bg-navy-900/g, 'bg-stone-50');
  content = content.replace(/bg-navy-800/g, 'bg-stone-200');
  content = content.replace(/bg-navy-700/g, 'bg-stone-300');
  
  content = content.replace(/text-navy-950/g, 'text-stone-900');
  content = content.replace(/text-navy-900/g, 'text-stone-900');
  content = content.replace(/text-navy-800/g, 'text-stone-800');
  content = content.replace(/text-navy-700/g, 'text-stone-700');
  
  content = content.replace(/border-navy-950/g, 'border-stone-900');
  content = content.replace(/border-navy-900/g, 'border-stone-900');
  content = content.replace(/border-navy-800/g, 'border-stone-800');
  content = content.replace(/border-navy-700/g, 'border-stone-700');
  
  content = content.replace(/hover:bg-navy-950/g, 'hover:bg-stone-100');
  content = content.replace(/hover:bg-navy-900/g, 'hover:bg-stone-200');
  content = content.replace(/hover:bg-navy-800/g, 'hover:bg-stone-300');
  
  content = content.replace(/hover:text-navy-950/g, 'hover:text-stone-900');
  content = content.replace(/hover:text-navy-900/g, 'hover:text-stone-900');
  content = content.replace(/hover:text-navy-800/g, 'hover:text-stone-800');
  content = content.replace(/hover:text-navy-700/g, 'hover:text-stone-700');
  
  // Fix some weird artifacts from previous replacements
  content = content.replace(/bg-stone-50 text-stone-900 px-2 py-1/g, 'bg-red-600 text-white px-2 py-1'); // tags
  content = content.replace(/bg-stone-50 text-stone-900 text-\[10px\]/g, 'bg-red-600 text-white text-[10px]'); // blog tags
  content = content.replace(/bg-stone-50 text-stone-900 flex items-center justify-center/g, 'bg-red-600 text-white flex items-center justify-center'); // blog numbers
  content = content.replace(/hover:bg-stone-50 hover:text-stone-900/g, 'hover:bg-red-600 hover:text-white'); // buttons
  content = content.replace(/hover:bg-stone-200 hover:text-stone-900/g, 'hover:bg-red-600 hover:text-white'); // buttons
  
  // Fix specific things in Menu.tsx
  content = content.replace(/bg-stone-50 shadow-2xl clip-cut/g, 'bg-stone-200 shadow-2xl clip-cut'); // image placeholder bg
  
  fs.writeFileSync(file, content);
});

console.log('Done fixing remaining navy classes');
