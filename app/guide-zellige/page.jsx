import Link from 'next/link';
import Image from 'next/image';
import {categories,products,formatPrice,categoryUrl,priced} from '../../lib/catalogue';
import {site,whatsappUrl} from '../../lib/site';
import {JsonLd,faqLd,breadcrumbLd,abs,webPageLd} from '../../lib/seo';
import Icon from '../../components/Icon';
import FaqList from '../../components/FaqList';
import {guideExtraFaqs} from '../../lib/faqs';

const url='/guide-zellige';
const updated='2026-12-23';
const title='Le zellige de Fès : fabrication, prix, entretien et conseils';
const description='Guide complet du zellige marocain : définition, fabrication artisanale à Fès, couleurs, prix des fontaines et tables, usage extérieur, entretien et commande depuis l’étranger.';

export const metadata={title,description,alternates:{canonical:url},openGraph:{type:'article',url,title,description,images:[{url:'/img/artisan.webp',width:1024,height:1536,alt:'Artisan taillant du zellige à Fès'}]}};

const steps=[
 ['Extraction et préparation de l’argile','L’argile grise de la région de Fès est extraite, trempée puis malaxée pour obtenir une pâte homogène.'],
 ['Façonnage et séchage','La pâte est étalée en carreaux carrés d’environ 10 × 10 cm, séchés plusieurs jours au soleil.'],
 ['Première cuisson','Les carreaux sont cuits au four : on obtient le biscuit, une terre cuite dure et poreuse.'],
 ['Émaillage et seconde cuisson','Chaque carreau reçoit un émail coloré à base d’oxydes métalliques, puis repasse au four. L’émail devient brillant et légèrement irrégulier.'],
 ['Taille au marteau','Le tailleur découpe chaque tesselle au menqach, un marteau à double tranchant, en suivant des gabarits. C’est l’étape la plus longue.'],
 ['Assemblage par le maâlem','Le maître artisan pose les tesselles face contre le sol, à l’envers, en composant le motif de mémoire. Un mortier est coulé au dos, puis le panneau est retourné.']
];

const compare=[
 ['','Zellige de Fès','Carreau de ciment','Mosaïque industrielle'],
 ['Matière','Terre cuite émaillée','Ciment et pigments','Céramique ou verre'],
 ['Fabrication','Taillé et assemblé à la main','Moulé et pressé','Découpe machine'],
 ['Aspect','Reflets, nuances et bords irréguliers','Mat, motifs imprimés dans la masse','Uniforme et régulier'],
 ['Motifs','Géométrie composée tesselle par tesselle','Motif répété par carreau','Trames standard'],
 ['Sur mesure','Forme, taille et motif libres','Limité au format du carreau','Limité']
];

const faqs=[
 ['Qu’est-ce que le zellige ?','Le zellige (ou zellij) est une mosaïque marocaine faite de petites tesselles de terre cuite émaillée, taillées à la main puis assemblées en motifs géométriques. Fès en est le principal centre de production.'],
 ['Combien coûte une fontaine en zellige ?','Chez Zellij Fassi, une fontaine murale en taille standard (120 × 80 cm) coûte 5 200 MAD, sur support ciment ou résine au même prix. Une taille sur mesure fait l’objet d’un devis gratuit, selon les dimensions, le motif et le système d’eau.'],
 ['Le zellige résiste-t-il au gel ?','Le zellige est une terre cuite poreuse : en climat froid, les cycles gel-dégel peuvent fissurer l’émail. Pour l’extérieur, on recommande un traitement hydrofuge, un support drainant et, pour les pièces mobiles, un abri pendant l’hiver.'],
 ['Comment entretenir le zellige ?','Un chiffon doux et de l’eau tiède avec un peu de savon noir suffisent. Évitez les produits acides, javellisés ou abrasifs, qui ternissent l’émail et attaquent les joints.'],
 ['Pourquoi le zellige n’est-il pas parfaitement régulier ?','Chaque tesselle est émaillée et taillée à la main : les variations de teinte, de reflet et de forme sont la signature du fait main et non un défaut.'],
 ['Peut-on commander du zellige depuis la France ou l’étranger ?','Oui. Zellij Fassi fabrique chaque pièce dans son atelier de Marrakech, avec du zellige de Fès, en '+site.leadTime+', puis l’expédie en caisse bois sur mesure au Maroc, en Europe et à l’international. Hors Maroc, des droits ou une TVA d’importation peuvent s’appliquer selon le pays.']
].concat(guideExtraFaqs);

const glossary=[
 ['Zellige / zellij','Mosaïque de tesselles de terre cuite émaillée, taillées à la main.'],
 ['Tesselle','Petite pièce de zellige taillée dans un carreau émaillé, qui compose le motif.'],
 ['Maâlem','Maître artisan qui conçoit et assemble les compositions.'],
 ['Menqach','Marteau à double tranchant utilisé pour tailler les tesselles.'],
 ['Khatem','Étoile à huit branches, motif central de nombreuses compositions.'],
 ['Bejmat','Brique de terre cuite émaillée, rectangulaire, posée en sol ou en mur.']
];

