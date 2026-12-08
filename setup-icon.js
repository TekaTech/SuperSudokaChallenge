
const fs = require('fs');
const path = require('path');

const iconSrcDir = path.join(__dirname, 'android_res');
const androidResDir = path.join(__dirname, 'android', 'app', 'src', 'main', 'res');

if (!fs.existsSync(androidResDir)) {
  console.log('[setup-icon] android res not found, run npx cap add android first');
  process.exit(0);
}

const sizes = ['mdpi','hdpi','xhdpi','xxhdpi','xxxhdpi'];
sizes.forEach(dpi => {
  const srcMipmap = path.join(iconSrcDir, `mipmap-${dpi}`);
  const destMipmap = path.join(androidResDir, `mipmap-${dpi}`);
  if (fs.existsSync(srcMipmap)) {
    if (!fs.existsSync(destMipmap)) fs.mkdirSync(destMipmap, {recursive:true});
    fs.copyFileSync(path.join(srcMipmap, 'ic_launcher.png'), path.join(destMipmap, 'ic_launcher.png'));
    fs.copyFileSync(path.join(srcMipmap, 'ic_launcher_round.png'), path.join(destMipmap, 'ic_launcher_round.png'));
    console.log(`[setup-icon] Copied mipmap-${dpi}`);
  }
});
console.log('[setup-icon] Done! Icon set to 挑戰 icon');
