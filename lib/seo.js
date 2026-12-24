import {site,socials} from './site';

export const SITE_URL=(process.env.NEXT_PUBLIC_SITE_URL||'https://zellijfassi.com').replace(/\/$/,'');
export const abs=path=>SITE_URL+(path.startsWith('/')?path:'/'+path);
const ORG_ID=SITE_URL+'/#organisation';

export const organizationLd={
 '@context':'https://schema.org',
 '@type':['Organization','HomeAndConstructionBusiness'],
 '@id':ORG_ID,
 name:'Zellij Fassi',
 alternateName:'Zellige Fassi',
 url:SITE_URL,
 logo:abs('/brand/zellij-fassi-logo.webp'),
 image:abs('/img/artisan.webp'),
 description:'Atelier de zellige de Fès : fontaines, tables, vasques, miroirs, panneaux et jardinières en zellige taillé à la main, réalisés sur mesure et livrés au Maroc, en Europe et à l’international.',
 email:site.email,
 telephone:'+'+site.whatsapp,
 address:{'@type':'PostalAddress',addressLocality:'Fès',addressCountry:'MA'},
 areaServed:['MA','FR','BE','CH','ES','DE','GB','US','CA','AE'],
 knowsAbout:['Zellige','Zellij','Mosaïque marocaine','Fontaine marocaine','Artisanat de Fès'],
 contactPoint:{'@type':'ContactPoint',contactType:'customer service',email:site.email,telephone:'+'+site.whatsapp,availableLanguage:['fr','ar','en']},
 sameAs:socials.map(s=>s.url)
};

export const websiteLd={
 '@context':'https://schema.org','@type':'WebSite','@id':SITE_URL+'/#site',
 url:SITE_URL,name:'Zellij Fassi',inLanguage:'fr',publisher:{'@id':ORG_ID}
};

export const faqLd=items=>({
 '@context':'https://schema.org','@type':'FAQPage',
 mainEntity:items.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))
});

export const breadcrumbLd=items=>({
 '@context':'https://schema.org','@type':'BreadcrumbList',
 itemListElement:items.map(([name,path],i)=>({'@type':'ListItem',position:i+1,name,item:abs(path)}))
});

export const productLd=({product:p,category,url,description,dims,material})=>({
 '@context':'https://schema.org','@type':'Product',
 '@id':abs(url)+'#produit',
 name:p.name,sku:p.id,url:abs(url),
 image:[abs('/img/products/'+p.slug+'.jpg')],
 description,
 category:category.name,
 material,color:p.finish,
 brand:{'@type':'Brand',name:'Zellij Fassi'},
 manufacturer:{'@id':ORG_ID},
 countryOfOrigin:'MA',
 ...(dims.w&&{width:{'@type':'QuantitativeValue',value:dims.w,unitCode:'CMT'}}),
 ...(dims.h&&{height:{'@type':'QuantitativeValue',value:dims.h,unitCode:'CMT'}}),
 ...(dims.d&&{depth:{'@type':'QuantitativeValue',value:dims.d,unitCode:'CMT'}}),
 ...(dims.kg&&{weight:{'@type':'QuantitativeValue',value:dims.kg,unitCode:'KGM'}}),
 offers:{'@type':'Offer',url:abs(url),price:p.price,priceCurrency:'MAD',availability:'https://schema.org/MadeToOrder',itemCondition:'https://schema.org/NewCondition',seller:{'@id':ORG_ID}}
});

export function JsonLd({data}){
 return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data).replace(/</g,'\\u003c')}}/>;
}
