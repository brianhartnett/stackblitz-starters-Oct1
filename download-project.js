const fs = require('fs');
const path = require('path');

console.log('Creating project structure for download...');

// List of important files and directories to include
const filesToCopy = [
  'package.json',
  'next.config.js',
  'tailwind.config.ts',
  'tsconfig.json',
  '.eslintrc.json',
  'postcss.config.js',
  'image-loader.js',
  'cleanup.js',
  'README.md',
  'app/',
  'components/',
  'lib/',
  'public/'
];

console.log('\n=== SLM Circulators Website - Project Files ===');
console.log('The following files and folders need to be downloaded:');
console.log('');

filesToCopy.forEach(file => {
  if (fs.existsSync(file)) {
    const stats = fs.statSync(file);
    if (stats.isDirectory()) {
      console.log(`📁 ${file} (directory)`);
    } else {
      console.log(`📄 ${file}`);
    }
  } else {
    console.log(`❌ ${file} (not found)`);
  }
});

console.log('');
console.log('=== Instructions ===');
console.log('1. Download each file/folder listed above by right-clicking in the file explorer');
console.log('2. Create a new folder on your computer called "slm-circulators-website"');
console.log('3. Place all downloaded files in that folder');
console.log('4. Upload to GitHub using the web interface or git commands');
console.log('');
console.log('=== Key Directories ===');
console.log('📁 app/ - Contains all pages and layouts');
console.log('📁 components/ - Contains reusable components');
console.log('📁 public/ - Contains images and static assets');
console.log('📁 lib/ - Contains utility functions');