// Copies the single-file web app into the Electron package.
const fs = require('fs');
const path = require('path');
const src = path.join(__dirname, '..', 'CRAFT_TOOLS_Evaluation_Primes_AR.html');
const dir = path.join(__dirname, 'app');
fs.mkdirSync(dir, { recursive: true });
fs.copyFileSync(src, path.join(dir, 'index.html'));
console.log('Copied app ->', path.join(dir, 'index.html'));
