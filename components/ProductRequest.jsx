'use client';
import {useState} from 'react';
import {formatPrice} from '../lib/catalogue';
export default function ProductRequest({product,category}){
 const [quantity,setQuantity]=useState(1);
 const [configuration,setConfiguration]=useState('Modèle présenté');
 const [dimensions,setDimensions]=useState('');
 const [notes,setNotes]=useState('');
 const [copied,setCopied]=useState(false);
 const [feedback,setFeedback]=useState('');
 const total=product.price*quantity;
 const summary=['Demande de projet — Zellij Fassi',product.name+' ('+product.id+')','Quantité : '+quantity,'Configuration : '+configuration,'Dimensions : '+(configuration==='Modèle présenté'?product.size:dimensions||'À préciser'),'Couleurs souhaitées / remarques : '+(notes||'À préciser'),'Budget indicatif du modèle présenté : '+formatPrice(total)].join('\n');
 async function copy(){try{await navigator.clipboard.writeText(summary);setCopied(true);setFeedback('Récapitulatif copié.');}catch{setFeedback('Copie indisponible. Vous pouvez sélectionner le récapitulatif ci-dessous.');}}
 return <div className="request-panel">
 <div className="request-fields">
 <label htmlFor="product-configuration">Configuration</label><select id="product-configuration" value={configuration} onChange={e=>{setConfiguration(e.target.value);setCopied(false)}}><option>Modèle présenté</option><option>Projet personnalisé</option></select>
 {configuration==='Projet personnalisé'&&<><label htmlFor="desired-dimensions">Dimensions souhaitées</label><input id="desired-dimensions" value={dimensions} onChange={e=>{setDimensions(e.target.value);setCopied(false)}} placeholder="Ex. 100 × 150 cm"/></>}
 <label htmlFor="product-quantity">Quantité</label><div className="quantity-stepper"><button type="button" aria-label="Réduire la quantité" disabled={quantity<=1} onClick={()=>{setQuantity(q=>q-1);setCopied(false)}}>−</button><output id="product-quantity" aria-live="polite">{quantity}</output><button type="button" aria-label="Augmenter la quantité" disabled={quantity>=99} onClick={()=>{setQuantity(q=>q+1);setCopied(false)}}>+</button></div>
 <label htmlFor="project-notes">Couleurs, emplacement ou remarques</label><textarea id="project-notes" value={notes} onChange={e=>{setNotes(e.target.value);setCopied(false)}} rows={3} placeholder="Décrivez votre projet…"/>
 </div>
 <div className="request-summary"><h3>Votre projet</h3><p>{product.name}</p><dl><div><dt>Référence</dt><dd>{product.id}</dd></div><div><dt>Quantité</dt><dd>{quantity}</dd></div><div><dt>Configuration</dt><dd>{configuration}</dd></div></dl><p className="request-budget"><span>Budget indicatif</span><strong>{configuration==='Projet personnalisé'?'À étudier':formatPrice(total)}</strong></p><button className="button" type="button" onClick={copy}>{copied?'Récapitulatif copié':'Copier le récapitulatif'} <span aria-hidden="true">↗</span></button><p className="caption">Préparez votre demande. Aucun envoi ni paiement n’est effectué sur cette version de démonstration.</p><p role="status" className="caption">{feedback}</p>{feedback.startsWith('Copie indisponible')&&<textarea aria-label="Récapitulatif" readOnly value={summary} rows={7}/>}</div>
 </div>;
}
