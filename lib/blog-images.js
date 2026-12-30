// Images du blog déposées dans public/img/blog (couverture <slug>.*, image d’article <slug>-2.*).
// Lecture du disque au moment du rendu serveur : une image absente n’est simplement pas affichée.
import {existsSync} from 'node:fs';
import {join} from 'node:path';
import alts from './content/blog-images.json';
const EXT=['webp','jpg','jpeg','png'];
const find=name=>{for(const e of EXT){if(existsSync(join(process.cwd(),'public/img/blog',name+'.'+e)))return '/img/blog/'+name+'.'+e;}return null;};
export const blogCover=slug=>{const src=find(slug);return src?{src,alt:alts[slug]?.cover||''}:null;};
export const blogInline=slug=>{const src=find(slug+'-2');return src?{src,alt:alts[slug]?.inline||''}:null;};
