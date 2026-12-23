// Tema de la noche: suena en el reproductor oficial de YouTube y las luces siguen su reloj, pulso por pulso.
// Medido sobre el tema: 130 por minuto, primer tiempo en 0,28 s. El bombo entra en el compás 4, se saltea golpes
// en los compases 10, 11 y 18, y el tema corta en el compás 28 (52 s). El largo de ese corte es una estimación.
export const TEMA={id:'4oSjO9FP5t4',bpm:130,inicio:.28,entra:4,corte:[28,36]};
const golpe=n=>{if(n<0)return 0;const c=n>>2,q=n%4;if(c<3)return 0;if(c===3)return q===3?.7:0;if(c===10||c===18)return q<3?1:0;if(c===11)return q===3?1:0;return c>=TEMA.corte[0]&&c<TEMA.corte[1]?0:1},
 energia=p=>{const c=p/4,[a,b]=TEMA.corte;if(c<3)return .3+c*.03;if(c<4)return .5;if(c>=a&&c<b){const k=(c-a)/(b-a);return .3+.45*k*k*k}return c>=11&&c<11.75?.6:1},
 evento=n=>{if(n%4)return null;const c=n>>2;if(c===TEMA.entra||c===TEMA.corte[1])return'bajada';if(c===TEMA.corte[0])return'corte';return c>TEMA.entra&&(c-4)%8===0?'frase':null};
export function tema({caja,cambio}){
 const inicio=TEMA.inicio;
 let P,base=0,t0=0,ult=-1,listo;const f=new Uint8Array(128),seg=60/TEMA.bpm;
 const reloj=()=>{const c=P?.getCurrentTime?.()??0,n=performance.now()/1000;if(c!==ult){const est=base+(n-t0);ult=c;if(Math.abs(c-est)>.25){base=c;t0=n}else base+=(c-est)*.12}return base+(n-t0)};
 const api=()=>new Promise((ok,no)=>{if(window.YT?.Player)return ok();window.onYouTubeIframeAPIReady=ok;const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.onerror=no;document.head.append(s)});
 const O={on:false,
  toca(v){if(!v){O.on=false;P?.pauseVideo?.();caja.hidden=true;return Promise.resolve(true)}
   caja.hidden=false;if(listo)return listo.then(k=>{if(k)P.playVideo();return k});
   const m=document.createElement('iframe');m.width=300;m.height=200;m.title="Can't Decide, Max Dean, Luke Dean y Locky, en YouTube";m.allow='autoplay; encrypted-media; picture-in-picture';m.referrerPolicy='strict-origin-when-cross-origin';m.src=`https://www.youtube.com/embed/${TEMA.id}?enablejsapi=1&autoplay=1&playsinline=1&loop=1&playlist=${TEMA.id}&rel=0&origin=${encodeURIComponent(location.origin)}`;caja.querySelector('.tv').replaceChildren(m);
   return listo=new Promise(ok=>{const cae=setTimeout(()=>{caja.hidden=true;ok(false)},7000);api().then(()=>{P=new YT.Player(m,{events:{onReady(){clearTimeout(cae);P.playVideo();ok(true)},onError(){clearTimeout(cae);caja.hidden=true;ok(false)},onStateChange(e){O.on=e.data===1;if(e.data===1){base=P.getCurrentTime();t0=performance.now()/1000;ult=base}cambio(O.on)}}})}).catch(()=>{clearTimeout(cae);caja.hidden=true;ok(false)})})},
  pulso(){return(reloj()-inicio)/seg},
  golpe,energia,evento,platillo:p=>golpe(Math.floor(p))?((Math.floor(p/4)%2)?1:.62):.25,
  leer(){const p=Math.max(0,O.pulso()),k=p%1,s=(p*4)%1,n16=Math.floor(p*4),of=(p+.5)%1,comp=Math.floor(p/4),fr=Math.floor(p/32);const kick=golpe(Math.floor(p))*Math.exp(-k*4.6),hat=Math.exp(-of*6),d16=Math.exp(-s*3.2);
   for(let i=0;i<128;i++){const u=i/64,az=Math.abs(Math.sin((n16*7.13+i*3.7)*1.9)),gr=Math.exp(-u*7),me=Math.exp(-Math.pow((u-.38-.1*Math.sin(comp*1.7))*5.5,2)),ag=Math.max(0,u-.5);f[i]=Math.min(255,255*(gr*(.25+.75*kick)+me*(.22+.6*az*d16)+ag*(.12+1.1*hat*az)+.05))}
   return{f,bajo:kick,compas:comp,frase:fr,pulso:Math.floor(p)}}};
 return O}
