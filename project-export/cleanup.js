const fs = require('fs');
const path = require('path');

// Directories to remove
const dirsToRemove = ['.next', 'out'];

// Remove directories
dirsToRemove.forEach(dir => {
  if (fs.existsSync(dir)) {
    fs.rmSync(dir, { recursive: true, force: true });
    console.log(`Removed ${dir} directory`);
  }
});

console.log('Cleanup completed successfully');