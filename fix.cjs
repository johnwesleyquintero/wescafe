const fs = require('fs');
const path = require('path');

const filesToProcess = [
  'App.tsx',
  'index.html',
  ...fs.readdirSync('components').map(f => path.join('components', f))
].filter(f => f.endsWith('.tsx') || f.endsWith('.html'));

filesToProcess.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  
  content = content.replace(/bg-red-600 text-stone-900/g, 'bg-red-600 text-white');
  content = content.replace(/selection:bg-white selection:text-stone-900/g, 'selection:bg-red-600 selection:text-white');
  content = content.replace(/bg-gray-200 transform/g, 'bg-red-800 transform');
  content = content.replace(/bg-stone-200\/50 backdrop-blur-sm text-stone-900/g, 'bg-stone-200/50 backdrop-blur-sm text-stone-900');
  
  fs.writeFileSync(file, content);
});

console.log('Done fixing colors');
