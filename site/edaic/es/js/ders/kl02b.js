(function () {
  'use strict';
  const { VIZ, SEKIL } = window;
  const okuma = KL02B_OKUMA;
  const secenek = (ad, liste) => ({id:'kip', ad, liste:liste.map((ad,i)=>({ad,d:String(i)}))});
  const yum = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);

  /* ---------- ortak çizim yardımcıları ---------- */
  const yol = (S, d, dolgu, cizgi, w = 1.4, ek = '') =>
    `<path d="${d}" style="fill:${S.renk(dolgu)};stroke:${S.renk(cizgi)};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${ek}"/>`;
  function yumusat(p, n = 8) {            // Catmull-Rom: köşeli kontrol noktalarından yumuşak eğri
    const r = [];
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c;
      for (let k = 0; k < n; k++) {
        const u = k / n, u2 = u * u, u3 = u2 * u;
        r.push([0, 1].map(j => 0.5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * u3)));
      }
    }
    r.push(p[p.length - 1]);
    return r;
  }
  function hat(p) {
    const pts = yumusat(p), c = [0];
    for (let i = 1; i < pts.length; i++) c.push(c[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    return { pts, c, L: c[c.length - 1] };
  }
  function at(H, s) {                      // yay uzunluğu s'deki nokta (uçlarda doğrusal uzatır)
    const { pts, c } = H, n = pts.length;
    let i = s <= 0 ? 0 : s >= H.L ? n - 2 : c.findIndex((v, k) => k < n - 1 && c[k + 1] >= s);
    if (i < 0) i = n - 2;
    const a = pts[i], b = pts[i + 1], k = (s - c[i]) / ((c[i + 1] - c[i]) || 1);
    return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  }
  const parca = (H, s0, s1, n = 30) => Array.from({ length: n + 1 }, (_, k) => at(H, s0 + (s1 - s0) * k / n));
  function kaydir(p, d) {                  // d > 0: ilerleme yönünün soluna (aşağı inerken öne)
    return p.map((q, i) => {
      const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)];
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
      const dd = typeof d === 'function' ? d(i / (p.length - 1)) : d;
      return [q[0] - dy / l * dd, q[1] + dx / l * dd];
    });
  }
  const yan = (H, s, d) => kaydir([at(H, s - 1), at(H, s), at(H, s + 1)], d)[1];
  const yakin = (H, q) => { let b = 0, m = 1e9; H.pts.forEach((p, i) => { const d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (d < m) { m = d; b = i; } }); return H.c[b]; };
  const kes = (p, x0 = -2, y1 = 337) => p.filter(q => q[0] >= x0 && q[1] <= y1);
  const C = (S, p, o) => p.length < 2 ? '' : S.cizgi(p, o);
  const boru = (S, p, w, dis = 'basic', ic = 'basic-soft') => p.length < 2 ? '' : S.cizgi(p, { renk: dis, w }) + S.cizgi(p, { renk: ic, w: w - 3.4 });
  function balon(S, H, s0, s1, on, arka, o = {}) {
    const seg = parca(H, s0, s1, 28), r0 = o.r0 || 4, us = o.us || 0.5;
    const pr = R => u => r0 + (R - r0) * Math.pow(Math.max(0, Math.sin(Math.PI * u)), us);
    const A = kaydir(seg, pr(on)), B = kaydir(seg, u => -pr(arka)(u));
    return `<path d="${S.d(A.concat(B.reverse()))}Z" style="fill:${S.renk(o.dolgu || 'accent-soft')};stroke:${S.renk(o.renk || 'accent')};stroke-width:1.5;opacity:${o.op ?? 0.94}"/>`;
  }
  const nokta = (S, x, y, r, renk, op = 1) => `<circle cx="${S.f(x)}" cy="${S.f(y)}" r="${r}" style="fill:${S.renk(renk)};opacity:${op}"/>`;
  function pin(S, x, y, n, on) {
    const r = S.dar ? 9.5 : 8.5;
    return `<circle cx="${S.f(x)}" cy="${S.f(y)}" r="${r}" style="fill:${S.renk(on ? 'accent' : 'paper')};stroke:${S.renk('accent')};stroke-width:1.6"/>` +
      S.t(x, y + (S.dar ? 5 : 4.6), String(n), { a: 'middle', c: 'b k', renk: on ? 'paper' : 'accent' });
  }
  function lejant(S, liste, aktif, x, y, kol, kw, lh) {
    return liste.map((ad, i) => {
      const cx = x + (i % kol) * kw, cy = y + Math.floor(i / kol) * lh, on = aktif.includes(i + 1);
      return pin(S, cx + 10, cy, i + 1, on) + S.t(cx + 26, cy + 5, ad, { c: on ? 'b' : 'm' });
    }).join('');
  }

  /* ---------- orta hat sagital kesit (ağız, farinks, larinks, özofagus); önü solda ---------- */
  function anatomi(S) {
    const doku = d => yol(S, d, 'crit-soft', 'crit', 1.1, ';stroke-opacity:.5');
    const kemik = d => yol(S, d, 'line', 'muted', 1);
    const kik = d => yol(S, d, 'warn-soft', 'warn', 1.1);
    let s = '';
    for (let k = 0; k < 6; k++) { const y = 64 + k * 46; s += kemik(`M263 ${y}Q260 ${y + 19} 263 ${y + 38}L298 ${y + 38}Q302 ${y + 19} 298 ${y}Z`); }
    s += doku('M150 64Q200 48 226 78Q238 98 238 140L238 252Q238 262 236 268L236 338L256 338L256 140Q256 90 232 60Q200 36 150 48Z');
    s += kemik('M48 90Q100 80 152 84L153 94Q100 90 50 99Z');
    s += doku('M152 84Q184 86 200 108Q207 124 199 131Q190 125 183 115Q170 99 153 94Z');
    s += kemik('M49 143L61 143Q71 186 67 222Q58 236 46 226Q40 186 49 143Z');
    s += doku('M62 134C76 112 108 102 140 103C178 105 203 138 205 172C206 196 201 212 192 223C182 236 168 248 156 255C128 255 94 246 68 226C63 196 62 160 62 134Z');
    s += [[100,112],[132,106],[166,118],[192,162]].map(q => S.cizgi([[70,214],[(70 + q[0]) / 2 + 6,(214 + q[1]) / 2 + 6],q], { renk:'crit', w:0.9, soluk:true })).join('');
    s += yol(S, 'M44 96L54 96L53 115Q49 119 45 115Z', 'paper', 'muted', 1.1);
    s += yol(S, 'M47 141L57 141L56 126Q52 122 48 126Z', 'paper', 'muted', 1.1);
    s += kemik('M150 258Q160 251 171 258Q160 264 150 258Z');
    s += doku('M166 256Q182 240 199 243L199 338L174 338Q166 300 166 256Z');
    s += kik('M170 258Q184 246 197 249L197 288L174 292Z') + kik('M176 297L197 293L197 313L179 315Z');
    s += kik('M186 236Q196 216 211 194Q217 188 220 193Q214 218 199 243Z');
    s += doku('M216 247Q222 238 228 244Q231 252 224 262L222 338L216 338Z');
    s += kik('M216 292L222 290L222 318L216 320Z');
    s += `<ellipse cx="207.5" cy="276" rx="8" ry="2.6" style="fill:${S.renk('warn-soft')};stroke:${S.renk('warn')};stroke-width:1"/>`;
    s += yol(S, 'M222 258L237 258L237 272L222 272Z', 'crit', 'none', 0, ';opacity:.3');
    s += S.cizgi([[229.5, 276], [229.5, 336]], { renk: 'crit', w: 1, kesik: true });
    return s;
  }
  // Kesit + lejant yerleşimi: geniş ekranda lejant sağda, dar ekranda altta.
  const KESIT_VB = (satir) => ({ vb: [640, 336], vbDar: [360, 352 + satir * 25] });
  function kesitSahne(S, govde, liste, kisa, aktif, sag) {
    let s = `<g transform="translate(${S.dar ? 12 : 4} -42.8) scale(1.12)">${anatomi(S)}${govde}</g>`;
    if (S.dar) s += lejant(S, kisa || liste, aktif, 6, 352, (kisa ? 2 : 1), 176, 25);
    else s += lejant(S, liste, aktif, 352, 26, 1, 280, 24) + (sag || '');
    return s;
  }

  /* ---------- 1) Klasik LMA resmi ---------- */
  VIZ.kl02b_lma = el => SEKIL.cizim(el, { baslik:'Mascarilla laríngea clásica',
    giris:'Localice la vía del gas y la línea independiente que infla el manguito. [[K7 s. 580–581]]',
    gorunumler:[{ ad:'ML clásica', resim:'../img/klinik/02b-lma.webp', en:1024, boy:683, kirp:[0,141,1024,389],
      noktalar:[[950,228,'Conector del circuito'],[163,238,'Manguito elíptico'],[389,383,'Línea piloto'],[496,331,'Tubo de vía aérea']]
        .map(([x,y,ad],i)=>({x,y,ad,metin:okuma.lma[i]})) }] });

  /* ---------- 2) LMA yerleştirme: sagital kesitte cihazın izlediği yol ---------- */
  const LMA = hat([[-120,108],[10,108],[52,105],[100,99],[140,100],[172,109],[199,128],[221,152],[231,180],[231,210],[229,236],[227,256]]);
  const sDis = yakin(LMA, [38,108]), sDis2 = yakin(LMA, [50,105]), sDamak = yakin(LMA, [174,110]), sSon = LMA.L;
  const KAF = 62;
  function lmaCiz(S, uc, sis, o = {}) {
    let s = boru(S, kes(parca(LMA, uc - 360, uc - KAF + 10, 70)), 10);
    s += C(S, kes(parca(LMA, uc - 360, uc - KAF + 4, 70)), { renk: 'ink', w: 1.2 });
    s += balon(S, LMA, uc - KAF, uc, 3 + 13 * sis, 2.6 + 4 * sis, { r0: 2.6, us: 0.45 });
    if (sis > 0.55) s += `<path d="${S.d(kaydir(parca(LMA, uc - KAF + 18, uc - 14, 12), 3.5 + 5 * sis))}" style="fill:none;stroke:${S.renk('ink')};stroke-width:2.6;stroke-linecap:round;opacity:.45"/>`;
    if (o.jel) kaydir(parca(LMA, uc - KAF + 6, uc - 4, 7), -5.5).forEach(q => { s += nokta(S, q[0], q[1], 2.2, 'ok'); });
    if (o.drenaj) s += C(S, kes(kaydir(parca(LMA, uc - 360, uc - 2, 70), -5.5)), { renk: 'warn', w: 2.4 });
    return s;
  }
  const gazYolu = (uc) => kes(parca(LMA, sDis, uc - 40, 24)).concat([[215,236],[208,252],[207,290],[207,334]]);
  function maskeOn(S, cx, cy, sis) {         // sağ panelde önden görünüş: söndürülmüş ↔ şişmiş kaf
    const rx = 24 + 6 * sis, ry = 40;
    let s = boru(S, [[cx, cy - ry - 34], [cx, cy - ry + 6]], 11);
    s += `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" style="fill:${S.renk('accent-soft')};stroke:${S.renk('accent')};stroke-width:1.6"/>`;
    if (sis > 0.3) {
      s += `<ellipse cx="${cx}" cy="${cy + 3}" rx="${S.f(rx - 9 * sis)}" ry="${S.f(ry - 10 * sis)}" style="fill:${S.renk('paper')};stroke:${S.renk('accent')};stroke-width:1.2"/>`;
      s += `<ellipse cx="${cx}" cy="${cy - 8}" rx="7" ry="9" style="fill:${S.renk('ink')};opacity:.45"/>`;
      s += S.cizgi([[cx - 3, cy - 17], [cx - 3, cy + 1]], { renk: 'accent', w: 1.6 }) + S.cizgi([[cx + 3, cy - 17], [cx + 3, cy + 1]], { renk: 'accent', w: 1.6 });
    } else s += S.cizgi([[cx - rx + 4, cy + ry - 12], [cx, cy + ry - 2], [cx + rx - 4, cy + ry - 12]], { renk: 'accent', w: 1.3 });
    return s + S.t(cx + 44, cy - 6, 'Manguito', { c: 'b k' }) + S.t(cx + 44, cy + 12, sis > 0.5 ? 'inflado' : 'desinflado', { c: 'k m' });
  }
  const YER_AD = ['Paladar duro','Paladar blando','Base de la lengua','Epiglotis','Entrada de la laringe','Esfínter esofágico superior','Tráquea','Esófago'];
  const YER_KISA = ['Paladar duro','Paladar blando','Base de la lengua','Epiglotis','Entrada de la laringe','Esfínter esof. sup.','Tráquea','Esófago'];
  const YER_PIN = [[104,88],[186,112],[182,186],[206,216],[211,246],[229,266],[207,322],[229,322]];
  function yerCiz(S, uc, sis, aktif, ek, o = {}) {
    const pinler = YER_PIN.map((q, i) => pin(S, q[0], q[1], i + 1, aktif.includes(i + 1))).join('');
    return kesitSahne(S, lmaCiz(S, uc, sis, o) + (ek || '') + pinler, YER_AD, YER_KISA, aktif, maskeOn(S, 430, 278, sis));
  }
  VIZ.kl02b_yerlestir = el => SEKIL.adim(el, { ...KESIT_VB(4), baslik:'Colocación de la ML: trayecto en un corte sagital', hareket:true, oto:false,
    adimlar:[
      { ad:'Preparación', ciz:(S)=>yerCiz(S, sDis, 0, [], '', { jel:true }) },
      { ad:'Posición', ciz:(S)=>yerCiz(S, sDis2, 0, [], S.ok([ [52,150],[52,176] ], { renk:'accent', w:2.6 })) },
      { ad:'Paladar', ciz:(S,t)=>{ const u = sDis2 + (sDamak - sDis2) * yum(t / 3), q = at(LMA, u);
          return yerCiz(S, u, 0, [1,2], S.ok([ [q[0]-6, q[1]+24],[q[0]-6, q[1]+9] ], { renk:'accent', w:2.6 })); } },
      { ad:'Avance', ciz:(S,t)=>{ const u = sDamak + (sSon - sDamak) * yum(t / 3);
          return yerCiz(S, u, 0, [3,6], t > 3 ? S.rozet(272, 250, 'Resistencia', { w:66 }) : ''); } },
      { ad:'Inflado', ciz:(S,t)=>{ const sis = yum(t / 2);
          return yerCiz(S, sSon, sis, [3,5,6], sis > 0.98 ? S.akis(gazYolu(sSon), t, { renk:'ok', n:7, hiz:0.18, r:3.6 }) : ''); } },
      { ad:'Despertar', ciz:(S,t)=>yerCiz(S, sSon, 1, [5,7],
          S.akis(gazYolu(sSon), t, { renk:'ok', n:7, hiz:0.18, r:3.6 }) +
          [[222,150],[228,163],[219,171],[232,176],[224,182]].map(q => nokta(S, q[0], q[1], 2.6, 'warn')).join('')) }
    ].map((a, i) => ({ ...a, metin: okuma.yerlestir[i] })) });

  /* ---------- 3) Klinik soruna göre LMA'nın sınırı ---------- */
  const SEC_AD = ['Manguito de ML in situ','Entrada de la laringe','Tráquea','Esófago','Esfínter esofágico superior'];
  const SEC_KISA = ['Manguito ML','Entrada de la laringe','Tráquea','Esófago','Esfínter esof. sup.'];
  const SEC_PIN = [[238,206],[211,246],[207,322],[229,322],[229,266]];
  function gosterge(S, x, y, deger) {        // tepe inspirasyon basıncı göstergesi (0–40 cmH₂O, eşik 30)
    const a = v => Math.PI * (1 - v / 40), r = 46, P = v => [x + r * Math.cos(a(v)), y - r * Math.sin(a(v))];
    const yay = (v0, v1, renk) => `<path d="M${S.f(P(v0)[0])} ${S.f(P(v0)[1])}A${r} ${r} 0 0 1 ${S.f(P(v1)[0])} ${S.f(P(v1)[1])}" style="fill:none;stroke:${S.renk(renk)};stroke-width:9"/>`;
    const ig = P(deger);
    return yay(0, 30, 'ok-soft') + yay(30, 40, 'crit-soft') + S.cizgi([P(30), [x + (r + 10) * Math.cos(a(30)), y - (r + 10) * Math.sin(a(30))]], { renk: 'crit', w: 2 }) +
      S.cizgi([[x, y], [x + (ig[0] - x) * 0.92, y + (ig[1] - y) * 0.92]], { renk: deger > 30 ? 'crit' : 'ink', w: 2.6 }) + S.daire(x, y, 4, { dolgu: 'ink', renk: 'ink' }) +
      S.t(x - r, y + 18, '0', { a: 'middle', c: 'k m' }) + S.t(x + r + 8, y - 34, '30', { c: 'b k', renk: 'crit' }) + S.t(x + r, y + 18, '40', { a: 'middle', c: 'k m' }) +
      S.t(x, y + 36, 'Presión pico (cmH₂O)', { a: 'middle', c: 'k' });
  }
  VIZ.kl02b_secim = el => SEKIL.sahne(el, { ...KESIT_VB(3), baslik:'¿Qué logra una ML en cada situación clínica y cuáles son sus límites?', hareket:true, sure:8,
    secenek: secenek('Elegir problema', ['Rescate','Fuga facial','Aspiración','Presión alta']),
    ciz(S, t, p) {
      const i = +p.kip; let ek = '', sag = '', aktif = [1];
      const gaz = S.akis(gazYolu(sSon), t, { renk:'ok', n:7, hiz:0.2, r:3.6 });
      if (i === 0) {
        const yolB = kes(parca(LMA, sDis, sSon - 30, 30)).concat([[214,236],[208,252],[207,300],[207,334]]);
        const u = yum((t - 0.6) / 2.4), n = Math.max(2, Math.round(u * yolB.length));
        ek = gaz + (t > 0.6 ? C(S, yolB.slice(0, n), { renk:'clin', w:4.5 }) : '');
        aktif = [1, 2, 3];
        sag = S.rozet(470, 196, 'Éxito 95–99%', { w:140 }) + S.t(400, 238, ['Introductor, estilete jet, broncoscopio', 'o TET de 6,0 mm a través del tubo'], { c:'k m' });
      } else if (i === 1) {
        ek = gaz + `<path d="M224 190Q206 198 209 226Q212 252 226 262" style="fill:none;stroke:${S.renk('ok')};stroke-width:4;opacity:.75"/>`;
        aktif = [1, 2];
        sag = S.t(400, 214, ['El sellado no está en la cara,', 'sino alrededor de la entrada de la laringe'], { c:'b k' }) + S.t(400, 256, ['Si la ventilación con mascarilla es difícil,', 'el sellado pasa de la cara a la entrada de la laringe'], { c:'k m' });
      } else if (i === 2) {
        const yuk = kaydir(parca(LMA, sSon - 2, sDis, 40), -5.5);
        ek = S.akis([[229.5,336],[229.5,262]].concat(yuk), t, { renk:'warn', n:8, hiz:0.14, r:3 }) +
          [[212,250],[208,262],[205,276]].map((q, k) => nokta(S, q[0], q[1] + ((t * 14 + k * 9) % 24) - 6, 2.6, 'crit', 0.8)).join('');
        aktif = [1, 4, 5, 2];
        sag = S.t(400, 214, ['ProSeal: canal de la sonda gástrica'], { c:'b k' }) + S.t(400, 238, ['Protege menos que un TET con manguito'], { c:'k', renk:'crit' });
      } else {
        const tepe = 20 + 16 * Math.max(0, Math.sin(t * Math.PI / 2));
        ek = gaz + (tepe > 30 ? S.ok([ [226,186],[214,160],[180,140] ], { renk:'crit', w:2 }) + S.ok([ [233,262],[233,300] ], { renk:'crit', w:2 }) : '');
        aktif = [1, 3];
        sag = gosterge(S, 470, 244, tepe);
      }
      const pinler = SEC_PIN.map((q, k) => pin(S, q[0], q[1], k + 1, aktif.includes(k + 1))).join('');
      return kesitSahne(S, lmaCiz(S, sSon, 1, { drenaj: i === 2 }) + ek + pinler, SEC_AD, SEC_KISA, aktif, sag);
    },
    metin: p => okuma.secim[+p.kip] });

  /* ---------- 4) Combitube ve King tüpü: gazın çıktığı delik ---------- */
  VIZ.kl02b_combi = el => SEKIL.sahne(el, { ...KESIT_VB(7), baslik:'En el Combitube y el tubo King, ¿por qué orificio sale el gas?', hareket:true, sure:20,
    secenek: secenek('Dispositivo y posición', ['Combitube · en el esófago','Combitube · en la tráquea','King · profundidad correcta','King · demasiado profundo']),
    ciz(S, t, p) {
      const i = +p.kip, r = i < 2 ? combi(S, i ? TR : OZ, t, i === 1) : king(S, t, i === 3);
      const aktif = [[1,2,3,7],[1,2,4,6],[1,2,3,5],[1,3,7]][i];
      const pinler = r.pinler.map((q, k) => pin(S, q[0], q[1], k + 1, aktif.includes(k + 1))).join('');
      return kesitSahne(S, r.s + pinler, i < 2 ? COMBI_AD : KING_AD, null, aktif);
    },
    metin: p => okuma.combi[+p.kip] });

  const ORAL = [[-120,112],[10,112],[52,113],[100,109],[150,106],[186,116],[212,140]];
  const OZ = hat(ORAL.concat([[228,170],[231,205],[230,240],[229,270],[229,300],[229,350]]));
  const TR = hat(ORAL.concat([[227,168],[227,196],[219,222],[209,244],[207,270],[207,300],[207,350]]));
  function cift(S, H, s0, s1, mavi, saydam) {   // birleşik iki lümen
    const seg = kes(parca(H, s0, s1, 60));
    if (seg.length < 2) return '';
    return S.cizgi(seg, { renk:'muted', w:12 }) + S.cizgi(kaydir(seg, -2.7), { renk: mavi ? 'basic' : 'basic-soft', w:4.6 }) +
      S.cizgi(kaydir(seg, 2.7), { renk:'paper', w:4.6 }) + (saydam ? S.cizgi(kaydir(seg, 2.7), { renk:'ok', w:1.4 }) : '');
  }
  function combi(S, H, t, trakea) {
    const uc = yakin(H, trakea ? [207,326] : [229,326]);
    const d0 = yakin(H, [231,212]), d1 = yakin(H, [230,250]);
    const p0 = yakin(H, [196,126]), p1 = yakin(H, [230,198]);
    let s = cift(S, H, uc - 420, d1, !trakea, trakea);
    s += boru(S, parca(H, d1 - 2, uc, 20), 9, 'muted', 'paper');
    s += balon(S, H, p0, p1, 17, 6, { r0: 6, us: 0.4 });
    s += balon(S, H, uc - 30, uc - 8, 8, 8, { r0: 4.5, us: 0.5 });
    for (let k = 0; k < 4; k++) { const q = yan(H, d0 + (d1 - d0) * (k + 0.5) / 4, -3); s += nokta(S, q[0], q[1], 1.9, 'paper') ; }
    [44, 58].forEach(x => { const sx = yakin(H, [x, 113]); s += S.cizgi([yan(H, sx, -7), yan(H, sx, 7)], { renk:'ink', w:3 }); });
    const mavi = kes(kaydir(parca(H, yakin(H, [0,112]), (d0 + d1) / 2, 30), -2.7));
    const saydam = kes(kaydir(parca(H, yakin(H, [0,112]), uc, 40), 2.7));
    if (!trakea) s += S.akis(mavi.concat([[220,236],[211,250],[207,280],[207,334]]), t, { renk:'ok', n:7, hiz:0.18, r:3.4 }) +
      S.akis(saydam, t, { renk:'warn', n:5, hiz:0.15, r:2.8, ters:true });
    else s += S.akis(saydam.concat([[207,336]]), t, { renk:'ok', n:7, hiz:0.18, r:3.4 });
    const pinler = [yan(H, (p0 + p1) / 2, 30), yan(H, uc - 19, -16), yan(H, (d0 + d1) / 2, 14), yan(H, uc, -14), [51,132], [196,322], [244,322]];
    return { s, pinler };
  }
  function king(S, t, derin) {
    const H = OZ, uc = yakin(H, [229,318]) + (derin ? 40 : 0);
    const cik = uc - 78, ust0 = uc - 168, ust1 = uc - 98;
    let s = boru(S, kes(parca(H, uc - 420, uc, 80)), 11, 'basic', 'basic-soft');
    s += C(S, kes(kaydir(parca(H, uc - 420, uc - 30, 70), -3.6)), { renk:'accent', w:1.3 });
    s += balon(S, H, ust0, ust1, 15, 6, { r0: 6, us: 0.4 });
    s += balon(S, H, uc - 44, uc - 20, 8, 8, { r0: 5.5, us: 0.5 });
    const cq = yan(H, cik, 5.5);
    s += `<ellipse cx="${S.f(cq[0])}" cy="${S.f(cq[1])}" rx="3.2" ry="6" style="fill:${S.renk('ink')};opacity:.6"/>`;
    const uq = at(H, uc); if (uq[1] < 336) s += nokta(S, uq[0], uq[1], 3, 'ink', 0.6);
    const gir = kes(parca(H, yakin(H, [0,112]), cik, 30));
    if (!derin) s += S.akis(gir.concat([[214,240],[208,254],[207,290],[207,334]]), t, { renk:'ok', n:7, hiz:0.18, r:3.4 });
    else {
      s += S.akis(gir, t, { renk:'crit', n:6, hiz:0.18, r:3.2 });
      s += S.ok([ [40,128],[6,128] ], { renk:'accent', w:2.6 }) + S.rozet(98, 282, 'Retirar despacio', { w:128 });
    }
    const pinler = [yan(H, (ust0 + ust1) / 2, 28), yan(H, uc - 32, -16), yan(H, cik, 16), uq[1] < 330 ? yan(H, uc, -14) : [244, 330], yan(H, yakin(H,[100,109]), -13), [196,322], [244,300]];
    return { s, pinler };
  }
  const COMBI_AD = ['Manguito proximal (100 mL)','Manguito distal (15 mL)','Orificios laterales de la luz azul','Luz transparente: punta abierta','Anillos negros (entre los dientes)','Tráquea','Esófago'];
  const KING_AD = ['Balón hipofaríngeo (grande)','Balón esofágico (pequeño)','Salida de gas (entre balones)','Puerto de aspiración','Línea de inflado común','Tráquea','Esófago'];
  /* ---------- 5) Murphy tüpü resmi ---------- */
  VIZ.kl02b_ett = el => SEKIL.cizim(el, { baslik:'Tubo endotraqueal de Murphy',
    giris:'Siga por separado la luz que se abre a la tráquea y la línea de inflado que llena el manguito. [[K7 s. 588–589]]',
    gorunumler:[{ ad:'Tubo de Murphy', resim:'../img/klinik/02b-ett.webp', en:1024, boy:342,
      noktalar:[[478,65,'Válvula'],[389,73,'Balón piloto'],[537,231,'Línea de inflado'],[809,206,'Manguito traqueal'],[923,167,'Ojo de Murphy'],[988,166,'Punta biselada']]
        .map(([x,y,ad],i)=>({x,y,ad,metin:okuma.ett[i]})) }] });

  /* ---------- 6) Oral ETT ölçüleri: yaşa göre iç çap ve kesim uzunluğu (Tablo 19–5) ---------- */
  const OLCU = [{ yas:0, ic:[3.5,3.5], boy:12 }, null, { ic:[7.0,7.5], boy:24 }, { ic:[7.5,9.0], boy:24 }];
  const olcuDeger = p => +p.kip === 1 ? { ic:[4 + p.yas / 4, 4 + p.yas / 4], boy: 12 + p.yas / 2 } : OLCU[+p.kip];
  VIZ.kl02b_olcu = el => SEKIL.grafik(el, { baslik:'Tamaños de tubo oral según la edad', vb:[640,340], vbDar:[380,400],
    x:{ min:0, max:16, ad:'Edad (años)', adimlar:[0,2,4,6,8,10,12] },
    y:{ min:0, max:10, ad:'Diámetro interno (mm)', adimlar:[0,2,4,6,8,10] },
    secenek: secenek('Fila', ['Recién nacido a término','Niño','Mujer adulta','Varón adulto']),
    param:[{ id:'yas', ad:'Edad del niño', min:1, max:12, adim:1, deger:5, birim:'años' }],
    egriler:[{ f:x => x >= 1 && x <= 12 ? 4 + x / 4 : NaN, renk:'basic', ad:'4 + edad/4' }],
    noktalar:p => { const k = +p.kip; return k === 0 ? [{ x:0, y:3.5, ad:'3,5' }] : k === 1 ? [{ x:p.yas, y:4 + p.yas / 4, ad:S0(4 + p.yas / 4) }] : []; },
    ek:(S, p, X, Y) => {
      const k = +p.kip, d = olcuDeger(p);
      let s = `<rect x="${S.f(X(13.6))}" y="${S.f(Y(10))}" width="${S.f(X(16) - X(13.6))}" height="${S.f(Y(0) - Y(10))}" style="fill:${S.renk('line')};opacity:.35"/>` + S.t((X(13.6) + X(16)) / 2, Y(0.5), 'Adulto', { a:'middle', c:'b k' });
      s += [[2, 7.0, 7.5, 'K'], [3, 7.5, 9.0, 'E']].map(([j, a, b, ad], n) => {
        const x0 = X(13.85 + n * 1.1), x1 = X(14.75 + n * 1.1), on = k === j;
        return `<rect x="${S.f(x0)}" y="${S.f(Y(b))}" width="${S.f(x1 - x0)}" height="${S.f(Y(a) - Y(b))}" rx="3" style="fill:${S.renk(on ? 'accent' : 'accent-soft')};stroke:${S.renk('accent')};stroke-width:1.2"/>` +
          S.t((x0 + x1) / 2, Y(a) + 18, ad, { a:'middle', c:'b k' });
      }).join('');
      // iç çap kesiti ve kesim uzunluğu çubuğu (ölçekli)
      const ox = X(0.6), oy = Y(9.3), r = d.ic[1] * 2.1, ri = d.ic[0] * 2.1;
      s += `<circle cx="${S.f(ox + 20)}" cy="${S.f(oy + 22)}" r="${S.f(r + 3)}" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:1.5"/>` +
        `<circle cx="${S.f(ox + 20)}" cy="${S.f(oy + 22)}" r="${S.f(ri)}" style="fill:${S.renk('paper')};stroke:${S.renk('basic')};stroke-width:1"/>`;
      const lx = ox + 50, lw = S.dar ? 150 : 230, uz = lw * d.boy / 24;
      s += S.cizgi([[lx, oy + 22], [lx + lw, oy + 22]], { renk:'line', w:9 }) + S.cizgi([[lx, oy + 22], [lx + uz, oy + 22]], { renk:'basic', w:9 }) +
        S.cizgi([[lx + uz, oy + 12], [lx + uz, oy + 32]], { renk:'crit', w:2 }) +
        S.t(lx, oy + 4, 'Longitud de corte: ' + S0(d.boy) + ' cm', { c:'b k' }) + S.t(lx + lw, oy + 46, '24 cm', { a:'end', c:'k m' });
      return s;
    },
    okuma:p => { const k = +p.kip;
      if (k !== 1) return okuma.olcu[k];
      const ic = 4 + p.yas / 4, boy = 12 + p.yas / 2;
      return `<b>${p.yas} años:</b> diámetro interno 4 + ${p.yas}/4 = ${S0(ic)} mm, longitud de corte 12 + ${p.yas}/2 = ${S0(boy)} cm. [[K7 s. 589]] ` + okuma.olcu[1].split(' Por ejemplo')[0]; } });
  function S0(v) { return String(Math.round(v * 100) / 100).replace('.', ','); }

  /* ---------- 7) Kaf tipi, temas alanı ve mukoza basıncı ---------- */
  VIZ.kl02b_kaf = el => SEKIL.sahne(el, { baslik:'Volumen del manguito, contacto con la pared traqueal y presión', vb:[640,300], vbDar:[360,330], hareket:true, sure:12,
    secenek: secenek('Situación', ['Manguito de bajo volumen','Manguito de alto volumen','Tos','Óxido nitroso']),
    param:[{ id:'v', ad:'Aire en el manguito (relativo)', min:0, max:100, adim:5, deger:80, birim:'%' }],
    ciz(S, t, p) {
      const W = S.w, k = +p.kip, dusuk = k === 0, cy = 168, yr = 62, ust = cy - yr, alt = cy + yr;
      const cx = dusuk ? W * 0.6 : W * 0.57, L = dusuk ? (S.dar ? 64 : 76) : (S.dar ? 140 : 190);
      let v = p.v / 100; if (k === 3) v += 0.65 * Math.min(1, t / 10);
      const oks = k === 2 ? Math.pow(Math.max(0, Math.sin(t * 1.6)), 8) : 0;
      const R = dusuk ? 22 + 56 * v : 22 + 52 * Math.min(1, v / 0.5);
      const P = Math.min(1, dusuk ? Math.max(0, (R - yr) / 12) : Math.max(0, 0.3 * (v - 0.42) / 0.58) + 0.55 * oks);
      const us = dusuk ? 0.55 : 0.16, a = cx - L / 2;
      const h = x => { const u = (x - a) / L; return u <= 0 || u >= 1 ? 22 : 22 + (R - 22) * Math.pow(Math.sin(Math.PI * u), us); };
      let s = '';
      // trakea duvarı, kıkırdak halkalar, mukoza kapillerleri
      [[ust - 26, ust], [alt, alt + 26]].forEach(([y0, y1]) => {
        s += `<rect x="0" y="${y0}" width="${W}" height="${y1 - y0}" style="fill:${S.renk('crit-soft')}"/>`;
        for (let x = 10; x < W; x += 36) s += `<rect x="${x}" y="${y0 + 6}" width="22" height="${y1 - y0 - 12}" rx="6" style="fill:${S.renk('warn-soft')};stroke:${S.renk('warn')};stroke-width:1"/>`;
      });
      s += S.cizgi([[0, ust], [W, ust]], { renk:'crit', w:1.2 }) + S.cizgi([[0, alt], [W, alt]], { renk:'crit', w:1.2 });
      let x0 = 1e9, x1 = -1e9;
      for (let x = a; x <= a + L; x += 2) if (h(x) >= yr) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); }
      for (let x = 6; x < W; x += 12) {
        const tem = x >= x0 && x <= x1, op = tem ? 1 - 0.85 * P : 1;
        [ust - 3, alt + 3].forEach(y => { s += nokta(S, x, y, 2.4, tem && P > 0.55 ? 'muted' : 'crit', op); });
      }
      if (x1 > x0) s += `<rect x="${S.f(x0)}" y="${ust - 3}" width="${S.f(x1 - x0)}" height="6" style="fill:${S.renk(P > 0.55 ? 'crit' : P > 0.25 ? 'warn' : 'ok')};opacity:.55"/>` +
        `<rect x="${S.f(x0)}" y="${alt - 3}" width="${S.f(x1 - x0)}" height="6" style="fill:${S.renk(P > 0.55 ? 'crit' : P > 0.25 ? 'warn' : 'ok')};opacity:.55"/>`;
      // tüp, kaf, şişirme hattı, eğimli uç ve Murphy gözü
      const uc = W - (S.dar ? 22 : 40);
      s += yol(S, `M-4 ${cy - 22}L${uc} ${cy - 22}L${uc - 30} ${cy + 22}L-4 ${cy + 22}Z`, 'basic-soft', 'basic', 1.6);
      s += S.cizgi([[-4, cy - 15], [uc - 4.5, cy - 15]], { renk:'basic', w:1 }) + S.cizgi([[-4, cy + 15], [uc - 25, cy + 15]], { renk:'basic', w:1 });
      s += `<ellipse cx="${uc - 40}" cy="${cy - 22}" rx="9" ry="3.2" style="fill:${S.renk('paper')};stroke:${S.renk('basic')};stroke-width:1.2"/>`;
      const ustK = [], altK = [];
      for (let x = a; x <= a + L + 0.1; x += L / 40) { const hh = Math.min(h(x), yr - 0.8); ustK.push([x, cy - hh]); altK.push([x, cy + hh]); }
      s += `<path d="${S.d(ustK.concat(altK.reverse()))}Z" style="fill:${S.renk('accent-soft')};stroke:${S.renk('accent')};stroke-width:1.6;opacity:.9"/>`;
      if (!dusuk && P < 0.15 && x1 > x0) for (let x = x0 + 10; x < x1 - 6; x += 22) s += S.cizgi([[x, ust + 4], [x + 4, ust + 12], [x - 2, ust + 20]], { renk:'accent', w:1.2 }) + S.cizgi([[x, alt - 4], [x + 4, alt - 12], [x - 2, alt - 20]], { renk:'accent', w:1.2 });
      s += S.cizgi([[-4, cy - 19], [a + 8, cy - 19]], { renk:'accent', w:1.6 });
      if (k === 3) for (let j = 0; j < 6; j++) { const xx = a + L * (0.15 + 0.14 * j); s += S.akis([[xx, ust - 2], [xx + 6, cy - 30]], t + j * 0.3, { renk:'clin', n:2, hiz:0.5, r:2.6 }) + S.akis([[xx + 8, alt + 2], [xx + 2, cy + 30]], t + j * 0.4, { renk:'clin', n:2, hiz:0.5, r:2.6 }); }
      if (k === 2 && oks > 0.2) s += S.ok([[W - 6, cy - 44], [uc - 6, cy - 44]], { renk:'crit', w:2.4 }) + S.ok([[W - 6, cy + 44], [uc - 6, cy + 44]], { renk:'crit', w:2.4 });
      // basınç göstergesi
      const gx = S.dar ? 12 : W - 262, gw = S.dar ? 200 : 170;
      s += S.t(gx, 30, 'Presión sobre la mucosa', { c:'b k' }) + `<rect x="${gx}" y="40" width="${gw}" height="12" rx="6" style="fill:${S.renk('line')}"/>` +
        `<rect x="${gx}" y="40" width="${S.f(Math.max(4, gw * P))}" height="12" rx="6" style="fill:${S.renk(P > 0.55 ? 'crit' : P > 0.25 ? 'warn' : 'ok')}"/>` +
        S.t(gx + gw + 8, 51, P > 0.55 ? 'alta' : P > 0.25 ? 'media' : 'baja', { c:'k' });
      if (!S.dar) s += S.t(14, 30, 'Longitud de contacto', { c:'b k' }) + `<rect x="14" y="40" width="170" height="12" rx="6" style="fill:${S.renk('line')}"/>` +
        `<rect x="14" y="40" width="${S.f(x1 > x0 ? Math.min(170, (x1 - x0) * 1.1) : 0)}" height="12" rx="6" style="fill:${S.renk('accent')}"/>`;
      s += S.t(8, alt + 46, 'Anillo de cartílago', { c:'k m' }) + S.t(W - 8, alt + 46, k === 3 ? 'N₂O de la mucosa al manguito' : k === 2 ? 'Tos: presión intratorácica ↑' : '', { a:'end', c:'k', renk: k >= 2 ? 'clin' : 'ink' });
      return s;
    },
    metin: p => okuma.kaf[+p.kip] });

  /* ---------- 8) Macintosh ve Miller resmi ---------- */
  VIZ.kl02b_bleyd = el => SEKIL.cizim(el, { baslik:'Macintosh y Miller',
    giris:'Compare el perfil de las dos palas desde la unión con el mango hasta la punta. [[K7 s. 590]]',
    gorunumler:[{ ad:'Palas', resim:'../img/klinik/02b-bleyd.webp', en:1024, boy:683, kirp:[15,35,994,610],
      noktalar:[[480,104,'Macintosh'],[480,511,'Miller']].map(([x,y,ad],i)=>({x,y,ad,metin:okuma.bleyd[i]})) }] });

  /* ---------- 9) Video laringoskoplar: bleyd profili, kamera görüşü ve tüpün yolu ---------- */
  const SAP = 'M28 40Q28 32 36 32L54 32Q62 32 62 40L62 148Q62 158 52 158L38 158Q28 158 28 148Z';
  const CIHAZ = [
    { ad:'Storz DCI', bleyd:[[43,152],[120,158],[190,174],[240,194],[268,210]], metal:true, kam:[236,198], G:[304,222], goz:true,
      tup:[[24,60],[110,108],[200,152],[256,186],[304,222]], ekran:'Pantalla de vídeo', k:1 },
    { ad:'McGrath', bleyd:[[43,152],[110,158],[165,174],[205,198],[232,228],[246,252]], kam:[228,220], G:[276,300], ayir:true, ust:true,
      tup:[[20,80],[110,126],[175,170],[220,220],[250,262],[276,300]], ekran:'Pantalla en el mango', k:0.72 },
    { ad:'GlideScope', bleyd:[[43,152],[120,157],[145,162],[162,174],[175,197],[188,230],[198,260]], kam:[186,226], G:[214,296], goz:true, aci:true,
      tupKaydir:true, ekran:'Pantalla de vídeo', k:1 },
    { ad:'Airtraq', bleyd:[[66,158],[140,166],[188,190],[218,226],[232,262]], kam:[226,246], G:[252,294], kanal:true, govde:true, ekran:'Imagen óptica (lente y espejo)', k:0.85 },
    { ad:'Videoestilete', stile:[[56,138],[150,142],[220,152],[258,174],[276,206]], kam:[276,206], G:[294,240], ekran:'Pantalla de vídeo', k:1 }
  ];
  function glottis(S, cx, cy, k, tupU) {    // laringoskopik görünüm: üstte epiglot, ortada vokal kordlar
    const P = (x, y) => S.f(cx + x * k) + ' ' + S.f(cy + y * k);
    let s = `<ellipse cx="${cx}" cy="${cy}" rx="${S.f(92 * k)}" ry="${S.f(86 * k)}" style="fill:${S.renk('crit-soft')};stroke:${S.renk('crit')};stroke-width:1;stroke-opacity:.4"/>`;
    s += `<path d="M${P(-36,-38)}L${P(0,-44)}L${P(36,-38)}L${P(38,44)}L${P(-38,44)}Z" style="fill:${S.renk('crit')};opacity:.18"/>`;
    s += `<path d="M${P(-2,-40)}L${P(-26,40)}L${P(26,40)}L${P(2,-40)}Z" style="fill:${S.renk('crit')};opacity:.85"/>`;
    s += `<path d="M${P(-3,-41)}L${P(-27,41)}" style="stroke:${S.renk('paper')};stroke-width:${S.f(5 * k)};stroke-linecap:round"/><path d="M${P(3,-41)}L${P(27,41)}" style="stroke:${S.renk('paper')};stroke-width:${S.f(5 * k)};stroke-linecap:round"/>`;
    s += `<path d="M${P(-62,-52)}Q${P(0,-98)} ${P(62,-52)}Q${P(0,-70)} ${P(-62,-52)}Z" style="fill:${S.renk('warn-soft')};stroke:${S.renk('warn')};stroke-width:1.2"/>`;
    s += `<path d="M${P(-58,-50)}Q${P(-52,10)} ${P(-34,50)}M${P(58,-50)}Q${P(52,10)} ${P(34,50)}" style="fill:none;stroke:${S.renk('crit')};stroke-width:2;opacity:.55"/>`;
    s += [-1, 1].map(j => `<ellipse cx="${S.f(cx + j * 32 * k)}" cy="${S.f(cy + 54 * k)}" rx="${S.f(15 * k)}" ry="${S.f(11 * k)}" style="fill:${S.renk('crit-soft')};stroke:${S.renk('crit')};stroke-width:1.2"/>`).join('');
    if (tupU > 0) { const u = yum(tupU), x = cx + (78 - 78 * u) * k, y = cy + (74 - 66 * u) * k, r = (22 - 10 * u) * k;
      s += `<circle cx="${S.f(x)}" cy="${S.f(y)}" r="${S.f(r)}" style="fill:${S.renk('clin-soft')};stroke:${S.renk('clin')};stroke-width:3;opacity:.95"/>`; }
    return s;
  }
  function engel(E, G, poly) {             // göz–glottis doğrusu bleyde çarpıyor mu?
    for (let k = 0.05; k <= 1; k += 0.01) {
      const x = E[0] + (G[0] - E[0]) * k, y = E[1] + (G[1] - E[1]) * k;
      if (poly.some(q => Math.hypot(q[0] - x, q[1] - y) < 5)) return [x, y];
    }
    return null;
  }
  VIZ.kl02b_video = el => SEKIL.sahne(el, { baslik:'Visión y trayectoria del tubo según el dispositivo', vb:[640,320], vbDar:[360,520], hareket:true, sure:6,
    secenek: secenek('Elegir equipo', CIHAZ.map(c => c.ad)),
    ciz(S, t, p) {
      const c = CIHAZ[+p.kip], u = Math.min(1, (t % 6) / 4.5);
      let g = '';
      // cihaz gövdesi
      let bl = null;
      if (c.stile) {
        const kay = 18 * yum(u), st = c.stile.map(q => [q[0] + kay, q[1] + kay * 0.25]);
        g += yol(S, 'M18 118Q18 112 24 112L50 112Q56 112 56 118L56 152Q56 158 50 158L24 158Q18 158 18 152Z', 'line', 'muted', 1.2).replace('<path', `<path transform="translate(${S.f(kay)} ${S.f(kay * 0.25)})"`);
        const sy = yumusat(st);
        g += S.cizgi(sy.slice(4, -6), { renk:'clin', w:11 }) + S.cizgi(sy.slice(4, -6), { renk:'clin-soft', w:7 }) + S.cizgi(sy, { renk:'muted', w:3.4 });
        c.kam = st[st.length - 1];
        g += S.t(120, 128, 'Estilete + TET', { c:'k' });
      } else {
        if (c.govde) g += yol(S, 'M30 60Q30 54 38 54L50 54Q58 54 58 60L58 90L30 90Z', 'basic-soft', 'basic', 1.2) + yol(S, 'M24 104Q24 88 42 88L78 88Q96 88 96 106L92 150Q90 164 74 164L40 164Q26 164 24 150Z', 'basic-soft', 'basic', 1.4);
        else g += yol(S, SAP, 'line', 'muted', 1.2) + [60, 80, 100, 120].map(y => S.cizgi([[32, y], [58, y]], { renk:'muted', w:1, soluk:true })).join('');
        if (c.ust) g += yol(S, 'M14 6L76 6Q80 6 80 10L80 28Q80 32 76 32L14 32Q10 32 10 28L10 10Q10 6 14 6Z', 'paper', 'ink', 1.6) + S.t(45, 24, 'Pantalla', { a:'middle', c:'k m' });
        bl = yumusat(c.bleyd);
        if (c.kanal) { const kn = kaydir(bl, 11); g += S.cizgi(kn, { renk:'basic', w:10 }) + S.cizgi(kn, { renk:'paper', w:6 }); }
        g += S.cizgi(bl, { renk: c.metal ? 'muted' : 'basic', w:12 }) + S.cizgi(bl, { renk: c.metal ? 'line' : 'basic-soft', w:7.5 });
        if (c.ayir) g += S.cizgi([[40, 146], [40, 162]], { renk:'paper', w:4 }) + S.t(70, 186, 'Pala desmontable', { c:'k m' });
        if (c.aci) g += `<path d="M150 160A26 26 0 0 1 166 182" style="fill:none;stroke:${S.renk('crit')};stroke-width:2"/>` + S.t(122, 196, '60°', { c:'b', renk:'crit' });
        if (c.kanal) g += S.t(138, 196, 'Canal del tubo', { c:'k' });
        // tüp ve stile
        const tp = c.kanal ? kaydir(bl, 11).concat([c.G]) : c.tupKaydir ? kaydir(bl.slice(10), 13).concat([c.G]) : yumusat(c.tup);
        const n = Math.max(2, Math.round(yum(u) * tp.length));
        g += S.cizgi(tp.slice(0, n), { renk:'clin', w:7 }) + S.cizgi(tp.slice(0, n), { renk:'clin-soft', w:3 });
        if (c.tupKaydir) g += S.t(206, 262, ['Estilete adaptado', 'a la curva de la pala'], { c:'k', renk:'clin' });
      }
      // kamera görüş konisi
      const dx = c.G[0] - c.kam[0], dy = c.G[1] - c.kam[1], l = Math.hypot(dx, dy), nx = -dy / l * 16, ny = dx / l * 16;
      const koni = `<path d="M${S.f(c.kam[0])} ${S.f(c.kam[1])}L${S.f(c.G[0] + nx)} ${S.f(c.G[1] + ny)}L${S.f(c.G[0] - nx)} ${S.f(c.G[1] - ny)}Z" style="fill:${S.renk('accent-soft')};opacity:.75"/>`;
      g = koni + g;
      g += S.daire(c.kam[0], c.kam[1], 4.5, { dolgu:'accent', renk:'paper', w:1.5 }) + S.t(c.kam[0] - 10, c.kam[1] - 10, c.kanal ? 'Lente' : 'Cámara', { a:'end', c:'k' });
      g += `<ellipse cx="${S.f(c.G[0])}" cy="${S.f(c.G[1])}" rx="11" ry="5" style="fill:${S.renk('warn-soft')};stroke:${S.renk('warn')};stroke-width:1.6"/>` + S.t(c.G[0] + 16, c.G[1] + 5, 'Glotis', { c:'k b' });
      if (c.goz) {
        const E = [10, 10], b = bl ? engel(E, c.G, bl) : null, son = b || c.G;
        g += S.daire(E[0], E[1], 5, { dolgu:'paper', renk:'ink' }) + S.cizgi([E, son], { renk: b ? 'crit' : 'ok', w:2, kesik:true }) +
          (b ? S.t(son[0] + 8, son[1] - 8, '✕ sin visión directa', { c:'b k', renk:'crit' }) : S.t(150, 82, 'Admite también visión directa', { c:'b k', renk:'ok' }));
      }
      // ekran / mercek görüntüsü
      const sx = S.dar ? 70 : 404, sy = S.dar ? 302 : 40, sw = S.dar ? 220 : 228, sh = S.dar ? 206 : 228;
      let e = `<rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="12" style="fill:${S.renk('paper')};stroke:${S.renk('ink')};stroke-width:2"/>`;
      e += `<g>${glottis(S, sx + sw / 2, sy + sh / 2 + 8, c.k * (S.dar ? 0.92 : 1), u > 0.62 ? (u - 0.62) / 0.38 : 0)}</g>`;
      if (c.kanal) e += `<circle cx="${sx + sw / 2}" cy="${sy + sh / 2 + 8}" r="${S.f(Math.min(sw, sh) / 2 - 12)}" style="fill:none;stroke:${S.renk('ink')};stroke-width:2;opacity:.6"/>`;
      e += S.t(sx + sw / 2, sy - 10, c.ekran, { a:'middle', c:'b k' });
      return (S.dar ? `<g transform="translate(4 0) scale(.92)">${g}</g>` : g) + e;
    },
    metin: p => okuma.video[+p.kip] });

  /* ---------- 10) Fiberoptik bronkoskop: kesit, üç yol ve koherent demet ---------- */
  const BR_AD = ['Haz de imagen (coherente)','Haz de luz (incoherente)','Canal de trabajo','Cables de angulación'];
  const DESEN = [0,1,1,1,0, 1,0,0,0,1, 1,0,1,0,1, 1,0,0,0,1, 0,1,1,1,0];
  const KARISIK = [12,3,22,7,18,0,15,9,24,5,11,20,2,16,8,23,1,14,19,6,10,21,4,17,13];
  function izgara(S, x, y, desen, renk) {
    let s = '';
    desen.forEach((b, i) => { s += `<rect x="${x + (i % 5) * 11}" y="${y + Math.floor(i / 5) * 11}" width="10" height="10" rx="2" style="fill:${S.renk(b ? renk : 'line')}"/>`; });
    return s;
  }
  VIZ.kl02b_bronkoskop = el => SEKIL.sahne(el, { baslik:'Luz, imagen y canal de trabajo en el broncoscopio', vb:[640,320], vbDar:[360,508], hareket:true, sure:20,
    secenek: secenek('Elegir vía', ['Luz','Imagen','Canal de trabajo']),
    param:[{ id:'kol', ad:'Palanca de angulación', min:-1, max:1, adim:0.25, deger:0.5, birim:'' }],
    ciz(S, t, p) {
      const i = +p.kip, aktif = [[2],[1],[3]][i].concat(p.kol !== 0 ? [4] : []);
      let s = S.dar ? lejant(S, BR_AD.map(a => a.split(' (')[0]), aktif, 4, 18, 2, 178, 25) : lejant(S, BR_AD, aktif, 6, 18, 2, 300, 24);
      // kesit
      const C = S.dar ? [180, 158] : [118, 190], R = S.dar ? 78 : 84, k = R / 84, P = (x, y) => [C[0] + x * k, C[1] + y * k];
      s += S.daire(C[0], C[1], R, { dolgu:'paper', renk:'ink', w:2.6 }) + S.daire(C[0], C[1], R - 6, { dolgu:'paper', renk:'line', w:1 });
      const g1 = P(-18, -36);
      for (let a = -4; a <= 4; a++) for (let b = -4; b <= 4; b++) {
        const x = (a + (b % 2) * 0.5) * 7, y = b * 6.1; if (Math.hypot(x, y) > 28) continue;
        s += `<circle cx="${S.f(g1[0] + x * k)}" cy="${S.f(g1[1] + y * k)}" r="${S.f(3.1 * k)}" style="fill:${S.renk(i === 1 ? 'basic' : 'basic-soft')};stroke:${S.renk('basic')};stroke-width:.6"/>`;
      }
      const g2 = P(-38, 34);
      for (let j = 0; j < 26; j++) { const a = j * 2.399, r = 19 * Math.sqrt((j + 0.5) / 26); s += `<circle cx="${S.f(g2[0] + Math.cos(a) * r * k)}" cy="${S.f(g2[1] + Math.sin(a) * r * k)}" r="${S.f(2.9 * k)}" style="fill:${S.renk(i === 0 ? 'warn' : 'warn-soft')};stroke:${S.renk('warn')};stroke-width:.6"/>`; }
      const g3 = P(32, 30);
      s += S.daire(g3[0], g3[1], 26 * k, { dolgu: i === 2 ? 'ok-soft' : 'paper', renk: i === 2 ? 'ok' : 'ink', w:2 });
      const w1 = P(0, -72), w2 = P(0, 72);
      s += S.daire(w1[0], w1[1], 4.5 * k, { dolgu:'muted', renk:'ink', w:1 }) + S.daire(w2[0], w2[1], 4.5 * k, { dolgu:'muted', renk:'ink', w:1 });
      [[g1, 1], [g2, 2], [g3, 3], [w1, 4]].forEach(([q, n]) => { s += pin(S, q[0] + (n === 4 ? 16 : 0), q[1] + (n === 4 ? 0 : 0), n, aktif.includes(n)); });
      // boyuna görünüm
      let b = '';
      b += yol(S, 'M266 236Q266 228 274 228L318 228Q326 228 326 236L326 262Q326 270 318 270L274 270Q266 270 266 262Z', i === 0 ? 'warn-soft' : 'line', i === 0 ? 'warn' : 'muted', 1.4) + S.t(296, 290, 'Fuente de luz', { a:'middle', c:'k' });
      const kablo = [[326,248],[342,246],[340,190],[344,160]];
      b += S.cizgi(yumusat(kablo), { renk: i === 0 ? 'warn' : 'muted', w:5 });
      b += yol(S, 'M336 96Q358 84 382 96L386 198Q358 214 332 198Z', 'line', 'muted', 1.4);
      b += yol(S, 'M346 62L372 62L370 94L348 94Z', i === 1 ? 'basic-soft' : 'paper', i === 1 ? 'basic' : 'muted', 1.4) + S.t(380, 70, 'Ocular', { c:'k' });
      const kolA = -p.kol * 0.7;
      b += `<g transform="rotate(${S.f(kolA * 57.3)} 384 128)">${S.cizgi([[384, 128], [410, 128]], { renk:'ink', w:4 })}${S.daire(410, 128, 4, { dolgu:'ink', renk:'ink' })}</g>` + S.t(418, 116, 'Palanca', { c:'k' });
      b += S.cizgi([[384, 172], [408, 160]], { renk: i === 2 ? 'ok' : 'muted', w:5 }) + S.t(410, 188, 'Entrada del canal', { c:'k' });
      const ac = -p.kol * 1.1, ux = 556, uy = 268, ul = 50;
      const tipPts = Array.from({ length: 9 }, (_, j) => { const f = j / 8, a = ac * f; return [ux + (ul * (a === 0 ? f : Math.sin(a) / ac)), uy - (a === 0 ? 0 : ul * (1 - Math.cos(a)) / ac)]; });
      const tup = yumusat([[358,206],[360,246],[392,268],[480,268],[556,268]]).concat(tipPts.slice(1));
      b += S.cizgi(tup, { renk:'muted', w:10 }) + S.cizgi(tup, { renk:'line', w:5 });
      const uc = tup[tup.length - 1], on = tup[tup.length - 2], da = Math.atan2(uc[1] - on[1], uc[0] - on[0]);
      if (i === 0) {
        b += `<path d="M${S.f(uc[0])} ${S.f(uc[1])}L${S.f(uc[0] + 60 * Math.cos(da - 0.35))} ${S.f(uc[1] + 60 * Math.sin(da - 0.35))}L${S.f(uc[0] + 60 * Math.cos(da + 0.35))} ${S.f(uc[1] + 60 * Math.sin(da + 0.35))}Z" style="fill:${S.renk('warn-soft')};opacity:.8"/>`;
        b += S.akis(yumusat(kablo).concat(tup.slice(2)), t, { renk:'warn', n:9, hiz:0.12, r:3 });
      } else if (i === 1) b += S.akis([[359,80]].concat(tup.slice(1)), t, { renk:'basic', n:9, hiz:0.12, r:3, ters:true });
      else b += S.akis([[408,160],[384,172]].concat(tup.slice(4)), t, { renk:'ok', n:5, hiz:0.12, r:3 }) + S.akis([[408,160],[384,172]].concat(tup.slice(4)), t + 1.3, { renk:'warn', n:4, hiz:0.12, r:2.6, ters:true });
      b += S.t(470, 296, 'Tubo de inserción', { a:'middle', c:'k m' });
      // koherent ve inkoherent demette görüntü
      if (i < 2) {
        b += izgara(S, 468, 92, DESEN, 'basic') + S.ok([[528, 120], [556, 120]], { renk:'muted', w:2 }) +
          izgara(S, 562, 92, i === 1 ? DESEN : KARISIK.map(j => DESEN[j]), i === 1 ? 'basic' : 'warn');
        b += S.t(495, 164, 'En la punta', { a:'middle', c:'k m' }) + S.t(589, 164, i === 1 ? 'Ocular: igual' : 'En el haz de luz: mezclado', { a:'middle', c:'k', renk: i === 1 ? 'basic' : 'warn' });
      } else b += S.rozet(548, 96, 'Aspiración de secreciones', { w:170, dolgu:'ok-soft', renk:'ok' }) + S.rozet(548, 126, 'Aporte de oxígeno', { w:170, dolgu:'ok-soft', renk:'ok' }) + S.rozet(548, 156, 'Anestésico local', { w:170, dolgu:'ok-soft', renk:'ok' });
      return s + (S.dar ? `<g transform="translate(-232 222) scale(.92)">${b}</g>` : b);
    },
    metin: p => okuma.bronkoskop[+p.kip] + (p.kol !== 0 ? ' Cuando el operador gira la palanca, los cables de angulación doblan el extremo distal del tubo de inserción. [[K7 s. 598]]' : '') });

  VIZ.kl02b_yerlestir_res = el => SEKIL.cizim(el, {
    baslik:'Orientación de la punta de la ML hacia el paladar duro',
    gorunumler:[{ ad:'Orientación de la punta de la ML hacia el paladar duro', resim:'../img/klinik/02b-lma-yerlestirme.webp', en:1024, boy:683,
      noktalar:[
        {x:450, y:130, ad:'Paladar duro', metin:'La punta de la mascarilla se presiona contra el paladar duro. [[K7 s. 582]]'},
        {x:433, y:194, ad:'Dedo índice', metin:'El dedo guía el manguito a lo largo del paladar. [[K7 s. 583]]'},
        {x:526, y:156, ad:'Manguito desinflado', metin:'La punta debe estar plana y sin pliegues. [[K7 s. 582]]'},
        {x:301, y:188, ad:'Línea negra', metin:'La línea se orienta hacia el labio superior. [[K7 s. 583]]'},
        {x:823, y:419, ad:'Apoyo occipital', metin:'La otra mano sostiene el occipucio. [[K7 s. 582]]'},
        {x:495, y:389, ad:'Entrada de la laringe', metin:'Al inflarse, el manguito forma un sellado de baja presión alrededor de esta entrada. [[K7 s. 581]]'},
        {x:551, y:515, ad:'Abertura del esófago', metin:'El límite inferior del manguito colocado se asienta sobre el esfínter esofágico superior. [[K7 s. 581]]'}
      ] }]
  });

  VIZ.kl02b_combi_res = el => SEKIL.cizim(el, {
    baslik:'Manguitos y salidas de gas del Combitube y del tubo King',
    gorunumler:[{ ad:'Manguitos y salidas de gas del Combitube y del tubo King', resim:'../img/klinik/02b-combitube-king.webp', en:1024, boy:683,
      noktalar:[
        {x:51, y:238, ad:'Conector azul', metin:'La luz azul lleva el gas a los orificios laterales. [[K7 s. 585]]'},
        {x:54, y:171, ad:'Conector transparente', metin:'La luz transparente se abre en el extremo distal. [[K7 s. 585]]'},
        {x:243, y:219, ad:'Anillos negros', metin:'Los dos anillos quedan entre los dientes. [[K7 s. 586]]'},
        {x:397, y:161, ad:'Manguito proximal', metin:'El volumen del manguito proximal es de 100 mL. [[K7 s. 586]]'},
        {x:715, y:231, ad:'Orificios laterales', metin:'Son las salidas de gas de la luz azul. [[K7 s. 585]]'},
        {x:905, y:209, ad:'Manguito distal', metin:'El volumen del manguito distal es de 15 mL. [[K7 s. 586]]'},
        {x:349, y:497, ad:'Balón grande', metin:'El balón grande se sitúa en la hipofaringe. [[K7 s. 587]]'},
        {x:587, y:537, ad:'Salida de gas', metin:'El gas de ventilación sale entre los dos balones. [[K7 s. 587]]'},
        {x:834, y:521, ad:'Balón pequeño', metin:'El balón pequeño se sitúa en el esófago. [[K7 s. 587]]'},
        {x:966, y:545, ad:'Puerto de aspiración', metin:'El puerto distal permite vaciar el estómago. [[K7 s. 587]]'},
        {x:151, y:443, ad:'Línea de inflado común', metin:'Los dos balones se inflan por la misma línea. [[K7 s. 587]]'}
      ] }]
  });

  VIZ.kl02b_video_res = el => SEKIL.cizim(el, {
    baslik:'Imagen y trayectoria del tubo en cuatro laringoscopios indirectos',
    gorunumler:[{ ad:'Imagen y trayectoria del tubo en cuatro laringoscopios indirectos', resim:'../img/klinik/02b-video-laringoskoplar.webp', en:1024, boy:683,
      noktalar:[
        {x:393, y:281, ad:'Ventana de la cámara', metin:'El chip de vídeo transmite la imagen a la pantalla. [[K7 s. 592]]'},
        {x:659, y:50, ad:'Pantalla del mango', metin:'En el dispositivo portátil, la glotis se observa en la pantalla. [[K7 s. 595]]'},
        {x:325, y:483, ad:'Pala de 60°', metin:'El ángulo de la pala del GlideScope es de 60°. [[K7 s. 595]]'},
        {x:345, y:573, ad:'Estilete curvo', metin:'La curva del estilete se ajusta a la pala. [[K7 s. 595]]'},
        {x:655, y:550, ad:'Canal del tubo', metin:'El canal dirige el tubo hacia la glotis. [[K7 s. 596]]'},
        {x:640, y:355, ad:'Cuerpo de la lente', metin:'El sistema óptico transmite una imagen indirecta de la laringe. [[K7 s. 592]]'}
      ] }]
  });

  VIZ.kl02b_bronkoskop_res = el => SEKIL.cizim(el, {
    baslik:'Mandos del broncoscopio flexible y sección del tubo',
    gorunumler:[{ ad:'Mandos del broncoscopio flexible y sección del tubo', resim:'../img/klinik/02b-bronkoskop.webp', en:1024, boy:683,
      noktalar:[
        {x:99, y:25, ad:'Ocular', metin:'El haz de imagen lleva la imagen al ocular. [[K7 s. 598]]'},
        {x:51, y:200, ad:'Palanca de angulación', metin:'El movimiento de la palanca se transmite al extremo mediante cables. [[K7 s. 598]]'},
        {x:179, y:273, ad:'Entrada del canal de trabajo', metin:'Por el canal puede administrarse anestésico local. [[K7 s. 598]]'},
        {x:305, y:234, ad:'Cable de luz', metin:'La fuente de luz puede estar fuera del dispositivo o dentro del mango; esta figura muestra la fuente externa. [[K7 s. 598]]'},
        {x:371, y:461, ad:'Tubo de inserción', metin:'El tubo de inserción contiene dos haces de fibras. [[K7 s. 597]]'},
        {x:797, y:494, ad:'Extremo flexible', metin:'Los cables cambian la dirección del extremo distal. [[K7 s. 598]]'},
        {x:761, y:151, ad:'Haz de imagen', metin:'Un haz ordenado de fibras transmite la imagen. [[K7 s. 598]]'},
        {x:907, y:185, ad:'Haz de luz', metin:'Este haz lleva la luz desde la fuente. [[K7 s. 598]]'},
        {x:817, y:307, ad:'Canal de trabajo', metin:'Las secreciones se aspiran por este canal. [[K7 s. 598]]'},
        {x:703, y:277, ad:'Cables de angulación', metin:'Los cables de la vaina orientan la punta. [[K7 s. 598]]'}
      ] }]
  });

})();
