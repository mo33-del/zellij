import {categories,products,categoryUrl,productUrl,productImage} from '../lib/catalogue';
import {landings} from '../lib/content/landings';
import {articles} from '../lib/content/articles';
import gallery from '../lib/fountain-gallery.json';
import {abs} from '../lib/seo';

// Dates de dernière modification réelles du contenu (à mettre à jour lors des changements de page).
const UPDATED={site:'2026-12-29',legal:'2026-12-24',guide:'2026-12-24'};
export default function sitemap(){
 const d=k=>new Date(UPDATED[k]);
 return [
  {url:abs('/'),lastModified:d('site'),changeFrequency:'weekly',priority:1},
  ...categories.map(c=>({url:abs(categoryUrl(c.id)),lastModified:d('site'),changeFrequency:'weekly',priority:.9})),
  ...(categories.length>1?[{url:abs('/catalogue'),lastModified:d('site'),changeFrequency:'weekly',priority:.8}]:[]),
  ...products.map(p=>({url:abs(productUrl(p)),lastModified:d('site'),changeFrequency:'monthly',priority:.8,images:[abs(productImage(p)),...(gallery[p.id]||[]).map(g=>abs(g.src))]})),
  ...Object.keys(landings).map(s=>({url:abs('/'+s),lastModified:d('site'),changeFrequency:'monthly',priority:.8})),
  {url:abs('/professionnels'),lastModified:d('site'),changeFrequency:'monthly',priority:.7},
  {url:abs('/guide-zellige'),lastModified:d('guide'),changeFrequency:'monthly',priority:.7},
  {url:abs('/blog'),lastModified:d('site'),changeFrequency:'weekly',priority:.6},
  ...articles.map(a=>({url:abs('/blog/'+a.slug),lastModified:new Date(a.updated||a.date),changeFrequency:'monthly',priority:.6})),
  ...['/nuancier','/atelier','/contact'].map(p=>({url:abs(p),lastModified:d('site'),changeFrequency:'monthly',priority:.6})),
  ...['/livraison-retours','/cgv','/mentions-legales','/confidentialite'].map(p=>({url:abs(p),lastModified:d('legal'),changeFrequency:'yearly',priority:.2}))
 ];
}
