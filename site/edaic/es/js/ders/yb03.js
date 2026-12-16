(function () {
  'use strict';
  const VIZ = window.VIZ;
  let uid = 0;

  // Şekiller 480 birimlik bir tuvalde çizilir; dar ekranda şekiller küçülür, yazılar küçülmez.
  const kit = (S, kd = .68) => {
    const k = S.dar ? kd : 1;
    return {
      k,
      g: c => `<g transform="scale(${k})">${c}</g>`,
      t: (x, y, s, o) => S.t(x * k, y * k, s, o)
    };
  };
  const pth = (S, d, stroke, fill = 'none', w = 2) =>
    `<path d="${d}" style="stroke:${S.renk(stroke)};fill:${fill === 'none' ? 'none' : S.renk(fill)};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round"/>`;
  const tube = (S, d, w, stroke, fill) => pth(S, d, stroke, 'none', w + 3) + pth(S, d, fill, 'none', w);
  const sol = (c, a = .32) => `<g style="opacity:${a}">${c}</g>`;
  const dal = (id, ad) => YB03_DALLAR[id].find(d => d.ad === ad);
  const listele = id => YB03_DALLAR[id].map(d => ({ad:d.ad, d:d.ad}));
  const metin = id => p => dal(id, p.durum).metin;
  const nokta = (S, c, x, y, r = 5) => `<circle cx="${S.f(x)}" cy="${S.f(y)}" r="${r}" style="fill:${S.renk(c)};stroke:${S.renk('paper')};stroke-width:1.2"/>`;
  const akis = (S, yol, t, renk, o = {}) => S.akis(yol, t, {renk, n:o.n || 4, hiz:o.hiz || .22, r:o.r || 4.5, ters:o.ters});

  // Mide, özofagus, duodenum ve trakea: ameliyat ve risk şekillerinin ortak anatomisi.
  const MIDE = 'M158 62 C170 38 236 28 282 56 C342 92 362 162 328 208 C298 248 216 254 178 230 L146 236 L144 204 L176 196 C204 206 238 200 254 176 C272 148 250 122 214 118 C190 114 172 100 168 84 Z';
  function mide(S, o = {}) {
    const id = 'yb3m' + (++uid);
    const sis = o.sis || 1;
    const y = o.dolgu == null ? 300 : o.dolgu;
    const icerik = o.dolgu == null ? '' :
      `<clipPath id="${id}"><path d="${MIDE}"/></clipPath><path clip-path="url(#${id})" d="M100 ${y} Q150 ${y - 7} 200 ${y} T300 ${y} T400 ${y} V280 H100Z" style="fill:${S.renk(o.renk || 'warn-soft')};stroke:${S.renk(o.cizgi || 'warn')};stroke-width:1.4"/>`;
    const katlar = 'M200 190 Q230 178 262 196 M255 215 Q290 205 315 178 M265 90 Q300 100 322 130 M240 70 Q268 74 288 92';
    return tube(S, 'M150 224 L100 224 C74 224 58 244 58 270 V310', 26, 'basic', 'basic-soft') +
      tube(S, 'M157 -8 V66', 28, 'basic', 'basic-soft') +
      `<g transform="translate(255 150) scale(${sis}) translate(-255 -150)">` +
      pth(S, MIDE, 'basic', 'basic-soft', 2.4) + icerik + pth(S, MIDE, 'basic', 'none', 2.4) +
      `<g style="opacity:.45">${pth(S, katlar, 'basic', 'none', 1.4)}</g></g>` +
      // pilor
      pth(S, 'M143 206 Q152 214 146 236 M158 204 Q150 216 154 234', 'crit', 'none', 2.4);
  }
  function trakea(S) {
    return tube(S, 'M96 -8 V44', 14, 'muted', 'paper') +
      pth(S, 'M96 44 C58 36 22 70 20 118 C18 150 56 156 82 134 C96 120 102 84 96 44Z', 'muted', 'basic-soft', 2) +
      pth(S, 'M96 46 Q72 70 56 104 M80 66 L60 66 M70 88 L50 92', 'muted', 'none', 1.4);
  }

  // ---------- 1) Yakıt akışı ----------
  VIZ.yb03_yakit = el => SEKIL.sahne(el, {
    baslik:'Flujo de combustibles desde el estado posprandial hasta el ayuno prolongado', vb:[480,322], vbDar:[360,236], hareket:true, sure:6,
    secenek:{id:'durum', ad:'Seleccione el estado nutricional', liste:listele('yakit')},
    ciz:(S, t, p) => {
      const K = kit(S), d = p.durum;
      const fed = d === 'Alimentado', erken = d === 'Ayuno precoz';
      const gran = fed ? 6 : erken ? 2 : 0;
      const yag = fed ? 15 : erken ? 11 : 6;
      const akislar = fed ? [
        {ad:'Glucosa', c:'accent', yol:[[30,156],[110,156],[110,100]]},
        {ad:'Glucosa', c:'accent', yol:[[30,156],[60,156],[60,204]]},
        {ad:'Grasa (triglicérido)', c:'clin', yol:[[150,100],[150,156],[372,156],[372,202]]}
      ] : erken ? [
        {ad:'Glucosa', c:'accent', yol:[[150,100],[150,156],[395,156],[395,106]]},
        {ad:'Aminoácido', c:'basic', yol:[[100,204],[100,156],[60,156],[60,100]]}
      ] : [
        {ad:'Ácido graso', c:'clin', yol:[[372,202],[372,149],[110,149],[110,100]]},
        {ad:'Cetona', c:'warn', yol:[[150,100],[150,163],[395,163],[395,106]]},
        {ad:'Cetona', c:'warn', yol:[[150,163],[100,163],[100,204]]}
      ];
      const baslik = fed ? ['Depósitos llenos','exceso → grasa'] : erken ? ['Insulina ↓','glucagón ↑'] : ['La grasa es combustible','se producen cetonas'];
      const kus = ['Glucosa','Aminoácido','Grasa (triglicérido)','Ácido graso','Cetona'];
      let sekil = '';
      // damar dalları
      [[60,100,60,144],[110,100,110,144],[150,100,150,144],[395,100,395,144],[372,200,372,168],[100,204,100,168],[60,204,60,168]].forEach(([x1,y1,x2,y2]) => {
        sekil += tube(S, `M${x1} ${y1} V${y2}`, 8, 'crit', 'crit-soft');
      });
      sekil += pth(S, 'M24 144 H456 Q466 144 466 156 Q466 168 456 168 H24 Q14 168 14 156 Q14 144 24 144Z', 'crit', 'crit-soft', 2) +
        // karaciğer
        pth(S, 'M22 76 C22 44 72 24 122 30 C156 34 178 52 180 74 C170 100 130 112 92 110 C52 110 22 102 22 76Z', 'basic', 'basic-soft', 2.2) +
        [[48,90],[72,96],[98,98],[124,94],[150,86],[66,76]].map(([x,y],i) =>
          `<circle cx="${x}" cy="${y}" r="6.5" style="fill:${i < gran ? S.renk('basic') : 'none'};stroke:${S.renk('basic')};stroke-width:1.4;${i < gran ? '' : 'stroke-dasharray:3 3;opacity:.55'}"/>`).join('') +
        // beyin
        pth(S, 'M352 74 C340 44 362 22 392 28 C412 16 442 30 438 58 C452 78 436 104 410 102 C398 114 366 112 358 98 C342 96 340 86 352 74Z', 'basic', 'basic-soft', 2.2) +
        `<g style="opacity:.5">${pth(S, 'M372 44 Q394 64 372 88 M414 38 Q424 66 406 92', 'basic', 'none', 1.4)}</g>` +
        // kas
        pth(S, 'M24 204 C60 192 140 192 176 204 C190 222 190 244 176 262 C140 274 60 274 24 262 C10 244 10 222 24 204Z', 'basic', 'basic-soft', 2.2) +
        `<g style="opacity:.45">${[40,66,92,118,144].map(x => pth(S, `M${x} 200 Q${x + 10} 236 ${x} 270`, 'basic', 'none', 1.3)).join('')}</g>` +
        // yağ dokusu
        [[330,232],[372,222],[414,234],[350,260],[396,264]].map(([x,y]) =>
          S.daire(x,y,22,{renk:'clin',dolgu:'paper',w:1.6}) + S.daire(x,y,yag,{renk:'clin',dolgu:'clin-soft',w:1.2})).join('') +
        // akış noktaları
        akislar.map((a, i) => akis(S, a.yol, t + i * .17, a.c, {n:5, hiz:.2})).join('');
      let yazi = K.t(98,58,'Hígado',{a:'middle',c:'b'}) + K.t(395,70,'Cerebro',{a:'middle',c:'b'}) +
        K.t(100,292,'Músculo',{a:'middle',c:'b'}) + K.t(372,298,'Tejido adiposo',{a:'middle',c:'b'}) +
        K.t(266,52,baslik,{a:'middle',c:'b',lh:20,renk:fed ? 'basic' : erken ? 'accent' : 'warn'}) +
        K.t(266,104,gran === 6 ? 'glucógeno al máximo' : gran ? 'glucógeno en descenso' : 'glucógeno agotado',{a:'middle',c:'k m'});
      // lejant: yalnız etkin akışlar
      const lej = []; akislar.forEach(a => { if (!lej.find(l => l.ad === a.ad)) lej.push(a); });
      const w = S.w, h = S.h, ara = Math.min(130, (w - 20) / lej.length);
      yazi += lej.map((l, i) => nokta(S, l.c, 14 + i * ara, h - 10, 5.5) + S.t(24 + i * ara, h - 5, l.ad, {c:'k'})).join('');
      return K.g(sekil) + yazi;
    },
    metin:metin('yakit')
  });

  // ---------- 2) Zaman çizelgesi ----------
  VIZ.yb03_zaman = el => SEKIL.sahne(el, {
    baslik:'Momento del soporte nutricional según el estado basal', vb:[480,276], vbDar:[360,226], hareket:true, sure:8,
    secenek:{id:'durum', ad:'Seleccione el estado basal', liste:listele('zaman')},
    ciz:(S, t, p) => {
      const K = kit(S, .8), d = p.durum;
      const X = g => 40 + (g + 3) * 40;           // -3 … 7. gün
      const sat = [
        {ad:'Bien nutrido', anahtar:'Bien nutrido', bar:[
          {a:0,b:5,c:'basic',y:'Tolera el ayuno'}, {a:5,b:7,c:'clin',y:'Soporte'}]},
        {ad:'Malnutrición grave', anahtar:'Malnutrición grave', bar:[
          {a:-3,b:0,c:'clin',y:'Antes'}, {a:0,b:7,c:'clin',y:'Soporte sin demora'}]},
        {ad:'Enfermedad crítica', anahtar:'Enfermedad crítica', bar:[
          {a:-3,b:0,c:'basic',y:'Reanimación'}, {a:0,b:7,c:'clin',y:'Soporte inmediato'}]}
      ];
      let s = '';
      sat.forEach((r, i) => {
        const y = 58 + i * 66, on = r.anahtar === d;
        let g = '';
        r.bar.forEach(b => {
          g += `<rect x="${X(b.a)}" y="${y}" width="${X(b.b) - X(b.a)}" height="26" rx="8" style="fill:${S.renk(b.c + '-soft')};stroke:${S.renk(b.c)};stroke-width:${on ? 2.4 : 1.4}"/>`;
        });
        s += on ? g : sol(g, .38);
      });
      // eksen
      s += `<path d="M${X(-3)} 232 H${X(7)}" style="stroke:${S.renk('muted')};stroke-width:2"/>`;
      for (let g = -3; g <= 7; g++) s += `<path d="M${X(g)} 232 V${g === 0 ? 242 : 238}" style="stroke:${S.renk('muted')};stroke-width:${g === 0 ? 3 : 1.5}"/>`;
      s += `<path d="M${X(0)} 40 V232" style="stroke:${S.renk('crit')};stroke-width:2;stroke-dasharray:5 4"/>`;
      // iyi beslenmiş için 5. gün ve 1 hafta işaretleri
      s += `<path d="M${X(5)} 44 V232" style="stroke:${S.renk('clin')};stroke-width:2.4"/>` +
        `<path d="M${X(7)} 44 V232" style="stroke:${S.renk('muted')};stroke-width:1.2;stroke-dasharray:3 4"/>`;
      // gezinen gün imleci
      const u = (t % 8) / 8, gun = u * 7;
      const xi = X(gun);
      s += `<path d="M${S.f(xi)} 44 V226" style="stroke:${S.renk('accent')};stroke-width:2.4"/><circle cx="${S.f(xi)}" cy="226" r="5.5" style="fill:${S.renk('accent')}"/>`;
      let yazi = '';
      sat.forEach((r, i) => {
        const y = 58 + i * 66, on = r.anahtar === d;
        yazi += `<g style="opacity:${on ? 1 : .45}">` + K.t(40,y - 10,r.ad,{c:'b k'}) + '</g>';
        r.bar.forEach(b => {
          yazi += `<g style="opacity:${on ? 1 : .4}">` + K.t((X(b.a) + X(b.b)) / 2,y + 18,b.y,{a:'middle',c:'b k'}) + '</g>';
        });
      });
      yazi += K.t(X(5) - 5,34,'como máx. día 5',{a:'end',c:'b k',renk:'clin'}) +
        K.t(X(7) + 6,274,'≈1 semana',{a:'end',c:'k m'}) +
        K.t(X(0),264,'Cirugía',{a:'middle',c:'b k',renk:'crit'}) +
        K.t(X(-3),262,'antes',{c:'k m'});
      for (let g = 1; g <= 6; g++) yazi += K.t(X(g),254,String(g),{a:'middle',c:'k m'});
      return K.g(s) + yazi;
    },
    metin:metin('zaman')
  });

  // ---------- 3) Yol seçimi: gerçek karar akışı ----------
  VIZ.yb03_yol = el => SEKIL.sahne(el, {
    baslik:'Algoritmo para elegir la vía enteral o parenteral', vb:[480,330], vbDar:[360,250], hareket:true, sure:5,
    secenek:{id:'durum', ad:'Seleccione el estado de la ingesta enteral', liste:listele('yol')},
    ciz:(S, t, p) => {
      const K = kit(S, .75), d = p.durum;
      const yol = d === 'Intestino funcional' ? 1 : d === 'NE insuficiente' ? 2 : 3;
      const iz = {
        1:[[150,52],[150,68],[150,106],[150,144],[150,172],[150,210],[150,248],[150,272],[150,292]],
        2:[[150,52],[150,68],[150,106],[150,144],[150,172],[150,210],[265,210],[325,210]],
        3:[[150,52],[150,68],[150,106],[265,106],[325,106]]
      }[yol];
      const aktif = {bas:1, d1:1, d2:yol < 3, en:yol === 1, pn:yol === 2, tpn:yol === 3};
      const el = (ac, c) => ac ? c : sol(c, .3);
      const baglan = (pts, ac) => ac ? S.ok(pts, {renk:'ink', w:2.4}) : S.ok(pts, {renk:'muted', w:1.6, soluk:true});
      const elmas = (cx, cy, w, h, ac, r) => pth(S, `M${cx} ${cy - h / 2} L${cx + w / 2} ${cy} L${cx} ${cy + h / 2} L${cx - w / 2} ${cy}Z`, ac ? r : 'muted', ac ? r + '-soft' : 'paper', ac ? 2.6 : 1.4);
      const kutu = (x, y, w, h, c, ac) => S.kutu(x, y, w, h, {renk:ac ? c : 'muted', dolgu:ac ? c + '-soft' : 'paper', w:ac ? 2.6 : 1.4});
      let s = '';
      s += kutu(35, 6, 230, 46, 'basic', true) +
        baglan([[150,52],[150,68]], true) +
        elmas(150,106,230,76,true,'accent') +
        baglan([[150,144],[150,172]], aktif.d2) +
        elmas(150,210,230,76,aktif.d2,'accent') +
        baglan([[265,106],[325,106]], yol === 3) +
        kutu(325,84,145,44,'crit',yol === 3) +
        baglan([[265,210],[325,210]], yol === 2) +
        kutu(325,184,145,52,'clin',yol === 2) +
        baglan([[150,248],[150,272]], yol === 1) +
        kutu(70,272,160,44,'ok',yol === 1);
      s += S.akis(iz, t, {renk:'accent', n:3, hiz:.18, r:5});
      let y = K.t(150,24,['Reanimación','hemodinámica realizada'],{a:'middle',c:'b k',lh:15}) +
        K.t(150,102,S.dar ? ['¿El intestino','funciona?'] : ['¿El intestino absorbe y','tolera la nutrición?'],{a:'middle',c:'b k',lh:15}) +
        K.t(150,206,S.dar ? ['¿NE','suficiente?'] : ['¿La NE cubre','las necesidades?'],{a:'middle',c:'b k',lh:15}) +
        K.t(293,98,'No',{a:'middle',c:'b k',renk:yol === 3 ? 'crit' : 'muted'}) +
        K.t(293,202,'No',{a:'middle',c:'b k',renk:yol === 2 ? 'clin' : 'muted'}) +
        K.t(166,162,'Sí',{c:'b k',renk:aktif.d2 ? 'accent' : 'muted'}) +
        K.t(166,266,'Sí',{c:'b k',renk:yol === 1 ? 'ok' : 'muted'}) +
        K.t(397,102,S.dar ? ['NPT'] : ['Nutrición parenteral','total (NPT)'],{a:'middle',c:'b k',lh:15}) +
        K.t(397,202,S.dar ? ['NE +','NP complementaria'] : ['Valorar añadir','NP a la NE'],{a:'middle',c:'b k',lh:15}) +
        K.t(150,299,'Nutrición enteral',{a:'middle',c:'b k'});
      return K.g(s) + y;
    },
    metin:metin('yol')
  });

  // ---------- 4) Komplikasyonun gelişimi ----------
  VIZ.yb03_risk = el => SEKIL.sahne(el, {
    baslik:'Desarrollo de una complicación nutricional', vb:[480,320], vbDar:[360,236], hareket:true, sure:6,
    secenek:{id:'durum', ad:'Seleccione el origen del problema', liste:listele('risk')},
    ciz:(S, t, p) => {
      const K = kit(S), d = p.durum;
      let s = '', y = '';
      if (d === 'Vía enteral') {
        const sis = 1 + .035 * Math.sin(t * 2.2);
        s = trakea(S) + mide(S, {sis, dolgu:104, renk:'accent-soft', cizgi:'accent'}) +
          tube(S, 'M157 -8 V56 C165 80 215 82 250 104 C290 128 300 160 285 192', 3, 'ink', 'ink') +
          akis(S, [[157,-6],[157,56],[250,104],[285,190]], t, 'accent', {n:4, hiz:.2, r:3.6}) +
          akis(S, [[250,128],[200,100],[160,70],[157,16],[96,10],[96,50],[66,96]], t, 'crit', {n:4, hiz:.2, r:5});
        y = K.t(372,112,['Estómago','distendido'],{c:'b',lh:18}) + K.t(372,160,['Regurgitación',' y aspiración'],{c:'b k',lh:15,renk:'crit'}) +
          K.t(60,168,'Pulmón',{a:'middle',c:'b k'}) + K.t(190,22,'Esófago',{c:'k m'});
      } else if (d === 'Acceso venoso') {
        const yol = [[38,18],[38,112],[60,150],[400,150]];
        s = `<rect x="0" y="20" width="480" height="52" style="fill:${S.renk('accent-soft')};stroke:${S.renk('accent')};stroke-width:1.5;opacity:.8"/>` +
          tube(S, 'M10 150 H470', 54, 'crit', 'crit-soft') +
          tube(S, 'M38 -8 V112 Q40 150 74 150 H400', 7, 'ink', 'paper') +
          akis(S, [[38,6],[38,112],[60,150],[400,150]], t, 'warn', {n:4, hiz:.2, r:4.4}) +
          akis(S, [[20,134],[460,134]], t + .5, 'crit', {n:6, hiz:.14, r:3.6}) +
          akis(S, [[20,166],[460,166]], t + .2, 'crit', {n:6, hiz:.14, r:3.6}) +
          nokta(S, 'warn', 360, 134, 5.5) + nokta(S, 'warn', 430, 168, 5.5) + nokta(S, 'warn', 318, 166, 5.5);
        y = K.t(70,52,'Piel',{c:'b k',renk:'accent'}) + K.t(60,100,'Catéter',{c:'b k'}) +
          K.t(240,222,'Infección del torrente sanguíneo',{a:'middle',c:'b',renk:'crit'}) +
          K.t(240,246,'en vías periféricas y centrales',{a:'middle',c:'k m'}) +
          K.t(240,100,'Vena central o periférica',{a:'middle',c:'k m'});
      } else {
        const kad = Math.min(1, .4 + (t % 6) / 6);
        const rq = 215 + 118 * ((1 - Math.cos((t % 6) / 6 * Math.PI)) / 2);
        s = tube(S, 'M10 120 H150', 26, 'crit', 'crit-soft') +
          pth(S, 'M150 70 C150 40 230 30 290 48 C350 66 372 110 350 150 C330 190 250 200 190 188 C150 180 150 130 150 70Z', 'clin', 'clin-soft', 2.4) +
          [[210,92,10],[252,86,13],[292,104,11],[262,138,15],[210,142,12],[316,140,10]].map(([x,y,r],i) =>
            S.daire(x,y,r * (.55 + .45 * kad),{renk:'clin',dolgu:'paper',w:1.4})).join('') +
          akis(S, [[20,120],[150,120],[210,120],[240,110]], t, 'accent', {n:5, hiz:.22, r:4.5}) +
          akis(S, [[350,120],[420,100],[460,70]], t, 'basic', {n:4, hiz:.2, r:4.5}) +
          // RQ ölçeği
          `<rect x="60" y="270" width="360" height="16" rx="8" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:1.4"/>` +
          `<rect x="240" y="270" width="180" height="16" rx="8" style="fill:${S.renk('warn-soft')};stroke:${S.renk('warn')};stroke-width:1.4"/>` +
          `<path d="M240 262 V294" style="stroke:${S.renk('ink')};stroke-width:2.4"/>` +
          `<path d="M${S.f(rq)} 252 L${S.f(rq - 8)} 238 H${S.f(rq + 8)}Z" style="fill:${S.renk('crit')}"/>`;
        y = K.t(250,176,'Lipogénesis',{a:'middle',c:'b',renk:'clin'}) +
          K.t(80,100,'Glucosa',{a:'middle',c:'b k'}) +
          K.t(440,40,'CO₂',{a:'middle',c:'b',renk:'basic'}) +
          K.t(240,314,'1',{a:'middle',c:'b'}) + K.t(330,314,'CR > 1',{a:'middle',c:'b',renk:'warn'}) + K.t(150,314,'CR',{a:'middle',c:'k m'});
      }
      return K.g(s) + y;
    },
    metin:metin('risk')
  });

  // ---------- 5) Formül: çok bölmeli torba ----------
  VIZ.yb03_formul = el => SEKIL.sahne(el, {
    baslik:'Bolsa multicámara de NP lista para usar e individualización de la fórmula', vb:[480,312], vbDar:[360,232], hareket:true, sure:6,
    secenek:{id:'durum', ad:'Seleccione la característica clínica', liste:listele('formul')},
    ciz:(S, t, p) => {
      const K = kit(S), d = p.durum;
      const std = d === 'Producto estándar', na = d === 'Carga de sodio';
      const bolme = [
        {y:46,h:62,c:'accent',ad:'Glucosa'},
        {y:110,h:62,c:'basic',ad:'Aminoácido'},
        {y:174,h:62,c:'warn',ad:'Lípido'}
      ];
      const vurgu = na ? -1 : (std ? -1 : 1);
      const torba = 'M158 40 H322 Q336 40 336 54 V232 Q336 246 322 248 L296 254 L240 268 L184 254 L158 248 Q144 246 144 232 V54 Q144 40 158 40Z';
      let s = pth(S, 'M212 40 V22 Q240 6 268 22 V40', 'muted', 'none', 3);
      s += tube(S, 'M240 262 V286 H410', 7, 'ink', 'paper') +
        akis(S, [[240,262],[240,286],[410,286]], t, 'clin', {n:4, hiz:.22, r:4}) +
        tube(S, 'M392 286 H470', 22, 'crit', 'crit-soft');
      const clip = 'yb3b' + (++uid);
      s += `<clipPath id="${clip}"><path d="${torba}"/></clipPath><g clip-path="url(#${clip})">` +
        bolme.map((b, i) => `<rect x="140" y="${b.y}" width="200" height="${b.h + 2}" style="fill:${S.renk(b.c + '-soft')};opacity:${(vurgu === i || vurgu < 0) ? 1 : .55}"/>`).join('') +
        `</g>` + pth(S, torba, 'ink', 'none', 2.4) +
        `<path d="M146 110 H334 M146 172 H334" style="stroke:${S.renk('ink')};stroke-width:2;stroke-dasharray:7 5"/>` +
        pth(S, 'M226 252 L240 266 L254 252', 'ink', 'none', 2);
      // Na+ iyonları ve ayar ağzı
      if (na) {
        s += tube(S, 'M336 140 H400', 12, 'accent', 'accent-soft') + S.kutu(400,124,38,32,{renk:'accent',dolgu:'accent-soft',r:6}) +
          [0,1,2,3].map(i => nokta(S, 'accent', 176 + ((i * 41 + Math.round(t * 20)) % 140), 120 + (i % 2) * 46, 4.5)).join('') +
          akis(S, [[420,156],[420,176],[360,176],[340,150]], t, 'accent', {n:2, hiz:.2, r:4}) +
          `<g transform="translate(72 140)">${pth(S, 'M0 -10 C-16 -34 -50 -10 0 34 C50 -10 16 -34 0 -10Z', 'crit', 'crit-soft', 2.4)}</g>`;
      } else if (!std) {
        s += pth(S, 'M44 118 C60 94 100 98 104 126 C106 150 82 168 60 160 C50 158 56 148 52 140 C44 136 36 130 44 118Z', 'basic', 'basic-soft', 2) +
          pth(S, 'M40 202 C60 186 110 188 116 208 C118 224 90 232 66 226 C44 226 30 214 40 202Z', 'clin', 'clin-soft', 2) +
          `<g style="opacity:.55">${S.ok([[330,142],[360,142]], {renk:'ok', w:2.4})}</g>`;
      } else {
        s += pth(S, 'M366 128 L384 150 L424 104', 'ok', 'none', 6);
      }
      let y = K.t(240,82,'Glucosa',{a:'middle',c:'b'}) + K.t(240,146,'Aminoácido',{a:'middle',c:'b'}) + K.t(240,210,'Lípido',{a:'middle',c:'b'});
      if (na) y += K.t(72,196,['Insuficiencia','cardiaca grave'],{a:'middle',c:'b k',lh:15}) + K.t(418,114,'Na⁺',{a:'middle',c:'b',renk:'accent'}) + K.t(348,214,['Composición','ajustada'],{c:'b k',lh:15});
      else if (!std) y += K.t(76,102,'Riñón',{a:'middle',c:'b k'}) + K.t(78,246,'Hígado',{a:'middle',c:'b k'}) + K.t(348,126,['En general','no requiere','ajuste'],{c:'b k',lh:15});
      else y += K.t(348,92,['Producto listo'],{c:'b',renk:'ok'}) + K.t(348,176,['Menor riesgo','de contaminación','al preparar'],{c:'k m',lh:15});
      return K.g(s) + y;
    },
    metin:metin('formul')
  });

  // ---------- 6) Ameliyata geçişte enteral yol ----------
  VIZ.yb03_ameliyat = el => SEKIL.sahne(el, {
    baslik:'Vía de alimentación al ir a quirófano', vb:[480,320], vbDar:[360,236], hareket:true, sure:6,
    secenek:{id:'durum', ad:'Seleccione la vía de alimentación', liste:listele('ameliyat')},
    ciz:(S, t, p) => {
      const K = kit(S), d = p.durum;
      let s = '', y = '';
      if (d === 'NE gástrica') {
        const yolu = [[157,-6],[157,56],[250,104],[285,190]];
        s = mide(S, {dolgu:112, renk:'accent-soft', cizgi:'accent'}) +
          tube(S, 'M157 -8 V56 C165 80 215 82 250 104 C290 128 300 160 285 192', 3, 'ink', 'ink') +
          akis(S, yolu, t, 'accent', {n:3, hiz:.18, r:3.6, ters:true}) +
          // şırınga
          `<rect x="128" y="-4" width="58" height="16" rx="4" style="fill:${S.renk('paper')};stroke:${S.renk('ink')};stroke-width:1.6"/>`;
        y = K.t(372,58,['5–10 min','aspiración','intermitente'],{c:'b k',lh:15}) + K.t(372,150,['Estómago','se vacía'],{c:'b',lh:18});
      } else if (d === 'NE pospilórica') {
        const yolu = [[157,-6],[157,56],[250,104],[300,150],[260,222],[160,222],[100,224],[58,252],[58,296]];
        s = mide(S, {sis:.96, dolgu:190, renk:'paper', cizgi:'basic'}) +
          tube(S, 'M157 -8 V56 C165 80 215 82 250 104 C300 140 310 200 260 222 C230 232 200 226 160 220 L100 222 C74 224 58 244 58 270', 3, 'ink', 'ink') +
          akis(S, yolu, t, 'accent', {n:6, hiz:.16, r:3.6}) +
          nokta(S, 'accent', 58, 292, 6);
        y = K.t(100,306,'Pospilórico',{c:'b k'}) + K.t(372,70,['Opción de','continuar'],{c:'b',lh:18}) +
          K.t(372,112,['Infusión también','durante la cirugía'],{c:'k m',lh:15}) + K.t(372,190,'Estómago menos lleno',{c:'k m'});
      } else {
        const yukari = 14 * Math.sin(t * 2.4);
        s = mide(S, {dolgu:150, renk:'accent-soft', cizgi:'accent'}) +
          `<path d="M200 -4 L252 -4 L244 38 Q226 44 208 38Z" style="fill:${S.renk('accent-soft')};stroke:${S.renk('accent')};stroke-width:2"/>` +
          S.ok([[196,20],[176,20]], {renk:'accent', w:2.4}) +
          S.ok([[420,230 - yukari],[420,170 - yukari]], {renk:'ok', w:3}) +
          S.ok([[470,168 + yukari],[470,228 + yukari]], {renk:'basic', w:3});
        y = K.t(372,58,['Insulina','plasmática ↑'],{a:'start',c:'b k',lh:15,renk:'ok'}) +
          K.t(372,262,['Resistencia posop.','a la insulina ↓'],{c:'b k',lh:15,renk:'basic'}) + K.t(262,30,'Carbohidratos',{c:'k m'});
      }
      return K.g(s) + y;
    },
    metin:metin('ameliyat')
  });

  // ---------- 7) İnfüzyon kararı ve kan glukozu ----------
  VIZ.yb03_glukoz = el => SEKIL.sahne(el, {
    baslik:'Evolución de la glucemia según la decisión sobre la NPT', vb:[480,300], vbDar:[360,250], hareket:true, sure:7,
    secenek:{id:'durum', ad:'Seleccione la decisión sobre la infusión', liste:listele('glukoz')},
    ciz:(S, t, p) => {
      const K = kit(S, .8), d = p.durum;
      const kes = d === 'Reducir o suspender', ayni = d === 'Mantener el ritmo';
      const X0 = 60, X1 = 450, Yh = 190, Yd = 140, Yu = 76; // alt sınır, hedef, üst sınır
      const egri = [];
      for (let i = 0; i <= 60; i++) {
        const u = i / 60, x = X0 + u * (X1 - X0);
        let y;
        if (u < .3) y = Yd + 2 * Math.sin(u * 20);
        else {
          const k = (u - .3) / .7, e = 1 - Math.pow(1 - k, 2);
          if (kes) y = Yd + (Yh + 28 - Yd) * e;
          else if (ayni) y = Yd - (Yd - Yu + 34) * e;
          else y = Yd + 18 * Math.sin(k * 9) * (1 - .25 * k);
        }
        egri.push([x, y]);
      }
      const u = (t % 7) / 7, n = Math.max(2, Math.round(u * egri.length));
      const kismi = egri.slice(0, n);
      const renk = kes ? 'crit' : ayni ? 'warn' : 'accent';
      let s = `<rect x="${X0}" y="30" width="${X1 - X0}" height="${Yu - 30}" style="fill:${S.renk('crit-soft')};opacity:.75"/>` +
        `<rect x="${X0}" y="${Yu}" width="${X1 - X0}" height="${Yh - Yu}" style="fill:${S.renk('ok-soft')};opacity:.75"/>` +
        `<rect x="${X0}" y="${Yh}" width="${X1 - X0}" height="62" style="fill:${S.renk('crit-soft')};opacity:.75"/>` +
        `<path d="M${X0} 30 V252 H${X1}" style="stroke:${S.renk('muted')};stroke-width:2;fill:none"/>` +
        S.cizgi(egri, {renk, w:3, soluk:true}) + S.cizgi(kismi, {renk, w:4.2}) +
        nokta(S, renk, kismi[kismi.length - 1][0], kismi[kismi.length - 1][1], 7) +
        `<path d="M${X0 + 117} 30 V252" style="stroke:${S.renk('ink')};stroke-width:2;stroke-dasharray:5 4"/>`;
      // glukoz ölçümü (kan damlası) işaretleri
      for (let i = 0; i < 6; i++) {
        const x = X0 + 35 + i * 68, a = (x - X0) / (X1 - X0) <= u;
        s += `<g style="opacity:${a ? 1 : .3}"><path d="M${x} 266 C${x - 7} 278 ${x - 6} 286 ${x} 286 C${x + 6} 286 ${x + 7} 278 ${x} 266Z" style="fill:${S.renk('crit')};stroke:${S.renk('paper')};stroke-width:1"/></g>`;
      }
      const y = K.t(X0 + 6,60,'Hiperglucemia',{c:'b k',renk:'crit'}) + K.t(X0 + 6,Yu + 22,'Intervalo objetivo',{c:'k m'}) +
        K.t(X0 + 6,Yh + 26,'Hipoglucemia',{c:'b k',renk:'crit'}) +
        K.t(X0 + 123,22,'Decisión sobre NPT',{c:'b k'}) + K.t(X1,248,'Tiempo →',{a:'end',c:'k m'}) +
        K.t(X0 + 6,22,'Glucemia',{c:'k m'}) + K.t(X0 + 82,300,'Glucemias frecuentes',{c:'k m'});
      return K.g(s) + y;
    },
    metin:metin('glukoz')
  });

  VIZ.yb03_tup = el => SEKIL.cizim(el,{
    baslik:'Sonda nasoentérica que se extiende más allá del píloro',
    giris:'Siga la sonda desde el estómago, a través del píloro, hasta su extremo en el duodeno. [[K7 s. 2314]]',
    gorunumler:[{ad:'Vista frontal',resim:'../img/yogun/03-postpilorik.webp',en:1024,boy:1024,noktalar:YB03_NOKTA.tup}]
  });
  VIZ.yb03_kateter = el => SEKIL.cizim(el,{
    baslik:'Catéter de NPT en la vena cava superior',
    giris:'En el modelo vascular transparente, localice la punta del catéter y la vena cava superior en la que se encuentra. [[K7 s. 2314]]',
    gorunumler:[{ad:'Luz de la vena central',resim:'../img/yogun/03-kava.webp',en:1024,boy:1024,kirp:[200,80,624,780],noktalar:YB03_NOKTA.kateter}]
  });

  /* ---------- Resimler (Gemini) ---------- */
  VIZ.yb03_formul_resim = el => SEKIL.cizim(el, {
    baslik: 'Bolsa de nutrición parenteral de tres cámaras',
    giris: 'La figura muestra una bolsa de NP lista para usar con cámaras de ejemplo; la solución se administra por vía venosa central, con un catéter cuya punta está en la vena cava superior. [[K7 s. 2314]][[K7 s. 2316–2317]]',
    gorunumler: [{
      ad: 'Vista frontal · tres cámaras', resim: '../img/yogun/03-beslenme-torba.webp', en: 683, boy: 1024,
      noktalar: [
        { x: 341, y: 272, ad: '1. Cámara de glucosa', metin: 'La solución de hidratos de carbono aporta energía; como el exceso puede aumentar la producción de CO₂, se evita superar las necesidades y se vigila la glucemia por el riesgo de hiperglucemia. [[K7 s. 2316]][[K7 s. 2318]]' },
        { x: 341, y: 412, ad: '2. Cámara de aminoácidos', metin: 'La cámara estándar de aminoácidos, que favorece la síntesis proteica, se usa con seguridad en la mayoría de los pacientes sin ajuste individual. [[K7 s. 2316]]' },
        { x: 341, y: 560, ad: '3. Cámara de lípidos', metin: 'La carencia de ácidos grasos esenciales es una de las complicaciones de la NPT; hay cierta evidencia de que las soluciones con n-3, aceite de oliva o ácidos grasos de cadena media pueden preferirse a las de soja ricas en n-6. [[K7 s. 2315–2316]]' },
        { x: 440, y: 336, ad: '4. Sello despegable', metin: 'El sello que separa las cámaras es un dibujo propio de la figura; el libro solo indica que la fórmula lista para usar reduce el tiempo de preparación y el riesgo de contaminación. [[K7 s. 2316–2317]]' },
        { x: 341, y: 706, ad: '5. Puerto de salida y línea', metin: 'La mezcla se infunde por un único puerto de salida a través de un catéter venoso central, por lo general hacia la vena cava superior. [[K7 s. 2314]]' }
      ]
    }]
  });

  VIZ.yb03_ameliyat_resim = el => SEKIL.cizim(el, {
    baslik: 'Bomba de nutrición enteral y sonda nasoentérica en quirófano',
    giris: 'La nutrición enteral administrada por una sonda gastrointestinal bien colocada, sobre todo si la punta queda más allá del píloro, puede mantenerse durante el periodo perioperatorio. [[K7 s. 2317]]',
    gorunumler: [{
      ad: 'Disposición del quirófano', resim: '../img/yogun/03-enteral-pompa.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 592, y: 138, ad: '1. Entrada nasal de la sonda', metin: 'La sonda entra por la nariz; si su extremo está en el estómago, este puede vaciarse con aspiración intermitente de 5–10 min justo antes de la anestesia. [[K7 s. 2317]]' },
        { x: 715, y: 345, ad: '2. Bomba enteral', metin: 'En el paciente crítico, interrumpir sin necesidad la infusión enteral puede causar fluctuaciones peligrosas en los ritmos de infusión de insulina y de líquidos IV. [[K7 s. 2309–2310]][[K7 s. 2317]]' },
        { x: 805, y: 195, ad: '3. Bolsa de alimento', metin: 'Las guías y la evidencia actuales apoyan mantener la NE perioperatoria e intraoperatoria, en especial la administrada más allá del píloro. [[K7 s. 2317]]' },
        { x: 450, y: 340, ad: 'Paciente 4', metin: 'Hay poca evidencia de que la NE administrada por una sonda bien colocada aumente el riesgo de neumonitis por aspiración. [[K7 s. 2317]]' },
        { x: 512, y: 62, ad: '5. Máquina de anestesia', metin: 'Antes de la anestesia, la posición de la punta de la sonda en el estómago o más allá del píloro determina si se vacía el estómago por aspiración y si se mantiene la infusión. [[K7 s. 2317]]' }
      ]
    }]
  });
})();
