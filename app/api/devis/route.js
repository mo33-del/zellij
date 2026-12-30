// Réception des demandes de devis. Envoi par email via l'API Resend
// si RESEND_API_KEY et QUOTE_TO_EMAIL sont définis ; sinon le formulaire propose WhatsApp.
const TYPES=['Devis','Sur mesure','Professionnel','Autre'];
const clean=(v,max)=>String(v??'').replace(/[\u0000-\u001f\u007f]/g,' ').trim().slice(0,max);
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

export async function POST(request){
 let body;
 try{body=await request.json();}catch{return Response.json({error:'Requête invalide.'},{status:400});}
 if(body.website)return Response.json({ok:true}); // champ piège anti-spam
 const data={
  type:TYPES.includes(body.type)?body.type:'Devis',
  name:clean(body.name,120),email:clean(body.email,160),phone:clean(body.phone,40),
  country:clean(body.country,80),product:clean(body.product,160),message:clean(body.message,4000),
  company:clean(body.company,120),projectType:clean(body.projectType,60),quantity:clean(body.quantity,40),city:clean(body.city,80),deadline:clean(body.deadline,60)
 };
 if(!data.name||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)||data.message.length<5)
  return Response.json({error:'Merci d’indiquer votre nom, un email valide et votre message.'},{status:422});
 const key=process.env.RESEND_API_KEY,to=process.env.QUOTE_TO_EMAIL;
 if(!key||!to)return Response.json({error:'L’envoi par email n’est pas encore configuré.',fallback:true},{status:503});
 const rows=[['Type',data.type],['Nom',data.name],['Email',data.email],['Téléphone',data.phone],['Société',data.company],['Type de projet',data.projectType],['Quantité',data.quantity],['Pays',data.country],['Ville',data.city],['Échéance',data.deadline],['Produit',data.product]].filter(([,v])=>v);
 const html='<h2>Nouvelle demande — '+esc(data.type)+'</h2><table>'+rows.map(([k,v])=>'<tr><td><b>'+k+'</b></td><td>'+esc(v)+'</td></tr>').join('')+'</table><p>'+esc(data.message).replace(/\n/g,'<br>')+'</p>';
 const res=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({
  from:process.env.QUOTE_FROM_EMAIL||'Zellij Fassi <devis@zellijfassi.com>',to:[to],reply_to:data.email,
  subject:data.type+' — '+data.name+(data.product?' — '+data.product:''),html
 })});
 if(!res.ok)return Response.json({error:'L’envoi a échoué. Réessayez ou écrivez-nous sur WhatsApp.',fallback:true},{status:502});
 return Response.json({ok:true});
}
