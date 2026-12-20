import { L, KOK, ondalik } from './dil.js';
import { anahtarKur, isaretle } from './isaret.js';
import { KESITLER } from './kesit-veri.js';

const T = {
  sono:L({tr:'Sanal USG',en:'Virtual US',es:'Ecografía virtual'}),
  anatomi:L({tr:'Anatomi',en:'Anatomy',es:'Anatomía'}),
  balina:L({tr:'Balina gözü',en:'Whale’s eye',es:'Ojo de ballena'}),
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
const yol = (id,tur) => KOK+'gorseller/'+id+'/'+tur+(tur==='maske'?'.png':'.webp')+(id==='interskalen'?'?v=3':'?v=2');
const $ = id => document.getElementById(id);
const kutu = $('buyuk');
const kesitBaslik=kutu.getAttribute('aria-label');
let izleyici;
kutu.querySelector('.buyuk-kapat').onclick = ()=>kutu.close();
kutu.addEventListener('close',()=>izleyici?.disconnect());
kutu.addEventListener('click',e=>{
  const r=kutu.getBoundingClientRect();
  if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) kutu.close();
});

export function karsilastir(kap,id) {
  const veri=KESITLER[id], balina=id==='adduktor-apeks', kanal=id==='adduktor';
  const noktalar=veri.noktalar.map(e=>({...e,metin:L(e.ad)}));
  const baslik=balina ? T.balina+' · '+T.apeks : L(veri.ad);
  const ek = {
    'adduktor-apeks':T.acikla, adduktor:T.sinir,
    fasyailiaka:L({tr:'Suprainguinal kesitte sartorius alanın dışında kalır. Papyon işaretinin tamamı burada görülmez.',en:'The sartorius lies outside this suprainguinal view. The full bow-tie sign is absent.',es:'El sartorio queda fuera de este corte suprainguinal. No se ve el signo completo de la pajarita.'}),
    subgluteal:L({tr:'Bu dar kesitte siyatik siniri gluteus maksimusun derininde izleyin. Büyük trokanter ve kuadratus femoris görüntü alanı dışındadır. Arka femoral kutanöz sinirin seyri kaynak modelde güvenilir olmadığı için gösterilmez.',en:'Look for the sciatic nerve deep to gluteus maximus. The greater trochanter and quadratus femoris are outside this narrow view. The course of the posterior femoral cutaneous nerve is unreliable in this model and is omitted.',es:'Localice el nervio ciático profundo al glúteo mayor. El trocánter mayor y el cuadrado femoral quedan fuera de este campo estrecho. Se omite el nervio cutáneo femoral posterior porque su trayecto en el modelo no es fiable.'}),
    aksiller:L({tr:'Sinir ve damarların yerleşimi bu modelde eğitim amacıyla düzenlenmiştir.',en:'Nerve and vessel positions in this model have been adjusted for teaching.',es:'La posición de nervios y vasos se ha adaptado con fines didácticos.'}),
    infraklavikuler:L({tr:'Lateral ve medial kordlar bu modelde şematiktir.',en:'The lateral and medial cords are schematic in this model.',es:'Los fascículos lateral y medial son esquemáticos en este modelo.'}),
    peng:L({tr:'Psoas tendonu bu modelde şematiktir.',en:'The psoas tendon is schematic in this model.',es:'El tendón del psoas es esquemático en este modelo.'}),
  };
  const alt=ek[id];
  const cm=n=>ondalik(String(n/100))+' cm';
  kap.innerHTML='<div class="kesit-ust"><small>ANESTHESIA BRIEFS &nbsp; / &nbsp; '+cm(veri.w)+' × '+cm(veri.h)+'</small>'+
    '<h2>'+baslik+'</h2></div><div class="kesit-icerik"><div class="cift"></div>'+
    '<div class="kesit-bilgi"><div class="kesit-ayar"></div>'+
    (alt?'<p class="kesit-ders">'+alt+'</p>':'')+
    '<div class="dizin"></div><p>'+T.ipucu+'</p></div></div>'+
    '<p class="kesit-dip">'+T.not+' '+T.yon+'</p>';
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
  const dizin=anahtarKur(kap.querySelector('.dizin'),ciz);
  dizin.goster(noktalar);
  const ayar=kap.querySelector('.kesit-ayar');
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
  let iz;
  if (balina) {
    iz=document.createElement('img');
    iz.alt=''; iz.className='iz'; iz.src=yol(id,'iz');
    paneller[0].before(iz);
    const b=dugme(T.iz,()=>{iz.hidden=!iz.hidden; b.setAttribute('aria-pressed',String(!iz.hidden));});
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
      for (let mm=5;mm<veri.h/10;mm+=5) {
        const y=mm*10*h/veri.h;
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
  ciz();
}
function ac(id) {
  kutu.setAttribute('aria-label',kesitBaslik);
  if (!kutu.open) kutu.showModal();
  karsilastir(kutu.querySelector('.incele'),id);
  kutu.scrollTop=0;
  kutu.querySelector('.buyuk-kapat').focus({preventScroll:true});
}
export function odakGoster(id,adim) {
  const b=$('odak-kesit');
  b.hidden=adim!==2;
  b.textContent=(id==='adduktor'?T.balina+' · '+T.apeks:T.gor)+' ↗';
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
    b.append(img,ad); b.onclick=()=>ac(tanim.id); liste.append(b);
  }
  if (tanim.id==='adduktor') {
    const b=document.createElement('button');
    b.className='balina'; b.textContent=T.balina+' · '+T.apeks+' ↗';
    b.onclick=()=>ac('adduktor-apeks'); liste.append(b);
  }
  bolum.hidden=false;
}
