const fs = require('fs');
const path = require('path');
const { createCanvas, DOMMatrix, ImageData, Path2D } = require('@napi-rs/canvas');

global.DOMMatrix = DOMMatrix;
global.ImageData = ImageData;
global.Path2D = Path2D;

(async () => {
  const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
  const source = process.argv[2];
  const outDir = process.argv[3] || path.join(process.cwd(), 'assets', 'pages');
  const targetWidth = Number(process.argv[4] || 900);
  fs.mkdirSync(outDir, { recursive: true });

  const data = new Uint8Array(fs.readFileSync(source));
  const pdf = await pdfjs.getDocument({ data, disableFontFace: false }).promise;
  console.log(`pages=${pdf.numPages}`);

  for (let pageNo = 1; pageNo <= pdf.numPages; pageNo++) {
    const page = await pdf.getPage(pageNo);
    const base = page.getViewport({ scale: 1 });
    const scale = targetWidth / base.width;
    const viewport = page.getViewport({ scale });
    const canvas = createCanvas(Math.ceil(viewport.width), Math.ceil(viewport.height));
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: ctx, viewport }).promise;
    const file = path.join(outDir, `page-${String(pageNo).padStart(2, '0')}.jpg`);
    fs.writeFileSync(file, await canvas.encode('jpeg', 88));
    console.log(`${pageNo}/${pdf.numPages} ${canvas.width}x${canvas.height}`);
  }
})();
