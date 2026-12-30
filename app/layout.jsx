import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Analytics from '../components/Analytics';
import Reveal from '../components/Reveal';
import {Cormorant_Garamond,DM_Sans} from 'next/font/google';
import {SITE_URL,organizationLd,websiteLd,JsonLd} from '../lib/seo';
const display=Cormorant_Garamond({subsets:['latin'],weight:['400','500','600'],variable:'--font-display',display:'swap'});
const body=DM_Sans({subsets:['latin'],weight:['400','500','600'],variable:'--font-body',display:'swap'});
export const metadata={
 icons:{icon:'/brand/zellij-fassi-logo.webp',apple:'/brand/zellij-fassi-logo.webp'},
 metadataBase:new URL(SITE_URL),
 title:{default:'Zellij Fassi — Fontaines et mobilier en zellige de Fès faits main à Marrakech',template:'%s — Zellij Fassi'},
 description:'Fontaines murales en zellige de Fès, fabriquées à la main à Marrakech. Taille standard 120 × 80 cm à 5 200 MAD ou sur mesure, livraison protégée, devis gratuit sous 24 h.',
 applicationName:'Zellij Fassi',
 authors:[{name:'Atelier Zellij Fassi',url:SITE_URL}],
 creator:'Zellij Fassi',publisher:'Zellij Fassi',
 robots:{index:true,follow:true,googleBot:{index:true,follow:true,'max-image-preview':'large','max-snippet':-1}},
 openGraph:{type:'website',locale:'fr_FR',siteName:'Zellij Fassi',url:SITE_URL},
 twitter:{card:'summary_large_image'}
};
export default function RootLayout({children}){
 return <html lang="fr" data-scroll-behavior="smooth" className={display.variable+' '+body.variable}><head><JsonLd data={organizationLd}/><JsonLd data={websiteLd}/></head><body><Header/>{children}<Footer/><Analytics/><Reveal/></body></html>;
}
