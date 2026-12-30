import Link from 'next/link';
import {categories,products,categoryUrl,productUrl,productImage} from '../lib/catalogue';
import CatalogGrid from './CatalogGrid';
import Icon from './Icon';
import {whatsappUrl} from '../lib/site';
import {JsonLd,breadcrumbLd,webPageLd,itemListLd} from '../lib/seo';
// Liste du catalogue : toutes les créations (category absent) ou une collection.
export default function CatalogView({category:c}){
 const selected=c?c.id:'all',list=c?products.filter(p=>p.category===c.id):products;
 const path=c?categoryUrl(c.id):'/catalogue',title=c?c.name+' en zellige de Fès':'Catalogue Zellij Fassi';
 return <main id="accueil" className="shell catalog-page">
 <JsonLd data={webPageLd({type:'CollectionPage',name:title,description:c?c.desc:'Toutes nos créations en zellige de Fès.',path})}/>
 <JsonLd data={itemListLd({name:title,path,items:list.map(p=>({url:productUrl(p),name:p.name,image:productImage(p)}))})}/>
 <JsonLd data={breadcrumbLd(c?[['Accueil','/'],['Catalogue','/catalogue'],[c.name,categoryUrl(c.id)]]:[['Accueil','/'],['Catalogue','/catalogue']])}/>
 <nav className="breadcrumbs" aria-label="Fil d’Ariane"><Link href="/">Accueil</Link> / {c?<><Link href="/catalogue">Catalogue</Link> / <span aria-current="page">{c.name}</span></>:<span aria-current="page">Catalogue</span>}</nav>
 <div className="section-heading catalog-heading"><h1 id="catalogTitle">{c?c.name:'Toutes nos créations'}</h1><p id="catalogIntro">{c?c.desc:'Explorez nos collections de créations en zellige.'}</p></div>
 {categories.length>1&&<nav className="category-filters" id="categoryFilters" aria-label="Catégories de produits">{[{id:'all',name:'Toutes les créations'},...categories].map(x=><Link key={x.id} href={categoryUrl(x.id==='all'?null:x.id)} aria-current={selected===x.id?'page':undefined}>{x.name}</Link>)}</nav>}
 <CatalogGrid key={selected} products={list}/>
 <section className="catalog-help"><div><h2>Vous ne trouvez pas exactement votre pièce ?</h2><p>Tous nos modèles se réalisent sur mesure : envoyez-nous une photo ou une inspiration.</p></div><a className="button button-whatsapp" href={whatsappUrl('Bonjour Zellij Fassi, je cherche une pièce sur mesure en zellige.')} target="_blank" rel="noopener" data-track="whatsapp_catalog"><Icon name="whatsapp"/>Décrire mon projet</a></section>
 </main>;
}