export default function Guide(){
 const ranges=categories.map(c=>{const ps=priced(products.filter(p=>p.category===c.id)).map(p=>p.price);return ps.length?[c,Math.min(...ps),Math.max(...ps)]:[c,null,null];});
 const all=priced(products).map(p=>p.price);
 const articleLd={'@context':'https://schema.org','@type':'Article',headline:title,description,image:abs('/img/artisan.webp'),datePublished:updated,dateModified:updated,inLanguage:'fr',mainEntityOfPage:abs(url),author:{'@type':'Organization',name:'Atelier Zellij Fassi',url:abs('/')},publisher:{'@id':abs('/')+'#organisation'}};
 const howToLd={'@context':'https://schema.org','@type':'HowTo',name:'Comment le zellige est fabriqué à Fès',step:steps.map(([n,t],i)=>({'@type':'HowToStep',position:i+1,name:n,text:t}))};
 const toc=[['definition','Qu’est-ce que le zellige ?'],['fabrication','Comment est-il fabriqué ?'],['couleurs','Couleurs et motifs'],['comparatif','Zellige, carreau de ciment ou mosaïque ?'],['prix','Combien coûte le zellige ?'],['exterieur','Intérieur, extérieur et gel'],['entretien','Entretien'],['commander','Commander depuis l’étranger'],['glossaire','Glossaire'],['faq','Questions fréquentes']];
 return <main id="accueil" className="guide">
 <JsonLd data={articleLd}/><JsonLd data={webPageLd({name:title,description,path:url,image:'/img/artisan.webp'})}/><JsonLd data={howToLd}/><JsonLd data={faqLd(faqs)}/><JsonLd data={breadcrumbLd([['Accueil','/'],['Guide du zellige',url]])}/>
 <section className="page-hero"><div className="shell">
 <nav className="breadcrumbs" aria-label="Fil d’Ariane"><Link href="/">Accueil</Link> / <span aria-current="page">Guide du zellige</span></nav>
 <header className="guide-head"><h1>{title}</h1><p className="guide-lead">Le zellige est une mosaïque de terre cuite émaillée, taillée et assemblée à la main, dont Fès est le berceau. Ce guide, rédigé par l’atelier Zellij Fassi de Marrakech, explique comment il est fabriqué, ce qu’il coûte, où l’utiliser et comment l’entretenir.</p><p className="guide-meta">Par l’atelier Zellij Fassi, Marrakech · Mis à jour le <time dateTime={updated}>23 décembre 2026</time></p></header></div></section>
 <div className="shell">
 <div className="guide-layout">
 <aside className="guide-toc" aria-label="Sommaire"><p>Sommaire</p><ol>{toc.map(([id,t])=><li key={id}><a href={'#'+id}>{t}</a></li>)}</ol></aside>
 <article className="guide-body">

 <section id="definition"><h2>Qu’est-ce que le zellige ?</h2>
 <p className="answer">Le zellige (de l’arabe <em>zellij</em>) est une mosaïque marocaine composée de tesselles de terre cuite émaillée, taillées une à une au marteau puis assemblées en motifs géométriques.</p>
 <p>Pratiqué à Fès depuis le Moyen Âge, il orne les palais, les médersas, les fontaines publiques et les riads. Contrairement à un carrelage, le zellige ne se pose pas carreau par carreau : le motif est composé à partir de dizaines de formes de tesselles différentes, chacune taillée à la main.</p></section>

 <section id="fabrication"><h2>Comment le zellige est-il fabriqué ?</h2>
 <p className="answer">La fabrication passe par six étapes manuelles, de l’argile brute à l’assemblage du motif par le maâlem.</p>
 <ol className="guide-steps">{steps.map(([n,t])=><li key={n}><h3>{n}</h3><p>{t}</p></li>)}</ol>
 <figure className="guide-figure"><Image src="/img/artisan.webp" alt="Artisan de Fès taillant des tesselles de zellige au marteau" width={1024} height={1536} sizes="(max-width: 850px) 100vw, 720px"/><figcaption>La taille des tesselles au menqach, à l’atelier.</figcaption></figure></section>

 <section id="couleurs"><h2>Quelles sont les couleurs et les motifs du zellige ?</h2>
 <p className="answer">Les couleurs traditionnelles sont le blanc, le noir, le vert, le bleu de Fès, le miel, le turquoise et le rouge brique, obtenues à partir d’oxydes métalliques.</p>
 <p>Les motifs reposent sur la géométrie : étoiles à huit, douze ou seize branches (le <em>khatem</em>), rosaces, entrelacs et damiers. Une même composition peut être déclinée dans d’autres couleurs, ce qui permet d’adapter une fontaine ou une table à un intérieur précis.</p></section>

 <section id="comparatif"><h2>Zellige, carreau de ciment ou mosaïque : quelle différence ?</h2>
 <p className="answer">Le zellige est la seule des trois à être taillée à la main dans une terre cuite émaillée, ce qui lui donne ses reflets et ses nuances.</p>
 <div className="guide-table-wrap"><table className="guide-table"><thead><tr>{compare[0].map((h,i)=><th key={i} scope="col">{h}</th>)}</tr></thead><tbody>{compare.slice(1).map(r=><tr key={r[0]}><th scope="row">{r[0]}</th>{r.slice(1).map((v,i)=><td key={i}>{v}</td>)}</tr>)}</tbody></table></div></section>

 <section id="prix"><h2>Combien coûte une pièce en zellige ?</h2>
 <p className="answer">Chez Zellij Fassi, une fontaine murale standard de 120 × 80 cm coûte 5 200 MAD, sur support ciment ou résine au même prix ; une taille sur mesure fait l’objet d’un devis.</p>
 <div className="guide-table-wrap"><table className="guide-table"><thead><tr><th scope="col">Famille</th><th scope="col">À partir de</th><th scope="col">Jusqu’à</th></tr></thead><tbody>{ranges.map(([c,min,max])=><tr key={c.id}><th scope="row"><Link href={categoryUrl(c.id)}>{c.name}</Link></th>{min==null?<td colSpan={2}>Sur devis, selon dimensions</td>:<><td>{formatPrice(min)}</td><td>{formatPrice(max)}</td></>}</tr>)}</tbody></table></div>
 <p>Le prix dépend de quatre facteurs : la surface de zellige, la finesse du motif (plus les tesselles sont petites, plus la taille est longue), le nombre de couleurs et la structure (bassin, pompe, piètement). Le transport et l’emballage sont chiffrés dans le devis.</p></section>

 <section id="exterieur"><h2>Peut-on utiliser le zellige en extérieur ?</h2>
 <p className="answer">Oui, le zellige s’utilise en extérieur, mais il craint les cycles de gel et dégel dans les climats froids.</p>
 <ul><li><strong>Climat doux</strong> (Maroc, sud de l’Europe) : fontaines, tables et jardinières vivent dehors toute l’année.</li><li><strong>Climat froid</strong> : appliquez un hydrofuge, assurez un bon drainage et rentrez ou protégez les pièces mobiles en hiver.</li><li><strong>Fontaines</strong> : videz le bassin et la pompe avant les premières gelées.</li></ul></section>

 <section id="entretien"><h2>Comment entretenir le zellige ?</h2>
 <p className="answer">De l’eau tiède, un peu de savon noir et un chiffon doux suffisent pour un entretien courant.</p>
 <ul><li>Évitez les produits acides, javellisés ou abrasifs, qui ternissent l’émail et attaquent les joints.</li><li>Renouvelez l’hydrofuge des joints tous les un à deux ans sur les pièces exposées à l’eau.</li><li>Sur une table, utilisez des sous-verres et des dessous-de-plat pour éviter les chocs thermiques.</li></ul></section>

 <section id="commander"><h2>Comment commander du zellige depuis l’étranger ?</h2>
 <p className="answer">Vous envoyez votre projet, vous recevez un devis ferme, puis la pièce est fabriquée dans notre atelier de Marrakech et expédiée en caisse bois jusqu’à chez vous.</p>
 <ol><li>Envoyez le modèle souhaité, vos dimensions et une photo de l’espace.</li><li>Recevez une proposition de couleurs, de motif et un devis sous 24 h.</li><li>Après validation et acompte, la fabrication dure {site.leadTime}, avec photos de l’avancement.</li><li>Livraison au Maroc, en Europe et à l’international. Hors Maroc, des droits ou une TVA d’importation peuvent s’appliquer.</li></ol></section>

 <section id="glossaire"><h2>Glossaire du zellige</h2>
 <dl className="guide-glossary">{glossary.map(([t,dfn])=><div key={t}><dt>{t}</dt><dd>{dfn}</dd></div>)}</dl></section>

 <section id="faq"><h2>Questions fréquentes sur le zellige</h2>
 <FaqList items={faqs}/></section>


 </article>
 <aside className="guide-aside"><div className="guide-cta"><h2>Un projet en zellige ?</h2><p>Envoyez-nous une photo de votre espace : nous vous répondons avec une proposition et un devis sous 24 h.</p><ul className="guide-cta-list"><li><Icon name="check" size={16}/>Zellige de Fès, fait main à Marrakech</li><li><Icon name="check" size={16}/>Sur mesure, toutes dimensions</li><li><Icon name="check" size={16}/>Livraison protégée en caisse bois</li></ul><a className="button button-whatsapp" href={whatsappUrl('Bonjour Zellij Fassi, j’ai lu votre guide et j’ai un projet en zellige.')} target="_blank" rel="noopener" data-track="whatsapp_guide"><Icon name="whatsapp"/>Demander un devis gratuit</a></div></aside></div></div>
 </main>;
}
