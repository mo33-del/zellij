import PageHero from './PageHero';
import FaqList from './FaqList';
import {JsonLd,webPageLd} from '../lib/seo';
// Mise en page commune des pages légales : sommaire + sections.
export default function LegalPage({title,path,crumb,lead,updated,sections,faqs}){
 return <main id="accueil" className="inner-page">
 <JsonLd data={webPageLd({name:title,description:lead||title,path})}/>
 <PageHero title={title} path={path} crumb={crumb} lead={lead} meta={'Dernière mise à jour : '+updated}/>
 <div className="shell inner-body legal-layout">
 <nav className="guide-toc" aria-label="Sommaire"><p>Sommaire</p><ol>{sections.map(([t],i)=><li key={t}><a href={'#s'+(i+1)}>{t}</a></li>)}</ol></nav>
 <article className="guide-body legal-body">{sections.map(([t,body],i)=><section key={t} id={'s'+(i+1)}><h2>{t}</h2>{body}</section>)}</article>
 </div>
 {faqs&&<section className="section shell page-faq"><div className="section-heading"><h2>Questions fréquentes</h2></div><FaqList items={faqs}/></section>}
 </main>;
}
