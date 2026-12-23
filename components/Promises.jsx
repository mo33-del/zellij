import Icon from './Icon';
import {promises} from '../lib/site';
export default function Promises({compact=false,className=''}){
 return <ul className={'promises'+(compact?' promises-compact':'')+(className?' '+className:'')}>{promises.map(p=><li key={p.title}><Icon name={p.icon} size={compact?18:24}/><div><strong>{p.title}</strong>{!compact&&<span>{p.text}</span>}</div></li>)}</ul>;
}
