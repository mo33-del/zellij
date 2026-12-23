import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import {SITE_URL,organizationLd,websiteLd,JsonLd} from '../lib/seo';
export const metadata={
 icons:{icon:'/brand/zellij-fassi-logo.webp',apple:'/brand/zellij-fassi-logo.webp'},
 metadataBase:new URL(SITE_URL),
 title:{default:'Zellij Fassi — Fontaines et mobilier en zellige fait main à Fès',template:'%s — Zellij Fassi'},
 description:'Fontaines, tables, vasques et miroirs en zellige marocain taillé main à Fès. Sur mesure, livraison protégée, devis gratuit sous 24 h.',
 applicationName:'Zellij Fassi',
 authors:[{name:'Atelier Zellij Fassi',url:SITE_URL}],
 creator:'Zellij Fassi',publisher:'Zellij Fassi',
 robots:{index:true,follow:true,googleBot:{index:true,follow:true,'max-image-preview':'large','max-snippet':-1}},
 openGraph:{type:'website',locale:'fr_FR',siteName:'Zellij Fassi',url:SITE_URL,images:[{url:'/img/catalog-fontaines.webp',width:512,height:512,alt:'Fontaine en zellige de Fès'}]},
 twitter:{card:'summary_large_image'}
};
export default function RootLayout({children}){
 return <html lang="fr"><head><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/><link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=DM+Sans:wght@400;500;600&family=Noto+Naskh+Arabic:wght@500;600&display=swap" rel="stylesheet"/><JsonLd data={organizationLd}/><JsonLd data={websiteLd}/></head><body><Header/>{children}<Footer/></body></html>;
}
