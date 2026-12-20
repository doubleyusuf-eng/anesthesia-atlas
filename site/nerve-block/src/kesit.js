import { ipuclari, t } from './ipuclari.js';
import { L, KOK, ondalik } from './dil.js';
import { anahtarKur, isaretle } from './isaret.js';
import { KESITLER } from './kesit-veri.js';

const T = {
  sono:L({tr:'Sanal USG',en:'Virtual US',es:'Ecografía virtual'}),
  anatomi:L({tr:'Anatomi',en:'Anatomy',es:'Anatomía'}),
  balina:L({tr:'Balina gözü',en:'Whale’s eye',es:'Ojo de ballena'}),
  trafik:L({tr:'Trafik lambası',en:'Traffic light sign',es:'Signo del semáforo'}),
  trafikNot:L({
    tr:'İki skalen kas arasındaki üç koyu odak, trafik lambası gibi alt alta dizilir. En yüzeyde C5 kökü (1) görülür. İnce parlak çizgi, C6 kökünün iki fasikül grubunu (2 ve 3) ayırır. Bu dizilim değişebilir. Üçüncü odak her zaman C7’ye karşılık gelmez.',
    en:'The three dark profiles between the scalenes line up like a traffic light. The most superficial (1) is C5. A thin bright line separates 2 and 3, two fascicular groups within C6. This pattern varies. The third profile does not always represent C7.',
    es:'Las tres imágenes oscuras entre los escalenos se alinean como las luces de un semáforo. La más superficial (1) corresponde a C5. Una fina línea brillante separa la 2 y la 3, dos grupos fasciculares de una misma raíz C6. El patrón varía. La tercera imagen no siempre corresponde a C7.'
  }),
  ikisi:L({tr:'İkisi',en:'Both',es:'Ambos'}),
  gorunum:L({tr:'Kesit görünümü',en:'Section view',es:'Vista del corte'}),
  apeks:L({tr:'Distal femoral üçgen',en:'Distal femoral triangle',es:'Triángulo femoral distal'}),
  kanal:L({tr:'Kanal içi',en:'Inside the canal',es:'Dentro del canal'}),
  gor:L({tr:'Kesitleri karşılaştır',en:'Compare sections',es:'Comparar cortes'}),
  not:L({tr:'Her iki görüntü aynı 3B modelin aynı kesitini gösterir. Eğitim simülasyonudur. Bazı yapılar şematiktir.',en:'Both images show the same section of one 3D model. This is a teaching simulation. Some structures are schematic.',es:'Ambas imágenes muestran el mismo corte de un modelo 3D. Es una simulación educativa. Algunas estructuras son esquemáticas.'}),
  acikla:L({tr:'Sartorius ve adduktor longus arasındaki yuvarlak, koyu femoral arteri “göz” olarak düşünün. Daha derinde femoral ven yer alır. Bu benzetme kanalın girişine yakın femoral üçgeni tanımaya yardımcı olur. Tek başına blok seviyesini belirlemez.',en:'Look for the round, dark femoral artery between the sartorius and adductor longus. It is the “eye”. The femoral vein is deeper. This mnemonic illustrates the femoral triangle near the canal entrance. It cannot establish the block level on its own.',es:'La arteria femoral redonda y oscura entre el sartorio y el aductor largo es el «ojo». La vena femoral está más profunda. Esta analogía ilustra el triángulo femoral cerca de la entrada del canal. Por sí sola no determina el nivel del bloqueo.'}),
  sinir:L({tr:'Bu kesit kanalın içindedir. Safen sinirin konumu bu modelde şematiktir.',en:'This view is within the canal. The saphenous nerve position is schematic in this model.',es:'Este corte está dentro del canal. La posición del nervio safeno es esquemática en este modelo.'}),
  isaret:L({tr:'İşaretler',en:'Markers',es:'Marcadores'}),
  iz:L({tr:'Renkli sınırlar',en:'Colour overlay',es:'Contornos en color'}),
  ipucu:L({tr:'Bir yapıyı iki görüntüde de vurgulamak için adını seçin. Tekrar seçince tüm işaretler görünür.',en:'Select a name to isolate it in both images. Select again to restore all markers.',es:'Seleccione un nombre para destacarlo en ambas imágenes. Vuelva a seleccionarlo para mostrar todos.'}),
  yon:L({tr:'Yeşil nokta prob işaretinin tarafını gösterir.',en:'The green dot marks the probe indicator side.',es:'El punto verde indica el lado de la marca de la sonda.'}),
  hata:L({tr:'Kesit yüklenemedi.',en:'Section unavailable.',es:'No se pudo cargar el corte.'}),
};
const yol = (id,tur) => KOK+'gorseller/'+id+'/'+tur+(tur==='maske'?'.png':'.webp')+'?v=4';
const $ = id => document.getElementById(id);
const kutu = $('buyuk');
const kesitBaslik=kutu.getAttribute('aria-label');
let izleyici;
kutu.querySelector('.buyuk-kapat').onclick = ()=>kutu.close();
kutu.addEventListener('close',()=>izleyici?.disconnect());
kutu.addEventListener('click',e=>{
  if(e.target!==kutu || !e.detail)return;
  const r=kutu.getBoundingClientRect();
  if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) kutu.close();
});

