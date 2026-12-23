import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
export const metadata={
 icons:{icon:'/brand/zellij-fassi-logo.webp',apple:'/brand/zellij-fassi-logo.webp'},
 metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3056'),
 title:{default:'Zellij Fassi — Fontaines et mobilier en zellige fait main à Fès',template:'%s — Zellij Fassi'},
 description:'Fontaines, tables, vasques et miroirs en zellige marocain taillé main à Fès. Sur mesure, livraison protégée, devis gratuit sous 24 h.',
 openGraph:{type:'website',locale:'fr_FR',siteName:'Zellij Fassi',images:[{url:'/img/catalog-fontaines.webp',width:512,height:512,alt:'Fontaine en zellige de Fès'}]}
};
export default function RootLayout({children}){
 return <html lang="fr"><head><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/><link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=DM+Sans:wght@400;500;600&family=Noto+Naskh+Arabic:wght@500;600&display=swap" rel="stylesheet"/></head><body><Header/>{children}<Footer/></body></html>;
}
