import Link from 'next/link';
import {categories,products,getCategory,categoryUrl} from '../../lib/catalogue';
import CatalogGrid from '../../components/CatalogGrid';
import Icon from '../../components/Icon';
import {whatsappUrl} from '../../lib/site';
export async function generateMetadata({searchParams}){
 const {categorie}=await searchParams;
 const c=getCategory(categorie);
 return {title:c?c.name:'Catalogue',description:c?c.desc:'Explorez toutes nos collections de créations en zellige.'};
}
export default async function Catalog({searchParams}){
 const {categorie}=await searchParams;
 const c=getCategory(categorie),selected=c?c.id:'all';
 const list=c?products.filter(p=>p.category===c.id):products;
 return <main id="accueil" className="shell catalog-page">
 <nav className="breadcrumbs" aria-label="Fil d’Ariane"><Link href="/">Accueil</Link> / <span aria-current="page">Collections</span></nav>
 <div className="section-heading catalog-heading"><h1 id="catalogTitle">{c?c.name:'Toutes nos créations'}</h1><p id="catalogIntro">{c?c.desc:'Explorez nos collections de créations en zellige.'}</p></div>
 <nav className="category-filters" id="categoryFilters" aria-label="Catégories de produits">{[{id:'all',name:'Toutes les créations'},...categories].map(x=><Link key={x.id} href={categoryUrl(x.id==='all'?null:x.id)} aria-current={selected===x.id?'page':undefined}>{x.name}</Link>)}</nav>
 <CatalogGrid key={selected} products={list}/>
 <section className="catalog-help"><div><h2>Vous ne trouvez pas exactement votre pièce ?</h2><p>Tous nos modèles se réalisent sur mesure : envoyez-nous une photo ou une inspiration.</p></div><a className="button button-whatsapp" href={whatsappUrl('Bonjour Zellij Fassi, je cherche une pièce sur mesure en zellige.')} target="_blank" rel="noopener" data-track="whatsapp_catalog"><Icon name="whatsapp"/>Décrire mon projet</a></section>
 </main>;
}
