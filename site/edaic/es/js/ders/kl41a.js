(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = { a: 'middle' };
  const yol = (S, d, dolgu, renk, w = 2, ek = '') =>
    `<path d="${d}" style="fill:${S.renk(dolgu)};stroke:${S.renk(renk)};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${ek}"/>`;
  // Belirlenimci dağılım: aynı noktalar her çizimde aynı yerde kalır.
  function karisik(n, toplam, tohum) {
    const sira = Array.from({ length: toplam }, (_, i) => i);
    let s = tohum;
    for (let i = toplam - 1; i > 0; i--) { s = (s * 16807) % 2147483647; const j = s % (i + 1); [sira[i], sira[j]] = [sira[j], sira[i]]; }
    return sira.slice(0, n);
  }

  VIZ.kl41a_etik = (el) => SEKIL.cizim(el, {
    baslik: 'Paciente, médico y cama vacía en una conversación en la UCI',
    giris: 'Seleccione un punto. Compare el objetivo de atención individual, la obligación del médico y el reparto del recurso escaso. [[K8 C1 s. 274–275]]',
    gorunumler: [{ ad: 'Cuidados intensivos', resim: '../img/klinik/41a-yogun-bakim.webp', en: 1024, boy: 512,
      noktalar: [
        { x: 68, y: 213, ad: 'Paciente · objetivo de atención', metin: 'Averigüe del propio paciente qué espera del tratamiento. El beneficio que aportará a otros no sustituye su decisión autónoma. [[K8 C1 s. 274–275]]' },
        { x: 326, y: 187, ad: 'Médico · deber hacia el individuo', metin: 'Al explicar la opción que considera beneficiosa para el paciente, el médico respeta los propios fines del paciente y su derecho a decidir sobre su cuerpo. [[K8 C1 s. 274–275]]' },
        { x: 693, y: 246, ad: 'Cama · reparto de recursos', metin: 'Al repartir el recurso de cuidados intensivos se tienen en cuenta también los intereses de otras personas que necesitan el mismo recurso. [[K8 C1 s. 274–275]]' }
      ] }]
  });

  VIZ.kl41a_gebe = (el) => SEKIL.cizim(el, {
    baslik: 'Conversación con la paciente a la altura de los ojos sobre la analgesia del parto',
    giris: 'Examine, desde el punto de vista de la paciente y del médico, cómo abordar un deseo que cambia durante el parto. [[K8 C1 s. 280]]',
    gorunumler: [{ ad: 'Diálogo en el parto', resim: '../img/klinik/41a-dogum.webp', en: 1024, boy: 525,
      noktalar: [
        { x: 268, y: 155, ad: 'Paciente · deseo actual', metin: 'El rechazo previo de la epidural y la petición de analgesia expresada durante el parto pueden entrar en conflicto. Escuche primero qué desea la mujer en ese momento y por qué. [[K8 C1 s. 280]]' },
        { x: 344, y: 224, ad: 'Embarazo · integridad corporal', metin: 'Al considerar el beneficio fetal se preserva el derecho de la embarazada a decidir sobre su propia atención. El dolor del parto por sí solo no indica pérdida de capacidad. [[K8 C1 s. 279–280]]' },
        { x: 771, y: 167, ad: 'Anestesista · instrucción previa', metin: 'Si la institución no va a seguir como norma las directivas de Ulises, este enfoque se explica a la paciente, si es posible, antes del parto. [[K8 C1 s. 280]]' }
      ] }]
  });

  /* ---------- Kapasite: bilgi dört işlevden geçerek seçime ulaşır ---------- */
  const KAP = {
    yeterli: { engel: -1, kalir: false, ust: 'Sin barrera', alt: ['Consentimiento o rechazo válidos', 'incluso en urgencias'],
      metin: 'El paciente comprende la información, la relaciona con su situación, sopesa las opciones y comunica una elección. Tanto su aceptación como su rechazo son válidos. La existencia de una urgencia no invalida el rechazo de un paciente competente. [[K8 C1 s. 276]]' },
    iletisim: { engel: 0, kalir: false, ust: 'Barrera auditiva / idiomática', alt: ['La falta de respuesta', 'no es incapacidad'], alt2: ['Comunicación lograda:', 'se reevalúa la capacidad'],
      metin: 'La pérdida de audición, la afasia o la falta de un idioma común impiden que la información llegue al paciente. Aquí la falta de respuesta no se considera incapacidad cognitiva. Una vez eliminada la barrera, se vuelven a examinar las cuatro funciones. [[K8 C1 s. 275]]' },
    agri: { engel: 2, kalir: false, ust: 'Dolor intenso', alt: ['No puede sopesar riesgos', 'ni opciones'], alt2: ['Tras aliviar el dolor', 'vuelve a razonar'],
      metin: 'El paciente con dolor intenso puede no lograr centrarse en los riesgos y opciones del procedimiento propuesto. Tratar el dolor puede mejorar realmente la capacidad en el proceso de consentimiento. El procedimiento electivo puede aplazarse hasta que se trate la causa reversible o se obtenga una opinión especializada; el retraso no debe perjudicar al paciente. [[K8 C1 s. 276]]' },
    premed: { engel: -1, kalir: false, dar: true, ust: 'Premedicación', alt: ['El fármaco por sí solo', 'no anula el consentimiento'],
      metin: 'Tomar una benzodiacepina o un opioide no invalida por sí solo el consentimiento. En un estudio, el 37,5% de los pacientes ancianos que acudían a cirugía tomaba medicamentos elegidos por sí mismos; más del 25% de esos fármacos eran analgésicos y benzodiacepinas. La decisión se toma según si las cuatro funciones se conservan en este paciente. [[K8 C1 s. 276]]' },
    acil: { engel: 1, kalir: true, ust: 'Sin capacidad', alt: ['Urgencia: representante', 'o beneficio del paciente'],
      metin: 'Si el paciente no puede decidir y el procedimiento no admite espera, el anestesista recurre a un representante o procede anteponiendo los intereses del paciente. Si el procedimiento puede aplazarse, primero se trata la causa reversible. [[K8 C1 s. 276]]' }
  };
  const ISLEV = ['Comprensión', 'Apreciación', 'Razonamiento', 'Elección'];

  function islevSimge(S, i, x, y, t, renk) {
    if (i === 0) { // konuşma balonu
      return yol(S, `M${x - 13} ${y - 11}h26a5 5 0 0 1 5 5v11a5 5 0 0 1-5 5h-12l-8 7v-7h-6a5 5 0 0 1-5-5v-11a5 5 0 0 1 5-5z`, 'paper', renk, 2)
        + S.cizgi([ [x - 9, y - 3], [x + 9, y - 3] ], { renk, w: 1.6 }) + S.cizgi([ [x - 9, y + 3], [x + 4, y + 3] ], { renk, w: 1.6 });
    }
    if (i === 1) { // büyüteç
      return S.daire(x - 3, y - 3, 10, { renk, w: 2.2, dolgu: 'paper' }) + S.cizgi([ [x + 4.5, y + 4.5], [x + 13, y + 13] ], { renk, w: 3.4 });
    }
    if (i === 2) { // terazi: kefeler sallanır
      const a = 0.22 * Math.sin(t * 1.6), L = 15, px = x, py = y - 11;
      const u1 = [px - L * Math.cos(a), py - L * Math.sin(a)], u2 = [px + L * Math.cos(a), py + L * Math.sin(a)];
      const kefe = (u) => S.cizgi([ [u[0], u[1]], [u[0], u[1] + 9] ], { renk, w: 1.2 }) + yol(S, `M${S.f(u[0] - 7)} ${S.f(u[1] + 9)}q7 6 14 0z`, 'paper', renk, 1.6);
      return S.cizgi([ [x, y - 13], [x, y + 13] ], { renk, w: 2.2 }) + S.cizgi([ [x - 8, y + 13], [x + 8, y + 13] ], { renk, w: 2.2 })
        + S.cizgi([ u1, u2 ], { renk, w: 2.2 }) + kefe(u1) + kefe(u2);
    }
    // seçim: çatallanan yol
    return S.cizgi([ [x - 13, y], [x - 2, y] ], { renk, w: 2.2 })
      + S.ok([ [x - 2, y], [x + 11, y - 9] ], { renk, w: 2.2 }) + S.ok([ [x - 2, y], [x + 11, y + 9] ], { renk, w: 2.2 });
  }

  VIZ.kl41a_kapasite = (el) => SEKIL.sahne(el, {
    baslik: 'De la información a la decisión. Cuatro funciones y sus obstáculos',
    vb: [640, 270], vbDar: [360, 520], hareket: true, sure: 9,
    secenek: { id: 'd', ad: 'Situación clínica', liste: [
      { d: 'yeterli', ad: 'Sin barrera' }, { d: 'iletisim', ad: 'Barrera comunicativa' }, { d: 'agri', ad: 'Dolor intenso' },
      { d: 'premed', ad: 'Premedicación' }, { d: 'acil', ad: 'Sin capacidad, urgente' } ] },
    ciz(S, t, p) {
      const D = KAP[p.d], dar = S.dar;
      // Yerleşim: geniş ekranda soldan sağa, dar ekranda yukarıdan aşağı.
      const bilgi = dar ? [96, 46] : [52, 100];
      const ist = [0, 1, 2, 3].map((i) => (dar ? [96, 128 + i * 82] : [170 + i * 118, 100]));
      const son = ist[3];
      const acilma = D.engel < 0 ? 1 : D.kalir ? 0 : S.clamp((t - 3.6) / 1.2, 0, 1);
      const acik = acilma >= 1;
      const boruW = D.dar ? 9 : 15;
      const boru = [bilgi, son];
      let s = '';
      // belge (bilgilendirme)
      const [bx, by] = bilgi;
      s += yol(S, `M${bx - 17} ${by - 23}h24l10 10v36h-34z`, 'paper', 'ink', 1.8) + yol(S, `M${bx + 7} ${by - 23}v10h10`, 'none', 'ink', 1.4);
      for (let k = 0; k < 4; k++) s += S.cizgi([ [bx - 11, by - 8 + k * 7], [bx + 11 - (k === 3 ? 8 : 0), by - 8 + k * 7] ], { renk: 'muted', w: 1.4 });
      s += S.t(dar ? bx + 34 : bx, dar ? by + 5 : by + 46, 'Información', { a: dar ? undefined : 'middle', c: 'k b' });
      // boru: dış duvar + iç lümen
      const bas = dar ? [bx, by + 26] : [bx + 22, by];
      s += S.cizgi([ bas, son ], { renk: 'basic', w: boruW + 4 }) + S.cizgi([ bas, son ], { renk: 'basic-soft', w: boruW });
      // akış: engel kapalıyken engelin önünde birikir
      let bitis = son;
      let engelYer = null;
      if (D.engel >= 0) {
        const e = ist[D.engel];
        engelYer = dar ? [e[0], e[1] - 50] : [e[0] - 66, e[1]];
        if (!acik) bitis = dar ? [engelYer[0], engelYer[1] - 9] : [engelYer[0] - 9, engelYer[1]];
      }
      s += S.akis([ bas, bitis ], t, { renk: 'basic', n: acik ? 9 : 5, hiz: D.dar ? 0.18 : 0.32, r: D.dar ? 3 : 4.2 });
      // işlev istasyonları
      ist.forEach(([x, y], i) => {
        const ulasir = D.engel < 0 || acik || i < D.engel;
        const renk = ulasir ? 'accent' : 'muted';
        s += S.daire(x, y, 27, { renk, dolgu: ulasir ? 'accent-soft' : 'paper', w: ulasir ? 2.4 : 1.6 })
          + islevSimge(S, i, x, y, ulasir ? t : 0, renk);
        s += dar ? S.t(x + 40, y + 6, `${i + 1} · ${ISLEV[i]}`, { c: 'b', renk: ulasir ? 'ink' : 'muted' })
          : S.t(x, y + 50, `${i + 1} · ${ISLEV[i]}`, { ...orta, c: 'b', renk: ulasir ? 'ink' : 'muted' });
      });
      // seçim çıktısı: kabul ya da ret
      const seciliyor = D.engel < 0 || acik;
      const cikisRenk = seciliyor ? 'ok' : 'muted';
      if (dar) {
        s += S.ok([ [son[0], son[1] + 27], [son[0] - 36, son[1] + 60] ], { renk: cikisRenk, w: 2.4 }) + S.ok([ [son[0], son[1] + 27], [son[0] + 36, son[1] + 60] ], { renk: cikisRenk, w: 2.4 })
          + S.t(son[0] - 40, son[1] + 78, 'Aceptación', { ...orta, c: 'k b' }) + S.t(son[0] + 40, son[1] + 78, 'Rechazo', { ...orta, c: 'k b' });
      } else {
        s += S.ok([ [son[0] + 27, son[1]], [son[0] + 70, son[1] - 30] ], { renk: cikisRenk, w: 2.4 }) + S.ok([ [son[0] + 27, son[1]], [son[0] + 70, son[1] + 30] ], { renk: cikisRenk, w: 2.4 })
          + S.t(son[0] + 76, son[1] - 30, 'Aceptación', { c: 'k b' }) + S.t(son[0] + 76, son[1] + 40, 'Rechazo', { c: 'k b' });
      }
      // engel: boruyu kapatan klemp; geri döndürülebilir engel kalkar
      if (engelYer) {
        const [ex, ey] = engelYer, kay = acilma * 30;
        const klemp = dar
          ? S.kutu(ex - 17 + kay, ey - 5, 34, 10, { renk: 'crit', dolgu: 'crit-soft', r: 3, w: 2 })
          : S.kutu(ex - 5, ey - 17 - kay, 10, 34, { renk: 'crit', dolgu: 'crit-soft', r: 3, w: 2 });
        s += `<g style="opacity:${S.f(1 - 0.7 * acilma)}">${klemp}</g>`;
        const lx = dar ? ex + 112 : ex, ly = dar ? ey + 1 : ey - 42;
        s += S.rozet(lx, ly, D.ust, { renk: acik ? 'muted' : 'crit', dolgu: acik ? 'paper' : 'crit-soft' });
        if (D.kalir) { // vekil yolu: engelden dışarı kesik ok
          const v1 = dar ? [ex - 22, ey] : [ex, ey + 22];
          const v2 = dar ? [24, ey] : [ex, 198];
          const v3 = dar ? [24, 464] : [son[0] + 40, 198];
          s += S.ok([ v1, v2, v3 ], { renk: 'warn', w: 2.2, kesik: true });
        }
      } else if (D.dar) {
        s += S.rozet(dar ? 250 : (ist[0][0] + ist[1][0]) / 2, dar ? ist[0][1] - 48 : ist[0][1] - 44, D.ust, { renk: 'warn', dolgu: 'warn-soft' });
      }
      // alt sonuç satırı
      const alt = D.alt2 && acik ? D.alt2 : D.alt;
      const sonRenk = D.kalir ? 'warn' : (D.engel >= 0 && !acik ? 'crit' : 'ok');
      const ay = dar ? 494 : 248;
      s += S.cizgi([ [dar ? 14 : 60, ay - 24], [dar ? 346 : 580, ay - 24] ], { renk: 'line', w: 1 })
        + S.t(S.w / 2, ay, dar ? alt : alt.join(' '), { ...orta, c: 'b', renk: sonRenk });
      return s;
    },
    metin: (p) => KAP[p.d].metin
  });

  /* ---------- Test: tarama sayıları ve gebelik testinin sonucu ---------- */
  const TARAMA = { uzayan: karisik(1, 2000, 7)[0], hatali: karisik(10, 2000, 911) };
  function kaset(S, x, y, durum, t) {
    const yapildi = durum !== 'ret';
    const op = yapildi ? 1 : 0.35;
    const cizgi = S.clamp((t - 1.4) / 1.4, 0, 1);
    let s = `<g style="opacity:${op}">`;
    s += yol(S, `M${x - 98} ${y - 28}h176a20 20 0 0 1 20 20v16a20 20 0 0 1-20 20h-176a20 20 0 0 1-20-20v-16a20 20 0 0 1 20-20z`, 'paper', 'ink', 2);
    for (let k = 0; k < 4; k++) s += S.cizgi([ [x + 70 + k * 6, y - 14], [x + 70 + k * 6, y + 14] ], { renk: 'line', w: 2 });
    s += S.daire(x - 66, y, 15, { renk: 'muted', dolgu: 'paper', w: 1.8 }) + S.daire(x - 66, y, 8, { renk: 'line', dolgu: yapildi ? 'basic-soft' : 'paper', w: 1.2 });
    s += S.kutu(x - 26, y - 10, 76, 20, { renk: 'muted', dolgu: 'paper', r: 4, w: 1.4 });
    if (yapildi) {
      s += S.cizgi([ [x + 30, y - 7], [x + 30, y + 7] ], { renk: 'clin', w: 4, soluk: cizgi < 0.5 });
      if (durum === 'pozitif') s += S.cizgi([ [x + 4, y - 7], [x + 4, y + 7] ], { renk: 'clin', w: 4, soluk: cizgi < 1 });
    }
    s += '</g>';
    if (yapildi) s += S.akis([ [x - 66, y - 70], [x - 66, y - 4] ], t, { renk: 'basic', n: 2, hiz: 0.5, r: 3.6 });
    else s += S.cizgi([ [x - 112, y + 34], [x + 112, y - 34] ], { renk: 'crit', w: 3 });
    return s;
  }
  function kilit(S, x, y) {
    return yol(S, `M${x - 6} ${y - 2}v-5a6 6 0 0 1 12 0v5`, 'none', 'crit', 2) + S.kutu(x - 9, y - 2, 18, 14, { renk: 'crit', dolgu: 'crit-soft', r: 3, w: 1.6 });
  }
  function halkalar(S, x, y, R, durum, t) {
    let s = '';
    s += `<circle cx="${x}" cy="${y}" r="${R[2]}" style="fill:${S.renk('paper')};stroke:${S.renk('crit')};stroke-width:1.6;stroke-dasharray:6 5"/>`;
    s += S.daire(x, y, R[1], { renk: 'basic', dolgu: 'basic-soft', w: 1.6 }) + S.daire(x, y, R[0], { renk: 'accent', dolgu: 'accent-soft', w: 2 });
    s += S.t(x, y - R[2] + 22, 'Padres / familia', { ...orta, c: 'k b', renk: 'crit' })
      + S.t(x, y - R[1] + 20, 'Anestesista', { ...orta, c: 'k b' }) + S.t(x, y + 5, 'Paciente', { ...orta, c: 'b' });
    const a = Math.PI / 4;
    s += kilit(S, x + R[2] * Math.cos(a), y + R[2] * Math.sin(a)) + kilit(S, x - R[2] * Math.cos(a), y + R[2] * Math.sin(a));
    if (durum !== 'ret') {
      const u = S.clamp((t - 3) / 1.5, 0, 1);
      const nokta = [x, S.lerp(y - R[1] - 8, y + 18, u)];
      s += S.daire(nokta[0], nokta[1], 6, { renk: 'clin', dolgu: 'clin' });
    }
    return s;
  }

  VIZ.kl41a_ozel = (el) => SEKIL.sahne(el, {
    baslik: 'Qué aporta una prueba y de quién es el resultado',
    vb: [640, 330], vbDar: [360, 470], hareket: true, sure: 6, dongu: false,
    secenek: { id: 'd', ad: 'Vista', liste: [
      { d: 'tarama', ad: 'Cribado: 2000 mujeres' }, { d: 'pozitif', ad: 'Prueba de embarazo: positiva' }, { d: 'ret', ad: 'Prueba de embarazo: rechazo' } ] },
    ciz(S, t, p) {
      const dar = S.dar;
      let s = '';
      if (p.d === 'tarama') {
        const kol = dar ? 50 : 80, ara = dar ? 6.4 : 7, x0 = dar ? 22 : 43, y0 = dar ? 58 : 58;
        const u = S.clamp(t / 4, 0, 1), sinir = u * kol;
        // üst: 10 yıllık zaman çubuğu
        const zx0 = x0, zx1 = x0 + (kol - 1) * ara;
        s += S.cizgi([ [zx0, 30], [zx1, 30] ], { renk: 'line', w: 6 }) + S.cizgi([ [zx0, 30], [S.lerp(zx0, zx1, u), 30] ], { renk: 'basic', w: 6 })
          + S.t(zx0, 20, '0', { c: 'k m' }) + S.t(zx1, 20, `${S.f(u * 10).replace('.', ',')} / 10 años`, { a: 'end', c: 'k b' });
        let noktalar = '';
        const sat = 2000 / kol;
        for (let i = 0; i < 2000; i++) {
          const c = i % kol, r = Math.floor(i / kol), x = x0 + c * ara, y = y0 + r * ara;
          const gecti = c < sinir;
          let renk = 'line', rr = dar ? 2.1 : 2.3;
          if (gecti && i === TARAMA.uzayan) { renk = 'ok'; rr = 4.2; }
          else if (gecti && TARAMA.hatali.includes(i)) { renk = 'crit'; rr = 3.6; }
          noktalar += `<circle cx="${S.f(x)}" cy="${S.f(y)}" r="${rr}" style="fill:${S.renk(renk)}"/>`;
        }
        s += noktalar;
        const ly = y0 + sat * ara + 22;
        const lej = [ ['ok', '1 mujer vivió más tiempo'], ['crit', '10 mujeres con diagnóstico erróneo de cáncer y tratadas'], ['line', 'Sin cambios en 1989 mujeres'] ];
        lej.forEach(([r, ad], k) => {
          const lx = dar ? 30 : 60 + k * 190, yy = dar ? ly + k * 26 : ly;
          s += S.daire(lx, yy - 5, 6, { renk: r, dolgu: r }) + S.t(lx + 13, yy, dar ? ad : ad.replace(' con diagnóstico de cáncer y', ' diagnóstico +'), { c: 'k' });
        });
        return s;
      }
      // gebelik testi: kaset + bilgiye erişim halkaları
      const kx = dar ? 180 : 165, ky = dar ? 110 : 150;
      s += kaset(S, kx, ky, p.d, t);
      const hx = dar ? 180 : 470, hy = dar ? 290 : 150, R = dar ? [34, 70, 104] : [36, 80, 128];
      s += halkalar(S, hx, hy, R, p.d, t);
      if (p.d !== 'ret') {
        const a = dar ? [kx + 30, ky + 20] : [kx + 100, ky], b = dar ? [hx, hy - R[2] + 6] : [hx - R[2] + 6, hy];
        s += S.ok([ a, b ], { renk: 'clin', w: 1.8, kesik: true });
      }
      const sonuc = p.d === 'ret' ? ['Rechazo informado', 'se registra'] : ['Si descubre que está embarazada,', 'puede aplazar la cirugía electiva'];
      const sy = dar ? 438 : 304;
      s += S.t(dar ? S.w / 2 : kx, dar ? sy : ky + 74, dar ? sonuc : sonuc, { ...orta, c: 'b', renk: p.d === 'ret' ? 'ink' : 'clin' });
      return s;
    },
    metin: (p) => ({
      tarama: 'En la revisión que recoge el libro, de 2000 mujeres cribadas con mamografía durante diez años, la vida de una se prolongó y diez recibieron un diagnóstico erróneo de cáncer y fueron tratadas. Las cifras no pertenecen a una prueba preoperatoria; muestran por qué, antes de recomendar una prueba, se habla conjuntamente del beneficio y del tratamiento innecesario. [[K8 C1 s. 278]]',
      pozitif: 'La prueba de embarazo sistemática tiene consecuencias éticas similares a las de la prueba de VIH. No se ha demostrado de forma concluyente que los anestésicos causen pérdida gestacional temprana; aun así, la paciente que descubre que está embarazada puede elegir aplazar la cirugía electiva. En muchos estados de EE. UU., revelar el embarazo de una menor a los padres, incluso insinuarlo, es ilegal. [[K8 C1 s. 279]]',
      ret: 'El enfoque de la ASA consiste en ofrecer la opción a la paciente que podría solicitar la prueba, hablar de los posibles beneficios y daños, y obtener el consentimiento o el rechazo informados. Forzar a la mujer a hacerse la prueba contra su voluntad puede hacerle sentir que se vulnera abiertamente su autonomía. Menos de un tercio de los centros de EE. UU. exige la prueba sistemática. [[K8 C1 s. 279]]'
    })[p.d]
  });

  /* ---------- Hata: kitapta aktarılan oranlar ---------- */
  const YATIS = { kesin: karisik(30, 1000, 4242), olasi: null };
  YATIS.olasi = karisik(50, 1000, 4242).slice(30);
  const EKIP = [
    [84, 'Implicado en una muerte inesperada o una lesión grave'],
    [88, 'Necesitó más tiempo para recuperarse'],
    [19, 'Nunca se recuperó del todo'],
    [12, 'Pensó en cambiar de profesión'],
    [67, 'Capacidad para atender a pacientes comprometida en las primeras 4 horas'],
    [7, 'Obtuvo permiso'],
    [5, 'Recurrió a drogas o alcohol']
  ];
  function cubuklar(S, liste, u, y0, renkler) {
    const dar = S.dar;
    let s = '';
    const lx = dar ? 16 : 300, bx = dar ? 16 : 312, bw = dar ? 286 : 268, adim = dar ? 50 : 34;
    liste.forEach(([v, ad], i) => {
      const y = y0 + i * adim, w = bw * v / 100 * u, renk = renkler[i] || 'clin';
      if (dar) s += S.t(lx, y, ad, { c: 'k' });
      else s += S.t(lx, y + 13, ad, { a: 'end', c: 'k' });
      const by = dar ? y + 8 : y;
      s += S.kutu(bx, by, bw, 18, { renk: 'line', dolgu: 'paper', r: 4, w: 1 })
        + (w > 0.5 ? S.kutu(bx, by, w, 18, { renk, dolgu: renk + '-soft', r: 4, w: 1.6 }) : '')
        + S.t(bx + w + 6, by + 14, `${Math.round(v * u)}%`, { c: 'k b', renk });
    });
    return s;
  }

  VIZ.kl41a_hata = (el) => SEKIL.sahne(el, {
    baslik: 'Frecuencia del error médico y su efecto en el médico',
    vb: [640, 300], vbDar: [360, 400], hareket: true, sure: 3, dongu: false,
    secenek: { id: 'd', ad: 'Datos', liste: [
      { d: 'yatis', ad: '1000 ingresos' }, { d: 'hata', ad: '100 errores' }, { d: 'hekim', ad: 'Actitud al informar' }, { d: 'ekip', ad: 'Encuesta a anestesistas' } ] },
    ciz(S, t, p) {
      const dar = S.dar, u = S.clamp(t / 1.6, 0, 1);
      let s = '';
      if (p.d === 'yatis') {
        const kol = 40, ara = dar ? 8.2 : 10.5, x0 = dar ? 20 : 116, y0 = dar ? 36 : 30, rr = dar ? 3 : 3.8;
        for (let i = 0; i < 1000; i++) {
          const x = x0 + (i % kol) * ara, y = y0 + Math.floor(i / kol) * ara;
          let renk = 'line';
          if (u > i / 1000) {
            if (YATIS.kesin.includes(i)) renk = 'warn';
            else if (YATIS.olasi.includes(i)) renk = 'warn-soft';
          }
          s += `<circle cx="${S.f(x)}" cy="${S.f(y)}" r="${rr}" style="fill:${S.renk(renk)}${renk === 'warn-soft' ? `;stroke:${S.renk('warn')};stroke-width:1` : ''}"/>`;
        }
        const ly = y0 + 25 * ara + 16;
        s += S.daire(dar ? 26 : 130, ly - 5, 6, { renk: 'warn', dolgu: 'warn' }) + S.t(dar ? 38 : 142, ly, '30 ingresos: mínimo 3%', { c: 'k' })
          + S.daire(dar ? 26 : 340, dar ? ly + 21 : ly - 5, 6, { renk: 'warn', dolgu: 'warn-soft' }) + S.t(dar ? 38 : 352, dar ? ly + 26 : ly, '+20: máximo 5%', { c: 'k' });
        return s;
      }
      if (p.d === 'hata' || p.d === 'hekim') {
        const ara = dar ? 13 : 15, rr = dar ? 4.8 : 5.6;
        const izgara = (x0, y0, n, renk, ad1, ad2) => {
          let g = '';
          for (let i = 0; i < 100; i++) {
            const dolu = i < n && u > i / 100;
            g += `<circle cx="${S.f(x0 + (i % 10) * ara)}" cy="${S.f(y0 + Math.floor(i / 10) * ara)}" r="${rr}" style="fill:${S.renk(dolu ? renk : 'line')}"/>`;
          }
          const cx = x0 + 4.5 * ara;
          return g + S.t(cx, y0 + 10 * ara + 14, ad1, { ...orta, c: 'b', renk }) + S.t(cx, y0 + 10 * ara + 33, ad2, { ...orta, c: 'k' });
        };
        if (p.d === 'hekim') {
          return dar
            ? izgara(32, 30, 76, 'warn', '76%', ['admitió un error', 'grave no revelado']) + izgara(200, 30, 22, 'crit', '22%', ['no revelaría', 'un error mortal'])
            : izgara(115, 34, 76, 'warn', '76% de médicos', 'admitió un error grave que no había revelado') + izgara(430, 34, 22, 'crit', '22% de médicos', 'no revelaría un error que causó la muerte');
        }
        s += dar
          ? izgara(32, 30, 40, 'warn', '> 40%', 'parecen evitables') + izgara(200, 30, 15, 'crit', '> 15%', 'causan la muerte')
          : izgara(150, 34, 40, 'warn', '> 40% parecen evitables', 'al menos 40 errores / 100') + izgara(400, 34, 15, 'crit', '> 15% causan la muerte', 'al menos 15 errores / 100');
        if (dar) s += S.t(S.w / 2, 245, ['Porcentajes sobre el total de errores.', 'Ambos grupos pueden solaparse.'], { ...orta, c: 'k m' });
        else s += S.t(S.w / 2, 278, 'Porcentajes sobre el total de errores. Ambos grupos pueden solaparse.', { ...orta, c: 'k m' });
        return s;
      }
      s += cubuklar(S, EKIP, u, dar ? 26 : 22, ['clin', 'clin', 'crit', 'warn', 'crit', 'ok', 'crit']);
      return s;
    },
    metin: (p) => ({
      yatis: 'Se observan errores médicos en el 3–5% de los ingresos hospitalarios. Los puntos oscuros muestran el límite inferior; los claros, lo que se añade hasta el límite superior. En la definición de Wu, el error es una acción equivocada o una omisión que puede tener consecuencias adversas para el paciente aunque no llegue a causar daño. [[K8 C1 s. 280]]',
      hata: 'Más del 40% de los errores parecen evitables y más del 15% causan la muerte. El libro no indica cuánto se solapan estos dos grupos. El informe de 1999 del Instituto de Medicina llamó la atención pública sobre el tema. [[K8 C1 s. 280–281]]',
      hekim: 'En los estudios, el 76% de los médicos admitió un error grave que no había revelado al paciente y el 22% dijo que no revelaría un error que causó la muerte. Entre los motivos figuran la vergüenza, la pérdida de prestigio, las represalias y el temor a causar más daño al paciente. Las normas de la AMA piden compartir los hechos necesarios para comprender el daño. [[K8 C1 s. 281]]',
      ekip: 'En la encuesta a anestesistas, el 84% había estado implicado en al menos una muerte inesperada o una lesión grave, el 88% necesitó más tiempo para recuperarse, el 19% nunca se recuperó del todo y el 12% pensó en cambiar de profesión. El 67% pensó que su capacidad para atender a los pacientes se había visto comprometida en las primeras 4 horas, pero solo al 7% se le concedió permiso; el 5% recurrió a drogas o alcohol. [[K8 C1 s. 281]]'
    })[p.d]
  });
})();
