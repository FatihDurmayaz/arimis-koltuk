// QA helper: contact sheet of screenshots. node scripts/sheet.mjs out.png w cols files...
import sharp from 'sharp';
const [out, w, cols, ...files] = process.argv.slice(2);
const W = +w, C = +cols;
const imgs = await Promise.all(files.map(async (f) => { const b = await sharp(f).resize({ width: W }).png().toBuffer(); const m = await sharp(b).metadata(); return { b, h: m.height }; }));
const rows = Math.ceil(imgs.length / C); const rowH = []; for (let r = 0; r < rows; r++) rowH.push(Math.max(...imgs.slice(r * C, r * C + C).map((i) => i.h)));
const H = rowH.reduce((a, b) => a + b + 8, 0);
const comps = imgs.map((im, i) => ({ input: im.b, left: (i % C) * (W + 8), top: rowH.slice(0, Math.floor(i / C)).reduce((a, b) => a + b + 8, 0) }));
await sharp({ create: { width: C * (W + 8), height: H, channels: 3, background: '#888' } }).composite(comps).png().toFile(out);
