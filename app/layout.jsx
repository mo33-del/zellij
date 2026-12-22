import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
export const metadata={
 icons:{icon:'/brand/zellij-fassi-logo.png',apple:'/brand/zellij-fassi-logo.png'},
 metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3056'),
 title:{default:'Zellij Fassi — Créations et mobilier en zellige marocain',template:'%s — Zellij Fassi'},
 description:'Découvrez les collections de fontaines, tables, vasques, miroirs, panneaux décoratifs et jardinières en zellige marocain.'
};
export default function RootLayout({children}){
 return <html lang="fr"><head><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/><link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=DM+Sans:wght@400;500;600&family=Noto+Naskh+Arabic:wght@500;600&display=swap" rel="stylesheet"/></head><body><Header/>{children}<Footer/></body></html>;
}
