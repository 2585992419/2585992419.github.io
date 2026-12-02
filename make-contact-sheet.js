const fs = require('fs');
const path = require('path');
const { createCanvas, loadImage } = require('@napi-rs/canvas');

(async () => {
  const dir = path.join(process.cwd(), 'assets', 'pages');
  const files = fs.readdirSync(dir).filter(f => /^page-\d+\.jpg$/.test(f)).sort();
  const cols = 5;
  const thumbW = 270;
  const thumbH = 192;
  const labelH = 28;
  const gap = 14;
  const rows = Math.ceil(files.length / cols);
  const canvas = createCanvas(cols * (thumbW + gap) + gap, rows * (thumbH + labelH + gap) + gap);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#e9e4dc';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.font = '16px Arial';
  ctx.textAlign = 'center';

  for (let i = 0; i < files.length; i++) {
    const img = await loadImage(path.join(dir, files[i]));
    const x = gap + (i % cols) * (thumbW + gap);
    const y = gap + Math.floor(i / cols) * (thumbH + labelH + gap);
    ctx.drawImage(img, x, y, thumbW, thumbH);
    ctx.fillStyle = '#161616';
    ctx.fillText(String(i + 1).padStart(2, '0'), x + thumbW / 2, y + thumbH + 20);
  }
  fs.writeFileSync(path.join(process.cwd(), 'contact-sheet.jpg'), await canvas.encode('jpeg', 88));
})();
