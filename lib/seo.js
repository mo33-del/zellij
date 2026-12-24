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
 description:'Atelier de Marrakech travaillant le zellige de Fès : fontaines murales en zellige, réalisées à la main en taille standard ou sur mesure, et livrées au Maroc, en Europe et à l’international.',
 email:site.email,
 telephone:'+'+site.whatsapp,
 address:{'@type':'PostalAddress',addressLocality:'Marrakech',addressCountry:'MA'},
 areaServed:['MA','FR','BE','CH','ES','DE','GB','US','CA','AE'],
 knowsAbout:['Zellige','Zellij','Mosaïque marocaine','Fontaine marocaine','Zellige de Fès','Artisanat de Marrakech'],
 contactPoint:{'@type':'ContactPoint',contactType:'customer service',email:site.email,telephone:'+'+site.whatsapp,availableLanguage:['fr','ar','en']},
 sameAs:socials.map(s=>s.url),
 priceRange:'5200 MAD',
 hasOfferCatalog:{'@type':'OfferCatalog',name:'Fontaines murales en zellige',url:SITE_URL+'/fontaines'}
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

export const productLd=({product:p,category,url,description,dims={},material,image,images=[]})=>({
 '@context':'https://schema.org','@type':'Product',
 '@id':abs(url)+'#produit',
 name:p.name,sku:p.id,url:abs(url),
 image:[abs(image),...images.map(abs)],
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
 ...(p.family&&{isVariantOf:{'@type':'ProductGroup',name:category.name+' '+p.family,productGroupID:p.family}}),
 additionalProperty:[
  {'@type':'PropertyValue',name:'Origine du zellige',value:'Fès, Maroc'},
  {'@type':'PropertyValue',name:'Lieu de fabrication',value:'Marrakech, Maroc'},
  {'@type':'PropertyValue',name:'Support',value:'Ciment ou résine, au choix'},
  {'@type':'PropertyValue',name:'Personnalisation',value:'Dimensions et couleurs sur mesure'}
 ],
 ...(p.price!=null&&{offers:{'@type':'Offer',url:abs(url),price:p.price,priceCurrency:'MAD',priceValidUntil:'2027-12-31',availability:'https://schema.org/MadeToOrder',itemCondition:'https://schema.org/NewCondition',seller:{'@id':ORG_ID},
  hasMerchantReturnPolicy:{'@type':'MerchantReturnPolicy',applicableCountry:'MA',returnPolicyCategory:'https://schema.org/MerchantReturnNotPermitted'},
  shippingDetails:{'@type':'OfferShippingDetails',shippingDestination:{'@type':'DefinedRegion',addressCountry:'MA'},deliveryTime:{'@type':'ShippingDeliveryTime',handlingTime:{'@type':'QuantitativeValue',minValue:28,maxValue:56,unitCode:'DAY'}}}}})
});

// Page web typée (AboutPage, ContactPage, CollectionPage…), rattachée au site.
export const webPageLd=({type='WebPage',name,description,path,image})=>({
 '@context':'https://schema.org','@type':type,'@id':abs(path)+'#page',url:abs(path),name,description,inLanguage:'fr',
 isPartOf:{'@id':SITE_URL+'/#site'},about:{'@id':ORG_ID},...(image&&{primaryImageOfPage:{'@type':'ImageObject',url:abs(image)}})
});
// Liste de produits (pages collection, accueil).
export const itemListLd=({name,path,items})=>({
 '@context':'https://schema.org','@type':'ItemList',name,url:abs(path),numberOfItems:items.length,
 itemListElement:items.map((it,i)=>({'@type':'ListItem',position:i+1,url:abs(it.url),name:it.name,image:abs(it.image)}))
});
// Liste d’émaux (nuancier).
export const colorListLd=glazes=>({
 '@context':'https://schema.org','@type':'ItemList',name:'Nuancier des émaux Zellij Fassi',numberOfItems:glazes.length,
 itemListElement:glazes.map(([n,c,h],i)=>({'@type':'ListItem',position:i+1,item:{'@type':'Thing',name:n+' ('+c+')',description:'Émail de zellige, code '+c+', teinte '+h}}))
});

export function JsonLd({data}){
 return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data).replace(/</g,'\\u003c')}}/>;
}
