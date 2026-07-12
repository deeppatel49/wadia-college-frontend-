const fs = require('fs');
const path = require('path');

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  const entries = fs.readdirSync(src, { withFileTypes: true });

  for (let entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

// Copy public assets to standalone server directories if they exist
const standaloneDir = path.join(__dirname, '.next', 'standalone');
if (fs.existsSync(standaloneDir)) {
  console.log('Copying public assets to Next.js standalone directories...');
  
  // Dest 1: .next/standalone/public
  copyDir(path.join(__dirname, 'public'), path.join(standaloneDir, 'public'));
  
  // Dest 2: .next/standalone/frontend/public
  copyDir(path.join(__dirname, 'public'), path.join(standaloneDir, 'frontend', 'public'));
  
  // Dest 3: .next/static files to standalone
  const staticSrc = path.join(__dirname, '.next', 'static');
  copyDir(staticSrc, path.join(standaloneDir, '.next', 'static'));
  copyDir(staticSrc, path.join(standaloneDir, 'frontend', '.next', 'static'));

  console.log('Assets copied successfully!');
} else {
  console.log('Next.js standalone directory not found. Skipping asset copy.');
}
