import {categories,products,categoryUrl,productUrl,productImage} from '../lib/catalogue';
import {abs} from '../lib/seo';
export default function sitemap(){
 const now=new Date();
 return [
  {url:abs('/'),lastModified:now,changeFrequency:'weekly',priority:1},
  {url:abs('/guide-zellige'),lastModified:now,changeFrequency:'monthly',priority:.9},
  ...['/nuancier','/atelier','/contact','/echantillons'].map(p=>({url:abs(p),lastModified:now,changeFrequency:'monthly',priority:.7})),
  ...['/livraison-retours','/cgv','/mentions-legales','/confidentialite'].map(p=>({url:abs(p),lastModified:now,changeFrequency:'yearly',priority:.3})),
  {url:abs('/catalogue'),lastModified:now,changeFrequency:'weekly',priority:.8},
  ...categories.map(c=>({url:abs(categoryUrl(c.id)),lastModified:now,changeFrequency:'weekly',priority:.7})),
  ...products.map(p=>({url:abs(productUrl(p)),lastModified:now,changeFrequency:'monthly',priority:.8,images:[abs(productImage(p))]}))
 ];
}
