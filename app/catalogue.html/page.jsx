import Link from 'next/link';
import {categories,products,getCategory,categoryUrl} from '../../lib/catalogue';
import CatalogGrid from '../../components/CatalogGrid';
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
 <div className="breadcrumbs"><Link href="/">Accueil</Link> / <span>Collections</span></div>
 <div className="section-heading catalog-heading"><h1 id="catalogTitle">{c?c.name:'Toutes nos créations'}</h1><p id="catalogIntro">{c?c.desc:'Explorez nos collections de créations en zellige.'}</p></div>
 <nav className="category-filters" id="categoryFilters" aria-label="Catégories de produits">{[{id:'all',name:'Toutes les créations'},...categories].map(x=><Link key={x.id} href={categoryUrl(x.id==='all'?null:x.id)} aria-current={selected===x.id?'page':undefined}>{x.name}</Link>)}</nav>
 <CatalogGrid key={selected} products={list}/>
 <p className="caption catalog-disclaimer">Catalogue de démonstration : les produits, prix et dimensions sont fictifs. Les visuels des modèles sont des illustrations non contractuelles.</p>
 </main>;
}
