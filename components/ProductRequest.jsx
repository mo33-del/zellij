'use client';
import {useState} from 'react';
import {formatPrice,productImage} from '../lib/catalogue';
import {palettes,whatsappUrl,site,formatEur} from '../lib/site';
import Icon from './Icon';
export default function ProductRequest({product}){
 const [quantity,setQuantity]=useState(1);
 const [configuration,setConfiguration]=useState('Modèle présenté');
 const [palette,setPalette]=useState('Comme sur la photo');
 const [dimensions,setDimensions]=useState('');
 const [notes,setNotes]=useState('');
 const [feedback,setFeedback]=useState('');
 const custom=configuration==='Sur mesure';
 const summary=['Bonjour Zellij Fassi, je souhaite un devis :',product.name+' (réf. '+product.id+')','Quantité : '+quantity,'Configuration : '+configuration,'Couleurs : '+palette,'Dimensions : '+(custom?dimensions||'À préciser':product.size),'Remarques : '+(notes||'—')].join('\n');
 async function copy(){try{await navigator.clipboard.writeText(summary);setFeedback('Récapitulatif copié.');}catch{setFeedback('Copie indisponible : sélectionnez le texte ci-dessous.');}}
 return <div className="request-panel">
 <div className="request-fields">
 <fieldset className="choice-group"><legend>Configuration</legend><div className="segmented">{['Modèle présenté','Sur mesure'].map(o=><button type="button" key={o} aria-pressed={configuration===o} onClick={()=>setConfiguration(o)}>{o}</button>)}</div></fieldset>
 {custom&&<><label htmlFor="desired-dimensions">Dimensions souhaitées</label><input id="desired-dimensions" value={dimensions} onChange={e=>setDimensions(e.target.value)} placeholder="Ex. 100 × 150 cm"/></>}
 <fieldset className="choice-group"><legend>Couleurs <span>{palette}</span></legend><div className="palette-picker">
 <button type="button" aria-pressed={palette==='Comme sur la photo'} onClick={()=>setPalette('Comme sur la photo')} className="palette-chip palette-photo" title="Comme sur la photo"><span style={{backgroundImage:'url('+productImage(product)+')'}}/><em>Photo</em></button>
 {palettes.map(p=><button type="button" key={p.name} aria-pressed={palette===p.name} onClick={()=>setPalette(p.name)} className="palette-chip" title={p.name} aria-label={p.name}><span style={{background:p.colors.length>2?'conic-gradient('+p.colors.map((c,i)=>c+' '+(i*120)+'deg '+((i+1)*120)+'deg').join(',')+')':'linear-gradient(135deg,'+p.colors[0]+' 55%,'+p.colors[1]+' 55%)'}}/></button>)}
 </div></fieldset>
 <label htmlFor="product-quantity">Quantité</label><div className="quantity-stepper"><button type="button" aria-label="Réduire la quantité" disabled={quantity<=1} onClick={()=>setQuantity(q=>q-1)}>−</button><output id="product-quantity" aria-live="polite">{quantity}</output><button type="button" aria-label="Augmenter la quantité" disabled={quantity>=99} onClick={()=>setQuantity(q=>q+1)}>+</button></div>
 <label htmlFor="project-notes">Emplacement, photo, remarques</label><textarea id="project-notes" value={notes} onChange={e=>setNotes(e.target.value)} rows={3} placeholder="Ex. patio intérieur, mur de 2 m, arrivée d’eau à gauche…"/>
 </div>
 <div className="request-summary"><h3>Votre demande</h3><p>{product.name}</p><dl><div><dt>Référence</dt><dd>{product.id}</dd></div><div><dt>Quantité</dt><dd>{quantity}</dd></div><div><dt>Configuration</dt><dd>{configuration}</dd></div><div><dt>Couleurs</dt><dd>{palette}</dd></div></dl><p className="request-budget"><span>Estimation</span><strong>{custom||product.price==null?'Sur devis':formatPrice(product.price*quantity)}</strong></p>{!custom&&product.price!=null&&<p className="request-eur">{formatEur(product.price*quantity)}</p>}
 <a className="button button-whatsapp" href={whatsappUrl(summary)} target="_blank" rel="noopener" data-track="whatsapp_product_form"><Icon name="whatsapp"/>Envoyer ma demande sur WhatsApp</a>
 <div className="request-alt"><a className="text-link" href={'mailto:'+site.email+'?subject='+encodeURIComponent('Devis — '+product.name)+'&body='+encodeURIComponent(summary)}><Icon name="mail" size={15}/>Par email</a><a className="text-link" href={'/contact?produit='+encodeURIComponent(product.name+' ('+product.id+')')}><Icon name="chat" size={15}/>Formulaire</a><button type="button" className="text-link" onClick={copy}><Icon name="copy" size={15}/>Copier</button></div>
 <p className="caption">Devis gratuit et sans engagement. Un conseiller vous répond sous 24 h.</p><p role="status" className="caption">{feedback}</p>{feedback.startsWith('Copie indisponible')&&<textarea aria-label="Récapitulatif" readOnly value={summary} rows={7}/>}</div>
 </div>;
}
