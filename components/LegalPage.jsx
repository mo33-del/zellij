import PageHero from './PageHero';
// Mise en page commune des pages légales : sommaire + sections.
export default function LegalPage({title,path,crumb,lead,updated,sections}){
 return <main id="accueil" className="inner-page">
 <PageHero title={title} path={path} crumb={crumb} lead={lead} meta={'Dernière mise à jour : '+updated}/>
 <div className="shell inner-body legal-layout">
 <nav className="guide-toc" aria-label="Sommaire"><p>Sommaire</p><ol>{sections.map(([t],i)=><li key={t}><a href={'#s'+(i+1)}>{t}</a></li>)}</ol></nav>
 <article className="guide-body legal-body">{sections.map(([t,body],i)=><section key={t} id={'s'+(i+1)}><h2>{t}</h2>{body}</section>)}</article>
 </div>
 </main>;
}
