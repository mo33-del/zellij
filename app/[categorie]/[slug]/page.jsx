import Link from 'next/link';
import Image from 'next/image';
import {notFound} from 'next/navigation';
import {products,getProduct,getCategory,formatPrice,categoryUrl,productImage,getVariants,productUrl} from '../../../lib/catalogue';
import {productDetails,categoryDetails,productDims,categorySpecs} from '../../../lib/product-details';
import ProductBlueprint from '../../../components/ProductBlueprint';
import {ProductCard} from '../../../components/CatalogCards';
import ProductGallery from '../../../components/ProductGallery';
import ProductRequest from '../../../components/ProductRequest';
import FountainConfigurator from '../../../components/FountainConfigurator';
import ProductConfigurator from '../../../components/ProductConfigurator';
import Icon from '../../../components/Icon';
import Promises from '../../../components/Promises';
import FaqList from '../../../components/FaqList';
import {site,whatsappUrl,quoteMessage,formatEur} from '../../../lib/site';
import {JsonLd,productLd,breadcrumbLd,faqLd,webPageLd} from '../../../lib/seo';
import {fountainFaqs} from '../../../lib/faqs';
import fountainGallery from '../../../lib/fountain-gallery.json';
import {placements,placementIcons,orderSteps,guideLinks,guideIcons,editorialFeatures,FOUNTAIN_STANDARD,SUPPORTS} from '../../../lib/product-content';
export function generateStaticParams(){return products.map(p=>({categorie:p.category,slug:p.slug}));}
function findProduct(categorie,slug){const p=getProduct(slug);return p&&p.category===categorie?p:undefined;}
export async function generateMetadata({params}){
 const {categorie,slug}=await params,p=findProduct(categorie,slug);
 if(!p)return {title:'Produit introuvable'};
 const c=getCategory(p.category),url=productUrl(p);
 return {title:p.name+' en zellige de Fès — '+c.name+' sur mesure',description:p.desc+' '+(p.price!=null?p.size+'. À partir de '+formatPrice(p.price)+'.':'Réalisée sur mesure.')+' Zellige de Fès, fait main à Marrakech, devis gratuit sous 24 h.',alternates:{canonical:url},openGraph:{type:'website',url,title:p.name+' — Zellij Fassi',description:p.desc,images:[{url:productImage(p),alt:p.name+' en zellige de Fès'}]}};
}
export default async function Product({params}){
 const {categorie,slug}=await params,p=findProduct(categorie,slug);
 if(!p)notFound();
 const c=getCategory(p.category),family=categoryDetails[c.id],variants=getVariants(p),img=productImage(p);
 const d=productDetails[p.id]||{form:'Fontaine murale à bassin',highlight:p.motif,space:'Patio, jardin, riad, entrée',title:'Un point d’eau sculpté en zellige',design:'Le bassin prolonge la composition murale, et les nuances de l’émail, taillé et posé à la main, captent la lumière au fil de la journée.',use:'Adossée à un mur de patio, d’entrée ou de jardin, cette fontaine devient le point focal de l’espace. Nous l’adaptons à la largeur de votre mur, à vos couleurs et à votre installation d’eau.'};
 const related=[...variants,...products.filter(x=>x.category===p.category&&x.id!==p.id&&!variants.includes(x))].slice(0,4);
 const standard=!productDims[p.id]&&c.id==='fontaines',dims=productDims[p.id]||(standard?FOUNTAIN_STANDARD:null),tech=categorySpecs[c.id],dimText=!dims?'Sur demande':standard?'H 120 × L 80 cm':dims.round?'Ø '+dims.w+(dims.h?' × H '+dims.h:'')+' cm':dims.w+' × '+dims.h+(dims.d?' × '+dims.d:'')+' cm';
 const sibling=variants[0],extra=sibling?{src:productImage(sibling),label:'Autre coloris',alt:sibling.name+', '+sibling.finish.toLowerCase()}:p.image?null:{src:'/img/catalog-'+c.id+'.webp',label:'Autre coloris',alt:'Variante de couleur de la collection '+c.name};
 const specGroups=[
  ['Dimensions',standard?[['Format',d.form],['Taille standard','Hauteur 120 cm × largeur 80 cm'],['Prix standard',formatPrice(p.price)],['Sur mesure','Largeur, hauteur, bassin et robinet au choix'],['Pose','Murale, sur sol stable']]:dims?[['Format',d.form],['Encombrement',dimText+(dims.round?'':' (L × H × P)')],...(dims.kg?[['Poids indicatif',dims.kg+' kg']]:[]),['Sur mesure','Toutes dimensions sur demande']]:[['Format',d.form],['Dimensions','Sur demande'],['Sur mesure','Toutes dimensions sur demande']]],
  ['Matière et finition',[['Matière','Zellige de Fès : argile cuite, émaillée et taillée à la main'],['Support','Ciment ou résine, au choix, même prix'],['Couleurs',p.finish],['Motif',d.highlight],['Structure',tech.structure],['Joints','Ciment fin, teinte assortie']]],
  ['Utilisation',[['Usage',tech.usage],['Espaces',d.space],...(tech.water?[['Eau',tech.water]]:[]),['Installation',tech.install]]],
  ['Fabrication et livraison',[['Référence',p.id],['Fabrication','À la main dans notre atelier de Marrakech, '+site.leadTime],['Origine du zellige','Fès'],['Personnalisation',family.custom.join(', ')],['Expédition','Caisse bois sur mesure, '+site.delivery]]]
 ];
 const url=productUrl(p);
 const faqs=c.id==='fontaines'?fountainFaqs(p):[...family.faq,['Ciment ou résine : quelle différence ?','Les deux supports sont au même prix. Le ciment, plus lourd, est le plus robuste ; la résine, plus légère, facilite le transport et la pose.'],['Puis-je choisir mes couleurs ?','Oui, parmi les références de notre nuancier (1018, 1042…).'],['Réalisez-vous des pièces sur mesure ?','Oui, envoyez-nous vos dimensions et une photo de l’emplacement.'],['Comment se passe la commande ?','Devis gratuit sous 24 h, validation, acompte, puis fabrication.'],['Quels sont les délais ?','Comptez '+site.leadTime+' de fabrication, puis le transport.'],['Livrez-vous à l’étranger ?','Oui, au Maroc, en Europe et à l’international, en caisse bois sur mesure.'],['Comment entretenir le zellige ?','Eau tiède, savon noir et chiffon doux ; évitez acides et abrasifs.'],['Comment choisir mes couleurs ?','Composez votre palette dans le nuancier puis envoyez-nous les références sur WhatsApp.']];
 return <main id="accueil" className="product-page product-premium">
 <JsonLd data={productLd({product:p,category:c,url,image:img,images:(fountainGallery[p.id]||[]).map(g=>g.src),description:p.desc+' '+d.design,dims,material:'Zellige de Fès (terre cuite émaillée taillée à la main)'})}/>
 <JsonLd data={breadcrumbLd([['Accueil','/'],['Catalogue','/catalogue'],[c.name,categoryUrl(c.id)],[p.name,url]])}/>
 <JsonLd data={faqLd(faqs)}/>
 <JsonLd data={webPageLd({type:'ItemPage',name:p.name,description:p.desc,path:url,image:img})}/>
 <div className="shell">
 <div className="product-topline"><nav className="breadcrumbs" aria-label="Fil d’Ariane"><Link href="/">Accueil</Link><span> / </span><Link href="/catalogue">Catalogue</Link><span> / </span><Link href={categoryUrl(c.id)}>{c.name}</Link><span> / </span><span aria-current="page">{p.name}</span></nav><Link href={categoryUrl(c.id)} className="product-category-link">Collection {c.name}</Link></div>
 <section className="product-page-layout" aria-labelledby="productTitle">
 <div className="product-media"><ProductGallery product={p} main={img} extra={extra} scenes={fountainGallery[p.id]||[]} detail={p.image?p.image.replace('.webp','-detail.webp'):undefined} focus={p.image?'50% 40%':{'arch-fountain':'50% 42%','garden-fountain':'50% 72%',table:'50% 20%','table-round':'50% 28%',basin:'50% 55%','basin-round':'50% 58%','basin-double':'50% 58%','mirror-arch':'22% 50%','mirror-round':'18% 50%','mirror-rect':'18% 50%',panel:'50% 50%','panel-round':'50% 50%','planter-round':'50% 66%',pot:'50% 70%','planter-rect':'50% 70%'}[dims?.outline]}/><Promises compact className="promises-desktop"/></div>
 <div className="product-page-copy"><h1 id="productTitle" style={{"--len":p.name.length}}>{p.name}</h1>{standard&&<p className="aeo-answer"><strong>En bref :</strong> {p.name} (réf. {p.id}) est une fontaine murale en zellige de Fès, fabriquée à la main dans notre atelier de Marrakech. Taille standard 120 × 80 cm à {formatPrice(p.price)}, support ciment ou résine au même prix ; dimensions et couleurs sur mesure sur devis.</p>}<p className="product-description">{p.desc} {d.design}</p>
 <ul className="product-highlights"><li><Icon name="check" size={16}/><span><strong>Motif</strong> {d.highlight}</span></li><li><Icon name="check" size={16}/><span><strong>Idéal pour</strong> {d.space.toLowerCase()}</span></li><li><Icon name="check" size={16}/><span><strong>Fait main</strong> à Marrakech, en zellige de Fès</span></li></ul>
 {p.price!=null?<div className="product-price-line"><span>À partir de</span><p className="product-page-price">{formatPrice(p.price)}</p><span className="price-eur">{formatEur(p.price)}</span></div>:<div className="product-price-line"><p className="product-page-price price-request">Prix sur demande</p><span>Devis gratuit sous 24 h</span></div>}
 {variants.length>0&&<div className="variant-picker"><p>Coloris : <strong>{p.finish}</strong></p><ul><li><span className="variant-thumb is-current" aria-current="true"><Image src={img} alt={p.finish} width={64} height={80}/></span></li>{variants.map(v=><li key={v.id}><Link href={productUrl(v)} className="variant-thumb" title={v.finish} aria-label={v.name+' — '+v.finish}><Image src={productImage(v)} alt="" width={64} height={80}/></Link></li>)}</ul></div>}
 <dl className="product-essentials"><div><dt>Dimensions</dt><dd>{dimText}</dd></div><div><dt>Couleurs</dt><dd>{p.finish}</dd></div><div><dt>Référence</dt><dd>{p.id}</dd></div></dl>
 <div className="product-primary-actions"><a href={whatsappUrl(quoteMessage(p))} target="_blank" rel="noopener" className="button button-whatsapp" data-track="whatsapp_product"><Icon name="whatsapp"/><span className="label-long">Demander un devis gratuit</span><span className="label-short">Devis gratuit</span></a><a href="#projet" className="button button-outline">Personnaliser<Icon name="arrow" size={16}/></a></div>
 <p className="lead-time">Fabrication en {site.leadTime} · Réponse sous 24 h</p>
 <p className="product-alt-links"><Link href={'/nuancier'}>Choisir mes couleurs dans le nuancier</Link><span aria-hidden="true">·</span><Link href={'/contact?produit='+encodeURIComponent(p.name)}>Demander un devis par email</Link></p>
 <Promises compact className="promises-mobile"/>
 </div></section>
 </div>
 <section className="dimension-band" id="dimensions" aria-labelledby="dimTitle"><div className="shell dimension-grid">
 {dims?<ProductBlueprint dims={dims} name={p.name}/>:null}
 <div className="dimension-copy">
 <h2 id="dimTitle">{standard?'Taille standard : 120 × 80 cm · '+formatPrice(p.price):dims?'Dimensions du modèle : '+dimText:'Dimensions sur mesure'}</h2>
 <p>{standard?'Cette fontaine est présentée dans sa taille de base : 120 cm de hauteur pour 80 cm de largeur, au prix de '+formatPrice(p.price)+', support ciment ou résine au choix. Elle convient à la plupart des patios, entrées et murs de jardin.':'Les dimensions présentées sont celles du modèle de référence.'} Chaque pièce étant fabriquée à la commande, nous l’adaptons à votre espace sans surcoût de conception.</p>
 <ul className="dimension-list"><li><Icon name="ruler" size={18}/><span><strong>Sur mesure</strong>{c.id==='fontaines'?'Plus grande ou plus compacte, bassin plus profond, robinet repositionné.':'Largeur, hauteur et proportions adaptées à votre projet.'}</span></li><li><Icon name="hand" size={18}/><span><strong>Couleurs et motif</strong>Le même dessin dans la palette de votre choix.</span></li><li><Icon name="truck" size={18}/><span><strong>Livraison</strong>Caisse bois sur mesure, {site.delivery}.</span></li></ul>
 <div className="dimension-actions"><a className="button button-gold" href={whatsappUrl(quoteMessage(p)+' Voici les dimensions de mon mur : ')} target="_blank" rel="noopener" data-track="whatsapp_dimensions"><Icon name="ruler"/>Envoyer mes dimensions</a><a className="light-link text-link" href="#projet">Configurer mon projet <Icon name="arrow" size={16}/></a></div>
 </div></div></section>
 <section className="section shell product-specs-section" id="caracteristiques"><div className="section-heading"><h2>Caractéristiques</h2><p>Matière, utilisation, fabrication : tout ce qu’il faut savoir sur {p.name}.</p></div>
 <div className="spec-grid">{specGroups.map(([title,rows],gi)=><section key={title} className="spec-group"><h3><span className="feature-icon"><Icon name={['ruler','palette','sun','truck'][gi]} size={18}/></span>{title}</h3><dl>{rows.map(([l,v])=><div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}</dl></section>)}</div>
 <div className="support-choice"><h3>Deux supports au choix, même prix</h3><ul>{SUPPORTS.map(([n,txt],i)=><li key={n}><span className="feature-icon"><Icon name={i?'leaf':'shield'} size={20}/></span><div><strong>{n}</strong><p>{txt}</p></div></li>)}</ul></div>
 <div className="practical-grid"><div><h3><span className="feature-icon"><Icon name="tools" size={18}/></span>Préparer l’installation</h3><ul>{family.pros.map(point=><li key={point}>{point}</li>)}</ul></div><div><h3><span className="feature-icon"><Icon name="sparkle" size={18}/></span>Entretien</h3><p>{family.care}</p></div></div></section>
 <section className="product-editorial section" id="description"><div className="shell editorial-grid"><div className="editorial-text"><h2>{d.title}</h2><p>{d.use}</p><p>{c.id==='fontaines'?'Son décor, '+d.highlight.toLowerCase()+', est composé tesselle par tesselle, en zellige de Fès, par nos artisans de Marrakech. Le panneau mural et le bassin forment un ensemble, pensé pour être installé contre un mur porteur et raccordé simplement.':d.design}</p><ul className="editorial-features">{(editorialFeatures[c.id]||editorialFeatures.default).map(([ic,t,txt])=><li key={t}><span className="feature-icon"><Icon name={ic} size={20}/></span><span><strong>{t}</strong>{txt}</span></li>)}</ul><a href="#projet" className="text-link">Adapter cette création à mon espace <Icon name="arrow" size={16}/></a></div><figure className="editorial-image"><Image src={((fountainGallery[p.id]||[]).find(g=>g.scene)||(fountainGallery[p.id]||[])[0]||{src:img}).src} alt={p.name+' en zellige '+p.finish.toLowerCase()+' installée'} width={p.image?960:512} height={p.image?1200:512} sizes="(max-width: 850px) 100vw, 50vw"/></figure></div></section>
 <section className="section shell placements" aria-labelledby="placeTitle"><div className="section-heading"><h2 id="placeTitle">Où l’installer ?</h2><p>Quelques idées pour imaginer votre {c.id==='fontaines'?'fontaine':'pièce'} en zellige.</p></div>
 <ol className="placement-list">{placements[c.id].map(([t,txt],i)=><li key={t}><span className="feature-icon feature-icon-lg"><Icon name={placementIcons[c.id][i]} size={24}/></span><h3>{t}</h3><p>{txt}</p></li>)}</ol></section>
 <section className="product-project section" id="projet"><div className="shell">{c.id==='fontaines'?<><div className="section-heading"><h2>Configurez votre fontaine</h2><p>Choisissez la taille et les émaux zone par zone : l’aperçu se met à jour en direct. Nous vous envoyons un devis ferme sous 24 h.</p></div><FountainConfigurator product={p}/></>:<><div className="section-heading"><h2>Configurez votre {p.name}</h2><p>Choisissez la taille et vos émaux zone par zone, avec leurs codes. Nous vous envoyons un devis ferme sous 24 h.</p></div><ProductConfigurator product={p} image={img} standardSize={dimText}/></>}</div></section>
 <section className="section shell product-order" aria-labelledby="orderTitle"><div className="section-heading"><h2 id="orderTitle">Comment se passe votre commande</h2><p>Un interlocuteur unique, du premier message à la livraison.</p></div><ol className="steps">{orderSteps.map(([t,txt],i)=><li key={t}><span className="step-num">{i+1}</span><h3>{t}</h3><p>{txt}</p></li>)}</ol></section>
 <section className="section shell product-faq" id="questions"><div className="section-heading"><h2>Questions sur ce modèle</h2></div><FaqList items={faqs}/></section>
 <section className="section shell guide-links-section" aria-labelledby="learnTitle"><div className="section-heading"><h2 id="learnTitle">Pour aller plus loin</h2></div><ul className="guide-links">{guideLinks.map(([href,t,txt],i)=><li key={href}><Link href={href}><span className="feature-icon"><Icon name={guideIcons[i]} size={20}/></span><strong>{t}</strong><span>{txt}</span><Icon name="arrow" size={16}/></Link></li>)}</ul></section>
 <section className="section shell related-products" aria-labelledby="relatedTitle"><div className="section-heading"><h2 id="relatedTitle">Dans la même collection</h2></div><div className="catalog-grid">{related.map(x=><ProductCard key={x.id} product={x}/>)}</div><div className="catalog-end"><Link href={categoryUrl(c.id)} className="text-link">Voir toute la collection {c.name} <Icon name="arrow" size={16}/></Link></div></section>
 <div className="sticky-cta"><div><strong>{p.name}</strong><span>{p.price!=null?'dès '+formatPrice(p.price)+' · '+formatEur(p.price):'Prix sur demande'}</span></div><a href={whatsappUrl(quoteMessage(p))} target="_blank" rel="noopener" className="button button-whatsapp" data-track="whatsapp_sticky"><Icon name="whatsapp"/>Devis gratuit</a></div>
 </main>;
}
