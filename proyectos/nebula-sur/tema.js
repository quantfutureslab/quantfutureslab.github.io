// "Valle Arriba": tema original hecho para esta página. 128 por minuto, 96 compases, tres bajadas.
// Las luces conocen el arreglo compás por compás y además leen el audio en vivo.
export const TEMA={src:'valle-arriba.mp3',bpm:128,compases:96};
const CORTES=[[28,36],[60,68]],enCorte=c=>CORTES.find(([a,b])=>c>=a&&c<b),FILL=new Set([11,19,27,43,51,59,75,83]),mod=(n,m)=>((n%m)+m)%m,comp=n=>mod(Math.floor(n/4),96),
 golpe=n=>{const c=comp(n),q=mod(n,4);if(enCorte(c))return .42;if(c===3||c===95)return q<2?1:.35;return FILL.has(c)&&q===3?.35:1},
 energia=p=>{const c=mod(p/4,96),k=enCorte(c);if(c<4)return .6+c*.1;if(k)return .76+.22*(c-k[0])/8;return c>=20&&c<28||c>=52&&c<60||c>=84?.88:1},
 evento=n=>{if(mod(n,4))return null;const c=comp(n),k=enCorte(c);if(c===4||c===36||c===68)return'bajada';if(k)return c===k[0]?'corte':(c-k[0])%2?null:'aire';return[12,20,44,52,76,84].includes(c)?'frase':null};
export function tema({caja,cambio}){
 const a=new Audio();a.src=TEMA.src;a.loop=true;a.preload='none';let A,an,g,base=0,t0=0,ult=-1,f=new Uint8Array(1024),sal=new Uint8Array(128);const seg=60/TEMA.bpm;
 const reloj=()=>{const c=a.currentTime,n=performance.now()/1000;if(c!==ult){const e=base+(n-t0);ult=c;if(Math.abs(c-e)>.12){base=c;t0=n}else base+=(c-e)*.1}return a.paused?c:base+(n-t0)-(A?.outputLatency||0)};
 const O={on:false,golpe,energia,evento,platillo:p=>enCorte(comp(p))?.55:1,pulso:()=>reloj()/seg,
  async toca(v){if(!v){O.on=false;caja.hidden=true;if(g){g.gain.setTargetAtTime(0,A.currentTime,.09);setTimeout(()=>O.on||a.pause(),420)}else a.pause();return true}
   if(!A){A=new(window.AudioContext||window.webkitAudioContext)();an=A.createAnalyser();an.fftSize=2048;an.smoothingTimeConstant=.62;an.minDecibels=-78;an.maxDecibels=-14;g=A.createGain();g.gain.value=0;A.createMediaElementSource(a).connect(an);an.connect(g);g.connect(A.destination)}
   try{const r=A.resume(),p=a.play();await r;await p}catch(e){caja.hidden=true;return false}g.gain.cancelScheduledValues(0);g.gain.setTargetAtTime(.85,A.currentTime,.08);base=a.currentTime;t0=performance.now()/1000;O.on=true;caja.hidden=false;cambio(true);return true},
  leer(){an.getByteFrequencyData(f);for(let i=0;i<128;i++){const x=1.5*Math.pow(330,Math.min(1,i/64)),b=Math.max(1,Math.floor(x)),e=Math.max(b+1,Math.floor(x*1.09));let m=0;for(let j=b;j<e&&j<1024;j++)m=Math.max(m,f[j]);sal[i]=Math.min(255,Math.pow(m/255,1.9)*255*(.8+i/110))}return{f:sal}}};
 return O}
