/* Bölüm 53 · Sinapslar ve nöromüsküler kavşak — SEKIL kiti bileşenleri */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const REF = window.REF || ((s) => s);

  /* 1) Kimyasal sinaps vs elektriksel sinaps */
  VIZ.f53_tur = (el) => SEKIL.sahne(el, {
    vb: [640, 290], vbDar: [380, 390], hareket: true, sure: 6,
    baslik: 'Sinapsis química frente a sinapsis eléctrica',
    secenek: { id: 'tip', ad: 'Tipo de sinapsis', liste: [{ d: 'kim', ad: 'Sinapsis química' }, { d: 'el', ad: 'Sinapsis eléctrica' }] },
    ciz: (S, t, p) => {
      let s = '';
      if (p.tip === 'kim') {
        if (!S.dar) {
          s += S.kutu(36, 48, 210, 172, { dolgu: 'basic-soft', renk: 'basic', r: 14 });
          s += S.t(141, 74, 'Botón terminal presináptico', { a: 'middle', c: 'b k' });
          s += S.t(141, 94, '(p. ej., motoneurona α)', { a: 'middle', c: 'k m' });
          [[95, 132], [140, 122], [185, 132], [118, 168], [172, 168]].forEach(([cx, cy]) => {
            s += S.daire(cx, cy, 13, { dolgu: 'paper', renk: 'basic' });
            s += S.daire(cx, cy, 3.5, { dolgu: 'accent', renk: 'none' });
          });
          s += S.ok([[8, 134], [34, 134]], { renk: 'warn', w: 2.5 });
          s += S.t(22, 118, 'AP', { a: 'middle', c: 'b k', renk: 'warn' });

          s += S.cizgi([[246, 42], [246, 226]], { renk: 'muted', kesik: true, w: 1.2 });
          s += S.cizgi([[348, 42], [348, 226]], { renk: 'muted', kesik: true, w: 1.2 });
          s += S.t(297, 26, 'Hendidura sináptica (20–50 nm)', { a: 'middle', c: 'b k', renk: 'accent' });
          s += S.akis([[248, 120], [346, 120]], t, { renk: 'accent', n: 3, hiz: 0.42, r: 4.5 });
          s += S.akis([[248, 164], [346, 164]], t, { renk: 'accent', n: 3, hiz: 0.42, r: 4.5 });

          s += S.kutu(348, 48, 256, 172, { dolgu: 'accent-soft', renk: 'accent', r: 14 });
          s += S.kutu(342, 108, 14, 24, { dolgu: 'paper', renk: 'accent', r: 4 });
          s += S.kutu(342, 152, 14, 24, { dolgu: 'paper', renk: 'accent', r: 4 });
          s += S.t(478, 76, 'Memb. postsináptica', { a: 'middle', c: 'b k' });
          s += S.t(478, 96, '(p. ej., placa motora)', { a: 'middle', c: 'k m' });
          s += S.t(480, 132, ['Excitador: glutamato (>90%),', 'ACh (R. nicot., UNM)'], { a: 'middle', c: 'k' });
          s += S.t(480, 174, ['Inhibidor: GABA, glicina,', 'ACh (M₂ cardíaco)'], { a: 'middle', c: 'k m' });

          s += S.rozet(185, 258, 'Unidireccional (pre → post)', { dolgu: 'basic-soft', renk: 'basic', w: 205 });
          s += S.rozet(450, 258, 'Con retraso sináptico', { dolgu: 'warn-soft', renk: 'warn', w: 200 });
        } else {
          s += S.kutu(20, 18, 340, 102, { dolgu: 'basic-soft', renk: 'basic', r: 12 });
          s += S.t(190, 42, 'Botón terminal presináptico', { a: 'middle', c: 'b k' });
          [[95, 82], [158, 82], [222, 82], [285, 82]].forEach(([cx, cy]) => {
            s += S.daire(cx, cy, 12, { dolgu: 'paper', renk: 'basic' });
            s += S.daire(cx, cy, 3.5, { dolgu: 'accent', renk: 'none' });
          });
          s += S.t(190, 146, 'Hendidura sináptica (20–50 nm)', { a: 'middle', c: 'b k', renk: 'accent' });
          s += S.akis([[90, 122], [90, 184]], t, { renk: 'accent', n: 3, hiz: 0.45, r: 4 });
          s += S.akis([[290, 122], [290, 184]], t, { renk: 'accent', n: 3, hiz: 0.45, r: 4 });

          s += S.kutu(20, 186, 340, 112, { dolgu: 'accent-soft', renk: 'accent', r: 12 });
          s += S.kutu(78, 179, 24, 14, { dolgu: 'paper', renk: 'accent', r: 4 });
          s += S.kutu(278, 179, 24, 14, { dolgu: 'paper', renk: 'accent', r: 4 });
          s += S.t(190, 214, 'Membrana postsináptica (p. ej., placa motora)', { a: 'middle', c: 'b k' });
          s += S.t(190, 240, 'Excitador: glutamato (>90%), ACh de la UNM', { a: 'middle', c: 'k' });
          s += S.t(190, 264, 'Inhibidor: GABA, glicina, M₂ cardíaco', { a: 'middle', c: 'k m' });

          s += S.rozet(190, 326, 'Unidireccional (pre → post)', { dolgu: 'basic-soft', renk: 'basic', w: 230 });
          s += S.rozet(190, 360, 'Con retraso sináptico', { dolgu: 'warn-soft', renk: 'warn', w: 230 });
        }
      } else {
        if (!S.dar) {
          s += S.t(320, 28, 'Uniones comunicantes (gap junction)', { a: 'middle', c: 'b k', renk: 'ok' });
          s += S.kutu(44, 48, 254, 172, { dolgu: 'ok-soft', renk: 'ok', r: 14 });
          s += S.kutu(342, 48, 254, 172, { dolgu: 'ok-soft', renk: 'ok', r: 14 });
          [88, 126, 164].forEach((yy) => {
            s += S.kutu(290, yy, 60, 18, { dolgu: 'paper', renk: 'ok', r: 5 });
          });
          s += S.t(171, 76, 'Célula presináptica', { a: 'middle', c: 'b k' });
          s += S.t(469, 76, 'Célula postsináptica', { a: 'middle', c: 'b k' });
          s += S.akis([[100, 97], [540, 97]], t, { renk: 'ok', n: 4, hiz: 0.85, r: 4.5 });
          s += S.akis([[100, 173], [540, 173]], t, { renk: 'ok', n: 4, hiz: 0.85, r: 4.5, ters: true });
          s += S.t(171, 138, 'Corriente local directa', { a: 'middle', c: 'k m' });
          s += S.t(469, 138, 'Ej. músculo cardíaco', { a: 'middle', c: 'k m' });

          s += S.rozet(185, 258, 'Bidireccional (pre ↔ post)', { dolgu: 'ok-soft', renk: 'ok', w: 210 });
          s += S.rozet(450, 258, 'Sin retraso sináptico', { dolgu: 'accent-soft', renk: 'accent', w: 205 });
        } else {
          s += S.kutu(20, 18, 340, 102, { dolgu: 'ok-soft', renk: 'ok', r: 12 });
          s += S.t(190, 44, 'Célula presináptica', { a: 'middle', c: 'b k' });
          s += S.t(190, 68, 'Corriente eléctrica local', { a: 'middle', c: 'k m' });
          s += S.kutu(20, 170, 340, 108, { dolgu: 'ok-soft', renk: 'ok', r: 12 });
          [100, 190, 280].forEach((xx) => {
            s += S.kutu(xx - 10, 114, 20, 62, { dolgu: 'paper', renk: 'ok', r: 5 });
          });
          s += S.akis([[100, 88], [100, 210]], t, { renk: 'ok', n: 3, hiz: 0.85, r: 4 });
          s += S.akis([[280, 88], [280, 210]], t, { renk: 'ok', n: 3, hiz: 0.85, r: 4, ters: true });
          s += S.t(190, 232, 'Célula postsináptica (p. ej., músculo cardíaco)', { a: 'middle', c: 'b k' });
          s += S.t(190, 256, 'Conducción rápida por uniones comunicantes', { a: 'middle', c: 'k m' });

          s += S.rozet(190, 314, 'Bidireccional (pre ↔ post)', { dolgu: 'ok-soft', renk: 'ok', w: 235 });
          s += S.rozet(190, 350, 'Sin retraso sináptico', { dolgu: 'accent-soft', renk: 'accent', w: 235 });
        }
      }
      return s;
    },
    metin: (p) => REF(p.tip === 'kim'
      ? '<b>Sinapsis química.</b> El potencial de acción libera el neurotransmisor en la hendidura sináptica, de 20–50 nm de anchura; como la liberación, la difusión y la unión al receptor requieren tiempo, hay retraso sináptico y la transmisión es unidireccional. Pase a la sinapsis eléctrica. [[K1 s. 231]]'
      : '<b>Sinapsis eléctrica.</b> Las uniones comunicantes (gap junction) unen las células; el potencial de acción presináptico genera directamente una corriente local en la célula postsináptica. No hay retraso sináptico, es más rápida y conduce en ambos sentidos (p. ej., músculo cardíaco). [[K1 s. 231]]'),
  });

  /* 2) Kimyasal sinapsta salınım ve sonlandırma (4 adım) */
  VIZ.f53_iletim = (el) => SEKIL.adim(el, {
    vb: [640, 300], vbDar: [380, 330], hareket: true, oto: false,
    baslik: 'Liberación y eliminación del neurotransmisor en una sinapsis química',
    ortak: (S) => {
      const w = S.w, cx = w / 2, bw = S.dar ? 336 : 470, bx = cx - bw / 2;
      let s = '';
      s += S.kutu(bx, 18, bw, 118, { dolgu: 'basic-soft', renk: 'basic', r: 16 });
      s += S.t(cx, 40, S.dar ? 'Botón terminal (zona activa)' : 'Botón terminal (membrana presináptica y zona activa)', { a: 'middle', c: 'b k' });
      s += S.t(S.dar ? 68 : 95, 168, 'Hendidura sináptica', { a: 'middle', c: 'k m' });
      s += S.kutu(bx, 202, bw, 76, { dolgu: 'accent-soft', renk: 'accent', r: 12 });
      s += S.t(cx, 260, S.dar ? 'Membrana postsináptica y receptores' : 'Membrana postsináptica y receptores específicos', { a: 'middle', c: 'b k' });
      return s;
    },
    adimlar: [
      {
        ad: 'Entrada de Ca²⁺',
        metin: REF('El potencial de acción que llega al botón terminal abre los canales de Ca²⁺ dependientes de voltaje de tipo N; el Ca²⁺ difunde desde el LEC al interior de la célula según su gradiente electroquímico. [[K1 s. 232]]'),
        ciz: (S, t) => {
          const cx = S.w / 2, lx = S.dar ? 34 : 108;
          let s = '';
          s += S.kutu(lx - 10, 68, 22, 30, { dolgu: 'warn-soft', renk: 'warn', r: 4 });
          s += S.t(lx + 18, 62, 'Canal de Ca²⁺ tipo N (abierto)', { c: 'b k', renk: 'warn' });
          s += S.akis([[lx - 22, 83], [lx + 42, 83]], t, { renk: 'warn', n: 3, hiz: 0.55, r: 4.5 });
          [cx - 48, cx, cx + 48].forEach((vx) => {
            s += S.daire(vx, 112, 14, { dolgu: 'paper', renk: 'basic' });
            s += S.daire(vx, 112, 4, { dolgu: 'accent', renk: 'none' });
          });
          [-55, 0, 55].forEach((dx) => {
            s += S.kutu(cx + dx - 11, 194, 22, 16, { dolgu: 'paper', renk: 'muted', r: 4 });
          });
          return s;
        },
      },
      {
        ad: 'SNARE y exocitosis',
        metin: REF('El Ca²⁺ axonal se une a la sinaptotagmina de la membrana de la vesícula y, junto con las proteínas SNARE, desencadena la exocitosis de 50–100 vesículas de la zona activa. [[K1 s. 232]]'),
        ciz: (S, t) => {
          const cx = S.w / 2;
          let s = '';
          [-55, 0, 55].forEach((dx) => {
            s += S.daire(cx + dx, 130, 14, { dolgu: 'paper', renk: 'warn', w: 2 });
            s += S.akis([[cx + dx, 130], [cx + dx, 174]], t, { renk: 'accent', n: 3, hiz: 0.6, r: 4 });
            s += S.kutu(cx + dx - 11, 194, 22, 16, { dolgu: 'paper', renk: 'muted', r: 4 });
          });
          s += S.rozet(cx, 82, S.dar ? 'Ca²⁺ + sinaptotagmina/SNARE (50–100)' : 'Ca²⁺ + sinaptotagmina + SNARE → 50–100 vesículas', { dolgu: 'warn-soft', renk: 'warn', w: S.dar ? 314 : 355 });
          return s;
        },
      },
      {
        ad: 'Difusión y unión',
        metin: REF('El neurotransmisor cruza la hendidura sináptica según su gradiente de concentración y se une a los receptores postsinápticos; la membrana se excita o se inhibe. [[K1 s. 232–233]]'),
        ciz: (S, t) => {
          const cx = S.w / 2;
          let s = '';
          [-55, 0, 55].forEach((dx) => {
            s += S.akis([[cx + dx, 140], [cx + dx, 196]], t, { renk: 'accent', n: 3, hiz: 0.5, r: 4 });
            s += S.kutu(cx + dx - 13, 192, 26, 20, { dolgu: 'ok-soft', renk: 'ok', r: 4 });
            s += S.akis([[cx + dx, 196], [cx + dx, 240]], t, { renk: 'ok', n: 2, hiz: 0.55, r: 3.8 });
          });
          s += S.rozet(cx, 92, 'Difusión según el gradiente de concentración', { dolgu: 'accent-soft', renk: 'accent', w: 285 });
          return s;
        },
      },
      {
        ad: 'Eliminación (3 vías)',
        metin: REF('Para evitar una estimulación repetida, el mensajero se retira por tres vías: 1) difusión fuera de la hendidura (lenta), 2) degradación enzimática (AChE) y 3) recaptación neuronal (NA, DA; diana de los ISRS y la cocaína). [[K1 s. 235]]'),
        ciz: (S, t) => {
          const cx = S.w / 2, rx = S.dar ? cx + 150 : cx + 195;
          let s = '';
          s += S.ok([[cx + 68, 174], [rx, 174]], { renk: 'muted', w: 2 });
          s += S.t(rx - 4, 158, '1 · Difusión', { a: 'end', c: 'b k', renk: 'muted' });

          s += S.rozet(cx - 12, 174, '2 · Degradación (AChE)', { dolgu: 'warn-soft', renk: 'warn', w: 152 });

          s += S.akis([[cx - 102, 182], [cx - 102, 92]], t, { renk: 'ok', n: 3, hiz: 0.5, r: 4 });
          s += S.t(cx, 84, S.dar ? '3 · Recaptación neuronal (NA, DA)' : '3 · Recaptación neuronal (transporte activo: NA, DA)', { a: 'middle', c: 'b k', renk: 'ok' });
          s += S.t(cx, 108, S.dar ? 'Bloqueo: ISRS (5-HT), cocaína (DA)' : 'Bloqueo de la recaptación: ISRS (5-HT), cocaína (DA)', { a: 'middle', c: 'k m' });
          return s;
        },
      },
    ],
  });

  /* 3) EPSP toplaması ve IPSP (K⁺ çıkışı vs Cl⁻ klempi) */
  VIZ.f53_potansiyel = (el) => SEKIL.grafik(el, {
    vb: [640, 320], vbDar: [380, 340],
    baslik: 'Potenciales postsinápticos: PEPS, PIPS por K⁺ y clamp de cloruro',
    secenek: {
      id: 'mod', ad: 'Tipo de respuesta',
      liste: [{ d: 'epsp', ad: 'PEPS y sumación' }, { d: 'ipsp_k', ad: 'PIPS (salida de K⁺)' }, { d: 'ipsp_cl', ad: 'PIPS (clamp de Cl⁻)' }],
    },
    param: [{ id: 'vez', ad: 'N.º de vesículas excitadoras que liberan neurotransmisor a la vez (esquemático)', min: 1, max: 40, adim: 1, deger: 1 }],
    x: { min: 0, max: 30, ad: 'Tiempo (ms)', adimlar: [0, 5, 10, 15, 20, 25, 30] },
    y: { min: -90, max: 35, ad: 'Potencial postsináptico (mV)', adimlar: [-90, -70, -55, -30, 0, 30] },
    yatay: () => [
      { y: -55, ad: 'Umbral (−55 mV)', renk: 'warn' },
      { y: -70, ad: 'PMR (−70 mV)', renk: 'muted' },
    ],
    dikey: () => [{ x: 5, ad: 'Liberación', renk: 'muted' }],
    egriler: [
      {
        renk: 'accent', w: 3,
        goster: (p) => p.mod === 'epsp',
        f: (x, p) => {
          if (x < 5) return -70;
          const u = x - 5, amp = p.vez * 0.5;
          if (amp < 15.2) return -70 + amp * (u / 2.2) * Math.exp(1 - u / 2.2);
          if (u < 1.8) return -70 + (15.5 * u) / 1.8;
          if (u < 3.0) return -54.5 + 84.5 * Math.sin(((u - 1.8) / 1.2) * (Math.PI / 2));
          if (u < 5.2) return 30 - 108 * ((u - 3.0) / 2.2);
          return -70 - 8 * Math.exp(-(u - 5.2) / 3.2);
        },
      },
      {
        renk: 'clin', w: 3, ad: 'Salida de K⁺ → hiperpolarización', adYer: 0.55,
        goster: (p) => p.mod === 'ipsp_k',
        f: (x) => {
          if (x < 5) return -70;
          const u = x - 5;
          return -70 - 13 * (u / 3.5) * Math.exp(1 - u / 3.5);
        },
      },
      {
        renk: 'clin', w: 3, ad: 'Solo Cl⁻ (E_Cl = −70 mV)', adYer: 0.72,
        goster: (p) => p.mod === 'ipsp_cl',
        f: () => -70,
      },
      {
        renk: 'accent', w: 2.6, kesik: true, ad: 'PEPS con clamp de Cl⁻', adYer: 0.42,
        goster: (p) => p.mod === 'ipsp_cl',
        f: (x, p) => {
          if (x < 5) return -70;
          const u = x - 5, amp = p.vez * 0.5 * 0.32;
          return -70 + amp * (u / 2.2) * Math.exp(1 - u / 2.2);
        },
      },
    ],
    ek: (S, p, X, Y) => {
      if (p.mod === 'epsp' && p.vez === 1) {
        return S.rozet(X(16.5), Y(-34), '1 vesícula = PEPS en miniatura de +0,5 mV', { dolgu: 'accent-soft', renk: 'accent', w: S.dar ? 255 : 265 });
      }
      if (p.mod === 'epsp' && p.vez * 0.5 >= 15.2) {
        return S.rozet(X(18.5), Y(18), S.dar ? 'Umbral superado → PA (+30 mV)' : 'Umbral superado → potencial de acción (+30 mV)', { dolgu: 'ok-soft', renk: 'ok', w: S.dar ? 220 : 295 });
      }
      return '';
    },
    okuma: (p) => {
      if (p.mod === 'epsp') {
        if (p.vez === 1) return REF('<b>PEPS · 1 vesícula.</b> La exocitosis espontánea de una sola vesícula produce solo una despolarización en miniatura de 0,5 mV; no alcanza el umbral (−55 mV) y se disipa al volver el potencial a −70 mV. Aumente el número de vesículas. [[K1 s. 233–234]]');
        if (p.vez * 0.5 < 15.2) return REF(`<b>PEPS · ${p.vez} vesículas (sumación de +${(p.vez * 0.5).toFixed(1).replace('.', ',')} mV).</b> La entrada neta de Na⁺ por los canales catiónicos inespecíficos despolariza la membrana, pero el potencial de membrana sigue por debajo del umbral de −55 mV. [[K1 s. 233–234]]`);
        return REF(`<b>PEPS supraumbral · ${p.vez} vesículas.</b> La despolarización total causada por la liberación simultánea de neurotransmisor por numerosas vesículas supera el umbral de −55 mV y desencadena el potencial de acción (+30 mV) en la célula postsináptica. [[K1 s. 233–234]]`);
      }
      if (p.mod === 'ipsp_k') {
        return REF('<b>PIPS mediado por K⁺.</b> Al abrirse los canales de K⁺ dependientes de ligando, los iones K⁺ positivos salen de la célula a la hendidura sináptica; la membrana se hiperpolariza y se aleja del umbral. [[K1 s. 233–234]]');
      }
      return REF(`<b>PIPS mediado por Cl⁻ (clamp de cloruro).</b> Como el potencial de Nernst del Cl⁻ (−70 mV) es aproximadamente igual al PMR, la entrada de Cl⁻ por sí sola apenas cambia el voltaje; pero resulta muy difícil que la entrada excitadora de Na⁺ inducida por la liberación de neurotransmisor de ${p.vez} vesículas supere la entrada de Cl⁻ + la salida de K⁺, y en la figura el PEPS queda por debajo del umbral. [[K1 s. 233]]`);
    },
  });

  /* 4) Genel anesteziklerin sinaptik hedefleri (GABAA ve NMDA) */
  VIZ.f53_ga = (el) => SEKIL.sahne(el, {
    vb: [640, 290], vbDar: [380, 340], hareket: true, sure: 6,
    baslik: 'Efectos de los anestésicos generales en los receptores GABAA y NMDA',
    secenek: {
      id: 'hedef', ad: 'Grupo de fármacos',
      liste: [
        { d: 'bz', ad: 'GABAA · Benzodiacepina' },
        { d: 'iv', ad: 'GABAA · propofol / tiopental / etomidato' },
        { d: 'nmda', ad: 'NMDA · ketamina / N₂O / Xe' },
      ],
    },
    ciz: (S, t, p) => {
      const cx = S.w / 2, my = S.dar ? 154 : 146;
      let s = '';
      s += S.kutu(20, my - 28, S.w - 40, 56, { dolgu: 'bg', renk: 'line', r: 8 });
      s += S.t(24, my - 94, '↑ Extracelular (hendidura)', { c: 'k m' });
      s += S.t(24, my + 68, '↓ Intracelular', { c: 'k m' });

      if (p.hedef === 'bz' || p.hedef === 'iv') {
        const subs = [[-96, 'β'], [-58, 'α'], [26, 'γ'], [64, 'α'], [102, 'β']];
        subs.forEach(([dx, ad]) => {
          s += S.kutu(cx + dx - 17, my - 46, 34, 92, { dolgu: 'clin-soft', renk: 'clin', r: 10, yazi: ad });
        });
        s += S.kutu(cx - 21, my - 46, 28, 92, { dolgu: 'paper', renk: 'clin', kesik: true, r: 4 });
        s += S.akis([[cx - 7, my - 78], [cx - 7, my + 78]], t, { renk: 'clin', n: p.hedef === 'iv' ? 5 : 4, hiz: 0.65, r: 4.5 });
        s += S.rozet(cx - (S.dar ? 102 : 112), my - 68, 'GABA', { dolgu: 'ok-soft', renk: 'ok', w: 68 });
        if (p.hedef === 'bz') {
          s += S.rozet(cx + (S.dar ? 66 : 74), my - 68, S.dar ? 'Benzodiacepina (α–γ)' : 'Benzodiacepina (entre α y γ)', { dolgu: 'warn-soft', renk: 'warn', w: S.dar ? 186 : 215 });
          s += S.rozet(cx, my + 106, S.dar ? 'GABAA de 5 subunidades · afinidad por GABA ↑' : 'GABAA de 5 subunidades · afinidad por GABA ↑ → entrada de Cl⁻ ↑', { dolgu: 'clin-soft', renk: 'clin', w: S.dar ? 320 : 410 });
        } else {
          s += S.rozet(cx + (S.dar ? 52 : 68), my + 68, 'propofol / tiopental / etomidato', { dolgu: 'warn-soft', renk: 'warn', w: S.dar ? 248 : 258 });
          s += S.rozet(cx, my + 108, S.dar ? 'Sitio alejado → conductancia de Cl⁻ ↑' : 'Región alejada del sitio de unión del GABA → conductancia de Cl⁻ ↑ (inhibición ↑)', { dolgu: 'clin-soft', renk: 'clin', w: S.dar ? 285 : 420 });
        }
      } else {
        [[-74, '1'], [-38, '2'], [28, '3'], [64, '4']].forEach(([dx, ad]) => {
          s += S.kutu(cx + dx - 15, my - 46, 32, 92, { dolgu: 'basic-soft', renk: 'basic', r: 10, yazi: ad });
        });
        s += S.kutu(cx - 6, my - 46, 34, 92, { dolgu: 'crit-soft', renk: 'crit', r: 4, yazi: '✗' });
        s += S.rozet(cx - (S.dar ? 98 : 108), my - 68, 'Glutamato', { dolgu: 'paper', renk: 'muted', w: 108 });
        s += S.rozet(cx + (S.dar ? 72 : 82), my - 68, S.dar ? 'Ketamina (sitio alejado)' : 'Ketamina (sitio alejado)', { dolgu: 'crit-soft', renk: 'crit', w: S.dar ? 176 : 188 });
        s += S.rozet(cx, my + 74, 'N₂O y Xe → antagonismo NMDA', { dolgu: 'warn-soft', renk: 'warn', w: 278 });
        s += S.rozet(cx, my + 110, S.dar ? 'NMDA tetramérico bloqueado → excitación ↓' : 'NMDA tetramérico bloqueado → transmisión excitadora reducida', { dolgu: 'basic-soft', renk: 'basic', w: S.dar ? 310 : 385 });
      }
      return s;
    },
    metin: (p) => {
      if (p.hedef === 'bz') return REF('<b>GABAA · Benzodiacepina.</b> En el canal de Cl⁻ de cinco subunidades, la benzodiacepina se une a un sitio distinto del de unión del GABA (entre las subunidades α y γ) y aumenta la afinidad del receptor por el GABA. [[K1 s. 234]]');
      if (p.hedef === 'iv') return REF('<b>GABAA · propofol, tiopental y etomidato.</b> Los tres se fijan a una región alejada del sitio de unión del GABA y aumentan la conductancia de Cl⁻; aún no se conocen sus sitios exactos de unión ni por qué difieren de las benzodiacepinas. [[K1 s. 234]]');
      return REF('<b>NMDA tetramérico · ketamina, N₂O y Xe.</b> La ketamina se une lejos del sitio del glutamato; el libro lo describe como un cambio conformacional que impide la unión del glutamato, pero en realidad la ketamina es un antagonista no competitivo que obstruye el poro del canal. Se cree que el N₂O y el xenón también reducen la transmisión excitadora por antagonismo del NMDA. [[K1 s. 234]]');
    },
  });

  /* 5) Nöromüsküler kavşak yapısı, vezikül havuzları ve iletim (4 adım) */
  VIZ.f53_nmj = (el) => SEKIL.adim(el, {
    vb: [640, 320], vbDar: [380, 360], hareket: true, oto: false,
    baslik: 'Estructura de la unión neuromuscular y pasos de la transmisión',
    ortak: (S) => {
      const w = S.w, cx = w / 2, bw = S.dar ? 340 : 500, bx = cx - bw / 2;
      let s = '';
      s += S.kutu(bx, 16, bw, 126, { dolgu: 'basic-soft', renk: 'basic', r: 16 });
      const pts = [[bx, 220]];
      const folds = S.dar ? 3 : 5, step = bw / folds;
      for (let k = 0; k < folds; k++) {
        const x0 = bx + k * step;
        pts.push([x0 + step * 0.35, 220], [x0 + step * 0.35, 266], [x0 + step * 0.65, 266], [x0 + step * 0.65, 220], [x0 + step, 220]);
      }
      pts.push([bx + bw, 298], [bx, 298], [bx, 220]);
      s += S.cizgi(pts, { dolgu: 'accent-soft', renk: 'accent', w: 2 });
      return s;
    },
    adimlar: [
      {
        ad: 'Estructura y 3 grupos',
        metin: REF('En el botón terminal, cada vesícula contiene ≈5000 moléculas de ACh (un cuanto). El 1% de las vesículas está anclado en la zona activa, ≈80% en la reserva y ≈20% en el depósito fijo; en las crestas de la placa terminal opuesta hay >1.000.000 de RACh y en los valles, AChE. [[K1 s. 235–236]]'),
        ciz: (S) => {
          const cx = S.w / 2;
          let s = '';
          s += S.kutu(cx - (S.dar ? 156 : 220), 28, S.dar ? 102 : 132, 46, { dolgu: 'paper', renk: 'muted', yazi: ['Depósito fijo', '≈20%'], yc: 'k m', lh: 15 });
          s += S.kutu(cx - (S.dar ? 46 : 72), 28, S.dar ? 202 : 292, 46, { dolgu: 'paper', renk: 'basic', yazi: ['Reserva ≈80%', '(repone la zona activa)'], yc: 'b k', lh: 15 });
          s += S.rozet(cx, 122, 'Zona activa 1% · 1 cuanto ≈ 5000 ACh', { dolgu: 'warn-soft', renk: 'warn', w: S.dar ? 310 : 320 });
          s += S.t(cx, 206, 'Crestas: >1.000.000 de RACh nicotínicos', { a: 'middle', c: 'b k', renk: 'accent' });
          s += S.t(cx, 286, 'Valles (pliegues de la unión): AChE', { a: 'middle', c: 'b k', renk: 'clin' });
          return s;
        },
      },
      {
        ad: '2αβδε y apertura',
        metin: REF('La entrada de Ca²⁺ libera >250.000 ACh a partir de 50–100 vesículas. Cuando dos ACh se unen a las dos subunidades α del RACh nicotínico cilíndrico de 5 subunidades (2α, β, δ, ε), el canal se abre ≈1 ms. [[K1 s. 236]]'),
        ciz: (S, t) => {
          const cx = S.w / 2;
          let s = '';
          s += S.rozet(cx, 54, '50–100 vesículas → >250.000 ACh', { dolgu: 'warn-soft', renk: 'warn', w: 270 });
          s += S.akis([[cx - 40, 138], [cx - 40, 218]], t, { renk: 'accent', n: 3, hiz: 0.6, r: 4 });
          s += S.akis([[cx + 40, 138], [cx + 40, 218]], t, { renk: 'accent', n: 3, hiz: 0.6, r: 4 });
          s += S.rozet(cx, 178, S.dar ? 'RACh 2αβδε: 2 ACh → 2α (≈1 ms)' : 'RACh (2α, β, δ, ε): 2 ACh → 2 α (abierto ≈1 ms)', { dolgu: 'ok-soft', renk: 'ok', w: S.dar ? 300 : 365 });
          s += S.akis([[cx, 212], [cx, 278]], t, { renk: 'ok', n: 3, hiz: 0.7, r: 4.5 });
          s += S.t(cx, 290, S.dar ? 'Entrada neta de cationes (Na⁺ > K⁺)' : 'Entrada neta de cationes (entra Na⁺ > sale K⁺)', { a: 'middle', c: 'b k', renk: 'ok' });
          return s;
        },
      },
      {
        ad: 'Margen de seguridad 70–80%',
        metin: REF('Gracias a la liberación abundante de ACh, el potencial de placa terminal (PPT) supera con facilidad el umbral y desencadena el potencial de acción muscular; para interrumpir la transmisión hay que bloquear el 70–80% de los RACh. [[K1 s. 236]]'),
        ciz: (S, t) => {
          const cx = S.w / 2, bw = S.dar ? 300 : 380, bx = cx - bw / 2;
          let s = '';
          s += S.kutu(bx, 48, bw, 32, { dolgu: 'paper', renk: 'line', r: 8 });
          s += S.kutu(bx, 48, bw * 0.75, 32, { dolgu: 'warn-soft', renk: 'warn', r: 8, yazi: 'Bloqueo RACh: umbral 70–80%', yc: 'b k' });
          s += S.t(cx, 106, S.dar ? 'Margen de seguridad: el PPT supera con facilidad el umbral' : 'Margen de seguridad alto: el PPT supera con facilidad el umbral', { a: 'middle', c: 'b k' });
          s += S.akis([[cx - 20, 222], [cx - (S.dar ? 148 : 225), 222]], t, { renk: 'warn', n: 3, hiz: 0.65, r: 4.5 });
          s += S.akis([[cx + 20, 222], [cx + (S.dar ? 148 : 225), 222]], t, { renk: 'warn', n: 3, hiz: 0.65, r: 4.5 });
          s += S.rozet(cx, 252, S.dar ? 'Potencial de acción en la fibra muscular' : 'Potencial de acción propagado en la fibra muscular', { dolgu: 'ok-soft', renk: 'ok', w: S.dar ? 275 : 320 });
          return s;
        },
      },
      {
        ad: 'AChE y otros RACh',
        metin: REF('La AChE de los valles (con sitios aniónico y esterático) degrada la ACh a colina y ácido acético. El RACh presináptico moviliza la reserva de vesículas con la entrada de Na⁺; los RACh extrajuncionales son escasos en el músculo sano. [[K1 s. 236–237]]'),
        ciz: (S, t) => {
          const cx = S.w / 2;
          let s = '';
          s += S.rozet(cx, 50, S.dar ? 'RACh presináptico → avanzan las vesículas de reserva' : 'RACh presináptico: entrada de Na⁺ → avanzan las vesículas de reserva', { dolgu: 'basic-soft', renk: 'basic', w: S.dar ? 320 : 385 });
          s += S.akis([[cx - 85, 196], [cx - 85, 128]], t, { renk: 'ok', n: 3, hiz: 0.5, r: 4 });
          s += S.t(cx + 12, 174, S.dar ? 'Recaptación de colina (ChAT)' : 'Recaptación de colina → colina + acetil-CoA (ChAT)', { a: 'middle', c: 'k' });
          s += S.rozet(cx, 248, S.dar ? 'AChE → colina + ácido acético' : 'AChE (sitio aniónico + esterático) → colina + ácido acético', { dolgu: 'clin-soft', renk: 'clin', w: S.dar ? 260 : 405 });
          s += S.t(cx, 290, S.dar ? 'Fuera de la unión: pocos RACh extrajuncionales' : 'Membrana fuera de la unión: pocos RACh extrajuncionales', { a: 'middle', c: 'k m' });
          return s;
        },
      },
    ],
  });

  /* 6) NMJ'de etki eden ilaçlar ve toksinler */
  VIZ.f53_ilac = (el) => SEKIL.sahne(el, {
    vb: [640, 300], vbDar: [380, 360], hareket: true, sure: 6,
    baslik: 'Sitios de acción de los fármacos en la unión neuromuscular',
    secenek: {
      id: 'ilac', ad: 'Fármaco / mecanismo',
      liste: [
        { d: 'pre', ad: 'Bloqueos presinápticos' },
        { d: 'suk', ad: 'Succinilcolina' },
        { d: 'nd', ad: 'No despolarizante' },
        { d: 'ache', ad: 'Anticolinesterásico' },
      ],
    },
    ciz: (S, t, p) => {
      const cx = S.w / 2, bw = S.dar ? 340 : 520, bx = cx - bw / 2;
      let s = '';
      s += S.kutu(bx, 18, bw, 108, { dolgu: 'basic-soft', renk: 'basic', r: 14 });
      s += S.t(cx, 40, 'Botón terminal presináptico', { a: 'middle', c: 'b k' });
      s += S.kutu(bx, 192, bw, 88, { dolgu: 'accent-soft', renk: 'accent', r: 14 });

      if (p.ilac === 'pre') {
        if (!S.dar) {
          s += S.kutu(bx + 14, 54, 152, 58, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Hemicolinio', 'Captación de colina ✗'], yc: 'b k', lh: 16 });
          s += S.kutu(cx - 82, 54, 164, 58, { dolgu: 'warn-soft', renk: 'warn', yazi: ['Mg²⁺ / aminoglucósido', 'Canal de Ca²⁺ ✗'], yc: 'b k', lh: 16 });
          s += S.kutu(bx + bw - 166, 54, 152, 58, { dolgu: 'crit-soft', renk: 'crit', yazi: ['Toxina botulínica', 'SNAP-25 escindida ✗'], yc: 'b k', lh: 16 });
        } else {
          s += S.t(cx, 64, '1 · Hemicolinio: captación de colina ✗', { a: 'middle', c: 'b k', renk: 'crit' });
          s += S.t(cx, 86, '2 · Mg²⁺ / aminoglucósido: canal de Ca²⁺ ✗', { a: 'middle', c: 'b k', renk: 'warn' });
          s += S.t(cx, 108, '3 · Toxina botulínica: SNAP-25 escindida ✗', { a: 'middle', c: 'b k', renk: 'crit' });
        }
        s += S.rozet(cx, 158, 'No puede liberarse ACh a la hendidura sináptica', { dolgu: 'paper', renk: 'muted', w: 265 });
        s += S.t(cx, S.dar ? 230 : 238, S.dar ? ['La placa motora no se estimula', '(p. ej., debilidad por Mg²⁺ en la preeclampsia)'] : 'La placa motora no se estimula (p. ej., debilidad por Mg²⁺ en la preeclampsia)', { a: 'middle', c: 'k m', lh: 18 });
      } else if (p.ilac === 'suk') {
        s += S.t(cx, 82, 'La AChE no puede hidrolizar la succinilcolina', { a: 'middle', c: 'b k', renk: 'warn' });
        s += S.rozet(cx, 156, S.dar ? 'Succinilcolina (2×ACh) → dos α' : 'Succinilcolina (ACh–ACh) → dos subunidades α', { dolgu: 'warn-soft', renk: 'warn', w: S.dar ? 285 : 350 });
        s += S.kutu(cx - 24, 182, 48, 26, { dolgu: 'ok-soft', renk: 'ok', yazi: 'Abierto', yc: 'b k' });
        s += S.akis([[cx, 168], [cx, 226]], t, { renk: 'warn', n: 3, hiz: 0.55, r: 4 });
        s += S.t(cx, 240, S.dar ? 'Despolarización mantenida → canal de Na⁺ inactivo' : 'Despolarización mantenida → canales de Na⁺ dependientes de voltaje inactivos', { a: 'middle', c: 'b k', renk: 'crit' });
        s += S.t(cx, 264, 'Un solo disparo (fasciculación) → parálisis flácida', { a: 'middle', c: 'k' });
      } else if (p.ilac === 'nd') {
        s += S.t(cx, 82, 'Aminoesteroides y bencilisoquinolinios', { a: 'middle', c: 'b k' });
        s += S.rozet(cx, 156, S.dar ? 'Bloqueo competitivo · Sin actividad intrínseca' : 'Antagonismo competitivo con la ACh · Sin actividad intrínseca', { dolgu: 'crit-soft', renk: 'crit', w: S.dar ? 295 : 385 });
        s += S.kutu(cx - 32, 182, 64, 26, { dolgu: 'crit-soft', renk: 'crit', yazi: 'Cerrado', yc: 'b k' });
        s += S.t(cx, 240, S.dar ? 'No puede unirse suficiente ACh → PPT subumbral' : 'No puede unirse suficiente ACh → el PPT queda por debajo del umbral', { a: 'middle', c: 'b k' });
        s += S.t(cx, 264, S.dar ? 'Parálisis flácida sin fasciculaciones' : 'Parálisis flácida sin contracción inicial (fasciculación)', { a: 'middle', c: 'k m' });
      } else {
        s += S.akis([[cx - 50, 126], [cx - 50, 188]], t, { renk: 'ok', n: 4, hiz: 0.5, r: 4.5 });
        s += S.akis([[cx + 50, 126], [cx + 50, 188]], t, { renk: 'ok', n: 4, hiz: 0.5, r: 4.5 });
        s += S.rozet(cx, 158, S.dar ? 'Anticolinesterásico → AChE bloqueada' : 'Anticolinesterásico → AChE (aniónico + esterático) bloqueada', { dolgu: 'ok-soft', renk: 'ok', w: S.dar ? 280 : 395 });
        s += S.t(cx, 236, S.dar ? 'Inhibición de la AChE (aniónico + esterático)' : 'Inhibición reversible o irreversible de la AChE', { a: 'middle', c: 'b k', renk: 'ok' });
        s += S.t(cx, 262, S.dar ? 'Se detiene la degradación de ACh en la unión y el efecto se prolonga' : 'Se detiene la degradación de ACh en la unión; aumentan la concentración de ACh y la duración del efecto', { a: 'middle', c: 'k' });
      }
      return s;
    },
    metin: (p) => {
      if (p.ilac === 'pre') return REF('<b>Bloqueos presinápticos.</b> El hemicolinio impide la captación de colina, el Mg²⁺ y los aminoglucósidos bloquean los canales de Ca²⁺ dependientes de voltaje, y la toxina botulínica actúa sobre SNAP-25, la proteína de anclaje de las vesículas; todos evitan la liberación de ACh. [[K1 s. 236–237]]');
      if (p.ilac === 'suk') return REF('<b>Succinilcolina (bloqueo despolarizante).</b> Consta de dos moléculas de ACh unidas por sus extremos; se une a las dos subunidades α y abre el canal, pero la AChE no la degrada. Mientras la membrana sigue despolarizada, los canales rápidos de Na⁺ dependientes de voltaje no salen del estado inactivo: tras las fasciculaciones se desarrolla parálisis flácida. [[K1 s. 237]]');
      if (p.ilac === 'nd') return REF('<b>Relajantes musculares no despolarizantes.</b> Los aminoesteroides y los bencilisoquinolinios compiten con la ACh por el sitio de unión del RACh; como carecen de actividad intrínseca, producen parálisis flácida sin fasciculaciones. [[K1 s. 237]]');
      return REF('<b>Anticolinesterásicos.</b> Se unen de forma reversible o irreversible a los sitios de unión aniónico y esterático del centro activo de la AChE e impiden la hidrólisis de la ACh. [[K1 s. 236]]');
    },
  });

  /* 7) Miyastenia gravis: ardışık uyarılarda EPP ve güvenlik payı (% eşik) */
  VIZ.f53_mg = (el) => SEKIL.grafik(el, {
    vb: [640, 310], vbDar: [380, 330],
    baslik: 'Potencial de placa terminal durante la estimulación repetida en la miastenia gravis',
    secenek: {
      id: 'durum', ad: 'Vista',
      liste: [{ d: 'norm', ad: 'UNM sana' }, { d: 'mg', ad: 'Miastenia gravis' }, { d: 'ikisi', ad: 'Comparar ambas' }],
    },
    x: { min: 1, max: 6, ad: 'Potenciales de acción sucesivos (1 → 6)', adimlar: [1, 2, 3, 4, 5, 6] },
    y: { min: 0, max: 350, ad: 'Amplitud del PPT (% del umbral, esquemático)', adimlar: [0, 100, 200, 300] },
    yatay: () => [{ y: 100, ad: 'Umbral PA muscular (100%)', renk: 'warn' }],
    egriler: [
      {
        renk: 'ok', w: 3, ad: 'UNM sana', adYer: 0.72,
        goster: (p) => p.durum !== 'mg',
        f: (x) => 220 + 100 * Math.exp(-(x - 1) / 1.8),
      },
      {
        renk: 'crit', w: 3, ad: 'Miastenia gravis', adYer: 0.68,
        goster: (p) => p.durum !== 'norm',
        f: (x) => 65 + 58 * Math.exp(-(x - 1) / 1.6),
      },
    ],
    noktalar: (p) => {
      const pts = [];
      for (let k = 1; k <= 6; k++) {
        if (p.durum !== 'mg') pts.push({ x: k, y: 220 + 100 * Math.exp(-(k - 1) / 1.8), renk: 'ok' });
        if (p.durum !== 'norm') pts.push({ x: k, y: 65 + 58 * Math.exp(-(k - 1) / 1.6), renk: 'crit' });
      }
      return pts;
    },
    okuma: (p) => {
      if (p.durum === 'norm') return REF('<b>UNM sana.</b> Gracias al amplio margen de seguridad (umbral de bloqueo del 70–80%), en estímulos sucesivos el PPT supera cada vez con holgura el umbral del potencial de acción muscular (100%). Pase a la vista de la miastenia gravis. [[K1 s. 236–237]]');
      if (p.durum === 'mg') return REF('<b>Miastenia gravis.</b> La IgG anti-RACh (anti-MuSK en un subgrupo del 10% de pacientes seronegativos) reduce el número de RACh y aplana los pliegues, con lo que disminuye el PPT; según el libro, la destrucción de los RACh presinápticos también reduce la movilización de las vesículas de reserva, de modo que en estímulos repetidos el PPT cae por debajo del umbral (debilidad fatigable). [[K1 s. 237]]');
      return REF('<b>Comparación.</b> Mientras que en la placa terminal sana los estímulos repetidos permanecen dentro del margen de seguridad, en la MG la menor interacción ACh–RACh y la menor disponibilidad de vesículas hacen caer rápidamente el PPT por debajo del umbral. [[K1 s. 237]]');
    },
  });

  /* 8) Denervasyon aşırı duyarlılığı ve süksametonyum hiperkalemisi */
  VIZ.f53_denerv = (el) => SEKIL.sahne(el, {
    vb: [640, 300], vbDar: [380, 360], hareket: true, sure: 6,
    baslik: 'Hipersensibilidad por denervación y receptores extrajuncionales',
    secenek: {
      id: 'kas', ad: 'Membrana muscular',
      liste: [{ d: 'norm', ad: 'Músculo normal (2αβδε)' }, { d: 'den', ad: 'Músculo denervado (2αβδγ + succinilcolina)' }],
    },
    ciz: (S, t, p) => {
      const cx = S.w / 2, bw = S.dar ? 340 : 540, bx = cx - bw / 2;
      let s = '';
      s += S.t(cx, 28, 'Líquido extracelular / plasma', { a: 'middle', c: 'k m' });
      s += S.kutu(bx, 110, bw, 108, { dolgu: p.kas === 'norm' ? 'ok-soft' : 'crit-soft', renk: p.kas === 'norm' ? 'ok' : 'crit', r: 16 });
      s += S.kutu(cx - 58, 98, 116, 24, { dolgu: 'accent-soft', renk: 'accent', yazi: 'Placa motora', yc: 'b k' });

      if (p.kas === 'norm') {
        [-32, 0, 32].forEach((dx) => {
          s += S.kutu(cx + dx - 8, 92, 16, 26, { dolgu: 'paper', renk: 'ok', r: 4 });
        });
        s += S.akis([[cx, 145], [cx, 54]], t, { renk: 'ok', n: 2, hiz: 0.45, r: 4 });
        s += S.t(cx, 158, S.dar ? 'RACh solo en la unión (2α, β, δ, ε)' : 'RACh adulto solo en la unión (2α, β, δ, ε)', { a: 'middle', c: 'b k' });
        s += S.t(cx, 184, 'Canal abierto ≈ 1 ms · Salida limitada de K⁺', { a: 'middle', c: 'k m' });
        s += S.rozet(cx, 258, 'Muy pocos RACh fuera de la unión', { dolgu: 'ok-soft', renk: 'ok', w: S.dar ? 315 : 335 });
      } else {
        const n = S.dar ? 7 : 11;
        for (let k = 0; k < n; k++) {
          const rx = bx + 22 + (k * (bw - 44)) / (n - 1);
          s += S.kutu(rx - 7, 94, 14, 26, { dolgu: 'warn-soft', renk: 'crit', r: 3 });
          if (k % 2 === 0) s += S.akis([[rx, 154], [rx, 46]], t, { renk: 'crit', n: 2, hiz: 0.65, r: 4.2 });
        }
        s += S.rozet(cx, 62, S.dar ? 'Intensa salida de K⁺ → hiperpotasemia grave' : 'Intensa salida de K⁺ → hiperpotasemia con riesgo vital', { dolgu: 'crit-soft', renk: 'crit', w: S.dar ? 305 : 395 });
        s += S.t(cx, 156, S.dar ? 'RACh fetal en toda la membrana (ε → γ)' : 'RACh extrajuncional de tipo fetal en toda la membrana (ε → γ)', { a: 'middle', c: 'b k', renk: 'crit' });
        s += S.t(cx, 182, S.dar ? 'Abierto ≤ 10 ms (quemaduras, EMN, CMT)' : 'Tiempo de apertura ≤ 10 ms (quemaduras, lesión medular, EMN, CMT)', { a: 'middle', c: 'k' });
        s += S.rozet(cx, 258, S.dar ? '<24 h seguro · >24 h–100 días riesgo' : 'Libro: <24 h seguro · >24 h riesgo · disminuye tras ≈100 días', { dolgu: 'warn-soft', renk: 'warn', w: S.dar ? 318 : 425 });
      }
      return s;
    },
    metin: (p) => REF(p.kas === 'norm'
      ? '<b>Músculo normal (2αβδε).</b> Los receptores de ACh están casi exclusivamente en la placa motora y, al abrirse, permanecen abiertos ≈1 ms; el aumento de K⁺ plasmático tras la succinilcolina es limitado. Pase al estado de músculo denervado. [[K1 s. 236–238]]'
      : '<b>Músculo denervado (2αβδγ + succinilcolina).</b> La subunidad γ fetal sustituye a la subunidad ε adulta y los receptores se extienden por toda la membrana muscular. La succinilcolina mantiene abiertos numerosos canales hasta 10 ms, con intensa salida de K⁺ e hiperpotasemia mortal (según el libro, el riesgo comienza pasadas 24 h). [[K1 s. 237–238]]'),
  });
})();