export function karsilastir(kap,id,ilk='sono') {
  const veri=KESITLER[id], balina=id==='adduktor-apeks', kanal=id==='adduktor';
  const noktalar=veri.noktalar.map(e=>({...e,metin:L(e.ad)}));
  const baslik=balina ? T.balina+' · '+T.apeks : L(veri.ad)+(ipuclari[id]?' · '+ipuclari[id][0]:'');
  const ek = {
    interskalen:T.trafikNot, 'adduktor-apeks':T.acikla, adduktor:T.sinir,
    subgluteal:L({tr:'Bu dar kesitte siyatik siniri gluteus maksimusun derininde izleyin. Büyük trokanter ve kuadratus femoris görüntü alanı dışındadır. Arka femoral kutanöz sinirin seyri kaynak modelde güvenilir olmadığı için gösterilmez.',en:'Look for the sciatic nerve deep to gluteus maximus. The greater trochanter and quadratus femoris are outside this narrow view. The course of the posterior femoral cutaneous nerve is unreliable in this model and is omitted.',es:'Localice el nervio ciático profundo al glúteo mayor. El trocánter mayor y el cuadrado femoral quedan fuera de este campo estrecho. Se omite el nervio cutáneo femoral posterior porque su trayecto en el modelo no es fiable.'}),
    aksiller:L({tr:'Sinir ve damarların yerleşimi bu modelde eğitim amacıyla düzenlenmiştir.',en:'Nerve and vessel positions in this model have been adjusted for teaching.',es:'La posición de nervios y vasos se ha adaptado con fines didácticos.'}),
    infraklavikuler:L({tr:'Lateral ve medial kordlar bu modelde şematiktir.',en:'The lateral and medial cords are schematic in this model.',es:'Los fascículos lateral y medial son esquemáticos en este modelo.'}),
    peng:L({tr:'Psoas tendonu bu modelde şematiktir.',en:'The psoas tendon is schematic in this model.',es:'El tendón del psoas es esquemático en este modelo.'}),
  };
  const rehber=ipuclari[id];
  const alt=id==='interskalen' || balina ? ek[id] : [rehber?.[1],ek[id]].filter(Boolean).join(' ');
  const pxMm=veri.pxMm ?? 10;
  const cm=n=>ondalik(String(n/(10*pxMm)))+' cm';
  kap.innerHTML='<div class="kesit-ust"><small>ANESTHESIA BRIEFS &nbsp; / &nbsp; '+cm(veri.w)+' × '+cm(veri.h)+'</small>'+
    '<h2>'+baslik+'</h2></div><div class="kesit-icerik"><div class="kesit-ekran"><div class="kesit-ayar gorunum" role="group" aria-label="'+T.gorunum+'"></div><div class="cift"></div></div>'+
    '<div class="kesit-bilgi"><div class="kesit-ayar"></div>'+
    (alt?'<p class="kesit-ders">'+alt+'</p>':'')+
    '<div class="dizin"></div><p>'+T.ipucu+'</p></div></div>'+
    '<p class="kesit-dip">'+T.not+' '+T.yon+
    (id==='interskalen'?' <a href="https://pubmed.ncbi.nlm.nih.gov/27203394/" target="_blank" rel="noopener">PubMed 27203394 ↗</a> · <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10269976/" target="_blank" rel="noopener">PMC10269976 ↗</a>':'')+'</p>';
  const cift=kap.querySelector('.cift');
  cift.style.setProperty('--oran',veri.w/veri.h);
  const paneller=['sono','anatomi'].map(tur=>{
    const fig=document.createElement('figure');
    fig.innerHTML='<figcaption>'+T[tur]+'</figcaption><div class="film"><img alt=""><canvas aria-hidden="true"></canvas></div>';
    const img=fig.querySelector('img');
    img.alt=baslik+' · '+T[tur];
    img.onerror=()=>{fig.querySelector('.film').textContent=T.hata;};
    img.src=yol(id,tur);
    cift.append(fig);
    return fig.querySelector('canvas');
  });
  if (rehber && id!=='interskalen') {
    const a=document.createElement('a');
    a.textContent=' '+t('Kaynak','Source','Fuente')+' ↗';a.href=rehber[2];a.target='_blank';a.rel='noopener';
    kap.querySelector('.kesit-dip').append(a);
  }
  const dizin=anahtarKur(kap.querySelector('.dizin'),ciz);
  dizin.goster(noktalar);
  const ayar=kap.querySelector('.kesit-bilgi .kesit-ayar');
  const secici=kap.querySelector('.gorunum');
  const modlar=[T.sono,T.anatomi,T.ikisi];
  function gorunum(sec) {
    cift.classList.toggle('tek',sec!==2);
    for (const [i,b] of [...secici.children].entries()) b.setAttribute('aria-pressed',String(i===sec));
    paneller.forEach((c,i)=>{ c.closest('figure').hidden=sec!==2 && i!==sec; });
    if (izDugmesi) izDugmesi.hidden=sec===1;
    ciz();
  }
  for (const [i,ad] of modlar.entries()) {
    const b=document.createElement('button');
    b.textContent=ad;
    b.onclick=()=>gorunum(i);
    secici.append(b);
  }
  function dugme(ad,islem) {
    const b=document.createElement('button');
    b.textContent=ad; b.onclick=islem; ayar.append(b); return b;
  }
  let goster=true;
  const isaret=dugme(T.isaret,()=>{
    goster=!goster;
    isaret.setAttribute('aria-pressed',String(goster));
    kap.querySelector('.dizin').hidden=!goster;
    kap.querySelector('.kesit-bilgi p:last-child').hidden=!goster;
    ciz();
  });
  isaret.setAttribute('aria-pressed','true');
  if (rehber) {
    const izle=dugme(t('Sırayla göster','Trace structures','Ver en orden'),()=>{
      if (!goster) isaret.click();
      const s=rehber[3], i=s.indexOf(dizin.secim);
      const j=i===s.length-1 ? s[i] : s[i+1];
      kap.querySelectorAll('.dizin button')[j].click();
    });
    izle.title=rehber[0];
  }
  let iz, izDugmesi;
  if (balina) {
    iz=document.createElement('img');
    iz.alt=''; iz.className='iz'; iz.src=yol(id,'iz');
    paneller[0].before(iz);
    const b=izDugmesi=dugme(T.iz,()=>{iz.hidden=!iz.hidden; b.setAttribute('aria-pressed',String(!iz.hidden));});
    b.setAttribute('aria-pressed','true');
  }
  if (balina || kanal) dugme((kanal?T.balina:T.kanal)+' ↗',()=>ac(kanal?'adduktor-apeks':'adduktor'));
  const maske=new Image(), vurgu=document.createElement('canvas');
  vurgu.width=veri.w; vurgu.height=veri.h;
  const v=vurgu.getContext('2d');
  let ham, son=-1;
  maske.onload=()=>{
    if (!kap.contains(paneller[0])) return;
    v.drawImage(maske,0,0);
    ham=v.getImageData(0,0,veri.w,veri.h).data;
    ciz();
  };
  maske.src=yol(id,'maske');
  function ciz() {
    const secim=goster ? dizin.secim : -1;
    if (secim>=0 && ham && secim!==son) {
      const renk=noktalar[secim].renk.slice(1).match(/../g).map(t=>parseInt(t,16));
      const img=v.createImageData(veri.w,veri.h);
      for (let n=0;n<ham.length;n+=4) {
        if (ham[n]!==secim+1) continue;
        const kenar=ham[n-8]!==ham[n] || ham[n+8]!==ham[n] ||
          ham[n-8*veri.w]!==ham[n] || ham[n+8*veri.w]!==ham[n];
        img.data.set([...renk,kenar?255:80],n);
      }
      v.putImageData(img,0,0); son=secim;
    }
    if (iz) iz.style.opacity=secim>=0?'0.16':'1';
    for (const canvas of paneller) {
      const {width:w,height:h}=canvas.getBoundingClientRect();
      if (!w || !h) continue;
      const f=Math.max(2,window.devicePixelRatio||1);
      canvas.width=Math.round(w*f); canvas.height=Math.round(h*f);
      const c=canvas.getContext('2d');
      if (secim>=0 && ham) c.drawImage(vurgu,0,0,canvas.width,canvas.height);
      c.save(); c.scale(f,f); c.lineWidth=1.5; c.strokeStyle='#07231d'; c.fillStyle='#48eea5';
      c.beginPath(); c.arc(10,10,4,0,2*Math.PI); c.fill(); c.stroke();
      c.font='600 11px system-ui'; c.textAlign='right'; c.textBaseline='middle';
      for (let mm=5;mm<veri.h/pxMm;mm+=5) {
        const y=mm*pxMm*h/veri.h;
        const uzun=mm%10===0;
        c.fillStyle='#102032'; c.fillRect(w-(uzun?10:6),y-1,10,3);
        c.fillStyle='#fff'; c.fillRect(w-(uzun?9:5),y,10,1);
        if (uzun && y<h-6) {
          c.strokeStyle='#0d1d2a'; c.lineWidth=3;
          c.strokeText(mm/10,w-11,y); c.fillText(mm/10,w-11,y);
        }
      }
      c.restore();
      if (goster) isaretle(c,noktalar,dizin.secim,0,0,canvas.width,canvas.height,f);
    }
  }
  izleyici?.disconnect();
  izleyici=new ResizeObserver(ciz); izleyici.observe(cift);
  gorunum(matchMedia('(max-width: 600px)').matches ? (ilk==='anatomi'?1:0) : 2);
}
export function ac(id,ilk) {
  kutu.setAttribute('aria-label',kesitBaslik);
  if (!kutu.open) kutu.showModal();
  karsilastir(kutu.querySelector('.incele'),id,ilk);
  kutu.scrollTop=0;
  kutu.querySelector('.buyuk-kapat').focus({preventScroll:true});
}
export function odakGoster(id,adim) {
  const b=$('odak-kesit');
  b.hidden=adim!==2;
  b.textContent=(id==='interskalen'?T.trafik+' · '+T.gor:id==='adduktor'?T.balina+' · '+T.apeks:T.gor)+' ↗';
  b.onclick=()=>ac(id==='adduktor'?'adduktor-apeks':id);
}
// Uygulamadaki özgün çizimler ayrı saklanır. Üretilen kesitler bu dizine yazılmaz.
const U = {
  baslik:L({tr:'Çizimler · Anesthesia Briefs',en:'Illustrations · Anesthesia Briefs',es:'Ilustraciones · Anesthesia Briefs'}),
  sono:L({tr:'Sono-anatomi',en:'Sonoanatomy',es:'Sonoanatomía'}),
  not:L({
    tr:'Anesthesia Briefs uygulamasından İngilizce etiketli eğitim çizimleri. Yapay zekâyla üretilmiştir ve gerçek hasta görüntüsü içermez.',
    en:'AI-generated teaching illustrations from the Anesthesia Briefs app, labelled in English. They contain no patient images.',
    es:'Ilustraciones educativas de la aplicación Anesthesia Briefs generadas con IA y rotuladas en inglés. No contienen imágenes de pacientes.'
  }),
  fark:L({
    tr:'Çizimler infrainguinal yaklaşımı gösteriyor. Bu derste suprainguinal yaklaşım anlatılıyor.',
    en:'The illustrations show the infrainguinal approach. This lesson covers the suprainguinal approach.',
    es:'Las ilustraciones muestran el abordaje infrainguinal. Esta lección explica el abordaje suprainguinal.'
  }),
  tam:L({tr:'Tam boyutta aç',en:'Open full size',es:'Abrir a tamaño completo'}),
};
const turler = [['sono', U.sono], ['anatomi', T.anatomi]];
const cizimAdi = tanim => tanim.id==='fasyailiaka'
  ? L({tr:'Fasya iliaka · İnfrainguinal',en:'Fascia iliaca · Infrainguinal',es:'Fascia ilíaca · Infrainguinal'})
  : tanim.ad;
