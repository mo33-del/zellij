import Link from 'next/link';
import Image from 'next/image';
import Icon from './Icon';
import FaqList from './FaqList';
import {ProductCard} from './CatalogCards';
import {products,productImage,productUrl,formatPrice} from '../lib/catalogue';
import {whatsappUrl,site} from '../lib/site';
import {JsonLd,breadcrumbLd,faqLd,webPageLd,itemListLd,abs} from '../lib/seo';
import {blogCover,blogInline} from '../lib/blog-images';

// Gabarit des pages de contenu (pages commerciales SEO, articles de blog) :
// H1, réponse rapide, sommaire, sections, « À retenir », sélection de fontaines, FAQ, CTA.
const pick=ids=>(ids||[]).map(id=>products.find(p=>p.id===id)).filter(Boolean);

function Block({b,inline}){
 if(typeof b==='string')return <p dangerouslySetInnerHTML={{__html:b}}/>;
 if(b.list)return <ul>{b.list.map((x,i)=><li key={i} dangerouslySetInnerHTML={{__html:x}}/>)}</ul>;
 if(b.steps)return <ol className="guide-steps">{b.steps.map(([t,d])=><li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>;
 if(b.table)return <div className="guide-table-wrap"><table className="guide-table"><thead><tr>{b.table.head.map(h=><th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{b.table.rows.map((r,i)=><tr key={i}>{r.map((c,j)=>j?<td key={j}>{c}</td>:<th key={j} scope="row">{c}</th>)}</tr>)}</tbody></table></div>;
 if(b.image){const p=products.find(x=>x.id===b.image);return p?<figure className="guide-figure"><Image src={productImage(p)} alt={p.name+' en zellige de Fès, '+p.finish.toLowerCase()} width={960} height={1200} sizes="(max-width: 850px) 100vw, 640px"/><figcaption>{p.name} · réf. {p.id}</figcaption></figure>:null;}
 if(b.figure)return inline?<figure className="guide-figure"><Image src={inline.src} alt={inline.alt} width={1200} height={800} sizes="(max-width: 850px) 100vw, 760px"/><figcaption>{inline.alt}</figcaption></figure>:null;
 if(b.note)return <p className="content-note">{b.note}</p>;
 return null;
}

export default function ContentPage({page,path,crumbs,kind='page',children}){
 const featured=pick(page.products),sidebar=kind==='article'?pick(page.sidebar||page.products).slice(0,3):[];
 const toc=page.sections.map(s=>[s.id,s.title]);
 const article=kind==='article',slug=path.split('/').pop(),cover=article?blogCover(slug):null,inline=article?blogInline(slug):null;
 const hasFigure=page.sections.some(s=>s.body.some(b=>b&&b.figure));
 const tocBox=<nav className={article?'article-toc':'guide-toc'} aria-label="Sommaire"><p>Sommaire</p><ol>{toc.map(([id,t])=><li key={id}><a href={'#'+id}>{t}</a></li>)}{page.faqs&&<li><a href="#faq">Questions fréquentes</a></li>}</ol></nav>;
 const breadcrumb=crumbs||[['Accueil','/'],[page.crumb||page.h1,path]];
 const msg=page.whatsapp||'Bonjour Zellij Fassi, je souhaite un devis pour une fontaine en zellige.';
 return <main id="accueil" className={'inner-page content-page content-'+kind}>
  <JsonLd data={breadcrumbLd(breadcrumb)}/>
  <JsonLd data={kind==='article'?{'@context':'https://schema.org','@type':'Article',headline:page.h1,description:page.description,datePublished:page.date,dateModified:page.updated||page.date,inLanguage:'fr',mainEntityOfPage:abs(path),image:cover?abs(cover.src):undefined,author:{'@type':'Organization',name:'Atelier Zellij Fassi',url:abs('/')},publisher:{'@id':abs('/')+'#organisation'}}:webPageLd({name:page.h1,description:page.description,path,image:featured[0]&&productImage(featured[0])})}/>
  {page.faqs&&<JsonLd data={faqLd(page.faqs)}/>}
  {featured.length>0&&<JsonLd data={itemListLd({name:page.h1,path,items:featured.map(p=>({url:productUrl(p),name:p.name,image:productImage(p)}))})}/>}
  <section className="page-hero"><div className="shell">
   <nav className="breadcrumbs" aria-label="Fil d’Ariane">{breadcrumb.map(([l,h],i)=>i<breadcrumb.length-1?<span key={h}><Link href={h}>{l}</Link> / </span>:<span key={h} aria-current="page">{l}</span>)}</nav>
   <div className="guide-head"><h1>{page.h1}</h1><p className="guide-lead">{page.lead}</p>{page.date&&<p className="guide-meta">Par l’atelier Zellij Fassi, Marrakech · Mis à jour le <time dateTime={page.updated||page.date}>{new Date(page.updated||page.date).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'})}</time>{page.readTime?' · '+page.readTime+' min de lecture':''}</p>}</div>
  </div></section>
  <div className="shell inner-body">
   <div className={article?'article-layout':'content-layout'}>
    {!article&&tocBox}
    <article className="guide-body">
     {cover&&<figure className="article-cover"><Image src={cover.src} alt={cover.alt} width={1600} height={900} sizes="(max-width: 850px) 100vw, 820px" priority/></figure>}
     <p className="answer"><strong>En bref : </strong>{page.answer}</p>
     {article&&tocBox}
     {page.sections.map((s,si)=><section key={s.id} id={s.id}><h2>{s.title}</h2>{s.body.map((b,i)=><Block key={i} b={b} inline={inline}/>)}{article&&!hasFigure&&si===1&&<Block b={{figure:true}} inline={inline}/>}</section>)}
     {page.keyPoints&&<section className="key-points" aria-labelledby="key-title"><h2 id="key-title">À retenir</h2><ul>{page.keyPoints.map(k=><li key={k}><Icon name="check" size={16}/><span dangerouslySetInnerHTML={{__html:k}}/></li>)}</ul></section>}
     {children}
     {page.links&&<section className="content-links"><h2>Pour aller plus loin</h2><ul className="guide-links">{page.links.map(([h,t,d])=><li key={h}><Link href={h}><span className="feature-icon"><Icon name="arrow" size={18}/></span><strong>{t}</strong><span>{d}</span><Icon name="arrow" size={16}/></Link></li>)}</ul></section>}
    </article>
    {kind==='article'&&<aside className="content-aside">
     <div className="guide-cta"><h2>Votre fontaine sur mesure</h2><p>Taille standard 120 × 80 cm à 5 200 MAD, ciment ou résine. Devis gratuit sous 24 h.</p><a className="button" href={whatsappUrl(msg)} target="_blank" rel="noopener" data-track="whatsapp_article"><Icon name="whatsapp"/>Demander un devis</a></div>
     {sidebar.length>0&&<div className="aside-products"><p>Fontaines associées</p>{sidebar.map(p=><Link key={p.id} href={productUrl(p)} className="aside-product"><Image src={productImage(p)} alt="" width={64} height={80}/><span><strong>{p.name}</strong><small>{formatPrice(p.price)} · réf. {p.id}</small></span></Link>)}</div>}
    </aside>}
   </div>
  </div>
  {featured.length>0&&<section className="section shell content-products"><div className="section-heading"><h2>{page.productsTitle||'Une sélection de fontaines'}</h2><p>Taille standard 120 × 80 cm à 5 200 MAD, réalisables sur mesure dans vos couleurs.</p></div><div className="catalog-grid">{featured.slice(0,kind==='article'?3:6).map(p=><ProductCard key={p.id} product={p}/>)}</div><div className="catalog-end"><Link href="/fontaines" className="text-link">Voir les {products.length} fontaines <Icon name="arrow" size={16}/></Link></div></section>}
  {page.faqs&&<section className="section shell page-faq" id="faq"><div className="section-heading"><h2>Questions fréquentes</h2></div><FaqList items={page.faqs}/></section>}
  <section className="final-cta"><div className="shell final-cta-inner"><div><h2>{page.ctaTitle||'Parlons de votre fontaine'}</h2><p>Envoyez-nous le modèle, vos dimensions et une photo de l’emplacement : proposition et devis sous 24 h.</p></div><div className="final-cta-actions"><a className="button button-whatsapp" href={whatsappUrl(msg)} target="_blank" rel="noopener" data-track={'whatsapp_'+kind}><Icon name="whatsapp"/>Écrire sur WhatsApp</a><a className="text-link light-link" href={'mailto:'+site.email}>Ou par email : {site.email}</a></div></div></section>
 </main>;
}
