import Link from 'next/link';
export default function Footer(){
 return <footer><div className="shell footer-grid">
 <div><Link className="wordmark footer-mark" href="/"><img className="brand-logo" src="/brand/zellij-fassi-logo.png" alt="Zellij Fassi — Artisanat Marocain" width="1536" height="1024"/></Link><p>Créations artisanales marocaines.</p></div>
 <div><h3>Collections</h3><Link href="/catalogue.html?categorie=fontaines">Fontaines</Link><Link href="/catalogue.html?categorie=tables">Tables</Link><Link href="/catalogue.html?categorie=vasques">Vasques</Link></div>
 <div><h3>Décoration</h3><Link href="/catalogue.html?categorie=miroirs">Miroirs</Link><Link href="/catalogue.html?categorie=panneaux">Panneaux décoratifs</Link><Link href="/catalogue.html?categorie=jardinieres">Jardinières</Link></div>
 <div><h3>La maison</h3><Link href="/#savoir-faire">Savoir-faire</Link><Link href="/catalogue.html">Catalogue</Link><p>Catalogue provisoire.</p></div>
 </div><div className="shell footer-bottom"><span>© Zellij Fassi 2026</span><a href="#accueil">Retour en haut ↑</a></div></footer>;
}