const uygulamaYolu = (id,tur) => KOK+'gorseller/uygulama/'+id+'/'+tur+'.webp';
const uygulama = document.createElement('section');
uygulama.id='uygulama-gorselleri';
uygulama.hidden=true;
$('gorseller').before(uygulama);

function cizimAc(tanim,ilk) {
  const kap=kutu.querySelector('.incele');
  izleyici?.disconnect();
  kap.innerHTML='<div class="kesit-ust"><small>ANESTHESIA BRIEFS</small><h2></h2></div>'+
    '<div class="kesit-ayar cizim-ayar"></div><p class="cizim-fark"></p>'+
    '<img class="cizim-tam" alt=""><p class="kesit-dip"></p>';
  const resim=kap.querySelector('.cizim-tam'), ayar=kap.querySelector('.cizim-ayar');
  const baslik=kap.querySelector('h2');
  baslik.textContent=cizimAdi(tanim);
  const not=kap.querySelector('.cizim-fark');
  not.hidden=tanim.id!=='fasyailiaka';
  if (!not.hidden) not.textContent=U.fark;
  kap.querySelector('.kesit-dip').textContent=U.not;
  const tam=document.createElement('a');
  tam.target='_blank'; tam.rel='noopener'; tam.textContent=U.tam+' ↗';
  const dugmeler=turler.map(([tur,ad])=>{
    const b=document.createElement('button');
    b.textContent=ad;
    b.onclick=()=>sec(tur,ad);
    ayar.append(b);
    return b;
  });
  ayar.append(tam);
  function sec(tur,ad) {
    dugmeler.forEach((b,i)=>b.setAttribute('aria-pressed',String(turler[i][0]===tur)));
    resim.alt=baslik.textContent+' · '+ad;
    tam.href=resim.src=uygulamaYolu(tanim.id,tur);
    kutu.setAttribute('aria-label',U.baslik+' · '+resim.alt);
  }
  sec(...turler.find(([tur])=>tur===ilk));
  kutu.showModal();
  kutu.scrollTop=0;
  kutu.querySelector('.buyuk-kapat').focus({preventScroll:true});
}
function uygulamaGoster(tanim) {
  uygulama.replaceChildren();
  uygulama.hidden=tanim.id==='subgluteal';
  if (uygulama.hidden) return;
  const baslik=document.createElement('h3');
  baslik.textContent=U.baslik;
  const liste=document.createElement('div');
  liste.className='gorsel-liste';
  uygulama.append(baslik);
  if (tanim.id==='fasyailiaka') {
    const fark=document.createElement('p');
    fark.className='cizim-fark'; fark.textContent=U.fark;
    uygulama.append(fark);
  }
  for (const [tur,ad] of turler) {
    const b=document.createElement('button');
    b.className='gorsel';
    const img=new Image();
    img.alt=cizimAdi(tanim)+' · '+ad;
    img.src=uygulamaYolu(tanim.id,tur);
    const isim=document.createElement('span'); isim.textContent=ad+' ↗';
    b.append(img,isim); b.onclick=()=>cizimAc(tanim,tur); liste.append(b);
  }
  const not=document.createElement('p');
  not.className='kucuk'; not.textContent=U.not;
  uygulama.append(liste,not);
}

export function gorselleriGoster(tanim) {
  uygulamaGoster(tanim);
  const bolum=$('gorseller'), liste=bolum.querySelector('.gorsel-liste');
  liste.replaceChildren();
  $('gorsel-not').textContent=T.not;
  for (const tur of ['sono','anatomi']) {
    const b=document.createElement('button');
    b.className='gorsel';
    const img=new Image(); img.alt=tanim.ad+' · '+T[tur]; img.src=yol(tanim.id,tur);
    const ad=document.createElement('span'); ad.textContent=T[tur]+' ↗';
    b.append(img,ad); b.onclick=()=>ac(tanim.id,tur); liste.append(b);
  }
  if (tanim.id==='adduktor') {
    const b=document.createElement('button');
    b.className='balina'; b.textContent=T.balina+' · '+T.apeks+' ↗';
    b.onclick=()=>ac('adduktor-apeks'); liste.append(b);
  }
  bolum.hidden=false;
}
