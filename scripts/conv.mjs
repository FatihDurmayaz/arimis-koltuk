import sharp from 'sharp'; import fs from 'node:fs'; import path from 'node:path';
const [src, out] = process.argv.slice(2); let n=0;
for (const f of fs.readdirSync(src)) { if(!/\.jpe?g$/i.test(f)) continue;
  await sharp(await sharp(path.join(src,f)).flatten({background:'#fff'}).trim({background:'#ffffff',threshold:14}).toBuffer()).extend({top:8,bottom:8,left:8,right:8,background:'#fff'}).resize({width:480,height:480,fit:'inside',withoutEnlargement:true}).webp({quality:78}).toFile(path.join(out,f.replace(/\.jpe?g$/i,'.webp'))); n++; }
console.log('converted', n);
