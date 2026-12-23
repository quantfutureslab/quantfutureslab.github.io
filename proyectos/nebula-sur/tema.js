// Tema de la noche: suena en el reproductor oficial de YouTube y las luces siguen su reloj, pulso por pulso.
// Medido sobre el tema entero: 130 por minuto, primer tiempo en 0,28 s. Golpes de bombo de cada compás (4 por compás);
// en los dos cortes (compases 28 a 35 y 60 a 68) no hay bombo: las luces siguen con un pulso más suave.
export const TEMA={id:'4oSjO9FP5t4',bpm:130,inicio:.28};
const NORMAL='1111',ESP={0:'0000',1:'0000',2:'0000',3:'0001',10:'1110',11:'0001',18:'1110',57:'1110',58:'1110',68:'0001',82:'1110',83:'0001',90:'1110'},
 CORTES=[[28,36],[60,69]],enCorte=c=>CORTES.find(([a,b])=>c>=a&&c<b),
 golpe=n=>{if(n<0)return 0;const c=n>>2,q=n%4;if(c>=92)return .3;if(ESP[c]?.[q]==='1')return 1;if(enCorte(c))return .42;if(c>=36&&c<43)return q===3?.35:1;return ESP[c]?.35:+NORMAL[q]},
 energia=p=>{const c=p/4,k=enCorte(c);if(c<4)return .55+c*.08;if(k)return .78+.2*(c-k[0])/(k[1]-k[0]);return c>=92?.7:1},
 evento=n=>{if(n%4)return null;const c=n>>2,k=enCorte(c);if([4,36,69,84].includes(c))return'bajada';if(k)return c===k[0]?'corte':(c-k[0])%2?null:'aire';return[12,20,44,52,76,88].includes(c)?'frase':null};
export function tema({caja,cambio}){
 const inicio=TEMA.inicio;
 let P,base=0,t0=0,ult=-1,listo;const f=new Uint8Array(128),seg=60/TEMA.bpm;
 const reloj=()=>{const c=P?.getCurrentTime?.()??0,n=performance.now()/1000;if(c!==ult){const est=base+(n-t0);ult=c;if(Math.abs(c-est)>.25){base=c;t0=n}else base+=(c-est)*.12}return base+(n-t0)};
 const api=()=>new Promise((ok,no)=>{if(window.YT?.Player)return ok();window.onYouTubeIframeAPIReady=ok;const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.onerror=no;document.head.append(s)});
 const O={on:false,
  toca(v){if(!v){O.on=false;P?.pauseVideo?.();caja.hidden=true;return Promise.resolve(true)}
   caja.hidden=false;if(listo)return listo.then(k=>{if(k)P.playVideo();return k});
   const m=document.createElement('iframe');m.width=300;m.height=200;m.title="Can't Decide, Max Dean, Luke Dean y Locky, en YouTube";m.allow='autoplay; encrypted-media; picture-in-picture';m.referrerPolicy='strict-origin-when-cross-origin';m.src=`https://www.youtube.com/embed/${TEMA.id}?enablejsapi=1&autoplay=1&playsinline=1&loop=1&playlist=${TEMA.id}&rel=0&origin=${encodeURIComponent(location.origin)}`;caja.querySelector('.tv').replaceChildren(m);
   return listo=new Promise(ok=>{const cae=setTimeout(()=>{caja.hidden=true;ok(false)},7000);api().then(()=>{P=new YT.Player(m,{events:{onReady(){clearTimeout(cae);P.playVideo();O.on=true;t0=performance.now()/1000;cambio(true);ok(true)},onError(){clearTimeout(cae);caja.hidden=true;ok(false)},onStateChange(e){if(e.data===0){P.seekTo(0);P.playVideo();return}O.on=e.data!==2&&!caja.hidden;if(e.data===1){base=P.getCurrentTime();t0=performance.now()/1000;ult=base}cambio(O.on)}}})}).catch(()=>{clearTimeout(cae);caja.hidden=true;ok(false)})})},
  pulso(){return(reloj()-inicio)/seg},
  golpe,energia,evento,platillo:p=>enCorte(p/4)?.55:(Math.floor(p/4)%2)?1:.65,
  leer(){const p=Math.max(0,O.pulso()),k=p%1,s=(p*4)%1,n16=Math.floor(p*4),of=(p+.5)%1,comp=Math.floor(p/4),fr=Math.floor(p/32);const kick=golpe(Math.floor(p))*Math.exp(-k*4.6),hat=Math.exp(-of*6),d16=Math.exp(-s*3.2);
   for(let i=0;i<128;i++){const u=i/64,az=Math.abs(Math.sin((n16*7.13+i*3.7)*1.9)),gr=Math.exp(-u*7),me=Math.exp(-Math.pow((u-.38-.1*Math.sin(comp*1.7))*5.5,2)),ag=Math.max(0,u-.5);f[i]=Math.min(255,255*(gr*(.25+.75*kick)+me*(.22+.6*az*d16)+ag*(.12+1.1*hat*az)+.05))}
   return{f,bajo:kick,compas:comp,frase:fr,pulso:Math.floor(p)}}};
 return O}
