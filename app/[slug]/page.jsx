import Link from 'next/link';
import {notFound} from 'next/navigation';
import {products,getProduct,getCategory,formatPrice,categoryUrl} from '../../lib/catalogue';
import {productDetails,categoryDetails} from '../../lib/product-details';
import {ProductCard} from '../../components/CatalogCards';
import ProductGallery from '../../components/ProductGallery';
import ProductRequest from '../../components/ProductRequest';
export function generateStaticParams(){return products.map(p=>({slug:p.slug+'.html'}));}
function findProduct(slug){return typeof slug==='string'&&slug.endsWith('.html')?getProduct(slug.slice(0,-5)):undefined;}
export async function generateMetadata({params}){
 const {slug}=await params,p=findProduct(slug);
 if(!p)return {title:'Produit introuvable'};
 return {title:p.name+' en zellige marocain',description:p.desc+' '+p.size+'. Prix indicatif : '+formatPrice(p.price)+'.',openGraph:{title:p.name+' — Zellij Fassi',description:p.desc,images:[{url:'/img/products/'+p.slug+'.jpg',alt:p.name}]}};
}
export default async function Product({params}){
 const {slug}=await params,p=findProduct(slug);
 if(!p)notFound();
 const c=getCategory(p.category),d=productDetails[p.id],family=categoryDetails[c.id],related=products.filter(x=>x.category===p.category&&x.id!==p.id);
 const specs=[['Référence',p.id],['Type de création',d.form],['Dimensions indicatives',p.size],['Palette',p.finish],['Matériaux et finition',family.material],['Espaces envisagés',d.space]];
 return <main id="accueil" className="product-page product-premium">
 <div className="shell">
 <nav className="breadcrumbs" aria-label="Fil d’Ariane"><Link href="/">Accueil</Link><span> / </span><Link href="/catalogue.html">Catalogue</Link><span> / </span><Link href={categoryUrl(c.id)}>{c.name}</Link><span> / </span><span aria-current="page">{p.name}</span></nav>
 <section className="product-page-layout" aria-labelledby="productTitle">
 <ProductGallery product={p} category={c}/>
 <div className="product-page-copy"><Link href={categoryUrl(c.id)} className="product-category-link">{c.name}</Link><h1 id="productTitle">{p.name}</h1><p className="product-description">{p.desc}</p>
 <div className="product-price-line"><p className="product-page-price">{formatPrice(p.price)}</p><span>Prix indicatif</span></div>
 <dl className="product-essentials"><div><dt>Dimensions</dt><dd>{p.size}</dd></div><div><dt>Couleurs</dt><dd>{p.finish}</dd></div><div><dt>Référence</dt><dd>{p.id}</dd></div></dl>
 <div className="product-primary-actions"><a href="#projet" className="button">Préparer mon projet <span>↗</span></a><a href="#caracteristiques" className="text-link">Voir les caractéristiques <span>↓</span></a></div>
 <p className="caption">Modèle de démonstration : prix, dimensions et finition à confirmer.</p>
 <div className="product-mini-features"><div><strong>Motif</strong><span>{d.highlight}</span></div><div><strong>Pour votre espace</strong><span>{d.space}</span></div></div>
 </div></section>
 </div>
 <section className="product-editorial section" id="description"><div className="shell editorial-grid"><div className="editorial-text"><h2>{d.title}</h2><p>{d.design}</p><p>{d.use}</p><a href="#projet" className="text-link">Adapter cette création à mon espace <span>↗</span></a></div><figure className="editorial-image"><img src={'/img/products/'+p.slug+'.jpg'} alt={'Détail du motif de '+p.name} loading="lazy" width="512" height="512"/><figcaption className="caption">Détail de l’illustration du modèle</figcaption></figure></div></section>
 <section className="section shell" id="caracteristiques"><div className="section-heading"><h2>Caractéristiques du modèle</h2><p>Les éléments à prendre en compte pour votre projet.</p></div><div className="product-info-grid"><dl className="product-specs full-specs">{specs.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl><div className="product-practical"><h3>Préparer l’installation</h3><ul>{family.pros.map(point=><li key={point}>{point}</li>)}</ul><h3>Entretien</h3><p>{family.care}</p></div></div></section>
 <section className="product-project section" id="projet"><div className="shell"><div className="section-heading"><h2>Imaginer votre propre création</h2><p>Choisissez les détails de votre projet. La faisabilité et le prix définitif seront à confirmer.</p></div><div className="custom-options">{family.custom.map((item,i)=><div key={item}><span aria-hidden="true" className="custom-icon">{['◇','↔','▦'][i]}</span><h3>{item}</h3></div>)}</div><ProductRequest product={p} category={c}/></div></section>
 <section className="section shell product-faq" id="questions"><div className="section-heading"><h2>Questions sur ce modèle</h2></div><div className="faq-list">{[...family.faq,['Le prix est-il définitif ?','Le montant affiché correspond à un exemple de produit et ne constitue pas une offre commerciale définitive. Un futur devis devra confirmer le modèle, les options et les conditions de livraison.']].map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></section>
 <section className="section shell related-products" aria-labelledby="relatedTitle"><div className="section-heading"><h2 id="relatedTitle">Dans la même collection</h2></div><div className="catalog-grid">{related.map(x=><ProductCard key={x.id} product={x}/>)}</div><div className="catalog-end"><Link href={categoryUrl(c.id)} className="text-link">Voir toutes les créations <span>↗</span></Link></div></section>
 </main>;
}
