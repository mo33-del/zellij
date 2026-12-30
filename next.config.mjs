const nextConfig = {
  devIndicators: false,
  agentRules: false,
  async redirects(){
    return [
      {source:'/index.html',destination:'/',permanent:true},
      // Pas d’envoi d’échantillons : l’ancienne page renvoie vers le nuancier (choix du design).
      {source:'/echantillons',destination:'/nuancier',permanent:true},
      // Anciennes adresses en .html : collections et catalogue (les produits sont redirigés par app/[categorie]/page.jsx).
      {source:'/catalogue.html',has:[{type:'query',key:'categorie',value:'(?<cat>fontaines|tables|vasques|miroirs|panneaux|jardinieres)'}],destination:'/:cat',permanent:true},
      {source:'/catalogue.html',destination:'/catalogue',permanent:true},
      // Produits de démonstration supprimés : renvoi temporaire vers le catalogue.
      {source:'/:cat(tables|vasques|miroirs|panneaux|jardinieres)/:slug*',destination:'/catalogue',permanent:false},
      {source:'/:slug(table-ronde-sais|table-basse-atlas|table-de-repas-fes|vasque-ronde-zohra|vasque-carree-lina|vasque-double-noor|miroir-bab-fes|miroir-rond-selma|miroir-majorelle|panneau-etoile-de-fes|rosace-andalouse|tableau-moucharabieh|jardiniere-safia|cache-pot-amira|bac-de-jardin-riad).html',destination:'/catalogue',permanent:false},
      ...['fontaine-murale-bahia','fontaine-riad-andalous','fontaine-de-jardin-medina'].map(s=>({source:'/'+s+'.html',destination:'/fontaines',permanent:true}))
    ];
  }
};
export default nextConfig;
