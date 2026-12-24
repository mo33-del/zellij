import Link from 'next/link';
import {JsonLd,breadcrumbLd} from '../lib/seo';
// Hero compact des pages intérieures : fil d'Ariane, titre, introduction.
export default function PageHero({title,lead,path,crumb,meta}){
 return <section className="page-hero"><div className="shell">
 <JsonLd data={breadcrumbLd([['Accueil','/'],[crumb||title,path]])}/>
 <nav className="breadcrumbs" aria-label="Fil d’Ariane"><Link href="/">Accueil</Link> / <span aria-current="page">{crumb||title}</span></nav>
 <div className="guide-head"><h1>{title}</h1>{lead&&<p className="guide-lead">{lead}</p>}{meta&&<p className="guide-meta">{meta}</p>}</div>
 </div></section>;
}
