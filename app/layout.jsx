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
 title:{default:'Zellij Fassi — Fontaines murales en zellige de Fès faites main à Marrakech',template:'%s — Zellij Fassi'},
 // Codes de vérification des outils webmasters (publics par nature) ; une variable chez l’hébergeur les remplace.
 verification:{
  google:process.env.NEXT_PUBLIC_GSC_VERIFICATION||'BtRgGsyfOpB83kUkM7KkMD5wqBdUyP4BC9QubHN6_Y4',
  ...(process.env.NEXT_PUBLIC_YANDEX_VERIFICATION&&{yandex:process.env.NEXT_PUBLIC_YANDEX_VERIFICATION}),
  other:{
   'msvalidate.01':process.env.NEXT_PUBLIC_BING_VERIFICATION||'2C48D8440FEB4B52E517079DA7342A08',
   ...(process.env.NEXT_PUBLIC_PINTEREST_VERIFICATION&&{'p:domain_verify':process.env.NEXT_PUBLIC_PINTEREST_VERIFICATION}),
   ...(process.env.NEXT_PUBLIC_FACEBOOK_VERIFICATION&&{'facebook-domain-verification':process.env.NEXT_PUBLIC_FACEBOOK_VERIFICATION})
  }
 },
 description:'Fontaines murales en zellige de Fès, fabriquées à la main à Marrakech. Taille standard 120 × 80 cm à 5 200 MAD ou sur mesure, livraison protégée, devis gratuit sous 24 h.',
 applicationName:'Zellij Fassi',
 authors:[{name:'Atelier Zellij Fassi',url:SITE_URL}],
 creator:'Zellij Fassi',publisher:'Zellij Fassi',
 robots:{index:true,follow:true,googleBot:{index:true,follow:true,'max-image-preview':'large','max-snippet':-1}},
 openGraph:{type:'website',locale:'fr_FR',siteName:'Zellij Fassi',url:SITE_URL},
 twitter:{card:'summary_large_image'}
};
export default function RootLayout({children}){
 return <html lang="fr" data-scroll-behavior="smooth" className={display.variable+' '+body.variable}><head><JsonLd data={organizationLd}/><JsonLd data={websiteLd}/></head><body>{process.env.NEXT_PUBLIC_GTM_ID!==''&&<noscript><iframe src={'https://www.googletagmanager.com/ns.html?id='+(process.env.NEXT_PUBLIC_GTM_ID||'GTM-K9NGWBJL')} height="0" width="0" style={{display:'none',visibility:'hidden'}}/></noscript>}<Header/>{children}<Footer/><Analytics/><Reveal/></body></html>;
}
