// Importe les photos des fontaines depuis _planning/Fontaines/ZF - xxx/ :
// - photo studio « ZF-xxx.* » : recadrée sans le logo (960 × 1200), image principale ;
// - photo dont le nom contient « médaillon » ou « détail » : gros plan du motif (vue « Détail du zellige ») ;
// - autres photos (en situation) : bande du logo retirée en bas, doublons ignorés, ajoutées à la galerie.
// Usage : npm run photos   (nécessite ffmpeg dans le PATH)
import {readdirSync,readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {fountains} from '../lib/fountains.js';

const SRC='_planning/Fontaines',OUT='public/img/fontaines',MANIFEST='lib/fountain-gallery.json';
const LOGO_BAND=0.23; // part basse retirée sur les photos en situation (logo)
const IMG=/\.(jpe?g|png|webp)$/i;
mkdirSync(OUT,{recursive:true});
const ffmpeg=(input,filter,output,q='82')=>execFileSync('ffmpeg',['-loglevel','error','-y','-i',input,'-vf',filter,'-c:v','libwebp','-quality',q,output]);
const gallery={};
for(const dir of readdirSync(SRC,{withFileTypes:true}).filter(d=>d.isDirectory())){
 const m=dir.name.match(/^ZF\s*-\s*(\d+)$/i);if(!m)continue;
 const id='ZF-'+m[1].padStart(3,'0'),product=fountains.find(f=>f.id===id);
 if(!product){console.warn('Référence inconnue dans lib/fountains.js :',id);continue;}
 const base=product.image.replace(/\.webp$/,''),files=readdirSync(join(SRC,dir.name)).filter(f=>IMG.test(f)).sort();
 const seen=new Set(),extras=[],DETAIL=/m[ée]daillon|d[ée]tail/i,customDetail=files.some(f=>DETAIL.test(f.normalize('NFC')));
 for(const file of files){
  const path=join(SRC,dir.name,file),hash=createHash('md5').update(readFileSync(path)).digest('hex');
  if(seen.has(hash))continue;seen.add(hash);
  if(/^ZF-?\d+/i.test(file)){
   ffmpeg(path,'crop=960:1200:60:0','public'+product.image);
   // Gros plan net du motif, découpé dans l’original en pleine résolution (vue « Détail du zellige »).
   if(!customDetail)ffmpeg(path,'crop=560:560:260:250','public'+base+'-detail.webp','90');
   continue;
  }
  if(DETAIL.test(file.normalize('NFC'))){ffmpeg(path,"scale='min(1200,iw)':-2",'public'+base+'-detail.webp','90');continue;}
  const out=base+'-'+(extras.length+2)+'.webp';
  ffmpeg(path,`crop=iw:ih*${1-LOGO_BAND}:0:0,scale='min(1400,iw)':-2`,'public'+out);
  extras.push(out);
 }
 if(extras.length)gallery[id]=extras;
 console.log(id,'→',1+extras.length,'photo(s)');
}
writeFileSync(MANIFEST,JSON.stringify(gallery,null,1)+'\n');
console.log('Galerie écrite dans',MANIFEST);
