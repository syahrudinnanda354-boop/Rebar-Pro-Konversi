const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, '..', 'assets', 'android-res');
const destDir = path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'res');

function copyRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

if (fs.existsSync(destDir)) {
  copyRecursive(srcDir, destDir);
  console.log('Ikon RebarPro SNI berhasil dipasang ke Android res/.');
} else {
  console.log('Folder android/ belum dibuat, lewati penyalinan ikon.');
}
