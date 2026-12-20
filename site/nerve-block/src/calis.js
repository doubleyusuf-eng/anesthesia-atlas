import { ipuclari, t } from './ipuclari.js';
import { ac } from './kesit.js';
import { KESITLER } from './kesit-veri.js';
import { L, KOK } from './dil.js';
import { sinav } from './sinav.js';
import { harita } from './harita.js';
import { igne } from './igne.js';

export function calis(app) {
  const nav=document.createElement('nav'), d=document.createElement('dialog');
  nav.className='lab-nav';d.className='lab'; d.setAttribute('aria-labelledby','lab-h');
  document.querySelector('.blok-ust').after(nav);
  document.body.append(d);
  const modlar=[
    ['isaret',t('USG işaretleri','US signs','Signos ecográficos'),isaretler],
    ['quiz',t('USG testi','US quiz','Test de ecografía'),sinav],
    ['harita',t('Blok kapsamı','Coverage','Cobertura'),harita],
    ['igne',t('İğne pratiği','Needle challenge','Práctica con aguja'),igne]
  ];
  nav.setAttribute('aria-label',t('Alıştırmalar','Exercises','Ejercicios'));
  let aktif;
  d.onclose=()=>{if(!d.open){aktif?.abort();d.replaceChildren()}};
  for(const [k,ad,kur] of modlar) {
    const b=document.createElement('button');
    b.textContent=ad;b.dataset.lab=k;b.setAttribute('aria-haspopup','dialog');
    b.onclick=async()=>{
      aktif?.abort();
      const ctrl=aktif=new AbortController();
      const id=app.blokTanim.id;
      d.innerHTML=`<header><div><small>ANESTHESIA BRIEFS · ${app.blokTanim.ad}</small><h2 id="lab-h">${ad}</h2></div><button class="x" aria-label="${t('Kapat','Close','Cerrar')}">×</button></header><div class="lab-main"></div>`;
      d.querySelector('.x').onclick=()=>d.close();
      d.showModal();d.scrollTop=0;
      const m=d.querySelector('.lab-main');
      try {await kur(m,app,id,ctrl.signal)}
      catch(e){console.error(e);m.textContent=t('Görünüm yüklenemedi.','View unavailable.','No se pudo cargar.')}
    };
    nav.append(b);
  }
}
function isaretler(m,app,id){
  m.className+=' koleksiyon';
  const ids=Object.keys(ipuclari);
  const ilk=id==='adduktor'?'adduktor-apeks':id;
  if(ids.includes(ilk))ids.unshift(...ids.splice(ids.indexOf(ilk),1));
  for(const k of ids){
    const [ad,not]=ipuclari[k];
    const b=document.createElement('button');
    b.innerHTML=`<img src="${KOK}gorseller/${k}/sono.webp?v=4" alt=""><span><small>${L(KESITLER[k].ad)}</small><strong>${ad} ↗</strong>${not}</span>`;
    b.onclick=()=>ac(k);
    m.append(b);
  }
}
