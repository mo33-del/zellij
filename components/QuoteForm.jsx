'use client';
import {useState} from 'react';
import Icon from './Icon';
import {whatsappUrl} from '../lib/site';

// Formulaire de demande envoyé par email (route /api/devis), avec repli WhatsApp.
export default function QuoteForm({defaultType='Devis',product='',pro=false}){
 const [status,setStatus]=useState('idle');
 const [error,setError]=useState('');
 const [summary,setSummary]=useState('');
 async function submit(e){
  e.preventDefault();
  const form=new FormData(e.currentTarget),data=Object.fromEntries(form);
  const text='Bonjour Zellij Fassi,\n'+[['Demande',data.type],['Nom',data.name],['Société',data.company],['Type de projet',data.projectType],['Quantité',data.quantity],['Pays',data.country],['Ville',data.city],['Échéance',data.deadline],['Produit',data.product]].filter(([,v])=>v).map(([k,v])=>k+' : '+v).join('\n')+'\n\n'+data.message;
  setSummary(text);setStatus('sending');setError('');
  try{
   const res=await fetch('/api/devis',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
   const json=await res.json().catch(()=>({}));
   if(res.ok){setStatus('sent');e.target.reset();window.plausible?.('form_submit',{props:{type:data.type}});return;}
   setError(json.error||'L’envoi a échoué.');setStatus(json.fallback?'fallback':'error');
  }catch{setError('Connexion impossible.');setStatus('fallback');}
 }
 if(status==='sent')return <div className="quote-form quote-done" role="status"><Icon name="check" size={28}/><h3>Demande envoyée</h3><p>Merci ! Un conseiller vous répond sous 24 h, du lundi au samedi.</p></div>;
 return <form className="quote-form" onSubmit={submit} noValidate={false}>
 <fieldset className="choice-group"><legend>Votre demande</legend><div className="pill-group">{['Devis','Sur mesure','Professionnel','Autre'].map(t=><label key={t} className="pill"><input type="radio" name="type" value={t} defaultChecked={t===defaultType}/><span>{t}</span></label>)}</div></fieldset>
 <div className="form-grid">
 <div className="field"><label htmlFor="qf-name">Nom et prénom</label><input id="qf-name" name="name" required autoComplete="name"/></div>
 <div className="field"><label htmlFor="qf-email">Email</label><input id="qf-email" name="email" type="email" required autoComplete="email"/></div>
 <div className="field"><label htmlFor="qf-phone">Téléphone / WhatsApp <span>(facultatif)</span></label><input id="qf-phone" name="phone" type="tel" autoComplete="tel"/></div>
 <div className="field"><label htmlFor="qf-country">Pays de livraison</label><input id="qf-country" name="country" autoComplete="country-name" placeholder="Ex. France"/></div>
 </div>
 {pro&&<div className="form-grid">
 <div className="field"><label htmlFor="qf-company">Société <span>(facultatif)</span></label><input id="qf-company" name="company" autoComplete="organization"/></div>
 <div className="field"><label htmlFor="qf-ptype">Type de projet</label><select id="qf-ptype" name="projectType" defaultValue=""><option value="" disabled>Choisir…</option>{['Hôtel','Riad','Restaurant','Résidence ou villa','Aménagement paysager','Promotion immobilière','Revente','Autre'].map(o=><option key={o}>{o}</option>)}</select></div>
 <div className="field"><label htmlFor="qf-qty">Quantité estimée</label><input id="qf-qty" name="quantity" inputMode="numeric" placeholder="Ex. 6 fontaines"/></div>
 <div className="field"><label htmlFor="qf-city">Ville de destination</label><input id="qf-city" name="city" placeholder="Ex. Lyon"/></div>
 <div className="field"><label htmlFor="qf-deadline">Échéance souhaitée</label><input id="qf-deadline" name="deadline" placeholder="Ex. mai 2027"/></div>
 </div>}
 <div className="field"><label htmlFor="qf-product">Produit ou projet <span>(facultatif)</span></label><input id="qf-product" name="product" defaultValue={product} placeholder="Ex. Fontaine murale Bahia, 100 × 150 cm"/></div>
 <div className="field"><label htmlFor="qf-message">Votre message</label><textarea id="qf-message" name="message" rows={5} required minLength={5} placeholder="Dimensions, couleurs, emplacement, délai souhaité…"/></div>
 <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true"/>
 <button className="button" type="submit" disabled={status==='sending'}>{status==='sending'?'Envoi…':'Envoyer ma demande'}<Icon name="arrow" size={16}/></button>
 {error&&<p className="form-error" role="alert">{error}</p>}
 {status==='fallback'&&<a className="button button-whatsapp button-outline" href={whatsappUrl(summary)} target="_blank" rel="noopener" data-track="whatsapp_form_fallback"><Icon name="whatsapp"/>Envoyer plutôt sur WhatsApp</a>}
 <p className="caption">Vos informations servent uniquement à répondre à votre demande. Voir notre <a href="/confidentialite">politique de confidentialité</a>.</p>
 </form>;
}
