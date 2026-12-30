// Importe les photos des fontaines depuis _planning/Fontaines/ZF - xxx/ :
// - photo studio « ZF-xxx.* » : recadrée sans le logo (960 × 1200), image principale ;
// - « vue-gauche » / « vue-droite » : perspectives, bande du logo retirée en bas ;
// - photo dont le nom contient « médaillon », « détail » ou « échantillon » : gros plan du motif (vue « Détail du zellige ») ;
// - autres photos (en situation) : bande du logo retirée en bas, doublons ignorés.
// Écrit lib/fountain-gallery.json : {ref: [{src, label, alt, illustration?}]}.
// Usage : npm run photos   (nécessite ffmpeg dans le PATH)
import {readdirSync,readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {fountains} from '../lib/fountains.js';

const SRC='_planning/Fontaines',OUT='public/img/fontaines',MANIFEST='lib/fountain-gallery.json';
const LOGO_SCENE=0.23; // part basse retirée sur les photos en situation (logo)
const LOGO_VIEW=0.125; // part basse retirée sur les perspectives (logo)
const IMG=/\.(jpe?g|png|webp)$/i,DETAIL=/m[ée]daillon|d[ée]tail|[ée]chantillon/i,VIEW=/vue[-\s]?(gauche|droite)/i;
mkdirSync(OUT,{recursive:true});
const ffmpeg=(input,filter,output,q='82')=>execFileSync('ffmpeg',['-loglevel','error','-y','-i',input,'-vf',filter,'-c:v','libwebp','-quality',q,output]);
const gallery={};
for(const dir of readdirSync(SRC,{withFileTypes:true}).filter(d=>d.isDirectory())){
 const m=dir.name.match(/^ZF\s*-\s*(\d+)$/i);if(!m)continue;
 const id='ZF-'+m[1].padStart(3,'0'),p=fountains.find(f=>f.id===id);
 if(!p){console.warn('Référence inconnue dans lib/fountains.js :',id);continue;}
 const base=p.image.replace(/\.webp$/,''),files=readdirSync(join(SRC,dir.name)).filter(f=>IMG.test(f)).sort();
 const desc=p.name+' en zellige de Fès, '+p.finish.toLowerCase();
 const seen=new Set(),views=[],scenes=[],customDetail=files.some(f=>DETAIL.test(f.normalize('NFC')));
 for(const file of files){
  const name=file.normalize('NFC'),path=join(SRC,dir.name,file),hash=createHash('md5').update(readFileSync(path)).digest('hex');
  if(seen.has(hash))continue;seen.add(hash);
  if(/^ZF-?\d+/i.test(name)){
   ffmpeg(path,'crop=960:1200:60:0','public'+p.image);
   if(!customDetail)ffmpeg(path,'crop=560:560:260:250','public'+base+'-detail.webp','90');
   continue;
  }
  if(DETAIL.test(name)){ffmpeg(path,"scale='min(1200,iw)':-2",'public'+base+'-detail.webp','90');continue;}
  const v=name.match(VIEW);
  if(v){
   const side=v[1].toLowerCase(),out=base+'-vue-'+side+'.webp';
   ffmpeg(path,`crop=iw:ih*${1-LOGO_VIEW}:0:0,scale='min(1400,iw)':-2`,'public'+out);
   views.push({src:out,label:'Vue de '+side,alt:desc+', vue de trois quarts '+side,illustration:true,order:side==='gauche'?0:1});
   continue;
  }
  const out=base+'-'+(scenes.length+2)+'.webp';
  ffmpeg(path,`crop=iw:ih*${1-LOGO_SCENE}:0:0,scale='min(1400,iw)':-2`,'public'+out);
  scenes.push({src:out,label:'En situation',illustration:true,scene:true,alt:desc+(scenes.length?', mise en scène avec du mobilier en zellige':', installée dans un patio')});
 }
 const list=[...views.sort((a,b)=>a.order-b.order).map(({order,...x})=>x),...scenes.map((s,i)=>({...s,label:scenes.length>1?'En situation '+(i+1):'En situation'}))];
 if(list.length)gallery[id]=list;
 console.log(id,'→',1+list.length,'image(s)');
}
writeFileSync(MANIFEST,JSON.stringify(gallery,null,1)+'\n');
console.log('Galerie écrite dans',MANIFEST);
