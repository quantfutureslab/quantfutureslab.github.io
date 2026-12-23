// Tema de la noche: suena en el reproductor oficial de YouTube y las luces siguen su reloj, pulso por pulso.
export const TEMA={id:'4oSjO9FP5t4',bpm:130,inicio:.04};
export function tema({caja,cambio}){
 let inicio=TEMA.inicio;try{const g=parseFloat(localStorage.getItem('nebula-inicio'));if(isFinite(g))inicio=g}catch{}
 let P,base=0,t0=0,ult=-1,golpes=[],listo;const f=new Uint8Array(128),seg=60/TEMA.bpm;
 const reloj=()=>{const c=P?.getCurrentTime?.()??0,n=performance.now()/1000;if(c!==ult){const est=base+(n-t0);ult=c;if(Math.abs(c-est)>.25){base=c;t0=n}else base+=(c-est)*.12}return base+(n-t0)};
 const api=()=>new Promise((ok,no)=>{if(window.YT?.Player)return ok();window.onYouTubeIframeAPIReady=ok;const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.onerror=no;document.head.append(s)});
 const O={on:false,get inicio(){return inicio},
  toca(v){if(!v){O.on=false;P?.pauseVideo?.();caja.hidden=true;return Promise.resolve(true)}
   caja.hidden=false;if(listo)return listo.then(k=>{if(k)P.playVideo();return k});
   const m=document.createElement('iframe');m.width=300;m.height=200;m.title="Can't Decide, Max Dean, Luke Dean y Locky, en YouTube";m.allow='autoplay; encrypted-media; picture-in-picture';m.referrerPolicy='strict-origin-when-cross-origin';m.src=`https://www.youtube.com/embed/${TEMA.id}?enablejsapi=1&autoplay=1&playsinline=1&loop=1&playlist=${TEMA.id}&rel=0&origin=${encodeURIComponent(location.origin)}`;caja.querySelector('.tv').replaceChildren(m);
   return listo=new Promise(ok=>{const cae=setTimeout(()=>{caja.hidden=true;ok(false)},7000);api().then(()=>{P=new YT.Player(m,{events:{onReady(){clearTimeout(cae);P.playVideo();ok(true)},onError(){clearTimeout(cae);caja.hidden=true;ok(false)},onStateChange(e){O.on=e.data===1;if(e.data===1){base=P.getCurrentTime();t0=performance.now()/1000;ult=base}cambio(O.on)}}})}).catch(()=>{clearTimeout(cae);caja.hidden=true;ok(false)})})},
  pulso(){return(reloj()-inicio)/seg},
  marca(){const n=reloj();if(golpes.length&&n-golpes.at(-1)>1.4)golpes=[];golpes.push(n);if(golpes.length<4)return 4-golpes.length;let x=0,y=0;for(const g of golpes.slice(-12)){const a=g/seg*6.28318;x+=Math.cos(a);y+=Math.sin(a)}inicio=((Math.atan2(y,x)/6.28318*seg)%seg+seg)%seg;try{localStorage.setItem('nebula-inicio',inicio.toFixed(3))}catch{}return 0},
  leer(){const p=Math.max(0,O.pulso()),k=p%1,s=(p*4)%1,n16=Math.floor(p*4),of=(p+.5)%1,comp=Math.floor(p/4),fr=Math.floor(p/32);const kick=Math.exp(-k*4.6),hat=Math.exp(-of*6),d16=Math.exp(-s*3.2);
   for(let i=0;i<128;i++){const u=i/64,az=Math.abs(Math.sin((n16*7.13+i*3.7)*1.9)),gr=Math.exp(-u*7),me=Math.exp(-Math.pow((u-.38-.1*Math.sin(comp*1.7))*5.5,2)),ag=Math.max(0,u-.5);f[i]=Math.min(255,255*(gr*(.25+.75*kick)+me*(.22+.6*az*d16)+ag*(.12+1.1*hat*az)+.05))}
   return{f,bajo:kick,compas:comp,frase:fr,pulso:Math.floor(p)}}};
 return O}
