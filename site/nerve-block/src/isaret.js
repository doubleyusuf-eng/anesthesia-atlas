import { L } from './dil.js';

// Grup adını, ancak ışının kestiği alt yapı biliniyorsa özelleştir.
const adlar = {
  Semitendinosus_muscler: L({tr:'Semitendinozus', en:'Semitendinosus', es:'Semitendinoso'}),
  Semimembranosus_muscler: L({tr:'Semimembranozus', en:'Semimembranosus', es:'Semimembranoso'}),
  Gracilis_muscler: L({tr:'Grasilis', en:'Gracilis', es:'Grácil'}),
  Sartorius_muscler: L({tr:'Sartorius', en:'Sartorius', es:'Sartorio'}),
  Rhomboid_minor_muscler: L({tr:'Rhomboid minör', en:'Rhomboid minor', es:'Romboides menor'}),
  Adductor_longusr: L({tr:'Adduktor longus', en:'Adductor longus', es:'Aductor largo'}),
  Adductor_magnusr: L({tr:'Adduktor magnus', en:'Adductor magnus', es:'Aductor mayor'}),
  Jejunum: L({tr:'Jejunum', en:'Jejunum', es:'Yeyuno'}),
  External_iliac_arteryr: L({tr:'Eksternal iliak arter', en:'External iliac artery', es:'Arteria ilíaca externa'}),
};
export function yapiAdi(metin, isim) {
  return adlar[isim] || metin.replace(/\s+/g,' ').trim();
}

export function anahtarKur(kap, degisti = () => {}) {
  let son = '';
  const liste = {
    secim: -1,
    goster(noktalar) {
      const yeni = noktalar.map(e => e.metin + e.renk).join('|');
      if (son === yeni) return;
      son = yeni;
      liste.secim = -1;
      kap.hidden = !noktalar.length;
      kap.replaceChildren(...noktalar.map((e,i) => {
        const b = document.createElement('button');
        const no = document.createElement('b');
        no.textContent = i+1;
        b.style.setProperty('--renk', e.renk);
        b.setAttribute('aria-pressed','false');
        b.append(no, document.createTextNode(e.metin));
        b.onclick = () => {
          liste.secim = liste.secim === i ? -1 : i;
          [...kap.children].forEach((a,j) => a.setAttribute('aria-pressed',String(j===liste.secim)));
          degisti();
        };
        return b;
      }));
    },
  };
  return liste;
}

// Kısa kılavuz çizgileri ve numaralar iki panelde aynı yerleşimi kullanır.
// Prob hareket edince konum, ekranda kalan piksellerden yeniden hesaplanır.
export function isaretle(c, noktalar, secim, x, y, w, h, f) {
  if (!noktalar.length) return;
  c.save();
  c.translate(x,y); c.scale(f,f);
  w /= f; h /= f;
  c.beginPath(); c.rect(0,0,w,h); c.clip();
  const r = w < 190 ? 8 : w < 270 ? 9 : 11;
  const pts = noktalar.map(e => ({x:e.u*w, y:e.v*h}));
  const yer = [];
  const uzak = (a,b) => Math.hypot(a.x-b.x, a.y-b.y);
  for (const [i,p] of pts.entries()) {
    let min = Infinity, en;
    const genis = noktalar[i].isim==='Femoral_arteryr' && w/h>1.3;
    for (const d of genis ? [Math.max(3,w*0.14/r),6,8] : [2.7,4.2,6,8]) for (let j=0;j<16;j++) {
      const t = Math.PI*j/8;
      const q = {x:p.x+r*d*Math.cos(t), y:p.y+r*d*Math.sin(t)};
      if (q.x<r+2 || q.x>w-r-20 || q.y<r+2 || q.y>h-r-2) continue;
      const skor = d + 1.2*Math.abs(Math.sin(t)) + ((p.x<w/2)===(q.x<p.x) ? 0 : 1) +
        (pts.some(a=>uzak(a,q)<r+6) ? 60 : 0) + (yer.some(a=>uzak(a,q)<2*r+3) ? 120 : 0) +
        (q.x<25 && q.y<25 ? 30 : 0);
      if (skor<min) { min=skor; en=q; }
    }
    yer.push(en || {x:r+2,y:r+2});
    if (secim>=0 && i!==secim) continue;
    const q = yer[i], renk = noktalar[i].renk;
    c.lineWidth=3; c.strokeStyle='#07121e';
    c.beginPath(); c.moveTo(p.x,p.y); c.lineTo(q.x,q.y); c.stroke();
    c.strokeStyle=renk; c.lineWidth=1.5; c.stroke();
    c.beginPath(); c.arc(p.x,p.y,2.2,0,2*Math.PI); c.fillStyle=renk; c.fill();
    c.strokeStyle='#091826'; c.lineWidth=1; c.stroke();
    c.beginPath(); c.arc(q.x,q.y,r,0,2*Math.PI); c.fillStyle='#0a1a28'; c.fill();
    c.strokeStyle=renk; c.lineWidth=1.7; c.stroke();
    c.fillStyle='#fff'; c.textAlign='center'; c.textBaseline='middle';
    c.font='700 '+(r+3)+'px system-ui, sans-serif';
    c.fillText(String(i+1),q.x,q.y+0.25);
  }
  c.restore();
}
