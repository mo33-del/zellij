import Link from 'next/link';
import Image from 'next/image';
import PageHero from '../../components/PageHero';
import Icon from '../../components/Icon';
import {articles} from '../../lib/content/articles';
import ZelligePattern from '../../components/ZelligePattern';
import {blogCover} from '../../lib/blog-images';
import {JsonLd,webPageLd,itemListLd} from '../../lib/seo';
export const metadata={title:'Blog : fontaines et zellige marocain',description:'Conseils de l’atelier Zellij Fassi sur les fontaines en zellige : prix, installation, entretien, ciment ou résine, couleurs, importation et usage extérieur.',alternates:{canonical:'/blog'}};
const PAT=[['#E8E6E3','#282D7F','#F8BD5C'],['#E4DFDA','#205A3C','#8CC3C3'],['#E0CAA4','#644224','#BD5630'],['#E8E6E3','#228D98','#282D7F'],['#E8E6E3','#101111','#CB3334']];
export default function Blog(){
 return <main id="accueil" className="inner-page">
 <JsonLd data={webPageLd({type:'CollectionPage',name:'Blog Zellij Fassi',description:metadata.description,path:'/blog'})}/>
 <JsonLd data={itemListLd({name:'Articles du blog',path:'/blog',items:articles.map(a=>({url:'/blog/'+a.slug,name:a.h1,image:blogCover(a.slug)?.src||'/opengraph-image'}))})}/>
 <PageHero title="Conseils et guides sur les fontaines en zellige" path="/blog" crumb="Blog" lead="Prix, installation, entretien, choix des couleurs et du support : les réponses de notre atelier de Marrakech pour bien choisir votre fontaine."/>
 <div className="shell inner-body"><ul className="blog-grid">{articles.map((a,i)=><li key={a.slug}><Link href={'/blog/'+a.slug} className="blog-card"><span className="blog-card-img">{(c=>c?<Image src={c.src} alt={c.alt} width={800} height={450} sizes="(max-width: 850px) 100vw, 33vw"/>:<ZelligePattern id={'bp-'+a.slug} colors={{bg:PAT[i%5][0],star:PAT[i%5][1],accent:PAT[i%5][2],line:'rgba(0,0,0,.12)'}} size={56}/>)(blogCover(a.slug))}</span><span className="blog-card-body"><strong>{a.h1}</strong><span>{a.description}</span><small>{a.readTime} min de lecture <Icon name="arrow" size={14}/></small></span></Link></li>)}</ul></div>
 </main>;
}
