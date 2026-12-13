/* Fizyoloji Bölüm 3 · Genetik · bileşenler. Diziler ve sayılar şematiktir; bileşen altlarında belirtilir.
   Genetik kod standart tablodur (64 kodon). Kitapta olmayan bilgiler "Atlas notu" diye işaretlidir. */
(function () {
  'use strict';
  const { ticker, esc, REF, RM } = window.VIZ_YARDIM;
  const VIZ = window.VIZ;
  const lerp = (a, b, f) => a + (b - a) * f;
  const ease = (f) => (f <= 0 ? 0 : f >= 1 ? 1 : f * f * (3 - 2 * f));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const fmt = (v, d = 1) => v.toFixed(d).replace('.', ',');

  /* standart genetik kod; kodon DNA harfleriyle (T) verilir */
  const BZ = 'TCAG', KOD1 = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG';
  const cevir = (k) => KOD1[BZ.indexOf(k[0]) * 16 + BZ.indexOf(k[1]) * 4 + BZ.indexOf(k[2])];
  const AA3 = { A: 'Ala', R: 'Arg', N: 'Asn', D: 'Asp', C: 'Cys', Q: 'Gln', E: 'Glu', G: 'Gly', H: 'His', I: 'Ile', L: 'Leu', K: 'Lys', M: 'Met', F: 'Phe', P: 'Pro', S: 'Ser', T: 'Thr', W: 'Trp', Y: 'Tyr', V: 'Val', '*': 'STOP' };
  const AAT = { A: 'alanin', R: 'arjinin', N: 'asparajin', D: 'ácido aspártico', C: 'sistein', Q: 'glutamin', E: 'ácido glutámico', G: 'glisin', H: 'histidin', I: 'isoleucina', L: 'leucina', K: 'lizin', M: 'metionina', F: 'fenilalanin', P: 'prolin', S: 'serin', T: 'treonin', W: 'triptofan', Y: 'tirozin', V: 'valin', '*': 'durdurma' };
  const ES = { A: 'T', T: 'A', G: 'C', C: 'G' };
  const ADI = { A: 'adenina', G: 'guanina', T: 'timina', C: 'citosina', U: 'urasil' };
  const PUR = { A: 1, G: 1 };

  /* ---------- 1. DNA çift sarmalı: tamamlayıcı eşleşme ve RNA farkları ---------- */
  VIZ.f03_dna = (el) => {
    const N = 8, HB = { A: 2, T: 2, G: 3, C: 3 };
    const XL = 58, XR = 282, LP = 130, LY = 94; // pürin + pirimidin = XR − XL
    const Y = (i) => 54 + i * 38;
    const ORNEK = ['GATCCAGT', 'ATGCGTAC', 'CGTAATGC', 'TTGACGCA'];
    const pent = (cx, cy, r) => Array.from({ length: 5 }, (_, k) => { const a = -Math.PI / 2 + (k * 2 * Math.PI) / 5; return (cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1); }).join(' ');
    const sat = (i) => `<g class="f03-sat" data-i="${i}">
        <circle class="f03-fosfat" cx="40" cy="${Y(i) - 19}" r="4.5"/>
        <polygon class="f03-seker" points="${pent(40, Y(i), 9)}"/>
        <text class="f03-oh" x="19" y="${Y(i) + 3.5}" text-anchor="middle">OH</text>
        <rect class="f03-bz-l" y="${Y(i) - 9}" height="18" rx="4"/>
        <text class="f03-harf f03-hl" x="${XL + 13}" y="${Y(i) + 4.5}" text-anchor="middle"></text>
        <g class="f03-sagz">
          <circle class="f03-fosfat" cx="300" cy="${Y(i) + 19}" r="4.5"/>
          <polygon class="f03-seker" points="${pent(300, Y(i), 9)}"/>
          <rect class="f03-yuva" y="${Y(i) - 12}" height="24" rx="6"/>
          <rect class="f03-bz-r" y="${Y(i) - 9}" height="18" rx="4"/>
          <text class="f03-harf f03-hr" y="${Y(i) + 4.5}" text-anchor="middle"></text>
          <g class="f03-hb"></g>
          <rect class="f03-tik" x="146" y="${Y(i) - 18}" width="170" height="36" fill="transparent"><title>Seleccionar este peldaño</title></rect>
        </g>
      </g>`;
    el.innerHTML = `<div class="viz-head"><h3>Empareje las bases de la doble hélice</h3><div class="seg" role="group" aria-label="Molécula"><button type="button" data-m="dna" aria-pressed="true">ADN</button><button type="button" data-m="rna" aria-pressed="false">Si fuera ARN</button></div></div>
      <div class="f03-dna">
        <svg class="f03-dna-svg" viewBox="0 0 340 364" role="img" aria-label="Escalera de ADN aplanada: dos esqueletos de azúcar–fosfato con pares de bases entre ellos">
          <defs><pattern id="f03-tarama" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="3" height="6" class="f03-tarama"/></pattern></defs>
          <text class="f03-uc" x="40" y="24" text-anchor="middle">5′</text><text class="f03-uc f03-sagz" x="300" y="24" text-anchor="middle">3′</text>
          <text class="f03-uc" x="40" y="352" text-anchor="middle">3′</text><text class="f03-uc f03-sagz" x="300" y="352" text-anchor="middle">5′</text>
          <text class="f03-omz-l" x="170" y="20" text-anchor="middle">esqueletos de desoxirribosa–fosfato</text>
          <line class="f03-omurga" x1="40" x2="40" y1="32" y2="334"/><line class="f03-omurga f03-sagz" x1="300" x2="300" y1="32" y2="334"/>
          ${Array.from({ length: N }, (_, i) => sat(i)).join('')}
          <text class="f03-tek" x="226" y="186" text-anchor="middle">sin cadena con la que emparejarse</text>
        </svg>
        <div class="f03-dna-yan">
          <p class="small f03-secili" aria-live="polite"></p>
          <div class="f03-palet" role="group" aria-label="Seleccione la base complementaria">${['A', 'T', 'G', 'C'].map((b) => `<button type="button" class="f03-pb f03-c${b}" data-b="${b}"><b>${b}</b><span>${ADI[b]} · ${PUR[b] ? 'purina' : 'pirimidina'}</span></button>`).join('')}</div>
          <div class="btn-row"><button type="button" class="btn" data-a="oto">Autocompletar</button><button type="button" class="btn ghost" data-a="yeni">Nueva secuencia</button><button type="button" class="btn ghost" data-a="sil">Borrar</button></div>
          <div class="f03-sayac"></div>
          <ul class="f03-lej">
            <li><i class="uzun"></i>pieza larga: purina (A, G)</li>
            <li><i class="kisa"></i>pieza corta: pirimidina (T, C)</li>
            <li><i class="hbi"></i>líneas discontinuas: enlaces de hidrógeno</li>
          </ul>
        </div>
      </div>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="viz-foot">${REF('Dibujo esquemático y aplanado: en realidad las dos cadenas se enrollan una alrededor de la otra formando una hélice. Los emparejamientos siguen la regla del libro [[K1 s. 9–10]]. Nota del Atlas: el par purina–pirimidina mantiene constante la anchura de la hélice (dos purinas serían demasiado anchas; dos pirimidinas, demasiado estrechas); entre A y T hay 2 enlaces de hidrógeno y entre G y C, 3; el hidroxilo adicional del azúcar del ARN está en el carbono 2′.')}</p>`;
    const kutu = el.querySelector('.f03-dna'), satir = [...el.querySelectorAll('.f03-sat')], cap = el.querySelector('.viz-cap');
    const secili = el.querySelector('.f03-secili'), sayac = el.querySelector('.f03-sayac'), pal = [...el.querySelectorAll('.f03-pb')];
    let oi = 0, sol = [...ORNEK[0]], sag = Array(N).fill(null), sel = 0, mod = 'dna', oto = false, acc = 0, sonCap = '';
    const durum = (l, r) => (!r ? 'bos' : ES[l] === r ? 'ok' : PUR[l] && PUR[r] ? 'genis' : !PUR[l] && !PUR[r] ? 'dar' : 'bag');
    const tur = (b) => (PUR[b] ? 'purina' : 'pirimidina');
    const yorum = (i) => {
      const l = sol[i], r = sag[i], d = durum(l, r);
      if (d === 'ok') return `<b>${l}–${r}: emparejamiento correcto.</b> Una ${tur(l)} (${ADI[l]}) y una ${tur(r)} (${ADI[r]}) encajan exactamente y entre ellas se forman enlaces de hidrógeno (Nota del Atlas: este par tiene ${HB[l]} enlaces). [[K1 s. 9]]`;
      if (d === 'genis') return `<b>${l}–${r} no encajan.</b> Dos piezas largas (dos purinas) se solapan. Con la analogía del libro: una pieza de rompecabezas con saliente no encaja junto a otra pieza con saliente. [[K1 s. 9]]`;
      if (d === 'dar') return `<b>${l}–${r} no encajan.</b> Entre dos piezas cortas (dos pirimidinas) queda un hueco; las cadenas no pueden engranar. [[K1 s. 9]]`;
      return `<b>${l}–${r} no se corresponden.</b> La anchura es correcta, pero los puntos de unión para formar enlaces de hidrógeno no coinciden. Los pares complementarios son solo A–T y C–G. [[K1 s. 9]]`;
    };
    const bildir = (c) => { if (c !== sonCap) { cap.innerHTML = REF(c); sonCap = c; } };
    const draw = () => {
      const rna = mod === 'rna';
      kutu.classList.toggle('rna', rna);
      el.querySelector('.f03-omz-l').textContent = rna ? 'esqueleto de ribosa–fosfato' : 'esqueletos de desoxirribosa–fosfato';
      let ok = 0, hb = 0;
      for (let i = 0; i < N; i++) {
        const g = satir[i], l = sol[i], L = rna && l === 'T' ? 'U' : l, Ll = PUR[l] ? LP : LY, r = sag[i], d = durum(l, r), y = Y(i);
        const lr = g.querySelector('.f03-bz-l'), lt = g.querySelector('.f03-hl');
        lr.setAttribute('x', XL); lr.setAttribute('width', d === 'genis' || d === 'dar' || rna ? Ll : Ll - 4); lr.setAttribute('class', 'f03-bz-l f03-f' + L);
        lt.textContent = L;
        const yuva = g.querySelector('.f03-yuva'), rr = g.querySelector('.f03-bz-r'), rt = g.querySelector('.f03-hr'), hbg = g.querySelector('.f03-hb');
        yuva.setAttribute('x', XL + Ll + 2); yuva.setAttribute('width', XR - XL - Ll + 2);
        yuva.setAttribute('class', 'f03-yuva' + (r ? ' dolu' : '') + (i === sel && !rna && !oto ? ' sec' : ''));
        let h = '';
        if (!r) {
          rr.setAttribute('width', 0); rt.setAttribute('x', (XL + Ll + XR) / 2 + 2); rt.setAttribute('class', 'f03-harf f03-hr f03-soru'); rt.textContent = '?';
        } else {
          const Lr = PUR[r] ? LP : LY, x0 = d === 'genis' || d === 'dar' ? XR - Lr : XR - Lr + 4;
          rr.setAttribute('x', x0); rr.setAttribute('width', XR - x0); rr.setAttribute('class', 'f03-bz-r f03-f' + r);
          rt.setAttribute('x', XR - 13); rt.setAttribute('class', 'f03-harf f03-hr'); rt.textContent = r;
          const jx = XL + Ll;
          if (d === 'ok') { ok++; hb += HB[l]; h = (HB[l] === 2 ? [-4, 4] : [-6, 0, 6]).map((o) => `<line class="f03-hbc" x1="${jx - 6}" x2="${jx + 6}" y1="${y + o}" y2="${y + o}"/>`).join(''); }
          else if (d === 'genis') h = `<rect class="f03-cakis" x="${XR - Lr}" y="${y - 9}" width="${jx - (XR - Lr)}" height="18"/>`;
          else if (d === 'dar') h = `<line class="f03-bosluk" x1="${jx + 2}" x2="${XR - Lr - 2}" y1="${y}" y2="${y}"/>`;
          else h = `<path class="f03-carpi" d="M${jx - 5} ${y - 5}L${jx + 5} ${y + 5}M${jx + 5} ${y - 5}L${jx - 5} ${y + 5}"/>`;
        }
        hbg.innerHTML = h;
      }
      pal.forEach((b) => { b.disabled = rna; });
      el.querySelectorAll('[data-a]').forEach((b) => { b.disabled = rna; });
      if (rna) {
        secili.innerHTML = 'Vista de ARN: la cadena complementaria y la paleta están ocultas.';
        sayac.innerHTML = `<span><b>${sol.filter((b) => b === 'T').length}</b> T → U</span><span><b>1</b> cadena</span><span>azúcar: <b>ribosa</b></span>`;
      } else {
        const l = sol[sel];
        secili.innerHTML = `Peldaño seleccionado <b>${sel + 1}</b>: en la cadena izquierda, <b>${l}</b> (${tur(l)}). Elija su pareja:`;
        sayac.innerHTML = `<span><b>${ok}</b>/${N} pares correctos</span><span><b>${hb}</b> enlaces de hidrógeno</span><span><b>${sag.filter((r, i) => r && durum(sol[i], r) !== 'ok').length}</b> no coincidentes</span>`;
      }
    };
    const ilerle = () => { for (let k = 1; k <= N; k++) { const j = (sel + k) % N; if (durum(sol[j], sag[j]) !== 'ok') { sel = j; return; } } };
    const tamamMi = () => sag.every((r, i) => durum(sol[i], r) === 'ok');
    const TAMAM = '<b>Cadena completada.</b> En cada peldaño una purina se ha emparejado con una pirimidina. La secuencia de una cadena determina por completo la de la otra: para que las dos cadenas engranen, todas las secuencias deben corresponderse. [[K1 s. 9]]';
    const RNA = '<b>Si fuera ARN, se verían las tres diferencias que enumera el libro.</b> El azúcar es ribosa y lleva un grupo hidroxilo (OH) que el azúcar del ADN no tiene; en lugar de timina (T) hay uracilo (U); el ARN suele ser monocatenario, sin una pareja antiparalela con la que formar una doble hélice. [[K1 s. 10]]';
    const BAS = '<b>Elija un peldaño y coloque su pareja desde la paleta.</b> La cadena izquierda se lee de arriba abajo en sentido 5′→3′; la cadena complementaria discurre en sentido contrario (3′→5′). La longitud del hueco vacío es una pista: en el hueco largo cabe una purina y en el corto, una pirimidina. [[K1 s. 9–10]]';
    el.addEventListener('click', (e) => {
      if (e.target.closest('.ref')) return;
      const m = e.target.closest('[data-m]');
      if (m) { mod = m.dataset.m; oto = false; el.querySelectorAll('[data-m]').forEach((b) => b.setAttribute('aria-pressed', String(b === m))); bildir(mod === 'rna' ? RNA : tamamMi() ? TAMAM : BAS); draw(); return; }
      if (mod === 'rna') return;
      const t = e.target.closest('.f03-tik');
      if (t) { sel = +t.closest('.f03-sat').dataset.i; oto = false; bildir(sag[sel] ? yorum(sel) : BAS); draw(); return; }
      const p = e.target.closest('.f03-pb');
      if (p) { oto = false; sag[sel] = p.dataset.b; const ok = durum(sol[sel], sag[sel]) === 'ok'; bildir(tamamMi() ? TAMAM : yorum(sel)); if (ok) ilerle(); draw(); return; }
      const a = e.target.closest('[data-a]'); if (!a) return;
      if (a.dataset.a === 'oto') { if (RM) { sag = sol.map((b) => ES[b]); bildir(TAMAM); } else { oto = true; acc = 0.2; } }
      if (a.dataset.a === 'yeni') { oi = (oi + 1) % ORNEK.length; sol = [...ORNEK[oi]]; sag = Array(N).fill(null); sel = 0; oto = false; bildir(BAS); }
      if (a.dataset.a === 'sil') { sag = Array(N).fill(null); sel = 0; oto = false; bildir(BAS); }
      draw();
    });
    bildir(BAS); draw();
    return ticker(el, (dt) => {
      if (!oto) return;
      acc += dt;
      if (acc < 0.32) return;
      acc = 0;
      const j = sag.findIndex((r, i) => durum(sol[i], r) !== 'ok');
      if (j < 0) { oto = false; bildir(TAMAM); draw(); return; }
      sel = j; sag[j] = ES[sol[j]]; bildir(yorum(j)); draw();
    });
  };

  /* ---------- 2. Genden proteine: transkripsiyon, çekirdekten çıkış, translasyon ---------- */
  VIZ.f03_sentez = (el) => {
    const KOD = ['ATG', 'GCA', 'TTT', 'CAG', 'AAA', 'TAA'];
    const kod = KOD.join(''), kalip = [...kod].map((b) => ES[b]).join(''), mrna = kod.replace(/T/g, 'U');
    const RES = { A: 'U', U: 'A', G: 'C', C: 'G' };
    const anti = KOD.slice(0, 5).map((k) => [...k.replace(/T/g, 'U')].map((b) => RES[b]).join(''));
    const aa = KOD.map(cevir);
    const X = (j) => 34 + j * 16 + Math.floor(j / 3) * 4, CX = (k) => X(3 * k + 1);
    const FAZ = [['Gen', 0, 2.5], ['Transcripción', 2.5, 8.5], ['Salida', 8.5, 11], ['Traducción', 11, 21], ['Proteína', 21, 24.5]];
    const END = 24.5, YC = 44, YK = 70, YM = 96, YMS = 290, YB = 222;
    const harf = (s, cls) => [...s].map((b, j) => `<text class="f03-sh f03-t${b} ${cls}" x="${X(j)}" text-anchor="middle">${b}</text>`).join('');
    el.innerHTML = `<div class="viz-head"><div class="seg f03-adim" role="group" aria-label="Paso">${FAZ.map((f, i) => `<button type="button" data-f="${i}" aria-pressed="false">${i + 1} · ${f[0]}</button>`).join('')}</div><button type="button" class="btn play">Pausar</button></div>
      <svg class="f03-snt" viewBox="0 0 360 334" role="img" aria-label="Un gen corto: se copia a ARNm en el núcleo, el ARNm va al ribosoma, los ARNt aportan los aminoácidos y se forma la cadena">
        <rect class="f03-cek" x="4" y="4" width="352" height="134" rx="18"/>
        <rect class="f03-por" x="166" y="134" width="28" height="8"/>
        <text class="f03-bolge" x="18" y="22">Núcleo</text>
        <text class="f03-bolge" x="18" y="160">Citoplasma · ribosoma</text>
        <text class="f03-por-l" x="180" y="128" text-anchor="middle">poro</text>
        <rect class="f03-imlec" y="0" width="16" height="22" rx="4"/>
        <g class="f03-dzk">${harf(kod, 'k')}</g>
        <g class="f03-dzt">${harf(kalip, 't')}</g>
        <text class="f03-uc2 f03-u1" x="14" text-anchor="middle">5′</text><text class="f03-uc2 f03-u1" x="347" text-anchor="middle">3′</text>
        <text class="f03-uc2 f03-u2" x="14" text-anchor="middle">3′</text><text class="f03-uc2 f03-u2" x="347" text-anchor="middle">5′</text>
        <g class="f03-ribo"><ellipse class="f03-rb-b" cx="0" cy="${YMS - 34}" rx="44" ry="24"/><ellipse class="f03-rb-k" cx="0" cy="${YMS + 12}" rx="40" ry="13"/></g>
        <g class="f03-bag">${[1, 2, 3, 4].map(() => '<line class="f03-pep"/>').join('')}</g>
        <g class="f03-trna">${anti.map((an, k) => `<g class="f03-tr" data-k="${k}"><line class="f03-tr-sap" x1="0" x2="0" y1="${YB + 12}" y2="${YMS - 46}"/><rect class="f03-tr-g" x="-25" y="${YMS - 46}" width="50" height="32" rx="9"/>${[...an].map((b, j) => `<text class="f03-sh f03-t${b}" x="${(j - 1) * 16}" y="${YMS - 20}" text-anchor="middle">${b}</text>`).join('')}</g>`).join('')}</g>
        <g class="f03-aa">${aa.slice(0, 5).map((a, k) => `<g class="f03-bd" data-k="${k}"><circle r="15"/><text y="4" text-anchor="middle">${AA3[a]}</text></g>`).join('')}</g>
        <g class="f03-dzm">${harf(mrna, 'm')}</g>
        <text class="f03-uc2 f03-u3" x="14" text-anchor="middle">5′</text><text class="f03-uc2 f03-u3" x="347" text-anchor="middle">3′</text>
        <text class="f03-dur" x="${CX(5)}" y="${YMS - 26}" text-anchor="middle">STOP</text>
        <text class="f03-prot" x="180" y="178" text-anchor="middle">Met–Ala–Phe–Gln–Lys</text>
      </svg>
      <ul class="f03-lej f03-snt-lej"><li><i class="s1"></i>superior: cadena codificante</li><li><i class="s2"></i>inferior: cadena molde</li><li><i class="s3"></i>ARNm (U en lugar de T)</li></ul>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="viz-foot">${REF('Gen esquemático; los aminoácidos siguen el código genético estándar. Los anticodones se escriben alineados con el codón (3′→5′), como en el ejemplo GCA–CGU del libro [[K1 s. 10]]. Nota del Atlas: el ARNm es complementario de la cadena molde; AUG es el codón de inicio y codifica metionina; UAA, UAG y UGA son codones de parada, a los que normalmente no se une ningún ARNt: los factores de liberación sueltan la cadena. Las proteínas reales suelen tener cientos de aminoácidos.')}</p>`;
    const $ = (s) => el.querySelector(s), $$ = (s) => [...el.querySelectorAll(s)];
    const tk = $$('.f03-dzk text'), tt = $$('.f03-dzt text'), tm = $$('.f03-dzm text'), tr = $$('.f03-tr'), bd = $$('.f03-bd'), pep = $$('.f03-pep');
    const imlec = $('.f03-imlec'), ribo = $('.f03-ribo'), dur = $('.f03-dur'), prot = $('.f03-prot'), cap = $('.viz-cap'), play = $('.play');
    const adim = $$('[data-f]');
    let T = RM ? END : 0, run = !RM, sonCap = '';
    const setY = (arr, y) => arr.forEach((t) => t.setAttribute('y', y));
    const yaz = (cls, y) => $$(cls).forEach((t) => t.setAttribute('y', y));
    const draw = () => {
      const faz = Math.max(0, FAZ.findIndex((f) => T < f[2]) < 0 ? 4 : FAZ.findIndex((f) => T < f[2]));
      adim.forEach((b, i) => b.setAttribute('aria-pressed', String(i === faz)));
      // DNA zincirleri: transkripsiyonda açılır, mRNA çıkınca kapanır
      const ac = T < 2.5 ? 0 : T < 3.1 ? ease((T - 2.5) / 0.6) : T < 8.6 ? 1 : T < 9.8 ? 1 - ease((T - 8.6) / 1.2) : 0;
      const yc = YC - 8 * ac;
      setY(tk, yc); setY(tt, YK); yaz('.f03-u1', yc); yaz('.f03-u2', YK);
      // mRNA harfleri
      const ym = T < 8.6 ? YM : T < 11 ? lerp(YM, YMS, ease((T - 8.6) / 2.4)) : YMS;
      const yaziliyor = T >= 2.5 && T < 8.5, n = clamp(Math.floor((T - 2.6) / (5.8 / 18)) + 1, 0, 18);
      tm.forEach((t, j) => { t.setAttribute('y', ym); t.setAttribute('opacity', T < 2.5 ? 0 : j < n ? 1 : 0); });
      yaz('.f03-u3', ym); $$('.f03-u3').forEach((t) => t.setAttribute('opacity', T >= 2.6 ? 1 : 0));
      imlec.setAttribute('opacity', yaziliyor && n < 18 ? 1 : 0);
      if (yaziliyor) { imlec.setAttribute('x', X(Math.min(17, n)) - 8); imlec.setAttribute('y', YK - 16); imlec.setAttribute('height', YM - YK + 22); }
      $('.f03-cek').classList.toggle('on', T < 11);
      // translasyon
      const u = T - 11, k = clamp(Math.floor(u / 2), 0, 4), f = u - k * 2;
      let rx = CX(0), ro = 0;
      if (T >= 10.4) ro = ease((T - 10.4) / 0.6);
      const orta = (j) => (j <= 0 ? CX(0) : (CX(j - 1) + CX(j)) / 2); // ribozom önceki ve okunan kodonu kapsar
      if (T >= 11 && T < 21) rx = f < 1.7 ? orta(k) : lerp(orta(k), orta(k + 1), ease((f - 1.7) / 0.3));
      if (T >= 21) rx = orta(5);
      ribo.setAttribute('transform', `translate(${rx},0)`); ribo.setAttribute('opacity', ro);
      tr.forEach((g, m) => {
        let yo = 0, op = 0;
        const t0 = 11 + m * 2, v = T - t0;
        if (v >= 0 && v < 2) { yo = -84 * (1 - ease(v / 0.8)); op = ease(v / 0.5); }
        else if (v >= 2 && v < 3.4) { const w = v - 2; yo = w < 1.3 ? 0 : -70 * ease((w - 1.3) / 0.7); op = w < 1.3 ? 1 : 1 - ease((w - 1.3) / 0.5); }
        if (m === 4 && T >= 21) { const w = T - 21; yo = -70 * ease(w / 0.8); op = 1 - ease(w / 0.6); }
        g.setAttribute('transform', `translate(${CX(m)},${yo})`); g.setAttribute('opacity', op);
        g.classList.toggle('on', v >= 0.8 && v < 2);
        const lift = T >= 22 ? -22 * ease((T - 22) / 1.2) : 0;
        const b = bd[m];
        b.setAttribute('transform', `translate(${CX(m)},${YB + (v < 0.8 ? yo : 0) + lift})`);
        b.setAttribute('opacity', v < 0 ? 0 : v < 0.8 ? op : 1);
        if (m > 0) {
          const L = pep[m - 1], vis = T >= t0 + 1.3;
          L.setAttribute('x1', CX(m - 1) + 15); L.setAttribute('x2', CX(m) - 15); L.setAttribute('y1', YB + lift); L.setAttribute('y2', YB + lift);
          L.setAttribute('opacity', vis ? 1 : 0);
        }
      });
      tm.forEach((t, j) => t.classList.toggle('oku', T >= 11 && T < 21 && Math.floor(j / 3) === k && f >= 0.6));
      dur.setAttribute('opacity', T >= 21 ? 1 : 0);
      prot.setAttribute('opacity', T >= 22.8 ? ease((T - 22.8) / 0.8) : 0);
      // açıklama
      let c;
      if (faz === 0) c = '<b>1 · Gen.</b> La secuencia de aminoácidos de una proteína está escrita en el ADN del núcleo. La maquinaria que fabrica la proteína está en el citoplasma y el código no puede salir del núcleo. [[K1 s. 9–10]]';
      else if (faz === 1) c = '<b>2 · Transcripción.</b> Este segmento del ADN se copia en el núcleo como ARNm; en el ARN se usa uracilo (U) en lugar de timina. [[K1 s. 10]] (Nota del Atlas: el ARNm es complementario de la cadena molde; por eso su secuencia es igual a la de la cadena codificante, solo que con U en lugar de T.)';
      else if (faz === 2) c = '<b>3 · Salida del núcleo.</b> El ARNm sale del núcleo y va a los ribosomas del citoplasma; el libro lo explica a través de los ribosomas del RE rugoso. [[K1 s. 10]] (Nota del Atlas: las proteínas que permanecerán en el citosol se fabrican en ribosomas libres.)';
      else if (faz === 3) {
        const kd = mrna.slice(k * 3, k * 3 + 3), ek = ['(Nota del Atlas: AUG es el codón de inicio y codifica metionina.)', 'Este es el ejemplo del libro: GCA codifica alanina y su anticodón es CGU.', 'UUU (TTT en el ADN) codifica fenilalanina; la fenilalanina es el aminoácido que falta en la mutación ΔF508 de la fibrosis quística. [[K1 s. 11]]', 'CAG codifica glutamina; es el codón que se repite en la enfermedad de Huntington. [[K1 s. 11]]', ''][k];
        c = `<b>4 · Codón ${k + 1}: ${kd} → ${AA3[aa[k]]}.</b> El ARNt con anticodón ${anti[k]} encaja en el codón como la pieza complementaria de un puzle y aporta ${AAT[aa[k]]}. El ARNr coloca el ARNt en la posición correcta a lo largo del ARNm y los aminoácidos se unen entre sí. [[K1 s. 10]] ${ek}`;
      } else c = '<b>5 · Parada y liberación.</b> No existe ningún aminoácido que corresponda al codón UAA (Nota del Atlas: codón de parada). La cadena se completa y se libera del ribosoma. [[K1 s. 10]]';
      if (c !== sonCap) { cap.innerHTML = REF(c); sonCap = c; }
      play.textContent = run ? 'Pausar' : T >= END ? 'Reiniciar' : 'Reproducir';
    };
    el.addEventListener('click', (e) => {
      if (e.target.closest('.ref')) return;
      const b = e.target.closest('[data-f]');
      if (b) { const F = FAZ[+b.dataset.f]; T = RM ? F[2] - 0.01 : F[1] + 0.001; run = !RM; draw(); return; }
      if (e.target.closest('.play')) { if (T >= END) { T = 0; run = !RM; if (RM) T = END; } else run = !run; draw(); }
    });
    draw();
    return ticker(el, (dt) => { if (!run) return; T = Math.min(END, T + dt); if (T >= END) run = false; draw(); });
  };

  /* ---------- 3. Mutasyon atölyesi: nokta, delesyon, insersiyon, çerçeve kayması ---------- */
  VIZ.f03_mutasyon = (el) => {
    const NORMAL = 'ATGGAGTTTCAGAAAGCAACTGAGGTAACCTAA';
    const yeni = () => [...NORMAL].map((b) => ({ b, o: b, ins: false, del: false }));
    const MOD = [['nokta', 'Cambiar base'], ['del', 'Eliminar'], ['ins', 'Insertar antes']];
    const HAZIR = [['normal', 'Secuencia normal'], ['orak', 'GAG → GTG'], ['del1', 'Eliminar 1 nucleótido'], ['ins1', 'Insertar 1 nucleótido'], ['del3', 'Eliminar un codón'], ['cag', 'Repetición CAG']];
    el.innerHTML = `<div class="viz-head"><h3>Taller de mutaciones</h3><div class="seg" role="group" aria-label="Al pulsar una base">${MOD.map(([k, a], i) => `<button type="button" data-m="${k}" aria-pressed="${i === 0}">${a}</button>`).join('')}</div></div>
      <div class="f03-hazir"><span class="small muted">Ejemplos preparados:</span>${HAZIR.map(([k, a]) => `<button type="button" class="btn ghost" data-h="${k}">${a}</button>`).join('')}</div>
      <div class="f03-msat"><span class="f03-etk">Normal</span><div class="f03-kodonlar" data-r="n"></div></div>
      <div class="f03-msat"><span class="f03-etk">Mutante <small>pulse una base</small></span><div class="f03-kodonlar" data-r="m"></div></div>
      <div class="f03-sonuc"></div>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="viz-foot">${REF('Secuencia esquemática (cadena codificante del ADN; en el ARNm se lee U en lugar de T); no es un gen real. Los aminoácidos siguen el código genético estándar; la lectura empieza en ATG y termina en el primer codón de parada (STOP). Los tipos de mutación proceden del libro [[K1 s. 11]]. Nota del Atlas: el cambio silencioso, la parada prematura y la pérdida del codón de parada también son posibles consecuencias de un cambio de una sola base.')}</p>`;
    const rn = el.querySelector('[data-r="n"]'), rm = el.querySelector('[data-r="m"]'), sonuc = el.querySelector('.f03-sonuc'), cap = el.querySelector('.viz-cap');
    let dz = yeni(), mod = 'nokta', hazir = 'normal';
    const oku = (arr) => { // kodon gruplarına ayır ve çevir
      const g = []; let cur = [], n = 0, bitti = false;
      arr.forEach((x, idx) => { cur.push({ ...x, idx }); if (!x.del) { n++; if (n % 3 === 0) { g.push(cur); cur = []; } } });
      if (cur.length) g.push(cur);
      const prot = [];
      g.forEach((gr) => {
        const s = gr.filter((x) => !x.del).map((x) => x.b).join('');
        gr.aa = null; gr.disari = bitti;
        if (!bitti && s.length === 3) { gr.aa = cevir(s); prot.push(gr.aa); if (gr.aa === '*') bitti = true; }
        else if (!bitti) gr.eksik = true;
      });
      return { g, prot, dur: bitti };
    };
    const NOR = oku(yeni());
    const kutu = (gr, tik, deg) => `<span class="f03-kd${gr.disari ? ' disari' : ''}${gr.eksik ? ' eksik' : ''}${deg ? ' deg' : ''}${gr.aa === '*' ? ' dur' : ''}"><span class="f03-bzl">${gr.map((x) => (tik ? `<button type="button" class="f03-mb f03-t${x.b}${x.del ? ' sil' : ''}${x.ins ? ' ekl' : ''}${!x.del && !x.ins && x.b !== x.o ? ' deg' : ''}" data-x="${x.idx}" aria-label="${x.del ? 'eliminado ' + x.b + ', restaurar' : (x.idx + 1) + '. baz ' + x.b}">${x.b}</button>` : `<span class="f03-t${x.b}">${x.b}</span>`)).join('')}</span><span class="f03-aa">${gr.aa ? AA3[gr.aa] : gr.disari ? '' : '…'}</span></span>`;
    const ciz = () => {
      const M = oku(dz), N = NOR.prot, P = M.prot;
      let p = 0; while (p < N.length && p < P.length && N[p] === P[p]) p++;
      let s = 0; while (s < N.length - p && s < P.length - p && N[N.length - 1 - s] === P[P.length - 1 - s]) s++;
      const degBas = p, degSon = P.length - s; // mutantta değişen amino asitler [degBas, degSon)
      rn.innerHTML = NOR.g.map((gr) => kutu(gr, false, false)).join('');
      let ai = 0;
      rm.innerHTML = M.g.map((gr) => { let d = false; if (gr.aa) { d = ai >= degBas && ai < degSon; ai++; } return kutu(gr, true, d); }).join('');
      const fark = dz.filter((x) => !x.del).length - NORMAL.length, ayni = P.join('') === N.join('');
      const uzN = N.length - 1, uzM = M.dur ? P.length - 1 : P.length;
      const cerceve = fark % 3 === 0;
      const erken = M.dur && P.length < N.length && !ayni, kayip = !M.dur;
      const degSay = Math.max(0, degSon - degBas);
      sonuc.innerHTML = `<span class="${cerceve ? 'ok' : 'kotu'}">Marco de lectura: <b>${cerceve ? 'conservado' : 'desplazado'}</b></span><span>Proteína: <b>${uzN}</b> → <b>${uzM}</b> aminoácidos${kayip ? ' (sin STOP)' : ''}</span><span class="${degSay ? 'kotu' : 'ok'}">Región alterada: <b>${degSay}</b> aminoácidos</span>`;
      let c;
      const v = P[degBas], o = N[degBas];
      if (hazir === 'normal' && ayni) c = '<b>Secuencia normal.</b> La lectura empieza en ATG, avanza en grupos de tres y termina en un codón de parada; hasta el codón de parada, cada codón corresponde a un aminoácido. Cree una mutación pulsando una base o elija uno de los ejemplos preparados. [[K1 s. 10–11]]';
      else if (hazir === 'orak') c = '<b>Mutación puntual: GAG → GTG.</b> Se ha copiado mal una sola base y la valina sustituye al ácido glutámico. Este es el cambio del sexto aminoácido de la cadena β de la hemoglobina en la drepanocitosis: un aminoácido apolar ocupa el lugar de uno polar. El marco se conserva y solo cambia un aminoácido. [[K1 s. 11]]';
      else if (hazir === 'del3') c = '<b>Deleción que conserva el marco.</b> Se han eliminado tres nucleótidos, es decir, un codón entero que codifica fenilalanina: a la proteína le falta un aminoácido y el resto queda igual. En la mutación ΔF508 de la fibrosis quística también falta la fenilalanina de la posición 508. [[K1 s. 11]]';
      else if (hazir === 'cag') c = '<b>Repetición de trinucleótidos.</b> Se ha añadido el codón de glutamina CAG varias veces seguidas: el marco se conserva, pero entran glutaminas adicionales en la proteína. En la enfermedad de Huntington el número de repeticiones en el gen del cromosoma 4 es elevado y tiende a aumentar de una generación a otra. [[K1 s. 11]]';
      else if (dz.filter((x) => !x.del).slice(0, 3).map((x) => x.b).join('') !== 'ATG') c = '<b>La secuencia ya no empieza en ATG.</b> Nota del Atlas: el ribosoma inicia la traducción en el primer AUG del ARNm. Si se altera el codón de inicio, o no se fabrica la proteína o se forma otra distinta a partir de un AUG posterior; si el ATG sigue en su sitio y se han añadido bases delante, la proteína por lo general no cambia. Este modelo esquemático inicia siempre la lectura desde la primera base; por eso las cifras de arriba no reflejan la realidad.';
      else if (ayni) c = '<b>La proteína no ha cambiado.</b> El nuevo codón codifica el mismo aminoácido o el cambio está después del codón de parada (Nota del Atlas: el código genético es degenerado; muchos aminoácidos tienen más de un codón).';
      else if (!cerceve) c = `<b>Desplazamiento del marco de lectura.</b> El número de nucleótidos añadidos o eliminados no es múltiplo de tres: todos los tripletes siguientes se leen de otro modo${erken ? ' y enseguida se encuentra un codón de parada; se forma una proteína corta y claramente alterada' : kayip ? '; también se pierde el codón de parada' : ''}. Por eso la deleción y la inserción pueden ser mucho más graves que las mutaciones puntuales. [[K1 s. 11]]`;
      else if (M.dur && P.length < N.length + fark / 3) c = '<b>Codón de parada prematuro.</b> El cambio ha creado un codón de parada; la síntesis se detiene en ese punto y la proteína queda truncada (Nota del Atlas).';
      else if (kayip) c = '<b>Pérdida del codón de parada.</b> La lectura no se detiene donde debería; en realidad continúa hasta un codón de parada posterior y la proteína se alarga (Nota del Atlas; como la secuencia esquemática termina aquí, la lectura también se interrumpe aquí).';
      else if (fark === 0 && degSay === 1) c = `<b>Cambió un solo aminoácido: ${AA3[o]} → ${AA3[v]}.</b> Es una mutación puntual; el marco de lectura se conserva y solo cambia el aminoácido de ese codón (${AAT[v]} en lugar de ${AAT[o]}). [[K1 s. 11]]`;
      else if (fark < 0) c = `<b>Deleción que conserva el marco.</b> El número de nucleótidos eliminados es múltiplo de tres: el marco se conserva y la proteína se acorta en ${-fark / 3} aminoácidos${degSay > 0 ? ' y puede haber cambios de aminoácidos en la región de la deleción' : ''}. [[K1 s. 11]]`;
      else if (fark > 0) c = `<b>Inserción que conserva el marco.</b> El número de nucleótidos añadidos es múltiplo de tres: el marco se conserva y se añaden ${fark / 3} aminoácidos a la proteína. [[K1 s. 11]]`;
      else c = `<b>Varios cambios.</b> El marco de lectura se conserva; hay un aminoácido distinto en ${degSay} posiciones. [[K1 s. 11]]`;
      cap.innerHTML = REF(c);
    };
    const uygula = (h) => {
      dz = yeni(); hazir = h;
      if (h === 'orak') { dz[4].b = 'T'; }
      if (h === 'del1') { dz[7].del = true; }
      if (h === 'ins1') { dz.splice(7, 0, { b: 'A', o: '', ins: true, del: false }); }
      if (h === 'del3') { [6, 7, 8].forEach((i) => { dz[i].del = true; }); }
      if (h === 'cag') { const ek = []; for (let r = 0; r < 4; r++) for (const b of 'CAG') ek.push({ b, o: '', ins: true, del: false }); dz.splice(12, 0, ...ek); }
    };
    el.addEventListener('click', (e) => {
      if (e.target.closest('.ref')) return;
      const m = e.target.closest('[data-m]');
      if (m) { mod = m.dataset.m; el.querySelectorAll('[data-m]').forEach((b) => b.setAttribute('aria-pressed', String(b === m))); return; }
      const h = e.target.closest('[data-h]');
      if (h) { uygula(h.dataset.h); ciz(); return; }
      const b = e.target.closest('.f03-mb'); if (!b) return;
      const i = +b.dataset.x, x = dz[i];
      hazir = 'el';
      if (x.del) x.del = false;
      else if (mod === 'nokta') { const S = 'ACGT'; x.b = S[(S.indexOf(x.b) + 1) % 4]; }
      else if (mod === 'del') { if (x.ins) dz.splice(i, 1); else if (dz.filter((y) => !y.del).length > 6) x.del = true; }
      else if (mod === 'ins' && dz.filter((y) => !y.del).length < 60) dz.splice(i, 0, { b: 'A', o: '', ins: true, del: false });
      ciz();
    });
    ciz();
    return () => {};
  };

  /* ---------- 4. Huntington: kuşaktan kuşağa CAG tekrarı (antisipasyon) ---------- */
  VIZ.f03_tekrar = (el) => {
    const AILE = [37, 41, 46, 54], RK = ['I', 'II', 'III', 'IV'], LO = 10, HI = 70;
    const bolge = (n) => (n <= 26 ? ['normal', 'ok'] : n <= 35 ? ['ara', 'ara'] : n <= 39 ? ['penetrancia incompleta', 'warn'] : ['penetrancia completa', 'crit']);
    const pc = (v) => (((v - LO) / (HI - LO)) * 100).toFixed(2) + '%';
    el.innerHTML = `<div class="viz-head"><h3>Repetición CAG de generación en generación</h3><div class="btn-row"><button type="button" class="btn play" data-a="ileri">Siguiente generación</button><button type="button" class="btn ghost" data-a="bas">Reiniciar</button></div></div>
      <div class="f03-kusak">${AILE.map((n, i) => `<button type="button" class="f03-ks" data-i="${i}"><span class="r">Generación ${RK[i]}</span><b>${n}</b><span class="z">${bolge(n)[0]}</span></button>`).join('')}</div>
      <div class="f03-olcek" aria-hidden="true">
        <div class="f03-bant"><i class="ok" style="left:0;width:${pc(26.5)}"></i><i class="ara" style="left:${pc(26.5)};width:calc(${pc(35.5)} - ${pc(26.5)})"></i><i class="warn" style="left:${pc(35.5)};width:calc(${pc(39.5)} - ${pc(35.5)})"></i><i class="crit" style="left:${pc(39.5)};right:0"></i></div>
        <i class="f03-imc"></i>
        <div class="f03-tik-l">${[[10, '10'], [26.5, '26'], [35.5, '35'], [39.5, '39'], [70, '70']].map(([v, t]) => `<span style="left:${pc(v)}">${t}</span>`).join('')}</div>
      </div>
      <div class="f03-cag-say"><b class="n"></b> repeticiones CAG (cada cuadrado es un codón de glutamina)</div>
      <div class="f03-cag" role="img" aria-label="Repeticiones CAG"></div>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="viz-foot">${REF('La familia de ejemplo y los números de repeticiones son esquemáticos; los cuadrados se colorean según los intervalos de umbral. La anticipación procede del libro [[K1 s. 11]]. Nota del Atlas: los umbrales son valores establecidos (≤26 normal, 27–35 intermedio, 36–39 penetrancia incompleta, ≥40 penetrancia completa); la repetición no tiene por qué alargarse en cada transmisión y la tendencia al alargamiento es más marcada en la transmisión paterna.')}</p>`;
    const ks = [...el.querySelectorAll('.f03-ks')], cag = el.querySelector('.f03-cag'), say = el.querySelector('.f03-cag-say .n'), imc = el.querySelector('.f03-imc'), cap = el.querySelector('.viz-cap'), ileri = el.querySelector('[data-a="ileri"]');
    cag.innerHTML = Array.from({ length: HI }, (_, i) => `<i class="${bolge(i + 1)[1]}"></i>`).join('');
    const kare = [...cag.children];
    const CAP = [
      '<b>Generación I: 37 repeticiones.</b> En el gen de Huntington el codón de glutamina CAG se repite muchas veces seguidas. En este nivel la enfermedad puede no aparecer nunca o iniciarse tarde (Nota del Atlas: intervalo de penetrancia incompleta, 36–39). [[K1 s. 11]]',
      '<b>Generación II: 41 repeticiones.</b> La región repetida es inestable; al transmitirse al hijo se ha alargado. Con 40 o más se espera la enfermedad (Nota del Atlas). [[K1 s. 11]]',
      '<b>Generación III: 46 repeticiones.</b> En esta familia el número de repeticiones sigue aumentando de generación en generación; la enfermedad puede comenzar a una edad más temprana o con mayor gravedad. [[K1 s. 11]]',
      '<b>Generación IV: 54 repeticiones.</b> Este cuadro se denomina anticipación: la misma enfermedad aparece cada vez más pronto o con mayor gravedad en las generaciones sucesivas de la familia. [[K1 s. 11]]',
    ];
    let k = RM ? 3 : 0, goster = AILE[k], son = '';
    const draw = () => {
      const n = Math.round(goster);
      ks.forEach((b, i) => { b.classList.toggle('on', i === k); b.classList.toggle('gec', i < k); b.dataset.z = bolge(AILE[i])[1]; });
      kare.forEach((q, i) => q.classList.toggle('var', i < n));
      say.textContent = n;
      imc.style.left = pc(clamp(n, LO, HI));
      if (CAP[k] !== son) { cap.innerHTML = REF(CAP[k]); son = CAP[k]; }
      ileri.disabled = k >= 3;
    };
    el.addEventListener('click', (e) => {
      if (e.target.closest('.ref')) return;
      const b = e.target.closest('.f03-ks'); if (b) { k = +b.dataset.i; if (RM) goster = AILE[k]; draw(); return; }
      const a = e.target.closest('[data-a]'); if (!a) return;
      if (a.dataset.a === 'bas') { k = 0; goster = RM ? AILE[0] : 0; }
      else if (k < 3) k++;
      if (RM) goster = AILE[k];
      draw();
    });
    draw();
    return ticker(el, (dt) => { const h = AILE[k]; if (Math.abs(goster - h) < 0.01) return; goster = goster < h ? Math.min(h, goster + dt * 26) : Math.max(h, goster - dt * 60); draw(); });
  };

  /* ---------- 5. Mayoz: çiftlerin rastgele ayrılması ve 2ⁿ gamet ---------- */
  VIZ.f03_gamet = (el) => {
    const MB = [249, 242, 198, 190, 181, 171, 159, 145, 138, 134, 135, 133, 114, 107, 102, 90, 83, 80, 59, 64, 47, 51];
    const H = (mb) => 12 + mb * 0.22, HX = H(156), HY = H(57);
    const cx = (i) => 18 + i * 14.4, YD = 100, YG = 236;
    const UST = '⁰¹²³⁴⁵⁶⁷⁸⁹', ust = (n) => String(n).split('').map((d) => UST[d]).join('');
    let cins = 'k', sec = Array(23).fill(0), T = 9, n = 3;
    const boy = (i, c) => (i < 22 ? H(MB[i]) : c === 1 && cins === 'e' ? HY : HX);
    el.innerHTML = `<div class="viz-head"><div class="seg" role="group" aria-label="Persona que produce el gameto"><button type="button" data-c="k" aria-pressed="true">Mujer (XX)</button><button type="button" data-c="e" aria-pressed="false">Varón (XY)</button></div><button type="button" class="btn play" data-a="gamet">Generar gameto</button></div>
      <svg class="f03-gmt" viewBox="0 0 360 252" role="img" aria-label="23 pares de cromosomas y un gameto que toma uno al azar de cada par">
        <text class="f03-bolge" x="10" y="16">Célula diploide · 46 cromosomas (23 pares)</text>
        <g class="f03-dip">${Array.from({ length: 23 }, (_, i) => `<rect class="f03-kr a" x="${cx(i) - 5.6}" width="5" rx="2.5"/><rect class="f03-kr b" x="${cx(i) + 0.6}" width="5" rx="2.5"/>`).join('')}</g>
        ${[0, 4, 9, 14, 19].map((i) => `<text class="f03-kno" x="${cx(i)}" y="${YD + 12}" text-anchor="middle">${i + 1}</text>`).join('')}
        <text class="f03-kno f03-cno" x="${cx(22)}" y="${YD + 12}" text-anchor="middle">XX</text>
        <text class="f03-mayoz" x="180" y="${YD + 34}" text-anchor="middle">↓ meiosis: uno al azar de cada par ↓</text>
        <text class="f03-bolge" x="10" y="${YD + 58}">Gameto (haploide) · 23 cromosomas</text>
        <g class="f03-gam">${Array.from({ length: 23 }, () => '<rect class="f03-kr" width="5" rx="2.5"/>').join('')}</g>
      </svg>
      <ul class="f03-lej"><li><i class="ka"></i>cromosoma procedente de la madre de la persona</li><li><i class="kb"></i>cromosoma procedente de su padre</li></ul>
      <div class="f03-gm-oku" aria-live="polite"></div>
      <div class="f03-sayim">
        <div class="f03-say-b"><span class="small muted">¿Cuántos gametos distintos? Seleccione el número de pares:</span><div class="seg" role="group" aria-label="Número de pares">${[1, 2, 3, 4, 23].map((v) => `<button type="button" data-n="${v}" aria-pressed="${v === n}">${v === 23 ? '23 pares' : v}</button>`).join('')}</div></div>
        <div class="f03-kombi"></div>
        <p class="f03-kombi-t"></p>
      </div>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="viz-foot">${REF('Dibujo esquemático; las longitudes de los cromosomas guardan aproximadamente sus proporciones reales. La selección al azar de un cromosoma de cada par y las cifras 2²³ y 2⁴⁶ proceden del libro [[K1 s. 11]]. Nota del Atlas: todos los gametos de la mujer portan X; la mitad de los del varón portan X y la otra mitad Y; el entrecruzamiento (crossing-over) de la meiosis aumenta aún más la diversidad y no se muestra aquí.')}</p>`;
    const dip = [...el.querySelectorAll('.f03-dip rect')], gam = [...el.querySelectorAll('.f03-gam rect')];
    const oku = el.querySelector('.f03-gm-oku'), kombi = el.querySelector('.f03-kombi'), kt = el.querySelector('.f03-kombi-t'), cap = el.querySelector('.viz-cap'), cno = el.querySelector('.f03-cno');
    const sabit = () => {
      dip.forEach((r, j) => { const i = j >> 1, c = j & 1, h = boy(i, c); r.setAttribute('y', YD - h); r.setAttribute('height', h); });
      cno.textContent = cins === 'k' ? 'XX' : 'XY';
    };
    const draw = () => {
      gam.forEach((r, i) => {
        const c = sec[i], h = boy(i, c), f = RM ? 1 : ease(clamp((T - i * 0.035) / 0.7, 0, 1));
        const x0 = cx(i) - 5.6 + c * 6.2, x1 = cx(i) - 2.5;
        r.setAttribute('x', lerp(x0, x1, f)); r.setAttribute('y', lerp(YD, YG, f) - h); r.setAttribute('height', h);
        r.setAttribute('class', 'f03-kr ' + (c ? 'b' : 'a')); r.setAttribute('opacity', f > 0 ? 1 : 0);
      });
      dip.forEach((r, j) => r.classList.toggle('secildi', T > 0.05 && sec[j >> 1] === (j & 1)));
    };
    const yorumla = () => {
      const a = sec.filter((c) => c === 0).length, cs = cins === 'k' ? 'X' : sec[22] ? 'Y' : 'X';
      oku.innerHTML = `<span>De la madre <b>${a}</b></span><span>Del padre <b>${23 - a}</b></span><span>Cromosoma sexual <b>${cs}</b></span>`;
      cap.innerHTML = REF(`<b>Un gameto.</b> En la meiosis el azar determina cuál de los dos miembros de cada par pasa al gameto; este gameto ha recibido ${a} de sus 23 cromosomas de la madre de la persona y ${23 - a} del padre. ${cins === 'e' ? `En el varón el par de cromosomas sexuales es XY; este espermatozoide porta ${cs}.` : 'En la mujer el par de cromosomas sexuales es XX, por lo que todos los óvulos portan X.'} Cuando los gametos se fusionan, los 23 pares se restablecen. [[K1 s. 9]] [[K1 s. 11]]`);
    };
    const kombiCiz = () => {
      el.querySelectorAll('[data-n]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.n === n)));
      if (n <= 4) {
        kombi.innerHTML = Array.from({ length: 2 ** n }, (_, m) => `<span class="f03-km">${Array.from({ length: n }, (_, i) => `<i class="${(m >> (n - 1 - i)) & 1 ? 'b' : 'a'}" style="height:${(14 + (n - i) * 4)}px"></i>`).join('')}</span>`).join('');
        kt.innerHTML = `<b>${n}</b> par(es) → 2${ust(n)} = <b>${2 ** n}</b> gametos distintos. Cada nuevo par duplica las posibilidades.`;
      } else {
        kombi.innerHTML = '';
        kt.innerHTML = `<b>23</b> pares → 2²³ = <b>${(2 ** 23).toLocaleString('es-ES')}</b> gametos distintos. Cuando se fusionan los gametos de los dos progenitores, son posibles 2²³ × 2²³ = 2⁴⁶ ≈ <b>7,0 × 10¹³</b> (unos 70 billones) hijos distintos. ${REF('[[K1 s. 11]]')}`;
      }
    };
    const yeniGamet = () => { sec = sec.map(() => (Math.random() < 0.5 ? 0 : 1)); T = 0; yorumla(); };
    el.addEventListener('click', (e) => {
      if (e.target.closest('.ref')) return;
      const c = e.target.closest('[data-c]');
      if (c) { cins = c.dataset.c; el.querySelectorAll('[data-c]').forEach((b) => b.setAttribute('aria-pressed', String(b === c))); sabit(); yeniGamet(); draw(); return; }
      const v = e.target.closest('[data-n]'); if (v) { n = +v.dataset.n; kombiCiz(); return; }
      if (e.target.closest('[data-a="gamet"]')) { yeniGamet(); draw(); }
    });
    sec = [0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0];
    sabit(); yorumla(); kombiCiz(); draw();
    return ticker(el, (dt) => { if (T >= 2) return; T += dt; draw(); });
  };

  /* ---------- 6. Mendel kalıtımı: 2 × 2 kare ---------- */
  VIZ.f03_kalitim = (el) => {
    const AL = { // h: hastalık aleli
      ad: { ad: 'Autosómica dominante', anne: ['aa', 'Aa'], baba: ['aa', 'Aa'], kitap: ['aa', 'Aa'], h: 'A' },
      ar: { ad: 'Autosómica recesiva', anne: ['AA', 'Aa', 'aa'], baba: ['AA', 'Aa', 'aa'], kitap: ['Aa', 'Aa'], h: 'a' },
      xr: { ad: 'Recesiva ligada al X', anne: ['XX', 'Xx', 'xx'], baba: ['XY', 'xY'], kitap: ['Xx', 'XY'], h: 'x' },
    };
    const al = (c, tip) => { // alel gösterimi
      if (tip === 'xr') return c === 'Y' ? '<span class="f03-al">Y</span>' : c === 'x' ? '<span class="f03-al h">X<sup>a</sup></span>' : '<span class="f03-al">X</span>';
      return `<span class="f03-al${c === AL[tip].h ? ' h' : ''}">${c}</span>`;
    };
    const gt = (s, tip) => [...s].map((c) => al(c, tip)).join('');
    const ETK = { ad: { aa: 'sano/a', Aa: 'afectado' }, ar: { AA: 'sano/a', Aa: 'portador/a', aa: 'afectado' }, xr: { XX: 'sano/a', Xx: 'portador/a', xx: 'afectado', XY: 'sano/a', xY: 'afectado' } };
    const durum = (g, tip) => { // çocuğun genotipi → [etiket, sınıf, cinsiyet]
      if (tip === 'xr') { const k = g.includes('Y'); const n = k ? g : [...g].sort((p, q) => (p === 'X' ? -1 : q === 'X' ? 1 : 0)).join(''); const st = n === 'XX' || n === 'XY' ? ['sano/a', 'ok'] : n === 'Xx' ? ['portador/a', 'warn'] : ['afectado', 'crit']; return { g: n, st, cs: k ? 'hijo' : 'hija' }; }
      const n = [...g].sort((p, q) => (p === p.toUpperCase() && q !== q.toUpperCase() ? -1 : p !== p.toUpperCase() && q === q.toUpperCase() ? 1 : 0)).join('');
      if (tip === 'ad') return { g: n, st: n.includes('A') ? ['afectado', 'crit'] : ['sano/a', 'ok'], cs: '' };
      return { g: n, st: n === 'aa' ? ['afectado', 'crit'] : n === 'Aa' ? ['portador/a', 'warn'] : ['sano/a', 'ok'], cs: '' };
    };
    let tip = 'ar', anne = 'Aa', baba = 'Aa', aile = [];
    el.innerHTML = `<div class="viz-head"><div class="seg" role="group" aria-label="Modo de herencia">${Object.entries(AL).map(([k, v]) => `<button type="button" data-t="${k}" aria-pressed="${k === tip}">${v.ad}</button>`).join('')}</div></div>
      <div class="f03-kal">
        <div class="f03-ebv"></div>
        <div class="f03-pun" role="table" aria-label="Cuadro 2 × 2: gametos de los progenitores y genotipos de los hijos"></div>
        <div class="f03-oran"></div>
      </div>
      <div class="btn-row" style="margin-top:12px"><button type="button" class="btn" data-a="aile">4 hijos al azar</button><button type="button" class="btn ghost" data-a="kitap">Cruce del libro</button></div>
      <div class="f03-aile" aria-live="polite"></div>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="viz-foot">${REF('La letra roja es el alelo de la enfermedad; X<sup>a</sup> es el cromosoma X que porta el alelo de la enfermedad. Los tres cruces proceden del libro [[K1 s. 11–12]]; las demás combinaciones de progenitores se calculan con las mismas reglas mendelianas (Nota del Atlas). Las probabilidades son válidas por separado para cada embarazo.')}</p>`;
    const ebv = el.querySelector('.f03-ebv'), pun = el.querySelector('.f03-pun'), oran = el.querySelector('.f03-oran'), ail = el.querySelector('.f03-aile'), cap = el.querySelector('.viz-cap');
    const hucreler = () => { const out = []; for (const m of anne) for (const p of baba) out.push(durum(m + p, tip)); return out; };
    const ciz = () => {
      const A = AL[tip];
      el.querySelectorAll('[data-t]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.t === tip)));
      const sec = (kim, liste, deger) => `<div class="f03-eb"><span class="f03-eb-k">${kim === 'anne' ? 'Madre' : 'Padre'}</span><div class="seg" role="group" aria-label="${kim}">${liste.map((g) => `<button type="button" data-${kim}="${g}" aria-pressed="${g === deger}"><span class="f03-gt">${gt(g, tip)}</span><small>${ETK[tip][g]}</small></button>`).join('')}</div></div>`;
      ebv.innerHTML = sec('anne', A.anne, anne) + sec('baba', A.baba, baba);
      const H = hucreler();
      pun.innerHTML = `<span class="f03-pk bos" role="cell"><small>madre ↓ · padre →</small></span>${[...baba].map((p) => `<span class="f03-pk bas" role="columnheader">${al(p, tip)}</span>`).join('')}
        ${[...anne].map((m, i) => `<span class="f03-pk bas" role="rowheader">${al(m, tip)}</span>${[0, 1].map((j) => { const c = H[i * 2 + j]; return `<span class="f03-pk ck ${c.st[1]}" role="cell" style="--d:${(i * 2 + j) * 0.12}s"><b>${gt(c.g, tip)}</b><small>${c.cs ? c.cs + ' · ' : ''}${c.st[0]}</small></span>`; }).join('')}`).join('')}`;
      // oranlar
      const say = { afectado: 0, 'portador/a': 0, 'sano/a': 0 };
      H.forEach((c) => { say[c.st[0]]++; });
      const seg = [['afectado', 'crit'], ['portador/a', 'warn'], ['sano/a', 'ok']].filter(([k]) => say[k]);
      let cins = '';
      if (tip === 'xr') {
        const kz = H.filter((c) => c.cs === 'hija'), og = H.filter((c) => c.cs === 'hijo');
        const yuz = (arr, k) => Math.round((arr.filter((c) => c.st[0] === k).length / arr.length) * 100);
        cins = `<p class="small"><b>Hijas:</b> ${yuz(kz, 'afectado')}% enfermas, ${yuz(kz, 'portador/a')}% portadoras, ${yuz(kz, 'sano/a')}% sanas<br><b>Hijos:</b> ${yuz(og, 'afectado')}% enfermos, ${yuz(og, 'sano/a')}% sanos</p>`;
      }
      oran.innerHTML = `<span class="small muted">Probabilidad para cada hijo</span><div class="f03-cubuk">${seg.map(([k, c]) => `<i class="${c}" style="flex:${say[k]}">${say[k] * 25}%</i>`).join('')}</div>
        <div class="f03-cubuk-l">${seg.map(([k, c]) => `<span><i class="${c}"></i>${k} ${say[k] * 25}%</span>`).join('')}</div>${cins}`;
      // açıklama
      const k = `${anne}|${baba}`;
      let c;
      if (tip === 'ad' && ((anne === 'aa' && baba === 'Aa') || (anne === 'Aa' && baba === 'aa'))) c = '<b>Autosómica dominante, cruce del libro.</b> La mitad de los gametos del progenitor enfermo porta el alelo de la enfermedad; un solo alelo basta para padecerla. Cada hijo tiene un 50% de probabilidad de estar enfermo (Aa) y un 50% de estar sano (aa). [[K1 s. 11–12]]';
      else if (tip === 'ar' && k === 'Aa|Aa') c = '<b>Autosómica recesiva, cruce del libro.</b> Cada hijo de dos progenitores portadores tiene un 25% de probabilidad de estar sano (AA), un 50% de ser portador (Aa) y un 25% de estar enfermo (aa, homocigoto). Los propios progenitores no suelen estar enfermos. [[K1 s. 11–12]]';
      else if (tip === 'xr' && k === 'Xx|XY') c = '<b>Recesiva ligada al X, cruce del libro.</b> De los hijos de una madre portadora, el 25% son hijas portadoras, el 25% hijas sanas, el 25% hijos sanos y el 25% hijos enfermos. El hijo varón tiene un único cromosoma X y lo recibe de la madre; en las hijas, el X normal que viene del padre protege. [[K1 s. 12]]';
      else if (tip === 'xr' && baba === 'xY' && anne === 'XX') c = '<b>Padre enfermo, madre sana.</b> El padre transmite el cromosoma X solo a sus hijas y el Y solo a sus hijos varones: todas las hijas son portadoras y todos los hijos varones están sanos (Nota del Atlas: la enfermedad ligada al X no pasa de padre a hijo).';
      else c = `<b>${A.ad}.</b> Cada progenitor transmite a cada hijo uno de sus dos alelos al azar; el cuadro muestra cuatro probabilidades iguales (Nota del Atlas: el libro solo describe los cruces básicos; esta combinación se ha calculado con las mismas reglas). [[K1 s. 11]]`;
      cap.innerHTML = REF(c);
      aileCiz();
    };
    const aileCiz = () => {
      if (!aile.length) { ail.innerHTML = ''; return; }
      const hs = aile.filter((c) => c.st[0] === 'afectado').length, ph = hucreler().filter((c) => c.st[0] === 'afectado').length * 25;
      ail.innerHTML = `<div class="f03-cocuk">${aile.map((c, i) => `<span class="${c.st[1]}" style="--d:${i * 0.15}s"><b>${gt(c.g, tip)}</b><small>${c.cs ? c.cs + ' · ' : ''}${c.st[0]}</small></span>`).join('')}</div><p class="small muted">Hijos enfermos en esta familia: ${hs} de 4. En cada embarazo, la probabilidad de que el hijo esté enfermo vuelve a ser del ${ph}%; esa probabilidad no significa que los hijos vayan a enfermar exactamente en esa proporción (Nota del Atlas).</p>`;
    };
    el.addEventListener('click', (e) => {
      if (e.target.closest('.ref')) return;
      const t = e.target.closest('[data-t]');
      if (t) { tip = t.dataset.t; [anne, baba] = AL[tip].kitap; aile = []; ciz(); return; }
      const m = e.target.closest('[data-anne]'); if (m) { anne = m.dataset.anne; aile = []; ciz(); return; }
      const p = e.target.closest('[data-baba]'); if (p) { baba = p.dataset.baba; aile = []; ciz(); return; }
      const a = e.target.closest('[data-a]'); if (!a) return;
      if (a.dataset.a === 'kitap') { [anne, baba] = AL[tip].kitap; aile = []; ciz(); }
      if (a.dataset.a === 'aile') { const H = hucreler(); aile = Array.from({ length: 4 }, () => H[Math.floor(Math.random() * 4)]); aileCiz(); }
    });
    ciz();
    return () => {};
  };

  /* ---------- 7. Penetrans: 100 taşıyıcıdan kaçında hastalık gelişir? ---------- */
  VIZ.f03_penetrans = (el) => {
    let s = 11; const SIRA = Array.from({ length: 100 }, (_, i) => i);
    for (let i = 99; i > 0; i--) { s = (s * 1103515245 + 12345) % 2147483648; const j = s % (i + 1); [SIRA[i], SIRA[j]] = [SIRA[j], SIRA[i]]; }
    const RUT = Array(100); SIRA.forEach((k, r) => { RUT[k] = r; });
    let p = 70;
    el.innerHTML = `<div class="viz-head"><h3>100 personas portadoras de la mutación</h3><div class="btn-row"><button type="button" class="btn ghost" data-p="100">Neurofibromatosis · 100%</button><button type="button" class="btn ghost" data-p="70">Miocardiopatía hipertrófica · ≈70%</button></div></div>
      <div class="f03-pen">
        <div class="f03-waf" role="img" aria-label="Cuadrícula de 100 personas: las que desarrollan la enfermedad aparecen rellenas">${Array.from({ length: 100 }, (_, i) => `<i data-k="${i}"></i>`).join('')}</div>
        <div class="f03-pen-yan">
          <label class="f03-kay"><span>Penetrancia: <b class="pv"></b></span><input type="range" min="0" max="100" step="5" value="${p}" aria-label="Porcentaje de penetrancia"></label>
          <div class="f03-pen-oku"></div>
          <ul class="f03-lej"><li><i class="pd"></i>desarrollan la enfermedad</li><li><i class="pb"></i>portadoras de la mutación que no desarrollan la enfermedad</li></ul>
        </div>
      </div>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="viz-foot">${REF('Cuadrícula esquemática. La definición de penetrancia y los dos ejemplos proceden del libro [[K1 s. 12]]. La probabilidad de que el hijo manifieste la enfermedad es el producto de la probabilidad de heredar el genotipo por la penetrancia (cálculo: Nota del Atlas).')}</p>`;
    const kis = [...el.querySelectorAll('.f03-waf i')], pv = el.querySelector('.pv'), okuma = el.querySelector('.f03-pen-oku'), cap = el.querySelector('.viz-cap'), kay = el.querySelector('input');
    const draw = () => {
      kis.forEach((q, i) => q.classList.toggle('on', RUT[i] < p));
      pv.textContent = p + '\x25'; kay.value = p;
      el.querySelectorAll('[data-p]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.p === p)));
      okuma.innerHTML = `<p>De cada 100 portadores, <b>${p}</b> desarrollan la enfermedad y <b>${100 - p}</b> no.</p><p class="small">Progenitor enfermo (Aa) × progenitor sano (aa): la probabilidad de que el hijo porte el alelo es del 50% y la de manifestar la enfermedad es 50% × ${p}% = <b>${fmt(p / 2, p % 2 ? 1 : 0)}%</b>.</p>`;
      const c = p === 100 ? '<b>Penetrancia completa.</b> Todas las personas que heredan la mutación desarrollan la enfermedad; el ejemplo del libro es la neurofibromatosis. [[K1 s. 12]]'
        : p === 0 ? '<b>Penetrancia cero.</b> El genotipo se transmite, pero nadie manifiesta el fenotipo; este valor extremo solo sirve de comparación.'
          : `<b>Penetrancia incompleta.</b> El genotipo se transmite, pero el fenotipo no aparece en todos los portadores: aquí, de 100 portadores, ${p} tienen la enfermedad. En la miocardiopatía hipertrófica esta cifra es de aproximadamente 70. La penetrancia incompleta afecta sobre todo a enfermedades autosómicas dominantes. [[K1 s. 12]]`;
      cap.innerHTML = REF(c);
    };
    el.addEventListener('input', (e) => { if (e.target === kay) { p = +kay.value; draw(); } });
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-p]'); if (b) { p = +b.dataset.p; draw(); } });
    draw();
    return () => {};
  };
  /* ---------- 8. Çekirdekten kromozoma: kromatin → kromozom → 23 çift (tarif: docs/tasarim/fiz03.md) ---------- */
  VIZ.f03_kromozom = (el) => {
    const MB = [249, 242, 198, 190, 181, 171, 159, 145, 138, 134, 135, 133, 114, 107, 102, 90, 83, 80, 59, 64, 47, 51];
    const H = (mb) => mb * 70 / 249;
    const ETIKET = [1, 5, 10, 15, 20, 22];
    const vizEl = el.closest('.viz'), cap = vizEl ? vizEl.querySelector('.viz-cap') : null;
    const MET = {
      vucut: 'La cromatina densa del núcleo se organiza, antes de la división, en cromosomas filamentosos; cada cromosoma es una única molécula de ADN enrollada. La célula tiene 46 cromosomas (23 pares): 22 pares de autosomas y 1 par de alosomas (XX o XY); el gameto, 23. [[K1 s. 9]]',
      gamet: 'Los gametos (espermatozoide y óvulo) portan solo uno de cada par, en total 23 cromosomas. [[K1 s. 9]] [[K1 s. 11]]',
      k: 'En la mujer el par de cromosomas sexuales es XX. Ambos tipos de cromosomas portan ADN; solo los alosomas determinan el sexo. [[K1 s. 9]]',
      e: 'En el varón el par de cromosomas sexuales es XY. Ambos tipos de cromosomas portan ADN; solo los alosomas determinan el sexo. [[K1 s. 9]]',
      A: 'El código genético de una persona está empaquetado en el núcleo de cada célula en una estructura densa llamada cromatina. [[K1 s. 9]]',
      B: 'Cuando la célula se prepara para dividirse, la cromatina se organiza en cromosomas filamentosos; cada cromosoma es en realidad una única molécula de ADN enrollada. [[K1 s. 9]]'
    };
    let cins = 'k', hucre = 'v', son = 'vucut', dar = null, odak = null;
    /* sabit tohumlu sözde rastgele: kromatin iplikleri her açılışta aynı */
    let tohum = 7;
    const rnd = () => { tohum = (tohum * 16807) % 2147483647; return tohum / 2147483647; };
    const kromatin = (cx, cy, R) => {
      tohum = 7;
      return Array.from({ length: 8 }, () => {
        let a = rnd() * 6.283;
        const p = Array.from({ length: 8 }, () => { a += 0.7 + rnd() * 0.9; const r = R * (0.2 + 0.72 * rnd()); return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
        let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
        for (let i = 1; i < p.length - 1; i++) { const m = [(p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2]; d += ` Q${p[i][0].toFixed(1)} ${p[i][1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`; }
        return `<path class="f03-km-ip" d="${d}"/>`;
      }).join('');
    };
    const ok = (x1, y1, x2, y2) => {
      const a = Math.atan2(y2 - y1, x2 - x1), u = 7;
      const k1 = [x2 - u * Math.cos(a - 0.45), y2 - u * Math.sin(a - 0.45)], k2 = [x2 - u * Math.cos(a + 0.45), y2 - u * Math.sin(a + 0.45)];
      return `<line class="f03-km-ok" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><path class="f03-km-okb" d="M${k1[0].toFixed(1)} ${k1[1].toFixed(1)} L${x2} ${y2} L${k2[0].toFixed(1)} ${k2[1].toFixed(1)}Z"/>`;
    };
    const metin = (x, y, sat, sinif, anc = 'middle', ara = 15) => sat.map((s, i) => `<text class="${sinif}" x="${x}" y="${y + i * ara}" text-anchor="${anc}">${esc(s)}</text>`).join('');
    /* X biçimli kromozom: dört kol, iki kat çizgiyle (dış çizgi + iç dolgu), enine bantlar */
    const kromozom = (cx, cy, w, h) => {
      const c = [[cx - 6, cy], [cx + 6, cy]];
      const uc = [[cx - w, cy - h], [cx - w - 2, cy + h], [cx + w, cy - h], [cx + w + 2, cy + h]];
      const kol = uc.map((u, i) => [c[i < 2 ? 0 : 1], u]);
      const yol = kol.map(([a, b]) => `M${a[0]} ${a[1]} L${b[0]} ${b[1]}`).join(' ');
      const bant = kol.map(([a, b]) => {
        const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), nx = -dy / L * 8, ny = dx / L * 8;
        return [0.3, 0.5, 0.68, 0.85].map((t) => { const x = a[0] + dx * t, y = a[1] + dy * t; return `M${(x - nx).toFixed(1)} ${(y - ny).toFixed(1)} L${(x + nx).toFixed(1)} ${(y + ny).toFixed(1)}`; }).join(' ');
      }).join(' ');
      return { svg: `<path class="f03-km-kd" d="${yol}"/><path class="f03-km-ki" d="${yol}"/><path class="f03-km-bant" d="${bant}"/><circle class="f03-km-sen" cx="${cx}" cy="${cy}" r="3.2"/>`, uc: uc[2] };
    };
    /* büyüteç: kıvrım açılınca görülen çift sarmal merdiveni */
    const buyutec = (mx, my, r, kim) => {
      let o1 = '', o2 = '', bas = '';
      for (let i = 0; i <= 40; i++) {
        const x = mx - r - 4 + i * (2 * r + 8) / 40, f = (x - mx) * 0.11, y1 = my + 11 * Math.sin(f), y2 = my - 11 * Math.sin(f);
        o1 += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y1.toFixed(1)} `; o2 += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y2.toFixed(1)} `;
      }
      for (let k = -2; k <= 2; k++) { const x = mx + k * 11 + 5.5, f = (x - mx) * 0.11, y = 11 * Math.sin(f); if (Math.abs(y) > 3) bas += `M${x.toFixed(1)} ${(my + y).toFixed(1)} L${x.toFixed(1)} ${(my - y).toFixed(1)} `; }
      return `<clipPath id="${kim}"><circle cx="${mx}" cy="${my}" r="${r}"/></clipPath>
        <circle class="f03-km-bz" cx="${mx}" cy="${my}" r="${r}"/>
        <g clip-path="url(#${kim})"><path class="f03-km-bas" d="${bas}"/><path class="f03-km-om" d="${o1}"/><path class="f03-km-om" d="${o2}"/></g>
        <circle class="f03-km-bc" cx="${mx}" cy="${my}" r="${r}"/>`;
    };
    /* çiftler: her çiftin iki çubuğu; gamette biri silik */
    const cift = (x, taban, i) => {
      const g = hucre === 'g', cin = i === 22;
      const h1 = cin ? H(156) : H(MB[i]), h2 = cin ? (cins === 'e' ? H(57) : H(156)) : H(MB[i]);
      const s = cin ? 'f03-km-al' : 'f03-km-ot';
      if (g && cin && cins === 'e') return `<rect class="${s}" x="${x - 2.5}" y="${(taban - h1).toFixed(1)}" width="5" height="${h1.toFixed(1)}" rx="2.5"/><text class="f03-km-xy" x="${x}" y="${(taban - h1 - 4).toFixed(1)}" text-anchor="middle">X/Y</text>`;
      return `<rect class="${s}" x="${x - 5.75}" y="${(taban - h1).toFixed(1)}" width="5" height="${h1.toFixed(1)}" rx="2.5"/><rect class="${s}${g ? ' f03-km-silik' : ''}" x="${x + 0.75}" y="${(taban - h2).toFixed(1)}" width="5" height="${h2.toFixed(1)}" rx="2.5"/>`;
    };
    const no = (x, y, i) => (ETIKET.includes(i + 1) ? `<text class="f03-km-n" x="${x}" y="${y}" text-anchor="middle">${i + 1}</text>` : '');
    const cinsAd = () => (hucre === 'g' ? (cins === 'e' ? 'X o Y' : 'X') : cins === 'e' ? 'XY' : 'XX');
    const sayac = () => (hucre === 'g' ? '23 cromosomas (un solo juego)' : '46 cromosomas (23 pares)');
    const adet = (n, c) => (hucre === 'g' ? `${n}` : `Pares: ${c}`);

    const genis = () => {
      const k = kromozom(262, 105, 23, 63);
      let C = '';
      for (let i = 0; i < 22; i++) { const r = i < 11 ? 0 : 1, x = 432 + (i % 11) * 17, t = r ? 168 : 106; C += cift(x, t, i) + no(x, t + 13, i); }
      C += cift(669, 168, 22);
      return `<svg class="f03-km-svg" viewBox="0 0 720 290" role="img" aria-label="La cromatina del núcleo se organiza en cromosomas cuando la célula se prepara para dividirse; la célula humana tiene 22 pares de autosomas y 1 par de alosomas">
        <g class="f03-km-pano" data-p="A" tabindex="0" role="button" aria-label="Panel A: cromatina en el núcleo">
          <rect class="f03-km-zemin" x="0" y="0" width="160" height="260"/>
          ${metin(80, 18, ['Núcleo: cromatina'], 'f03-km-t')}
          <circle class="f03-km-hc" cx="80" cy="112" r="72"/><circle class="f03-km-ck" cx="80" cy="112" r="46"/>
          <clipPath id="f03-kr-clip-a"><circle cx="80" cy="112" r="44"/></clipPath><g clip-path="url(#f03-kr-clip-a)">${kromatin(80, 112, 46)}</g>
          ${metin(80, 212, ['Cromatina'], 'f03-km-l')}${metin(80, 228, ['código genético muy', 'compactado en el núcleo'], 'f03-km-s', 'middle', 14)}
        </g>
        ${ok(160, 112, 222, 112)}${metin(191, 76, ['cuando la célula', 'se prepara', 'para dividirse'], 'f03-km-o', 'middle', 11.5)}
        <g class="f03-km-pano" data-p="B" tabindex="0" role="button" aria-label="Panel B: cromosoma, una única molécula de ADN enrollada">
          <rect class="f03-km-zemin" x="226" y="0" width="142" height="260"/>
          ${metin(280, 18, ['Cromosoma'], 'f03-km-t')}
          ${k.svg}<line class="f03-km-kes" x1="${k.uc[0] + 6}" y1="${k.uc[1] + 2}" x2="314" y2="64"/>
          ${buyutec(334, 74, 22, 'f03-kr-clip')}${metin(334, 110, ['doble hélice'], 'f03-km-s')}
          ${metin(272, 212, ['Cromosoma'], 'f03-km-l')}${metin(272, 228, ['una única molécula', 'de ADN enrollada'], 'f03-km-s', 'middle', 14)}
        </g>
        ${ok(370, 112, 414, 112)}${metin(392, 88, ['en la célula', hucre === 'g' ? '23' : '46'], 'f03-km-o', 'middle', 11.5)}
        <g class="f03-km-pano" data-p="C" tabindex="0" role="button" aria-label="Panel C: 22 pares de autosomas y 1 par de alosomas">
          <rect class="f03-km-zemin" x="418" y="0" width="302" height="290"/>
          ${metin(570, 18, [hucre === 'g' ? 'uno por par (23 pares)' : '23 pares'], 'f03-km-t')}
          ${C}
          <rect class="f03-km-kutu" x="636" y="106" width="66" height="82" rx="8"/>
          <text class="f03-km-xx" x="669" y="182" text-anchor="middle">${cinsAd()}</text>
          ${metin(669, 44, ['Alosomas'], 'f03-km-l f03-km-lc')}${metin(669, 59, ['(cromosomas', 'sexuales)', adet(1, 1)], 'f03-km-s', 'middle', 13)}
          ${metin(669, 206, ['XX o XY;', 'solo estos', 'determinan el sexo'], 'f03-km-s', 'middle', 13)}
          <path class="f03-km-ayr" d="M424 190 v6 H610 v-6 M517 196 v5"/>
          ${metin(517, 216, [`Autosomas · ${adet(22, 22)}`], 'f03-km-l')}${metin(517, 231, ['portan ADN, no determinan el sexo'], 'f03-km-s')}
          ${metin(517, 268, [sayac()], 'f03-km-say')}
        </g>
      </svg>`;
    };
    const darCiz = () => {
      const k = kromozom(160, 388, 23, 52);
      let C = '';
      for (let i = 0; i < 22; i++) { const r = Math.floor(i / 8), x = 40 + (i % 8) * 40, t = [640, 705, 775][r]; C += cift(x, t, i) + no(x, t + 13, i); }
      C += cift(320, 775, 22);
      return `<svg class="f03-km-svg" viewBox="0 0 360 912" role="img" aria-label="La cromatina del núcleo se organiza en cromosomas cuando la célula se prepara para dividirse; la célula humana tiene 22 pares de autosomas y 1 par de alosomas">
        <g class="f03-km-pano" data-p="A" tabindex="0" role="button" aria-label="Panel A: cromatina en el núcleo">
          <rect class="f03-km-zemin" x="0" y="0" width="360" height="244"/>
          ${metin(180, 18, ['Núcleo: cromatina'], 'f03-km-t')}
          <circle class="f03-km-hc" cx="180" cy="108" r="72"/><circle class="f03-km-ck" cx="180" cy="108" r="46"/>
          <clipPath id="f03-kr-clip-a"><circle cx="180" cy="108" r="44"/></clipPath><g clip-path="url(#f03-kr-clip-a)">${kromatin(180, 108, 46)}</g>
          ${metin(180, 204, ['Cromatina'], 'f03-km-l')}${metin(180, 220, ['código genético muy compactado en el núcleo'], 'f03-km-s')}
        </g>
        ${ok(180, 246, 180, 286)}${metin(194, 262, ['cuando la célula se prepara', 'para dividirse'], 'f03-km-o', 'start', 13)}
        <g class="f03-km-pano" data-p="B" tabindex="0" role="button" aria-label="Panel B: cromosoma, una única molécula de ADN enrollada">
          <rect class="f03-km-zemin" x="0" y="290" width="360" height="206"/>
          ${metin(180, 308, ['Cromosoma'], 'f03-km-t')}
          ${k.svg}<line class="f03-km-kes" x1="${k.uc[0] + 6}" y1="${k.uc[1] + 2}" x2="223" y2="348"/>
          ${buyutec(250, 360, 30, 'f03-kr-clip')}${metin(250, 406, ['doble hélice'], 'f03-km-s')}
          ${metin(180, 468, ['Cromosoma'], 'f03-km-l')}${metin(180, 484, ['una única molécula de ADN enrollada'], 'f03-km-s')}
        </g>
        ${ok(180, 498, 180, 538)}${metin(194, 522, [hucre === 'g' ? '23 en la célula' : '46 en la célula'], 'f03-km-o', 'start')}
        <g class="f03-km-pano" data-p="C" tabindex="0" role="button" aria-label="Panel C: 22 pares de autosomas y 1 par de alosomas">
          <rect class="f03-km-zemin" x="0" y="542" width="360" height="370"/>
          ${metin(180, 560, [hucre === 'g' ? 'uno por par (23 pares)' : '23 pares'], 'f03-km-t')}
          ${C}
          <rect class="f03-km-kutu" x="287" y="712" width="66" height="84" rx="8"/>
          <text class="f03-km-xx" x="320" y="790" text-anchor="middle">${cinsAd()}</text>
          <path class="f03-km-ayr" d="M22 800 v6 H262 v-6"/>
          <rect class="f03-km-sw ot" x="20" y="818" width="10" height="10" rx="2"/>${metin(36, 828, [`Autosomas · ${adet(22, 22)}`], 'f03-km-l', 'start')}${metin(36, 843, ['portan ADN, no determinan el sexo'], 'f03-km-s', 'start')}
          <rect class="f03-km-sw al" x="20" y="854" width="10" height="10" rx="2"/>${metin(36, 864, [`Alosomas (cromosomas sexuales) · ${adet(1, 1)}`], 'f03-km-l', 'start')}${metin(36, 879, ['XX o XY; solo estos determinan el sexo'], 'f03-km-s', 'start')}
          ${metin(180, 906, [sayac()], 'f03-km-say')}
        </g>
      </svg>`;
    };
    el.innerHTML = `<div class="f03-km-ust">
        <div class="seg" role="group" aria-label="Sexo"><button type="button" data-c="k" aria-pressed="true">Mujer (XX)</button><button type="button" data-c="e" aria-pressed="false">Varón (XY)</button></div>
        <div class="seg" role="group" aria-label="Célula"><button type="button" data-h="v" aria-pressed="true">Célula somática</button><button type="button" data-h="g" aria-pressed="false">Gameto (espermatozoide, óvulo)</button></div>
      </div><div class="f03-km-cizim"></div>`;
    const kap = el.querySelector('.f03-km-cizim');
    const yaz = () => { if (cap) cap.innerHTML = REF(MET[odak && odak !== 'C' ? odak : son]); };
    const vurgu = () => kap.querySelectorAll('.f03-km-pano').forEach((g) => g.classList.toggle('silik', !!odak && g.dataset.p !== odak));
    const ciz = () => {
      kap.innerHTML = dar ? darCiz() : genis();
      el.querySelectorAll('[data-c]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.c === cins)));
      el.querySelectorAll('[data-h]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.h === hucre)));
      vurgu();
    };
    const bak = () => { const d = el.clientWidth < 560; if (d !== dar) { dar = d; ciz(); } };
    const odakla = (p) => { if (p === odak) return; odak = p; vurgu(); yaz(); };
    el.addEventListener('click', (e) => {
      const c = e.target.closest('[data-c]');
      if (c) { cins = c.dataset.c; son = hucre === 'g' ? 'gamet' : cins; ciz(); yaz(); return; }
      const h = e.target.closest('[data-h]');
      if (h) { hucre = h.dataset.h; son = hucre === 'g' ? 'gamet' : 'vucut'; ciz(); yaz(); return; }
      const p = e.target.closest('.f03-km-pano'); odakla(p && p.dataset.p !== odak ? p.dataset.p : null);
    });
    const uzerinde = (e) => { const p = e.target.closest('.f03-km-pano'); odakla(p ? p.dataset.p : null); };
    kap.addEventListener('mouseover', uzerinde);
    kap.addEventListener('mouseleave', () => odakla(null));
    kap.addEventListener('focusin', uzerinde);
    kap.addEventListener('focusout', () => odakla(null));
    bak();
    let ro = null;
    if ('ResizeObserver' in window) { ro = new ResizeObserver(bak); ro.observe(el); } else window.addEventListener('resize', bak);
    return () => { if (ro) ro.disconnect(); else window.removeEventListener('resize', bak); };
  };
})();
