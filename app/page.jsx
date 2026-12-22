import Link from 'next/link';
import { categories, products } from '../lib/catalogue';
import {CatalogArt,CategoryCard,ProductCard} from '../components/CatalogCards';
export default function Home(){
 const colors=['#013673','#14649B','#B37702','#01204C','#D59A16','#14649B'];
 return <main id="accueil">
 <section className="hero shell">
 <div className="hero-copy"><h1>Zellige marocain,<br/>façonné à Fès.</h1><p>Découvrez nos fontaines, tables, vasques, miroirs et objets décoratifs en zellige marocain. Inspirées du savoir-faire de Fès, nos collections associent motifs traditionnels, couleurs authentiques et lignes intemporelles pour sublimer vos intérieurs, patios, jardins et riads.</p><div className="actions"><a className="button" href="#collections">Découvrir les collections <span>↗</span></a><Link className="text-link" href="/catalogue.html">Voir les créations <span>↗</span></Link></div></div>
 <figure className="hero-picture catalog-hero"><CatalogArt category={categories[0]} label="Illustration de fontaine marocaine en zellige"/><figcaption>Fontaines de Fès</figcaption></figure>
 </section>
 <div className="frieze" id="frieze" aria-hidden="true">{Array.from({length:60},(_,i)=><span key={i} style={{'--tile':colors[i%colors.length]}}/>)}</div>
 <section className="section shell" id="collections"><div className="section-heading"><h2>Nos collections</h2><p>Six univers de créations artisanales pour aménager et décorer votre maison, jardin ou riad.</p></div><div id="categories" className="category-grid">{categories.map(c=><CategoryCard key={c.id} category={c}/>)}</div></section>
 <section className="section shell featured-section" id="nuancier"><div className="section-heading"><h2>Les créations à découvrir</h2><p>Une sélection de pièces pour imaginer votre intérieur et vos extérieurs.</p></div><div id="featuredProducts" className="catalog-grid">{categories.map(c=><ProductCard key={c.id} product={products.find(p=>p.category===c.id)}/>)}</div><div className="catalog-end"><Link href="/catalogue.html" className="button">Voir toutes les créations <span>↗</span></Link><p className="caption">Catalogue de démonstration : références, prix, dimensions et visuels indicatifs.</p></div></section>
 <section className="heritage" id="savoir-faire"><div className="shell heritage-intro"><div className="heritage-note"><h2>Le savoir-faire de Fès</h2><p>La découpe du zellige, la couleur de l’émail et la précision des assemblages inspirent des objets qui portent l’identité du Maroc.</p></div><figure className="archive-photo"><img src="/img/artisan.png" alt="Illustration du travail artisanal du zellige" loading="lazy"/></figure></div></section>
 <section className="section shell" id="sur-mesure"><div className="section-heading"><h2>Une pièce adaptée à votre espace</h2><p>Fontaines, tables, miroirs et compositions décoratives : découvrez les possibilités de créations en zellige pour votre projet.</p><Link href="/catalogue.html" className="text-link">Explorer le catalogue <span>↗</span></Link></div></section>
 </main>;
}
