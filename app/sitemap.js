import {categories,products,categoryUrl,productUrl} from '../lib/catalogue';
import {abs} from '../lib/seo';
export default function sitemap(){
 const now=new Date();
 return [
  {url:abs('/'),lastModified:now,changeFrequency:'weekly',priority:1},
  {url:abs('/guide-zellige'),lastModified:now,changeFrequency:'monthly',priority:.9},
  {url:abs('/catalogue.html'),lastModified:now,changeFrequency:'weekly',priority:.8},
  ...categories.map(c=>({url:abs(categoryUrl(c.id)),lastModified:now,changeFrequency:'weekly',priority:.7})),
  ...products.map(p=>({url:abs(productUrl(p)),lastModified:now,changeFrequency:'monthly',priority:.8,images:[abs('/img/products/'+p.slug+'.jpg')]}))
 ];
}
