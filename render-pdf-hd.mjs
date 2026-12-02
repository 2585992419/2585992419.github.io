import fs from 'node:fs';
import path from 'node:path';
import mupdf from 'mupdf';

const source = process.argv[2];
const outDir = process.argv[3] || path.join(process.cwd(), 'assets', 'pages');
const targetWidth = Number(process.argv[4] || 2200);
const firstPage = Number(process.argv[5] || 1);
const lastPage = Number(process.argv[6] || firstPage);
const quality = Number(process.argv[7] || 92);

if (!source) throw new Error('请提供 PDF 路径');
fs.mkdirSync(outDir, { recursive: true });

const bytes = fs.readFileSync(source);
const doc = mupdf.Document.openDocument(bytes, 'application/pdf');
const pageCount = doc.countPages();
console.log(`pages=${pageCount}`);

for (let pageNo = firstPage; pageNo <= Math.min(lastPage, pageCount); pageNo++) {
  const page = doc.loadPage(pageNo - 1);
  const bounds = page.getBounds();
  const width = bounds[2] - bounds[0];
  const scale = targetWidth / width;
  const pixmap = page.toPixmap(mupdf.Matrix.scale(scale, scale), mupdf.ColorSpace.DeviceRGB, false, true);
  const file = path.join(outDir, `page-${String(pageNo).padStart(2, '0')}.jpg`);
  fs.writeFileSync(file, pixmap.asJPEG(quality));
  console.log(`${pageNo}/${pageCount} ${pixmap.getWidth()}x${pixmap.getHeight()}`);
  pixmap.destroy();
  page.destroy();
}

doc.destroy();
