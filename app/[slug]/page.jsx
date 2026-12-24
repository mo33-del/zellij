import Link from 'next/link';
import Image from 'next/image';
import {notFound} from 'next/navigation';
import {products,getProduct,getCategory,formatPrice,categoryUrl} from '../../lib/catalogue';
import {productDetails,categoryDetails,productDims,categorySpecs} from '../../lib/product-details';
import ProductBlueprint from '../../components/ProductBlueprint';
import {ProductCard} from '../../components/CatalogCards';
import ProductGallery from '../../components/ProductGallery';
import ProductRequest from '../../components/ProductRequest';
import Icon from '../../components/Icon';
import Promises from '../../components/Promises';
import FaqList from '../../components/FaqList';
import {site,whatsappUrl,quoteMessage,formatEur} from '../../lib/site';
import {JsonLd,productLd,breadcrumbLd,faqLd} from '../../lib/seo';
export function generateStaticParams(){return products.map(p=>({slug:p.slug+'.html'}));}
function findProduct(slug){return typeof slug==='string'&&slug.endsWith('.html')?getProduct(slug.slice(0,-5)):undefined;}
export async function generateMetadata({params}){
 const {slug}=await params,p=findProduct(slug);
 if(!p)return {title:'Produit introuvable'};
 const c=getCategory(p.category),url='/'+p.slug+'.html';
 return {title:p.name+' en zellige de Fès — '+c.name+' sur mesure',description:p.desc+' '+p.size+'. À partir de '+formatPrice(p.price)+'. Fait main à Fès, sur mesure, devis gratuit sous 24 h.',alternates:{canonical:url},openGraph:{type:'website',url,title:p.name+' — Zellij Fassi',description:p.desc,images:[{url:'/img/products/'+p.slug+'.jpg',width:512,height:512,alt:p.name+' en zellige de Fès'}]}};
}
export default async function Product({params}){
 const {slug}=await params,p=findProduct(slug);
 if(!p)notFound();
 const c=getCategory(p.category),d=productDetails[p.id],family=categoryDetails[c.id],related=products.filter(x=>x.category===p.category&&x.id!==p.id);
 const dims=productDims[p.id],tech=categorySpecs[c.id],dimText=dims.round?'Ø '+dims.w+(dims.h?' × H '+dims.h:'')+' cm':dims.w+' × '+dims.h+(dims.d?' × '+dims.d:'')+' cm';
 const specGroups=[
  ['Dimensions',[['Format',d.form],['Encombrement',dimText+(dims.round?'':' (L × H × P)')],['Poids indicatif',dims.kg+' kg'],['Sur mesure','Toutes dimensions sur demande']]],
  ['Matière et finition',[['Matière','Zellige de Fès : argile cuite, émaillée et taillée à la main'],['Couleurs',p.finish],['Motif',d.highlight],['Structure',tech.structure],['Joints','Ciment fin, teinte assortie']]],
  ['Utilisation',[['Usage',tech.usage],['Espaces',d.space],...(tech.water?[['Eau',tech.water]]:[]),['Installation',tech.install]]],
  ['Fabrication et livraison',[['Référence',p.id],['Fabrication','À la main à Fès, '+site.leadTime],['Personnalisation',family.custom.join(', ')],['Expédition','Caisse bois sur mesure, '+site.delivery]]]
 ];
 const url='/'+p.slug+'.html';
 const faqs=[...family.faq,['Comment se passe la commande ?','Vous nous envoyez votre demande sur WhatsApp ou par email. Nous validons avec vous couleurs, dimensions et livraison, puis vous recevez un devis ferme. La fabrication démarre après validation et acompte.'],['Quels sont les délais ?','Comptez '+site.leadTime+' de fabrication selon la taille de la pièce, puis le transport. Nous vous envoyons des photos de l’avancement.'],['Livrez-vous à l’étranger ?','Oui : '+site.delivery+'. Chaque pièce est expédiée en caisse bois sur mesure.']];
 return <main id="accueil" className="product-page product-premium">
 <JsonLd data={productLd({product:p,category:c,url,description:p.desc+' '+d.design,dims,material:'Zellige de Fès (terre cuite émaillée taillée à la main)'})}/>
 <JsonLd data={breadcrumbLd([['Accueil','/'],['Catalogue','/catalogue.html'],[c.name,categoryUrl(c.id)],[p.name,url]])}/>
 <JsonLd data={faqLd(faqs)}/>
 <div className="shell">
 <div className="product-topline"><nav className="breadcrumbs" aria-label="Fil d’Ariane"><Link href="/">Accueil</Link><span> / </span><Link href="/catalogue.html">Catalogue</Link><span> / </span><Link href={categoryUrl(c.id)}>{c.name}</Link><span> / </span><span aria-current="page">{p.name}</span></nav><Link href={categoryUrl(c.id)} className="product-category-link">Collection {c.name}</Link></div>
 <section className="product-page-layout" aria-labelledby="productTitle">
 <div className="product-media"><ProductGallery product={p} category={c} focus={{'arch-fountain':'50% 42%','garden-fountain':'50% 72%',table:'50% 20%','table-round':'50% 28%',basin:'50% 55%','basin-round':'50% 58%','basin-double':'50% 58%','mirror-arch':'22% 50%','mirror-round':'18% 50%','mirror-rect':'18% 50%',panel:'50% 50%','panel-round':'50% 50%','planter-round':'50% 66%',pot:'50% 70%','planter-rect':'50% 70%'}[dims.outline]}/><Promises compact className="promises-desktop"/></div>
 <div className="product-page-copy"><h1 id="productTitle">{p.name}</h1><p className="product-description">{p.desc} {d.design}</p>
 <ul className="product-highlights"><li><Icon name="check" size={16}/><span><strong>Motif</strong> {d.highlight}</span></li><li><Icon name="check" size={16}/><span><strong>Idéal pour</strong> {d.space.toLowerCase()}</span></li><li><Icon name="check" size={16}/><span><strong>Fait main</strong> à Fès, tesselle par tesselle</span></li></ul>
 <div className="product-price-line"><span>À partir de</span><p className="product-page-price">{formatPrice(p.price)}</p><span className="price-eur">{formatEur(p.price)}</span></div>
 <dl className="product-essentials"><div><dt>Dimensions</dt><dd>{dimText}</dd></div><div><dt>Couleurs</dt><dd>{p.finish}</dd></div><div><dt>Référence</dt><dd>{p.id}</dd></div></dl>
 <div className="product-primary-actions"><a href={whatsappUrl(quoteMessage(p))} target="_blank" rel="noopener" className="button button-whatsapp" data-track="whatsapp_product"><Icon name="whatsapp"/><span className="label-long">Demander un devis gratuit</span><span className="label-short">Devis gratuit</span></a><a href="#projet" className="button button-outline">Personnaliser<Icon name="arrow" size={16}/></a></div>
 <p className="lead-time">Fabrication en {site.leadTime} · Réponse sous 24 h</p>
 <p className="product-alt-links"><Link href={'/echantillons'}>Recevoir des échantillons de couleurs</Link><span aria-hidden="true">·</span><Link href={'/contact?produit='+encodeURIComponent(p.name)}>Demander un devis par email</Link></p>
 <Promises compact className="promises-mobile"/>
 </div></section>
 </div>
 <section className="section shell product-specs-section" id="caracteristiques"><div className="section-heading"><h2>Dimensions et caractéristiques</h2><p>Tout ce qu’il faut savoir pour imaginer {p.name} chez vous.</p></div>
 <div className="specs-layout"><ProductBlueprint dims={dims} name={p.name}/>
 <div className="spec-groups">{specGroups.map(([title,rows])=><section key={title} className="spec-group"><h3>{title}</h3><dl>{rows.map(([l,v])=><div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}</dl></section>)}</div></div>
 <div className="practical-grid"><div><h3>Préparer l’installation</h3><ul>{family.pros.map(point=><li key={point}>{point}</li>)}</ul></div><div><h3>Entretien</h3><p>{family.care}</p></div></div></section>
 <section className="product-editorial section" id="description"><div className="shell editorial-grid"><div className="editorial-text"><h2>{d.title}</h2><p>{d.use}</p><a href="#projet" className="text-link">Adapter cette création à mon espace <Icon name="arrow" size={16}/></a></div><figure className="editorial-image"><Image src={'/img/products/'+p.slug+'.jpg'} alt={p.name+' en zellige '+p.finish.toLowerCase()+', détail du motif'} width={512} height={512} sizes="(max-width: 850px) 100vw, 50vw"/></figure></div></section>

 <section className="product-project section" id="projet"><div className="shell"><div className="section-heading"><h2>Personnaliser votre {p.name}</h2><p>Choisissez couleurs, dimensions et quantité : nous vous envoyons un devis ferme sous 24 h.</p></div><div className="custom-options">{family.custom.map((item,i)=><div key={item}><span className="custom-icon"><Icon name={['hand','ruler','check'][i]} size={22}/></span><h3>{item}</h3></div>)}</div><ProductRequest product={p}/></div></section>
 <section className="section shell product-faq" id="questions"><div className="section-heading"><h2>Questions sur ce modèle</h2></div><FaqList items={faqs}/></section>
 <section className="section shell related-products" aria-labelledby="relatedTitle"><div className="section-heading"><h2 id="relatedTitle">Dans la même collection</h2></div><div className="catalog-grid">{related.map(x=><ProductCard key={x.id} product={x}/>)}</div><div className="catalog-end"><Link href={categoryUrl(c.id)} className="text-link">Voir toute la collection {c.name} <Icon name="arrow" size={16}/></Link></div></section>
 <div className="sticky-cta"><div><strong>{p.name}</strong><span>dès {formatPrice(p.price)} · {formatEur(p.price)}</span></div><a href={whatsappUrl(quoteMessage(p))} target="_blank" rel="noopener" className="button button-whatsapp" data-track="whatsapp_sticky"><Icon name="whatsapp"/>Devis gratuit</a></div>
 </main>;
}
