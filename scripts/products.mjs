// One-off: builds src/data/products.json from the old site's products.js + spec lines
// scraped from the archived arimisseat.com (Dec 2019).
import fs from 'node:fs';
const src = fs.readFileSync('../site/products.js', 'utf8').replace(/^window\.PRODUCTS=/, '').replace(/;\s*$/, '');
const list = JSON.parse(src);
const SPEC = {
 'F20/MA2-SA':['pneu','lumbar','tf'],'F10/MA1':['pneu','lumbar','tf'],'F20/MM2-TA':['pneu','lumbar','tf'],'F10/MM1':['mech','lumbar','tf'],
 'MM1/PT3-ES-010':['pan','mech','tfl'],'MM1/PT5-ES-010':['pan','mech','tfl'],
 'A-BBS108':['foldArm','angle22','vinylOnly'],'A-RE62227':['fwdFold','height4','blackYellow'],'A-533223R91':['scissor','slide160','blackVinyl'],
 'T1-EA-200':['full','wrap','vc'],'T1-ES-200':['full','trap','vc'],'T1-EA-201':['full','wrap','vc'],'T1-ES-201':['full','base116','trap','vc'],
 'T1-ES-222':['foldSeat','optArm','vc'],'T1-EA-123':['full','base5','foldSeat','vc'],'T1-EA-103':['full','base5','vc'],'T1-ES-103':['full','base5','vc'],
 'T1-EA-101':['full','base116','vc'],'T1-EA-100':['full','fixedBase','vc'],'T4-ES-100':['bucket','full','redBlack'],'T4-ES-010':['bucket','spring2','redBlack'],
 'A-CSA698-8V':['fixedPos','rubber','blackBlue'],
 'MA1/F1-ES-110':['pneu','optArm','back30'],'MM1/F1-ES-101':['mech','optArm','back30'],'MA3/F3-ES-100-AR3':['pneu','optArm','turn36'],
 'MA1/F2-BB-102':['pneu','slide160','multiVC'],'MM1/F2-ES-102-AR3':['pneu','optArm','tfOnly'],
 'F1-ES-110':['foldArm','selfSpring','vc'],'F1-ES-101':['foldArm1','lumbarMech','vc'],'F3-ES-100-AR3':['foldArm','backAdj','vc'],'F2-ES-102':['foldArm1','trap','vc'],
};
const norm = (s) => s.replace(/\s+/g, '').toUpperCase();
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const byKey = new Map();
for (const p of list) {
  const key = norm(p.n);
  let e = byKey.get(key);
  if (!e) {
    const [rawCode, note] = p.n.split(/\s*[–—]\s*|(?<=[0-9A-Z])-\s+(?=[A-Z][a-z])/);
    e = { code: rawCode.replace(/\s*\/\s*/g, ' / ').trim(), note: note ? note.replace(/\s*\/\s*/g, ' / ').trim() : undefined, cats: [], img: p.i ? p.i.replace(/\.jpe?g$/i, '.webp') : null, spec: SPEC[norm(rawCode)] || [] };
    byKey.set(key, e);
  }
  if (!e.cats.includes(p.c)) e.cats.push(p.c);
  if (!e.img && p.i) e.img = p.i.replace(/\.jpe?g$/i, '.webp');
}
const used = new Set(); const out = [];
for (const e of byKey.values()) { let s = slugify(e.code) || 'model'; let i = 2; while (used.has(s)) s = slugify(e.code) + '-' + i++; used.add(s); out.push({ slug: s, ...e }); }
fs.writeFileSync('src/data/products.json', JSON.stringify(out));
const counts = {}; out.forEach(p => p.cats.forEach(c => counts[c] = (counts[c]||0)+1));
console.log(out.length, 'unique models', counts, 'with specs', out.filter(p=>p.spec.length).length, 'no img', out.filter(p=>!p.img).length);
