import { t } from './ipuclari.js';
import { L,KOK,ondalik } from './dil.js';
import { KESITLER } from './kesit-veri.js';
import { ac } from './kesit.js';

const kayit='ab-us-quiz-v1';
function oku(){
  try {return JSON.parse(localStorage.getItem(kayit))||{};} catch {return {}}
}
const gun=()=>{const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000};
const secenekler=[t('Bu blok','This block','Este bloqueo'),t('Başlangıç','Beginner','Inicial'),t('Orta','Intermediate','Medio'),t('İleri','Advanced','Avanzado'),t('Tekrar','Review','Repaso'),t('Günün sorusu','Daily','Del día')];
const tum=Object.entries(KESITLER).flatMap(([id,v])=>v.noktalar.map((e,i)=>({id,v,e,i,key:id+'-'+i})));
const karistir=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const onbellek=new Map();
async function veri(id,v) {
  if(onbellek.has(id))return onbellek.get(id);
  const resim=async ad=>{const im=new Image();im.src=KOK+'gorseller/'+id+'/'+ad+'?v=4';await im.decode();return im};
  const [foto,maske]=await Promise.all(['sono.webp','maske.png'].map(resim));
  const c=document.createElement('canvas'); c.width=v.w;c.height=v.h;
  const g=c.getContext('2d');g.drawImage(maske,0,0);
  const data=g.getImageData(0,0,v.w,v.h).data;
  const boyut=v.noktalar.map(()=>0);
  for(let i=0;i<data.length;i+=4)if(data[i])boyut[data[i]-1]++;
  const r={foto,data,boyut};onbellek.set(id,r);return r;
}
export async function sinav(m,app,id,signal){
 const state=oku(); state.hata??=[];state.n??=0;state.ok??=0;
 const kaydet=()=>{try{localStorage.setItem(kayit,JSON.stringify(state))}catch{}};
 m.innerHTML=`<div class="lab-tools"></div><div class="lab-grid"><div class="tarama"><span class="bekle"></span><canvas hidden tabindex="0" aria-label="${t('USG, ok tuşları ve Enter','US, arrow keys and Enter','Ecografía, flechas e Intro')}"></canvas></div><div class="lab-panel"><small></small><h3></h3><p></p><div role="status"></div><div class="lab-tools"></div><div class="istat"></div></div></div>`;
 const c=m.querySelector('canvas'),g=c.getContext('2d'), tools=m.firstChild,p=m.querySelector('.lab-panel'),out=p.querySelector('[role=status]'),actions=p.querySelector('.lab-tools');
 const bekle=m.querySelector('.bekle');
 function yukleniyor(aktif){
    c.hidden=aktif;
    bekle.hidden=!aktif;
    bekle.textContent=aktif?t('Kesit yükleniyor…','Loading section…','Cargando corte…'):'';
    c.parentElement.setAttribute('aria-busy',String(aktif));
 }
 let seri=[],no=0,mod=0,kim=0,yanit=null,r,q,ok=0,imlec;
 function puan(){
  p.querySelector('.istat').textContent=t('Bu cihaz','This device','Este dispositivo')+' · '+state.ok+'/'+state.n+(state.n?' · '+Math.round(state.ok*100/state.n)+'%':'');
  tools.children[4].textContent=secenekler[4]+' ('+state.hata.length+')';
  tools.children[4].disabled=!state.hata.length;
 }
 function btn(yer,ad,fn){const b=document.createElement('button');b.textContent=ad;b.onclick=fn;yer.append(b);return b}
 function hata(e){
   console.error(e);
   bekle.textContent=t('Kesit yüklenemedi. Bir test seçerek yeniden deneyin.','Section unavailable. Choose a quiz to retry.','No se cargó el corte. Elija un test para reintentar.');
   out.textContent='';
 }
 const basla=async k=>{
  const a=++kim;mod=k;no=0;ok=0; q=null;yukleniyor(true);actions.replaceChildren();
  [...tools.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===k)));
  if(k===0)seri=karistir(tum.filter(x=>x.id===id));
  else if(k===4)seri=karistir(tum.filter(x=>state.hata.includes(x.key)));
  else if(k===5)seri=[tum[(gun()*37)%tum.length]];
  else {
   out.textContent=t('Yükleniyor…','Loading…','Cargando…');
   await Promise.all(Object.entries(KESITLER).map(([id,v])=>veri(id,v)));
   const arr=tum.map(x=>{
     const r=onbellek.get(x.id);
     return [x,r.boyut[x.i]/(x.v.w*x.v.h)];
   });
   if(a!==kim || signal.aborted)return;
   arr.sort((a,b)=>b[1]-a[1]);
   const n=Math.ceil(arr.length/3);
   seri=karistir(arr.slice((k-1)*n,k*n).map(e=>e[0])).slice(0,10);
  }
  if(!seri.length)return basla(0);
  await sor();
 };
 secenekler.forEach((ad,i)=>btn(tools,ad,()=>basla(i).catch(hata)));
 async function sor(){
   const a=++kim;
   actions.replaceChildren();yanit=null;imlec=null;q=null;yukleniyor(true);
   const x=seri[no],res=await veri(x.id,x.v);
   if(signal.aborted||a!==kim)return;
   q=x;r=res;c.width=x.v.w;c.height=x.v.h;
   p.querySelector('small').textContent=(no+1)+' / '+seri.length+' · '+L(x.v.ad);
   p.querySelector('h3').textContent=L(x.e.ad);
   p.querySelector('p').textContent=t('İstenen yapıya dokunun. Yalnız işaretlenmiş kesit alanı değerlendirilir.','Tap the requested structure. Only the annotated section is scored.','Toque la estructura solicitada. Solo se evalúa el área anotada.');
   out.textContent='';puan();ciz();yukleniyor(false);
   if(mod===5&&state.gun===gun()) cevap(state.x,state.y,true);
 }
 function ciz(){
   const {v,i}=q;g.drawImage(r.foto,0,0);
   function nokta(x,y,renk){g.beginPath();g.arc(x,y,8,0,Math.PI*2);g.strokeStyle='#000';g.lineWidth=6;g.stroke();g.strokeStyle=renk;g.lineWidth=3;g.stroke()}
   if(yanit){
     const pix=g.getImageData(0,0,v.w,v.h),d=pix.data;
     for(let j=0;j<d.length;j+=4)if(r.data[j]===i+1){
       d[j]=d[j]*0.37+15;d[j+1]=d[j+1]*0.37+151;d[j+2]=d[j+2]*0.37+128;
     }
     g.putImageData(pix,0,0);nokta(yanit.x,yanit.y,yanit.dogru?'white':'#ff947e');
   } else if(imlec)nokta(...imlec,'#fff');
 }
 function cevap(x,y,tekrar=false){
   if(!q||yanit)return;
   const {v,id,i,key}=q;
   x=Math.max(0,Math.min(v.w-1,Math.floor(x)));y=Math.max(0,Math.min(v.h-1,Math.floor(y)));
   const alan=(a,b)=>r.data[4*(a+b*v.w)]-1;
   const hit=alan(x,y);
   let dogru=hit===i;
   // Küçük sınırlar için en çok 0,8 mm tolerans. Başka bir etiketin üzerine taşma.
   const rad=Math.round(0.8*v.pxMm);
   if(hit<0)for(let j=-rad;j<=rad&&!dogru;j++)for(let l=-rad;l<=rad;l++){
     if(l*l+j*j>rad*rad||x+l<0||x+l>=v.w||y+j<0||y+j>=v.h)continue;
     if(alan(x+l,y+j)===i){dogru=true;break}
   }
   yanit={x,y,dogru};
   if(dogru)ok++;
   if(!tekrar){
     state.n++;state.ok+=Number(dogru);state.hata=state.hata.filter(x=>x!==key);
     if(!dogru)state.hata.push(key);
     if(mod===5)Object.assign(state,{gun:gun(),x,y});
     kaydet();
   }
   out.textContent=(dogru?t('Doğru.','Correct.','Correcto.'):hit>=0?t('Seçtiğiniz yapı ','You selected ','Ha elegido ')+L(v.noktalar[hit].ad)+'.':t('Hedefin dışında.','Outside the target.','Fuera del objetivo.'))+' '+t('Turkuaz alan hedefi gösteriyor.','Teal shows the target.','El área turquesa muestra el objetivo.')+' '+ok+'/'+(no+1);
   const cm=ondalik((q.e.v*v.h/(v.pxMm*10)).toFixed(1));
   out.textContent+=' · '+t('Referans noktası derinliği','Reference point depth','Profundidad del punto de referencia')+' '+cm+' cm';
   out.dataset.ok=dogru;
   ciz();puan();
   if(no+1<seri.length)btn(actions,t('Sonraki →','Next →','Siguiente →'),()=>{no++;sor().catch(hata)});
   else btn(actions,t('Yeni tur','New round','Otra ronda'),()=>basla(mod===5?0:mod).catch(hata));
   btn(actions,t('Kesiti incele','Review view','Ver corte'),()=>ac(id));
 }
 c.onclick=e=>{const b=c.getBoundingClientRect();cevap((e.clientX-b.left)*c.width/b.width,(e.clientY-b.top)*c.height/b.height)};
 c.onkeydown=e=>{
   if(!q||yanit)return;
   imlec??=[Math.floor(c.width/2),Math.floor(c.height/2)];
   if(e.key==='Enter'){e.preventDefault();return cevap(...imlec)}
   if(!e.key.startsWith('Arrow'))return;
   e.preventDefault();const i=+(e.key==='ArrowUp'||e.key==='ArrowDown');
   imlec[i]=Math.max(0,Math.min((i?c.height:c.width)-1,imlec[i]+(e.shiftKey?2:10)*(/Up|Left/.test(e.key)?-1:1)));ciz();
 };
 await basla(0).catch(hata);
}
