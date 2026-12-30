import Link from 'next/link';
import Icon from '../../components/Icon';
import NuancierExplorer from '../../components/NuancierExplorer';
import {GLAZES} from '../../lib/glazes';
import {JsonLd,breadcrumbLd,faqLd,webPageLd,colorListLd} from '../../lib/seo';
import FaqList from '../../components/FaqList';
import {nuancierFaqs as faqs} from '../../lib/faqs';

export const metadata={title:'Nuancier des émaux de zellige',description:'Le nuancier des émaux Zellij Fassi : blancs, terres, rouges, verts et bleus de Fès. Composez la palette de votre fontaine, voyez-la appliquée en direct et envoyez-nous vos références.',alternates:{canonical:'/nuancier'}};


export default function Nuancier(){
 return <main id="accueil" className="nuancier-page">
 <JsonLd data={breadcrumbLd([['Accueil','/'],['Nuancier','/nuancier']])}/><JsonLd data={faqLd(faqs)}/><JsonLd data={webPageLd({type:'CollectionPage',name:'Nuancier des émaux de zellige',description:metadata.description,path:'/nuancier'})}/><JsonLd data={colorListLd(GLAZES)}/>
 <section className="page-hero nuancier-head"><div className="shell">
  <nav className="breadcrumbs" aria-label="Fil d’Ariane"><Link href="/">Accueil</Link> / <span aria-current="page">Nuancier</span></nav>
  <div className="nuancier-head-grid"><div className="guide-head"><h1>Composez la palette de votre fontaine</h1><p className="guide-lead">{GLAZES.length} références d’émaux de Fès. Choisissez une couleur pour chaque partie de la fontaine, voyez le résultat en direct, puis envoyez-nous votre palette sur WhatsApp : nous vous proposons le modèle et le devis.</p></div>
  <ol className="nuancier-steps"><li><span>1</span>Choisissez une partie</li><li><span>2</span>Cliquez sur un émail</li><li><span>3</span>Envoyez votre palette</li></ol></div>
  <div className="nuancier-hero-strip" aria-hidden="true">{GLAZES.map(([n,c,h])=><i key={c} style={{background:h}}/>)}</div>
 </div></section>
 <div className="shell inner-body" id="nuancier"><NuancierExplorer/></div>
 <section className="section shell nuancier-faq"><div className="section-heading"><h2>Bien choisir vos émaux</h2></div><FaqList items={faqs}/></section>
 </main>;
}
