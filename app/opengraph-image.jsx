import {ImageResponse} from 'next/og';
import {readFile} from 'node:fs/promises';
import {join} from 'node:path';

export const alt='Zellij Fassi — fontaines et mobilier en zellige fait main à Fès';
export const size={width:1200,height:630};
export const contentType='image/png';

export default async function Image(){
 const photo=await readFile(join(process.cwd(),'public/img/products/fontaine-murale-bahia.jpg'));
 const src='data:image/jpeg;base64,'+photo.toString('base64');
 return new ImageResponse(
  <div style={{width:'100%',height:'100%',display:'flex',background:'#01204C'}}>
   <div style={{display:'flex',flexDirection:'column',justifyContent:'center',padding:'0 64px',width:660,color:'#fff'}}>
    <div style={{fontSize:26,color:'#D59A16',letterSpacing:4,marginBottom:28}}>ZELLIJ FASSI</div>
    <div style={{fontSize:64,lineHeight:1.05,fontWeight:600}}>Le zellige de Fès, taillé main pour votre maison.</div>
    <div style={{fontSize:26,color:'#b6c3d4',marginTop:30}}>Fontaines · Tables · Vasques · Miroirs — sur mesure</div>
   </div>
   <img src={src} width={540} height={630} style={{objectFit:'cover'}}/>
  </div>,
  {...size}
 );
}
