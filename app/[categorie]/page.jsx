import {notFound,permanentRedirect} from 'next/navigation';
import {categories,getCategory,getProduct,productUrl} from '../../lib/catalogue';
import CatalogView from '../../components/CatalogView';

// /fontaines, /tables… : page de collection. Les anciennes adresses /produit.html redirigent vers /collection/produit.
export function generateStaticParams(){return categories.map(c=>({categorie:c.id}));}
export async function generateMetadata({params}){
 const {categorie}=await params,c=getCategory(categorie);
 if(!c)return {};
 return {title:c.name+' en zellige de Fès',description:c.desc+' Pièces en zellige de Fès, fabriquées à la main à Marrakech et réalisées sur mesure.',alternates:{canonical:'/'+c.id}};
}
export default async function Collection({params}){
 const {categorie}=await params;
 if(categorie.endsWith('.html')){
  const p=getProduct(categorie.slice(0,-5));
  if(p)permanentRedirect(productUrl(p));
  notFound();
 }
 const c=getCategory(categorie);
 if(!c)notFound();
 return <CatalogView category={c}/>;
}
