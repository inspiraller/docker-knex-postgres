import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// Get current directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

function fixDir(dir) {
  for (const file of fs.readdirSync(dir)) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      fixDir(fullPath);
    } else if (file.endsWith('.js')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      // Add .js to relative imports that don't already have .js
      content = content.replace(/(from\s+['"](\.\/|\.{2}\/)[^'"]+?)(?<!\.js)(['"])/g, '$1.js$3');
      fs.writeFileSync(fullPath, content, 'utf8');
    }
  }
}

fixDir(path.join(__dirname, 'dist'));
console.log('Fixed relative imports to include .js');
