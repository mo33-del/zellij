import Link from 'next/link';
import Icon from '../../components/Icon';
import ZelligePattern from '../../components/ZelligePattern';
import NuancierExplorer from '../../components/NuancierExplorer';
import {GLAZES} from '../../lib/glazes';
import {JsonLd,breadcrumbLd,faqLd,webPageLd,colorListLd} from '../../lib/seo';
import FaqList from '../../components/FaqList';
import {nuancierFaqs as faqs} from '../../lib/faqs';

export const metadata={title:'Nuancier des émaux de zellige',description:'Le nuancier des émaux Zellij Fassi : blancs, terres, rouges, verts et bleus de Fès. Composez votre palette et demandez vos échantillons de zellige.',alternates:{canonical:'/nuancier'}};


export default function Nuancier(){
 return <main id="accueil" className="nuancier-page">
 <JsonLd data={breadcrumbLd([['Accueil','/'],['Nuancier','/nuancier']])}/><JsonLd data={faqLd(faqs)}/><JsonLd data={webPageLd({type:'CollectionPage',name:'Nuancier des émaux de zellige',description:metadata.description,path:'/nuancier'})}/><JsonLd data={colorListLd(GLAZES)}/>
 <section className="nuancier-hero">
  <ZelligePattern id="hero-pattern" colors={{bg:'#0A2240',star:'#0D3B7A',accent:'#C98A12',line:'rgba(255,255,255,.08)'}} size={140}/>
  <div className="nuancier-hero-glow" aria-hidden="true"/>
  <div className="shell nuancier-hero-inner">
   <nav className="breadcrumbs" aria-label="Fil d’Ariane"><Link href="/">Accueil</Link> / <span aria-current="page">Nuancier</span></nav>
   <h1>Le nuancier des émaux de Fès</h1>
   <p>{GLAZES.length} références d’émaux de Fès, des blancs aux bleus de nuit. Chaque teinte a sa référence : composez votre palette, voyez-la vivre dans un motif, puis envoyez-nous vos références sur WhatsApp.</p>
   <div className="nuancier-hero-strip" aria-hidden="true">{GLAZES.map(([n,c,h])=><i key={c} style={{background:h}}/>)}</div>
   <div className="actions"><a href="#nuancier" className="button button-gold">Composer ma palette<Icon name="arrow" size={16}/></a><Link href="/fontaines" className="light-link text-link">Voir les fontaines <Icon name="arrow" size={16}/></Link></div>
  </div>
 </section>
 <div className="shell inner-body" id="nuancier"><NuancierExplorer/></div>
 <section className="section shell nuancier-faq"><div className="section-heading"><h2>Bien choisir vos émaux</h2></div><FaqList items={faqs}/></section>
 </main>;
}
