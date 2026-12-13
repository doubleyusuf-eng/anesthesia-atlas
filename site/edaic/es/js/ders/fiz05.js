/* Fizyoloji Bölüm 05 · Enzimler · bileşenler. VIZ.f05_ad = (el) => { ...; return temizle; }
   Modeller eğitim amaçlı ve şematiktir; her bileşenin altında belirtilir. */
(function () {
  'use strict';
  const { ticker, esc, REF, RM } = window.VIZ_YARDIM;
  const VIZ = window.VIZ;
  const lerp = (a, b, f) => a + (b - a) * f;
  const ease = (f) => (f <= 0 ? 0 : f >= 1 ? 1 : f * f * (3 - 2 * f));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const fmt = (v, d = 1) => v.toFixed(d).replace('.', ',');
  const pct = (v) => Math.round(clamp(v, 0, 1) * 100);

  /* ---------- 1 · Aktivasyon enerjisi, geçişler ve denge ---------- */
  VIZ.f05_enerji = (el) => {
    const PX = 34, DG = 0.9, EA = [3.6, 1.2], NU = 0.8, N0 = 30, NMAX = 60, GEC = 1.1;
    const YS = 150, YP = YS + DG * PX, XA = 112, XB = 288;
    const KEQ = Math.exp(DG), PEQ = KEQ / (1 + KEQ);
    const yAt = (x, ea) => {
      if (x <= XA) return YS;
      if (x >= XB) return YP;
      const t = (x - XA) / (XB - XA), H = ea * PX + (YP - YS) / 2;
      return YS + (YP - YS) * ease(t) - H * Math.pow(Math.sin(Math.PI * t), 2);
    };
    const bump = (x) => (x <= XA || x >= XB ? 0 : Math.sin((Math.PI * (x - XA)) / (XB - XA)));
    const yol = (ea) => { let d = ''; for (let x = 14; x <= 386; x += 4) d += (x === 14 ? 'M' : 'L') + x + ',' + yAt(x, ea).toFixed(1); return d; };
    const tepe = EA.map((e) => YS - e * PX);
    el.innerHTML = `<div class="viz-head"><div class="seg" role="group" aria-label="Enzima"><button type="button" data-e="0" aria-pressed="true">Sin enzima</button><button type="button" data-e="1" aria-pressed="false">Con enzima</button></div>
      <div class="btn-row"><button type="button" class="btn ghost" data-a="ekle">Añadir S (Le Chatelier)</button><button type="button" class="btn ghost" data-a="sif">Reiniciar</button></div></div>
      <div class="f05-en">
        <svg class="f05-en-svg" viewBox="0 0 400 236" role="img" aria-label="Perfil de energía: la enzima reduce la energía de activación, la ΔG no cambia; las moléculas superan la barrera en ambos sentidos">
          <defs><marker id="f05-oka" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--accent)"/></marker><marker id="f05-okm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--muted)"/></marker></defs>
          <text class="f05-ax" x="14" y="16">energía libre ↑</text>
          <text class="f05-ax" x="386" y="230" text-anchor="end">avance de la reacción →</text>
          <line class="f05-ref" x1="14" x2="392" y1="${YS}" y2="${YS}"/>
          <path class="f05-cv" data-e="0" d="${yol(EA[0])}"/>
          <path class="f05-cv" data-e="1" d="${yol(EA[1])}"/>
          <line class="f05-ea" data-e="0" x1="192" x2="192" y1="${YS}" y2="${tepe[0] + 4}" marker-end="url(#f05-okm)"/>
          <text class="f05-eal" data-e="0" x="186" y="78" text-anchor="end">Eₐ</text>
          <line class="f05-ea" data-e="1" x1="208" x2="208" y1="${YS}" y2="${tepe[1] + 4}" marker-end="url(#f05-oka)"/>
          <text class="f05-eal" data-e="1" x="214" y="140">Eₐ</text>
          <line class="f05-dg" x1="388" x2="388" y1="${YS}" y2="${YP - 3}" marker-end="url(#f05-okm)"/>
          <text class="f05-dgl" x="382" y="${(YS + YP) / 2 + 5}" text-anchor="end">ΔG</text>
          <text class="f05-lv" x="20" y="${YS + 24}">S · sustrato</text>
          <text class="f05-lv" x="356" y="${YP + 24}" text-anchor="end">P · producto</text>
          <g class="f05-pt">${Array.from({ length: NMAX }, () => '<circle r="4.6"/>').join('')}</g>
        </svg>
        <div class="f05-en-yan">
          <div class="f05-key"><span><i class="k0"></i>vía sin enzima</span><span><i class="k1"></i>vía con enzima</span></div>
          <div class="f05-oku">
            <div><span>S (sustrato)</span><b data-o="s">0</b></div>
            <div><span>P (producto)</span><b data-o="p">0</b></div>
            <div><span>últimos 10 s · directa</span><b data-o="f">0</b></div>
            <div><span>últimos 10 s · inversa</span><b data-o="r">0</b></div>
          </div>
          <div class="f05-bar"><span class="trk"><i class="fl"></i><i class="mk" style="left:${(PEQ * 100).toFixed(1)}%"></i></span><span class="small muted">proporción de producto <b data-o="o">0%</b> · equilibrio ≈ ${pct(PEQ)}%</span></div>
        </div>
      </div>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="viz-foot">${REF('El modelo es esquemático (Nota del Atlas): se supuso que la velocidad con que cada molécula supera la barrera es proporcional a e^(−Eₐ/kT); Eₐ sin enzima 3,6 kT, con enzima 1,2 kT, ΔG −0,9 kT. En este modelo la enzima aumenta la velocidad en ambos sentidos ≈ 11 veces; en las enzimas reales el aumento suele ser de millones de veces o más. El mecanismo procede del libro. [[K1 s. 18]]')}</p>`;
    const $ = (s) => el.querySelector(s);
    const dots = [...el.querySelectorAll('.f05-pt circle')], cap = $('.viz-cap'), fl = $('.f05-bar .fl');
    const O = {}; el.querySelectorAll('[data-o]').forEach((b) => { O[b.dataset.o] = b; });
    let enz = 0, P = [], accF = 0, accR = 0, gecF = [], gecR = [], now = 0, tDeg = -99, eklendi = false, last = '';
    const ev = (side) => (side ? { x: lerp(300, 352, Math.random()), row: Math.floor(Math.random() * 4) } : { x: lerp(24, 100, Math.random()), row: Math.floor(Math.random() * 4) });
    const yeni = (side) => Object.assign({ side, c: null }, ev(side));
    const kur = (n) => { P = Array.from({ length: n }, () => yeni(0)); accF = accR = 0; gecF = []; gecR = []; };
    const dengeyeKoy = () => { const n = P.length, np = Math.round(n * PEQ); P = P.map((_, i) => yeni(i < np ? 1 : 0)); };
    const say = () => { let s = 0, p = 0; P.forEach((q) => { if (q.side) p++; else s++; }); return [s, p]; };
    const basla = (q) => { const h = ev(1 - q.side); q.c = { u: 0, x0: q.x, r0: q.row, x1: h.x, r1: h.row, to: 1 - q.side }; (q.side ? gecR : gecF).push(now); };
    const adim = (dt) => {
      now += dt;
      const ea = EA[enz], kf = NU * Math.exp(-ea), kr = NU * Math.exp(-(ea + DG));
      const bosS = P.filter((q) => !q.c && q.side === 0), bosP = P.filter((q) => !q.c && q.side === 1);
      accF += kf * bosS.length * dt; accR += kr * bosP.length * dt;
      while (accF >= 1 && bosS.length) { basla(bosS.splice(Math.floor(Math.random() * bosS.length), 1)[0]); accF -= 1; }
      while (accR >= 1 && bosP.length) { basla(bosP.splice(Math.floor(Math.random() * bosP.length), 1)[0]); accR -= 1; }
      P.forEach((q) => { if (!q.c) return; q.c.u += dt / GEC; if (q.c.u >= 1) { q.side = q.c.to; q.x = q.c.x1; q.row = q.c.r1; q.c = null; } });
      gecF = gecF.filter((t) => now - t < 10); gecR = gecR.filter((t) => now - t < 10);
    };
    const ciz = () => {
      const ea = EA[enz];
      el.querySelectorAll('[data-e]').forEach((b) => {
        const on = +b.dataset.e === enz;
        if (b.tagName === 'BUTTON') b.setAttribute('aria-pressed', String(on));
        else b.classList.toggle('on', on);
      });
      dots.forEach((d, i) => {
        const q = P[i];
        if (!q) { d.setAttribute('r', 0); return; }
        d.setAttribute('r', 4.6);
        let x, y, cls;
        if (q.c) {
          const u = ease(q.c.u); x = lerp(q.c.x0, q.c.x1, u);
          y = yAt(x, ea) - 6 - lerp(q.c.r0, q.c.r1, u) * 10 * (1 - bump(x)); cls = 'gec';
        } else {
          const j = RM ? 0 : Math.sin(now * 3.1 + i * 1.7) * 1.4;
          x = q.x + j; y = (q.side ? YP : YS) - 6 - q.row * 10; cls = q.side ? 'p' : 's';
        }
        d.setAttribute('cx', x.toFixed(1)); d.setAttribute('cy', y.toFixed(1)); d.setAttribute('class', cls);
      });
      const [s, p] = say(), n = s + p, oran = p / n;
      O.s.textContent = s; O.p.textContent = p; O.f.textContent = gecF.length; O.r.textContent = gecR.length; O.o.textContent = pct(oran) + '\x25';
      fl.style.width = (oran * 100).toFixed(1) + '%';
      const yakin = Math.abs(p - n * PEQ) <= 1.5;
      let c;
      if (eklendi && !yakin) c = '<b>Le Chatelier.</b> El sustrato añadido rompió el equilibrio. La reacción neta convierte el exceso de S en P y vuelve a la misma proporción; la enzima acelera esta corrección, no determina su sentido. [[K1 s. 18]]';
      else if (yakin && now - tDeg > 1.5) c = '<b>Equilibrio dinámico.</b> Las velocidades de reacción en ambos sentidos se han igualado: la reacción no se ha detenido, continúa con la misma velocidad en ambos sentidos. La proporción de producto es la misma con y sin enzima (≈ ' + pct(PEQ) + '%); la enzima no cambia la posición del equilibrio, sino la velocidad con que se alcanza. [[K1 s. 18]]';
      else if (enz) c = '<b>Con enzima.</b> Como el sustrato se une con la orientación adecuada, la energía de activación es baja: las moléculas superan la barrera con mucha más frecuencia en ambos sentidos y el equilibrio se establece con rapidez. [[K1 s. 18]]';
      else c = '<b>Sin enzima.</b> La barrera es alta: solo un pequeño número de moléculas alcanza la energía necesaria para superarla y la aproximación al equilibrio es lenta. Añada la enzima con el botón de arriba. [[K1 s. 18]]';
      if (yakin) eklendi = false;
      if (c !== last) { cap.innerHTML = REF(c); last = c; }
    };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-e]');
      if (b) { enz = +b.dataset.e; tDeg = RM ? -99 : now; if (RM) dengeyeKoy(); ciz(); return; }
      const a = e.target.closest('[data-a]'); if (!a) return;
      if (a.dataset.a === 'ekle') { const k = Math.min(15, NMAX - P.length); for (let i = 0; i < k; i++) P.push(yeni(0)); if (k) { eklendi = true; tDeg = RM ? -99 : now; } if (RM) { dengeyeKoy(); eklendi = false; } }
      if (a.dataset.a === 'sif') { kur(N0); tDeg = RM ? -99 : now; eklendi = false; if (RM) dengeyeKoy(); }
      ciz();
    });
    kur(N0);
    if (RM) dengeyeKoy();
    ciz();
    return ticker(el, (dt) => { if (!RM) adim(dt); ciz(); });
  };

  /* ---------- 2 · Aktif bölge: özgüllük, sıcaklık ve pH ---------- */
  VIZ.f05_aktif = (el) => {
    const CX = 180, CY = 160, R = 54;
    const SOK = [['o', -90], ['k', 150], ['u', 30]]; // daire, kare, üçgen: cebin biçimi ve açısı
    const IZO = { L: [['o', -90], ['k', 150], ['u', 30]], D: [['o', -90], ['k', 30], ['u', 150]] };
    const RENK = { o: 'var(--crit)', k: 'var(--c-clin)', u: 'var(--warn)' };
    const OFF = [[26, 1], [-20, 1], [32, 1]];
    const sekil = (s, z) => (s === 'o' ? `<circle r="${z}"/>` : s === 'k' ? `<rect x="${-z}" y="${-z}" width="${2 * z}" height="${2 * z}" rx="3"/>` : `<path d="M0 ${-z * 1.2}L${z * 1.12} ${z * 0.75}L${-z * 1.12} ${z * 0.75}Z"/>`);
    const pol = (a, r) => [Math.cos((a * Math.PI) / 180) * r, Math.sin((a * Math.PI) / 180) * r];
    const norm = (a) => ((Math.round(a) % 360) + 360) % 360;
    // sıcaklık ve pH modeli (şematik)
    const katla = (T) => 1 / (1 + Math.exp((T - 44) / 2.2));
    const hamT = (T) => Math.exp(0.065 * (T - 37)) * katla(T);
    let AMAX = 0, TOPT = 37; for (let T = 0; T <= 60; T += 0.1) { const v = hamT(T); if (v > AMAX) { AMAX = v; TOPT = T; } }
    const aT = (T) => hamT(T) / AMAX, aPH = (p) => Math.exp(-Math.pow((p - 7.4) / 1.2, 2));
    el.innerHTML = `<div class="viz-head"><div class="seg" role="group" aria-label="Vista"><button type="button" data-m="oz" aria-pressed="true">Especificidad</button><button type="button" data-m="T" aria-pressed="false">Temperatura</button><button type="button" data-m="pH" aria-pressed="false">pH</button></div></div>
      <div class="f05-ak">
        <svg class="f05-ak-svg" viewBox="0 0 360 300" role="img" aria-label="Vista superior del sitio activo: tres cavidades distintas y los tres grupos del sustrato">
          <path class="f05-enz" d="M60 96C64 54 120 34 178 36C246 38 300 64 314 112C330 166 318 236 262 266C212 292 132 290 88 258C46 228 54 150 60 96Z"/>
          <circle class="f05-cep" cx="${CX}" cy="${CY}" r="88"/>
          <text class="f05-ak-t" x="14" y="20">sitio activo · vista superior</text>
          <g class="f05-sok">${SOK.map(([s], i) => `<g data-i="${i}"><g class="sh" style="stroke:${RENK[s]}">${sekil(s, 15)}</g><text class="ck" text-anchor="middle"></text></g>`).join('')}</g>
          <g class="f05-sub"><g class="bag"></g><g class="grp"></g><circle class="mrk" r="15"/><text class="mrk-t" text-anchor="middle" y="4.5">H</text></g>
        </svg>
        <div class="f05-ak-yan">
          <div class="f05-ak-ctl" data-p="oz">
            <div class="seg" role="group" aria-label="Molécula"><button type="button" data-z="L" aria-pressed="true">Sustrato</button><button type="button" data-z="D" aria-pressed="false">Imagen especular</button></div>
            <div class="btn-row" style="margin-top:10px"><button type="button" class="btn" data-a="yer">Colocar</button><button type="button" class="btn ghost" data-a="don">Girar 120°</button><button type="button" class="btn ghost" data-a="cev">Invertir</button></div>
            <p class="small muted" style="margin-top:10px">El círculo central es el cuarto grupo (H): normalmente mira hacia usted, es decir, hacia fuera de la enzima.</p>
          </div>
          <div class="f05-ak-ctl" data-p="T" hidden><label class="f05-rng"><span>Temperatura <b data-o="T">37 °C</b></span><input type="range" min="0" max="60" step="1" value="37" data-r="T"></label></div>
          <div class="f05-ak-ctl" data-p="pH" hidden><label class="f05-rng"><span>pH <b data-o="pH">7,4</b></span><input type="range" min="4" max="10.6" step="0.1" value="7.4" data-r="pH"></label></div>
          <svg class="f05-ak-ch" viewBox="0 0 360 150" role="img" aria-label="Variación de la actividad enzimática con la temperatura o el pH" hidden>
            <rect x="44" y="12" width="300" height="104" rx="6" class="f05-ch-bg"/>
            <path class="f05-ch-cv"/><line class="f05-ch-v" y1="12" y2="116"/><circle class="f05-ch-p" r="5.5"/>
            <text class="f05-ax" x="38" y="20" text-anchor="end">100%</text><text class="f05-ax" x="38" y="118" text-anchor="end">0</text>
            <g class="f05-ch-tk"></g><text class="f05-ax f05-ch-xl" x="344" y="146" text-anchor="end"></text>
          </svg>
          <div class="f05-bar" style="margin-top:12px"><span class="trk"><i class="fl"></i></span><span class="small muted" data-o="et"></span></div>
        </div>
      </div>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="viz-foot">${REF('Modelo esquemático (Nota del Atlas): la distinción de estereoisómeros se muestra mediante la unión en tres puntos. La rama ascendente de la curva de temperatura y los valores óptimos no figuran en el libro; son conocimientos generales de bioquímica. Los óptimos reales varían de una enzima a otra; por ejemplo, la pepsina, que actúa en el estómago, es más activa en medio ácido. El cambio de pH modifica también la carga de los grupos del sitio activo. En el modelo, al retroceder el control deslizante la actividad se recupera; en la realidad, la desnaturalización por calor es irreversible en la mayoría de las enzimas. [[K1 s. 18]]')}</p>`;
    const $ = (s) => el.querySelector(s);
    const sokG = [...el.querySelectorAll('.f05-sok > g')], sub = $('.f05-sub'), bagG = sub.querySelector('.bag'), grpG = sub.querySelector('.grp');
    const mrkT = sub.querySelector('.mrk-t'), mrk = sub.querySelector('.mrk'), cap = $('.viz-cap'), fl = $('.f05-bar .fl'), etO = $('[data-o="et"]');
    const ch = $('.f05-ak-ch'), cv = ch.querySelector('.f05-ch-cv'), chV = ch.querySelector('.f05-ch-v'), chP = ch.querySelector('.f05-ch-p'), chTk = ch.querySelector('.f05-ch-tk'), chXl = ch.querySelector('.f05-ch-xl');
    let mod = 'oz', izo = 'L', ang = IZO.L.map((g) => g[1]), hUp = true, yer = 0, yerHedef = 0, T = 37, PH = 7.4;
    let anim = null, last = '';
    const grpSek = () => IZO[izo].map((g) => g[0]);
    const kurGrp = () => { grpG.innerHTML = grpSek().map((s) => `<g style="fill:${RENK[s]}">${sekil(s, 11.5)}</g>`).join(''); bagG.innerHTML = grpSek().map(() => '<line/>').join(''); };
    const deform = () => (mod === 'T' ? 1 - katla(T) : mod === 'pH' ? 1 - aPH(PH) : 0);
    const etkin = () => (mod === 'T' ? aT(T) : mod === 'pH' ? aPH(PH) : 1);
    const eslesme = () => SOK.map(([s, a]) => { const j = ang.findIndex((g) => norm(g) === norm(a)); return j >= 0 && grpSek()[j] === s; });
    const ciz = () => {
      const d = deform(), sx = anim && anim.t === 'cev' ? Math.cos(Math.PI * ease(anim.u)) : 1;
      // cepler
      sokG.forEach((g, i) => {
        const a = SOK[i][1] + d * OFF[i][0], r = R + d * 20, [x, y] = pol(a, r);
        g.querySelector('.sh').setAttribute('transform', `translate(${(CX + x).toFixed(1)},${(CY + y).toFixed(1)}) rotate(${(a + 90 + d * 38).toFixed(1)})`);
        const [tx, ty] = pol(SOK[i][1], R + 34);
        const ck = g.querySelector('.ck'); ck.setAttribute('x', (CX + tx).toFixed(1)); ck.setAttribute('y', (CY + ty + 5).toFixed(1));
      });
      // substrat
      const f = ease(yer), px = lerp(296, CX, f), py = lerp(62, CY, f), sc = lerp(0.62, 1, f);
      sub.setAttribute('transform', `translate(${px.toFixed(1)},${py.toFixed(1)}) scale(${(sx * sc).toFixed(3)},${sc.toFixed(3)})`);
      const lines = [...bagG.children], gs = [...grpG.children];
      ang.forEach((a, i) => {
        const [x, y] = pol(a, R);
        lines[i].setAttribute('x2', x.toFixed(1)); lines[i].setAttribute('y2', y.toFixed(1));
        gs[i].setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${(a + 90).toFixed(1)})`);
      });
      const hGor = anim && anim.t === 'cev' ? (anim.u < 0.5 ? hUp : !hUp) : hUp;
      mrkT.textContent = hGor ? 'H' : 'C'; mrk.classList.toggle('alt', !hGor);
      // değerlendirme
      const yerde = yer >= 0.999 && !anim, es = eslesme();
      sokG.forEach((g, i) => {
        const ck = g.querySelector('.ck');
        if (mod !== 'oz') { const ok = d < 0.2, mid = d < 0.5; ck.textContent = ok ? '✓' : mid ? '~' : '✕'; ck.setAttribute('class', 'ck ' + (ok ? 'ok' : mid ? 'mid' : 'no')); }
        else if (yerde) { ck.textContent = es[i] ? '✓' : '✕'; ck.setAttribute('class', 'ck ' + (es[i] ? 'ok' : 'no')); }
        else { ck.textContent = ''; }
      });
      const m = es.filter(Boolean).length, uydu = yerde && m === 3 && hUp;
      sub.classList.toggle('uydu', mod === 'oz' ? uydu : deform() < 0.2);
      // etkinlik çubuğu ve grafik
      let et, etTxt;
      if (mod === 'oz') { et = yerde ? (uydu ? 1 : 0) : 0; etTxt = yerde ? (uydu ? 'unido · hay reacción' : `${m}/3 grupos en su cavidad${m === 3 ? ' · H dentro' : ''} · no puede unirse`) : 'aún no colocado'; }
      else { et = etkin(); etTxt = 'actividad ' + pct(et)+'\x25' + (mod === 'T' ? ' · óptimo ≈ ' + Math.round(TOPT) + ' °C (modelo)' : ' · óptimo 7,4 (modelo)'); }
      fl.style.width = (et * 100).toFixed(1) + '%'; etO.textContent = etTxt;
      if (mod !== 'oz') {
        const x0 = mod === 'T' ? 0 : 4, x1 = mod === 'T' ? 60 : 10.6, X = (v) => 44 + ((v - x0) / (x1 - x0)) * 300, Y = (v) => 116 - v * 100;
        const v = mod === 'T' ? T : PH;
        chV.setAttribute('x1', X(v).toFixed(1)); chV.setAttribute('x2', X(v).toFixed(1));
        chP.setAttribute('cx', X(v).toFixed(1)); chP.setAttribute('cy', Y(et).toFixed(1));
      }
      // açıklama
      let c;
      if (mod === 'oz') {
        if (anim) c = null;
        else if (!yerde) c = '<b>Unión en tres puntos.</b> El sitio activo tiene tres cavidades de formas distintas. Los tres grupos del sustrato solo encajan en ellas con el orden correcto; el cuarto grupo (H) mira hacia fuera. Pulse «Colocar» y después pruebe la imagen especular. [[K1 s. 18]]';
        else if (uydu) c = '<b>Encaja.</b> Cada uno de los tres grupos ha encajado en su propia cavidad y el H queda fuera: el sustrato se ha unido con la orientación correcta, en la posición óptima para la reacción. [[K1 s. 18]]';
        else if (m === 3) c = '<b>Los tres grupos encajan, pero el H queda enterrado en la enzima.</b> En la molécula invertida, el cuarto grupo tiene que mirar hacia el interior de la enzima; por eso no puede unirse de esta forma.';
        else if (izo === 'D' && hUp) c = `<b>No encaja: ${m}/3 grupos en su cavidad.</b> La imagen especular está formada por los mismos grupos, pero su disposición es la inversa: por mucho que se gire, como máximo un grupo se aloja en su cavidad. Así distingue el sitio activo los estereoisómeros. [[K1 s. 18]]`;
        else c = `<b>No encaja: ${m}/3 grupos en su cavidad.</b> La orientación es incorrecta. Busque la orientación correcta girando o invirtiendo la molécula: la enzima solo une el sustrato con una orientación determinada. [[K1 s. 18]]`;
      } else if (mod === 'T') {
        if (T < 35) c = '<b>Temperatura baja.</b> La forma del sitio activo se conserva, pero las moléculas tienen menos energía; la reacción es lenta (Nota del Atlas). El intervalo de temperatura óptimo de la cinética enzimática es estrecho. [[K1 s. 3]]';
        else if (T <= TOPT + 1 || d < 0.3) c = '<b>Cerca del óptimo.</b> La forma se conserva en gran medida y la actividad está cerca de su nivel máximo. [[K1 s. 3]]';
        else c = '<b>Temperatura alta.</b> La estructura de la proteína se altera (desnaturalización): la forma del sitio activo cambia, las cavidades no se ajustan al sustrato y la reacción se enlentece con rapidez. [[K1 s. 18]]';
      } else {
        if (Math.abs(PH - 7.4) < 0.5) c = '<b>pH óptimo.</b> La forma del sitio activo es adecuada para el sustrato. Las enzimas trabajan con eficacia en un intervalo estrecho de pH. [[K1 s. 2]]';
        else c = '<b>pH lejos del óptimo.</b> La forma del sitio activo cambia, el sustrato ya no encaja bien y la reacción se enlentece. Los valores extremos de pH alteran la estructura terciaria o cuaternaria de la proteína. [[K1 s. 18]] [[K1 s. 2]]';
      }
      if (c && c !== last) { cap.innerHTML = REF(c); last = c; }
    };
    const grafik = () => {
      const T_ = mod === 'T', x0 = T_ ? 0 : 4, x1 = T_ ? 60 : 10.6, X = (v) => 44 + ((v - x0) / (x1 - x0)) * 300, Y = (v) => 116 - v * 100;
      let dd = ''; for (let v = x0; v <= x1 + 1e-6; v += (x1 - x0) / 150) dd += (dd ? 'L' : 'M') + X(v).toFixed(1) + ',' + Y(T_ ? aT(v) : aPH(v)).toFixed(1);
      cv.setAttribute('d', dd);
      const tk = T_ ? [0, 10, 20, 30, 40, 50, 60] : [4, 5, 6, 7, 8, 9, 10];
      chTk.innerHTML = tk.map((t) => `<text class="f05-ax" x="${X(t).toFixed(1)}" y="132" text-anchor="middle">${t}</text>`).join('');
      chXl.textContent = T_ ? 'temperatura (°C)' : 'pH';
    };
    const mode = (m) => {
      mod = m; anim = null; last = '';
      el.querySelectorAll('[data-m]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.m === m)));
      el.querySelectorAll('.f05-ak-ctl').forEach((p) => { p.hidden = p.dataset.p !== m; });
      ch.toggleAttribute('hidden', m === 'oz'); // SVG öğesinde .hidden özelliği yok; öznitelik değişmeli
      if (m !== 'oz') { izo = 'L'; ang = IZO.L.map((g) => g[1]); hUp = true; kurGrp(); yer = yerHedef = 1; grafik(); ciz(); }
      else izoSec('L');
    };
    const izoSec = (z) => {
      izo = z; ang = IZO[z].map((g) => g[1]); hUp = true; anim = null; yer = yerHedef = 0; kurGrp();
      el.querySelectorAll('[data-z]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.z === z)));
      el.querySelector('[data-a="yer"]').textContent = 'Colocar';
      ciz();
    };
    const bitir = () => {
      if (!anim) return;
      if (anim.t === 'don') ang = anim.a0.map((a) => a + 120);
      if (anim.t === 'cev') { ang = ang.map((a) => 180 - a); hUp = !hUp; }
      anim = null;
    };
    el.addEventListener('click', (e) => {
      if (e.target.closest('.ref')) return;
      const mb = e.target.closest('[data-m]'); if (mb) { mode(mb.dataset.m); return; }
      const zb = e.target.closest('[data-z]'); if (zb) { izoSec(zb.dataset.z); return; }
      const a = e.target.closest('[data-a]'); if (!a) return;
      bitir();
      if (a.dataset.a === 'yer') { yerHedef = yerHedef ? 0 : 1; a.textContent = yerHedef ? 'Retirar' : 'Colocar'; if (RM) yer = yerHedef; }
      if (a.dataset.a === 'don') { if (RM) ang = ang.map((x) => x + 120); else anim = { t: 'don', u: 0, a0: ang.slice() }; }
      if (a.dataset.a === 'cev') { if (RM) { ang = ang.map((x) => 180 - x); hUp = !hUp; } else anim = { t: 'cev', u: 0 }; }
      last = ''; ciz();
    });
    el.addEventListener('input', (e) => {
      const r = e.target.closest('[data-r]'); if (!r) return;
      if (r.dataset.r === 'T') { T = +r.value; $('[data-o="T"]').textContent = T + ' °C'; }
      else { PH = +r.value; $('[data-o="pH"]').textContent = fmt(PH); }
      ciz();
    });
    kurGrp(); ciz();
    return ticker(el, (dt) => {
      let deg = false;
      if (yer !== yerHedef) { yer = yerHedef > yer ? Math.min(1, yer + dt / 0.8) : Math.max(0, yer - dt / 0.8); deg = true; }
      if (anim) {
        anim.u += dt / 0.7;
        if (anim.t === 'don') ang = anim.a0.map((x) => x + 120 * ease(Math.min(1, anim.u)));
        if (anim.u >= 1) { bitir(); last = ''; }
        deg = true;
      }
      if (deg) ciz();
    });
  };

  /* ---------- 3 · Karbonik anhidrazın katalitik döngüsü ---------- */
  VIZ.f05_ca = (el) => {
    // durumlar: 0 hazır · 1 su bağlı · 2 OH⁻ + His–H⁺ · 3 CO₂ cepte · 4 HCO₃⁻ çinkoda · 5 ürünler ayrıldı
    const ZN = [205, 194], HIS = [128, 150];
    const A = { // [x, y, opaklık] her durum için
      Ow: [[150, 46, 1], [205, 162, 1], [205, 162, 1], [205, 162, 1], [208, 160, 1], [300, 20, 0]],
      Ha: [[133, 36, 1], [189, 152, 1], [147, 136, 1], [147, 136, 1], [147, 136, 1], [112, 18, 0]],
      Hb: [[167, 36, 1], [221, 152, 1], [221, 152, 1], [221, 152, 1], [192, 148, 1], [284, 10, 0]],
      C: [[330, 52, 1], [330, 52, 1], [330, 52, 1], [292, 150, 1], [240, 142, 1], [330, 22, 0]],
      O1: [[310, 52, 1], [310, 52, 1], [310, 52, 1], [272, 150, 1], [240, 119, 1], [330, 0, 0]],
      O2: [[350, 52, 1], [350, 52, 1], [350, 52, 1], [312, 150, 1], [266, 150, 1], [356, 30, 0]],
    };
    const TUR = { Ow: 'O', Ha: 'H', Hb: 'H', C: 'C', O1: 'O', O2: 'O' };
    const BAG = [['Ow', 'Ha', [1, 1, 0, 0, 0, 0]], ['Ow', 'Hb', [1, 1, 1, 1, 1, 1]], ['C', 'O1', [1, 1, 1, 1, 1, 1]], ['C', 'O2', [1, 1, 1, 1, 1, 1]], ['Ow', 'C', [0, 0, 0, 0, 1, 1]], ['ZN', 'Ow', [0, 1, 1, 1, 1, 0], 'koor'], ['HIS', 'Ha', [0, 0, 1, 1, 1, 0]]];
    const ETK = [['H₂O', 'Ow', -42, 6, [1, 1, 0, 0, 0, 0]], ['OH⁻', 'Ow', 0, -24, [0, 0, 1, 1, 0, 0]], ['CO₂', 'C', 0, -18, [1, 1, 1, 1, 0, 0]], ['HCO₃⁻', 'C', 36, -22, [0, 0, 0, 0, 1, 0]]];
    const ILERI = [
      '<b>Listo.</b> En el sitio activo de la anhidrasa carbónica hay un ion de zinc (Zn²⁺), un residuo de histidina en la pared lateral y una cavidad que se ajusta exactamente a la molécula de CO₂. [[K1 s. 18]]',
      '<b>1 · El agua se une al zinc.</b> [[K1 s. 18]]',
      '<b>2 · La histidina arranca el H⁺.</b> El residuo de histidina vecino toma un H⁺ del agua; queda un OH⁻ muy activo unido al zinc. [[K1 s. 18]]',
      '<b>3 · El CO₂ se aloja en la cavidad.</b> La cavidad del sitio activo se ajusta exactamente a la molécula de CO₂; el CO₂ y el OH⁻ quedan ahora juntos. [[K1 s. 18]]',
      '<b>4 · Reacción.</b> Gracias a la proximidad, el OH⁻ se une rápidamente al CO₂; sobre el zinc se forma bicarbonato (HCO₃⁻). [[K1 s. 18]]',
      '<b>5 · El producto se libera.</b> El HCO₃⁻ se separa de la enzima y la histidina cede el H⁺ al medio. Resultado neto: CO₂ + H₂O → H⁺ + HCO₃⁻, es decir, H₂CO₃. La enzima no cambió químicamente y está lista para un nuevo ciclo: eso es un catalizador. [[K1 s. 18]]',
    ];
    const TERS = [
      '<b>Inversa 5 · Se libera el agua.</b> La misma enzima catalizó también la reacción inversa y de nuevo quedó inalterada: H₂CO₃ → CO₂ + H₂O. [[K1 s. 18]]',
      '<b>Inversa 4 · El agua se forma de nuevo.</b> La histidina devuelve el H⁺ al OH⁻ del zinc; se forma agua en el zinc.',
      '<b>Inversa 3 · Se libera el CO₂.</b> El CO₂ sale de la cavidad y pasa al medio. [[K1 s. 18]]',
      '<b>Inversa 2 · El HCO₃⁻ se disocia.</b> El CO₂ queda en la cavidad y el OH⁻ en el zinc.',
      '<b>Inversa 1 · Los productos vuelven.</b> El H⁺ se une a la histidina y el HCO₃⁻ al zinc. Si el CO₂ se retira del medio, como en el pulmón, la reacción neta se desplaza en este sentido. [[K1 s. 18]] [[K1 s. 38]]',
      '<b>Sentido inverso.</b> En el medio hay H⁺ y HCO₃⁻ (es decir, H₂CO₃); la enzima los convertirá en CO₂ y agua. [[K1 s. 18]]',
    ];
    const ADIM = ['Listo', '1 Agua', '2 H⁺ → His', '3 CO₂', '4 HCO₃⁻', '5 Liberación'];
    el.innerHTML = `<div class="viz-head"><div class="seg" role="group" aria-label="Sentido"><button type="button" data-y="1" aria-pressed="true">Directo: CO₂ + H₂O → H⁺ + HCO₃⁻</button><button type="button" data-y="-1" aria-pressed="false">Inverso</button></div>
      <div class="btn-row"><button type="button" class="btn ghost" data-a="geri" aria-label="Paso anterior">‹</button><button type="button" class="btn play" data-a="oyn">Pausar</button><button type="button" class="btn ghost" data-a="ileri" aria-label="Paso siguiente">›</button></div></div>
      <div class="f05-ca">
        <svg class="f05-ca-svg" viewBox="0 0 400 270" role="img" aria-label="Sitio activo de la anhidrasa carbónica: zinc, histidina, cavidad del CO₂ y ciclo catalítico">
          <path class="f05-prot" d="M0 270V122Q0 98 26 98H374Q400 98 400 122V270Z"/>
          <ellipse class="f05-oyuk" cx="205" cy="118" rx="80" ry="88"/>
          <ellipse class="f05-oyuk" cx="292" cy="150" rx="28" ry="16"/>
          <text class="f05-ca-l" x="368" y="200" text-anchor="end">cavidad del CO₂</text>
          <path class="f05-ca-ip" d="M300 186L298 168"/>
          <text class="f05-ca-l" x="84" y="256">proteína plegada</text>
          <text class="f05-ca-l" x="84" y="20">solución</text>
          ${[[-16, 22], [0, 28], [16, 22]].map(([dx, dy]) => `<line class="f05-lig" x1="${ZN[0]}" y1="${ZN[1]}" x2="${ZN[0] + dx}" y2="${ZN[1] + dy}"/>`).join('')}
          <g class="f05-bg">${BAG.map((b) => `<line class="${b[3] || ''}"/>`).join('')}</g>
          <polygon class="f05-his" points="${Array.from({ length: 5 }, (_, i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5; return (HIS[0] + 13 * Math.cos(a)).toFixed(1) + ',' + (HIS[1] + 13 * Math.sin(a)).toFixed(1); }).join(' ')}"/>
          <text class="f05-ca-his" x="${HIS[0] - 18}" y="${HIS[1] + 5}" text-anchor="end">His</text><text class="f05-ca-his f05-hisp" x="${HIS[0] - 17}" y="${HIS[1] - 2}">+</text>
          <circle class="f05-glow" r="20"/>
          <g class="f05-at">${Object.keys(A).map((k) => `<g data-k="${k}" class="a-${TUR[k]}"><circle r="${TUR[k] === 'H' ? 7.5 : 10.5}"/><text text-anchor="middle" y="${TUR[k] === 'H' ? 3.5 : 4.5}">${TUR[k]}</text></g>`).join('')}</g>
          <g class="f05-zn"><circle cx="${ZN[0]}" cy="${ZN[1]}" r="17"/><text x="${ZN[0]}" y="${ZN[1] + 4.5}" text-anchor="middle">Zn²⁺</text></g>
          <g class="f05-et">${ETK.map((e) => `<text text-anchor="middle">${e[0]}</text>`).join('')}</g>
        </svg>
        <div class="f05-ca-yan">
          <ol class="f05-adim">${ADIM.map((s, i) => `<li><button type="button" data-s="${i}">${s}</button></li>`).join('')}</ol>
          <div class="f05-sayac"><span>La misma molécula de enzima</span><b data-o="n">1.º ciclo</b><span class="small muted">sale inalterada en cada vuelta</span></div>
        </div>
      </div>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="viz-foot">${REF('Dibujo esquemático; no es una copia de la figura del libro. Los pasos directos siguen el orden del libro [[K1 s. 18]]. Nota del Atlas: a nivel del mecanismo, el producto se muestra como HCO₃⁻ y H⁺ (H₂CO₃ ⇌ H⁺ + HCO₃⁻ [[K1 s. 37]]); en la reacción inversa se invierte cada paso de la reacción directa. Las tres líneas cortas que unen el zinc a la proteína son esquemáticas.')}</p>`;
    const $ = (s) => el.querySelector(s);
    const at = {}; el.querySelectorAll('.f05-at > g').forEach((g) => { at[g.dataset.k] = g; });
    const bgl = [...el.querySelectorAll('.f05-bg line')], etl = [...el.querySelectorAll('.f05-et text')], glow = $('.f05-glow'), hisp = $('.f05-hisp');
    const cap = $('.viz-cap'), oyn = $('[data-a="oyn"]'), nO = $('[data-o="n"]'), chips = [...el.querySelectorAll('.f05-adim button')];
    const MOVE = 1.0, HOLD = 2.2, svgCa = $('.f05-ca-svg');
    const vb = () => svgCa.setAttribute('viewBox', el.clientWidth && el.clientWidth < 560 ? '72 4 322 262' : '0 0 400 270'); // dar ekranda sahneyi yakınlaştır
    vb(); window.addEventListener('resize', vb);
    let yon = 1, cur = 0, hedef = 0, u = 1, bek = 0, oyna = !RM, tur = 1, last = '';
    const ara = (k, a, b, f) => { const p = A[k][a], q = A[k][b]; return [lerp(p[0], q[0], f), lerp(p[1], q[1], f), lerp(p[2], q[2], f)]; };
    const ciz = () => {
      const f = ease(u), P = {};
      Object.keys(A).forEach((k) => { P[k] = ara(k, cur, hedef, f); const g = at[k]; g.setAttribute('transform', `translate(${P[k][0].toFixed(1)},${P[k][1].toFixed(1)})`); g.setAttribute('opacity', P[k][2].toFixed(2)); });
      P.ZN = [ZN[0], ZN[1], 1]; P.HIS = [HIS[0], HIS[1], 1];
      const st = (arr) => lerp(arr[cur], arr[hedef], f);
      BAG.forEach((b, i) => {
        const p = P[b[0]], q = P[b[1]], l = bgl[i];
        l.setAttribute('x1', p[0].toFixed(1)); l.setAttribute('y1', p[1].toFixed(1)); l.setAttribute('x2', q[0].toFixed(1)); l.setAttribute('y2', q[1].toFixed(1));
        l.setAttribute('opacity', (st(b[2]) * Math.min(p[2], q[2])).toFixed(2));
      });
      ETK.forEach((e, i) => { const p = P[e[1]]; etl[i].setAttribute('x', (p[0] + e[2]).toFixed(1)); etl[i].setAttribute('y', (p[1] + e[3]).toFixed(1)); etl[i].setAttribute('opacity', (st(e[4]) * p[2]).toFixed(2)); });
      glow.setAttribute('cx', P.Ow[0].toFixed(1)); glow.setAttribute('cy', P.Ow[1].toFixed(1)); glow.setAttribute('opacity', (st([0, 0, 1, 1, 0, 0]) * 0.9).toFixed(2));
      hisp.setAttribute('opacity', st([0, 0, 1, 1, 1, 0]).toFixed(2));
      const gor = u >= 1 ? hedef : (f < 0.5 ? cur : hedef);
      chips.forEach((c, i) => c.setAttribute('aria-pressed', String(i === gor)));
      nO.textContent = tur + '.º ciclo';
      if (u >= 1) {
        const c = yon > 0 ? ILERI[hedef] : TERS[hedef];
        if (c !== last) { cap.innerHTML = REF(c); last = c; }
      }
    };
    const adimAt = (dir, sayac) => {
      // dir: durum numarası yönünde +1 ya da −1; uçlarda döngü sarılır (durum 5 ≡ durum 0)
      if (u < 1) { cur = hedef; u = 1; }
      let s = hedef, t = s + dir;
      if (t > 5) { s = 0; t = 1; if (sayac) tur++; }
      if (t < 0) { s = 5; t = 4; if (sayac) tur++; }
      cur = s; hedef = t; u = RM ? 1 : 0; bek = 0;
    };
    const git = (s) => { cur = hedef = s; u = 1; bek = 0; ciz(); };
    const syncBtn = () => { oyn.textContent = oyna ? 'Pausar' : 'Reproducir'; };
    el.addEventListener('click', (e) => {
      if (e.target.closest('.ref')) return;
      const yb = e.target.closest('[data-y]');
      if (yb) {
        yon = +yb.dataset.y; el.querySelectorAll('[data-y]').forEach((b) => b.setAttribute('aria-pressed', String(b === yb)));
        tur = 1; last = ''; git(yon > 0 ? 0 : 5); return;
      }
      const sb = e.target.closest('[data-s]'); if (sb) { oyna = false; syncBtn(); git(+sb.dataset.s); return; }
      const a = e.target.closest('[data-a]'); if (!a) return;
      if (a.dataset.a === 'oyn') { oyna = !oyna; syncBtn(); bek = HOLD; }
      if (a.dataset.a === 'ileri') { oyna = false; syncBtn(); adimAt(yon, true); ciz(); }
      if (a.dataset.a === 'geri') { oyna = false; syncBtn(); adimAt(-yon, false); ciz(); }
    });
    git(0); syncBtn();
    const dur = ticker(el, (dt) => {
      if (u < 1) { u = Math.min(1, u + dt / MOVE); ciz(); return; }
      if (!oyna) return;
      bek += dt;
      if (bek >= HOLD) { adimAt(yon, true); ciz(); }
    });
    return () => { dur(); window.removeEventListener('resize', vb); };
  };

  /* ---------- 4 · Enzim sınıfları ---------- */
  VIZ.f05_sinif = (el) => {
    // öğe: [tür, etiket, x0, y0, x1, y1, op0, op1, genişlik, konum penceresi, opaklık penceresi]
    const m = (lbl, x0, y0, x1, y1, o0, o1, w, pw = [0, 1], ow = [0, 1], tur = 'm') => ({ tur, lbl, x0, y0, x1, y1, o0, o1, w, pw, ow });
    const d = (lbl, x0, y0, x1, y1, o0, o1, pw, ow) => m(lbl, x0, y0, x1, y1, o0, o1, 0, pw, ow, 'd');
    const FADE = [0.6, 0.85];
    const S = [
      { ad: 'Oxidorreductasas', ec: 1, tanim: 'Catalizan reacciones de oxidación y reducción (redox).', ornek: 'Etanol + NAD⁺ → acetaldehído + NADH + H⁺', oe: 'alcohol deshidrogenasa; el NAD⁺ acepta el ion hidruro (H⁻) [[K1 s. 19]]', bu: 'citocromo P450, monoaminooxidasa (MAO), alcohol deshidrogenasa, superóxido dismutasa',
        it: [m('Etanol', 80, 62, 80, 62, 1, 0, 84, [0, 1], FADE), m('Acetaldehído', 80, 62, 80, 62, 0, 1, 104, [0, 1], FADE), m('NAD⁺', 272, 62, 272, 62, 1, 0, 66, [0, 1], FADE), m('NADH', 272, 62, 272, 62, 0, 1, 66, [0, 1], FADE), d('H⁻', 118, 36, 250, 36, 1, 0, [0.05, 0.55], [0.6, 0.8]), d('H⁺', 100, 92, 176, 104, 0, 1, [0.3, 0.8], [0.3, 0.5])] },
      { ad: 'Transferasas', ec: 2, tanim: 'Transfieren grupos funcionales de una molécula a otra; por ejemplo, una cinasa transfiere un grupo fosfato.', ornek: 'Glucosa + ATP → glucosa-6-fosfato + ADP', oe: 'hexocinasa (con Mg²⁺) [[K1 s. 19]]', bu: 'cinasas (hexocinasa, fosfofructocinasa), COMT (transfiere un grupo metilo)',
        it: [m('Glucosa', 80, 62, 80, 62, 1, 0, 80, [0, 1], FADE), m('Glucosa-6-P', 80, 62, 80, 62, 0, 1, 104, [0, 1], FADE), m('ATP', 272, 62, 272, 62, 1, 0, 58, [0, 1], FADE), m('ADP', 272, 62, 272, 62, 0, 1, 58, [0, 1], FADE), d('P', 294, 38, 128, 38, 1, 1, [0.05, 0.6], [0, 1])] },
      { ad: 'Hidrolasas', ec: 3, tanim: 'Catalizan reacciones de hidrólisis: rompen un enlace por adición de agua.', ornek: 'Acetilcolina + H₂O → acetato + colina', oe: 'acetilcolinesterasa [[K1 s. 20]]', bu: 'acetilcolinesterasa, pseudocolinesterasa, esterasas que degradan el remifentanilo y el esmolol',
        it: [m('Acetilo', 146, 62, 84, 62, 1, 0, 64, [0.3, 0.8], FADE), m('Acetato', 146, 62, 84, 62, 0, 1, 64, [0.3, 0.8], FADE), m('Colina', 212, 62, 276, 62, 1, 1, 64, [0.3, 0.8], [0, 1]), m('enlace éster', 179, 30, 179, 30, 1, 0, 0, [0, 1], [0.1, 0.3], 't'), d('H₂O', 179, 104, 179, 104, 1, 0, [0, 1], [0.22, 0.4]), d('OH', 179, 104, 118, 38, 0, 1, [0.3, 0.8], [0.22, 0.4]), d('H', 179, 104, 244, 38, 0, 1, [0.3, 0.8], [0.22, 0.4])] },
      { ad: 'Liasas', ec: 4, tanim: 'Rompen enlaces por vías distintas de la hidrólisis y la oxidación.', ornek: 'H₂CO₃ → CO₂ + H₂O', oe: 'anhidrasa carbónica; no se añade agua ni hay oxidación', bu: 'anhidrasa carbónica',
        it: [m('H₂CO₃', 180, 62, 180, 62, 1, 0, 80, [0, 1], [0.15, 0.4]), m('CO₂', 180, 62, 96, 62, 0, 1, 62, [0.15, 0.75], [0.15, 0.4]), m('H₂O', 180, 62, 264, 62, 0, 1, 62, [0.15, 0.75], [0.15, 0.4])] },
      { ad: 'Isomerasas', ec: 5, tanim: 'Catalizan la interconversión de los isómeros de una molécula.', ornek: 'Glucosa-6-fosfato ⇌ fructosa-6-fosfato', oe: 'glucosa-6-fosfato isomerasa (segundo paso de la glucólisis)', bu: 'sin ejemplo en este capítulo',
        it: [m('6', 180, 54, 180, 54, 1, 0, 0, [0, 1], [0.35, 0.65], 'p6'), m('5', 180, 54, 180, 54, 0, 1, 0, [0, 1], [0.35, 0.65], 'p5'), m('Glucosa-6-P', 180, 108, 180, 108, 1, 0, 110, [0, 1], [0.35, 0.65]), m('Fructosa-6-P', 180, 108, 180, 108, 0, 1, 110, [0, 1], [0.35, 0.65])] },
      { ad: 'Ligasas', ec: 6, tanim: 'Unen dos moléculas con un enlace covalente usando la energía de la hidrólisis de ATP.', ornek: 'Acetil-CoA + HCO₃⁻ + ATP → malonil-CoA + ADP + Pᵢ', oe: 'acetil-CoA carboxilasa; en el libro, ejemplo de enzima que usa coenzima A [[K1 s. 19]]', bu: 'acetil-CoA carboxilasa',
        it: [m('Acetil-CoA', 70, 46, 146, 46, 1, 0, 96, [0.25, 0.65], [0.65, 0.85]), m('HCO₃⁻', 292, 46, 222, 46, 1, 0, 62, [0.25, 0.65], [0.65, 0.85]), m('Malonil-CoA', 180, 46, 180, 46, 0, 1, 114, [0, 1], [0.65, 0.85]), m('ATP', 180, 104, 180, 104, 1, 0, 58, [0, 1], [0.1, 0.35]), m('ADP + Pᵢ', 180, 104, 180, 104, 0, 1, 88, [0, 1], [0.1, 0.35])] },
      { ad: 'Translocasas', ec: 7, atlas: true, tanim: 'Catalizan el transporte de iones o moléculas a través de las membranas. No figuran en el libro; la IUBMB las añadió en 2018 como séptima clase.', ornek: '3 Na⁺ hacia fuera de la célula, 2 K⁺ hacia dentro; ATP → ADP + Pᵢ', oe: 'Na⁺/K⁺-ATPasa', bu: 'sin ejemplo en este capítulo (la Na⁺/K⁺-ATPasa aparece en el capítulo 4)',
        it: [m('', 180, 54, 180, 54, 1, 1, 0, [0, 1], [0, 1], 'zar'), m('intracelular', 16, 16, 16, 16, 1, 1, 0, [0, 1], [0, 1], 'ts'), m('extracelular', 344, 16, 344, 16, 1, 1, 0, [0, 1], [0, 1], 'te'),
          d('Na⁺', 112, 28, 250, 28, 1, 1, [0.1, 0.7], [0, 1]), d('Na⁺', 92, 56, 270, 56, 1, 1, [0.15, 0.75], [0, 1]), d('Na⁺', 112, 84, 250, 84, 1, 1, [0.2, 0.8], [0, 1]), d('K⁺', 262, 42, 98, 42, 1, 1, [0.2, 0.8], [0, 1]), d('K⁺', 262, 70, 98, 70, 1, 1, [0.25, 0.85], [0, 1]),
          m('ATP', 80, 112, 80, 112, 1, 0, 58, [0, 1], [0.1, 0.35]), m('ADP + Pᵢ', 80, 112, 80, 112, 0, 1, 88, [0, 1], [0.1, 0.35])] },
    ];
    el.innerHTML = `<div class="f05-sn">
        <div class="f05-sn-grid">${S.map((s, i) => `<button type="button" data-i="${i}" class="${s.atlas ? 'atlas' : ''}" aria-pressed="false"><span class="ec">EC ${s.ec}${s.atlas ? ' · Nota del Atlas' : ''}</span><b>${s.ad}</b></button>`).join('')}</div>
        <div class="f05-sn-sahne">
          <svg class="f05-sn-svg" viewBox="0 0 360 130" role="img" aria-label="Reacción esquemática de la clase de enzima seleccionada"></svg>
          <p class="f05-sn-eq"></p>
        </div>
      </div>
      <div class="f05-sn-det card" aria-live="polite"></div>
      <p class="viz-foot">${REF('Las definiciones de las clases proceden del libro [[K1 s. 19]]. Las reacciones de ejemplo y la correspondencia con «las enzimas de este capítulo» son notas del Atlas (según la clasificación de la IUBMB). Las figuras son esquemáticas; no muestran la estructura real de las moléculas.')}</p>`;
    const svg = el.querySelector('.f05-sn-svg'), eq = el.querySelector('.f05-sn-eq'), det = el.querySelector('.f05-sn-det'), btns = [...el.querySelectorAll('.f05-sn-grid button')];
    const poli = (n, r) => Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / n; return (r * Math.cos(a)).toFixed(1) + ',' + (r * Math.sin(a)).toFixed(1); }).join(' ');
    let sec = 0, t = 0, oto = !RM, otoT = 0, els = [];
    const kur = (i) => {
      sec = i; t = 0;
      const s = S[i];
      btns.forEach((b, j) => b.setAttribute('aria-pressed', String(j === i)));
      svg.innerHTML = s.it.map((q) => {
        if (q.tur === 'm') { const w = Math.max(q.w, q.lbl.length * 8.2 + 22); return `<g class="f05-m"><rect x="${-w / 2}" y="-14" width="${w}" height="28" rx="14"/><text text-anchor="middle" y="5">${q.lbl}</text></g>`; }
        if (q.tur === 'd') return `<g class="f05-d"><circle r="${q.lbl.length > 2 ? 15 : 12}"/><text text-anchor="middle" y="4.5">${q.lbl}</text></g>`;
        if (q.tur === 'p6' || q.tur === 'p5') return `<g class="f05-pl"><polygon points="${poli(q.tur === 'p6' ? 6 : 5, 30)}"/><text text-anchor="middle" y="5">${q.tur === 'p6' ? 'piranoz' : 'furanoz'}</text></g>`;
        if (q.tur === 'zar') return '<g class="f05-zar"><rect x="-13" y="-48" width="26" height="96" rx="6"/></g>';
        if (q.tur === 't' || q.tur === 'ts' || q.tur === 'te') return `<g><text class="f05-sn-t" text-anchor="${q.tur === 'ts' ? 'start' : q.tur === 'te' ? 'end' : 'middle'}">${q.lbl}</text></g>`;
        return '<g></g>';
      }).join('');
      els = [...svg.children];
      eq.innerHTML = `<b>${esc(s.ornek)}</b>`;
      det.innerHTML = `<span class="tag ${s.atlas ? 'warn' : 'basic'}">EC ${s.ec}${s.atlas ? ' · Nota del Atlas' : ''}</span><h3 style="margin-top:8px">${s.ad}</h3><p>${REF(s.tanim + (s.atlas ? '' : ' [[K1 s. 19]]'))}</p><p class="small" style="margin-top:8px"><b>Reacción de ejemplo (atlas):</b> ${REF(s.ornek + ' · ' + s.oe)}</p><p class="small" style="margin-top:6px"><b>Entre las enzimas de este capítulo (Nota del Atlas):</b> ${esc(s.bu)}.</p>`;
      ciz();
    };
    const ciz = () => {
      const s = S[sec], CYC = 4.4, tt = t % CYC, f = RM ? 1 : clamp((tt - 0.7) / 2.0, 0, 1);
      s.it.forEach((q, i) => {
        const pf = ease(clamp((f - q.pw[0]) / (q.pw[1] - q.pw[0]), 0, 1)), of = ease(clamp((f - q.ow[0]) / (q.ow[1] - q.ow[0]), 0, 1));
        const x = lerp(q.x0, q.x1, pf), y = lerp(q.y0, q.y1, pf), sc = q.tur === 'p6' ? lerp(1, 0.7, of) : q.tur === 'p5' ? lerp(0.7, 1, of) : 1;
        els[i].setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${sc.toFixed(3)})`);
        els[i].setAttribute('opacity', lerp(q.o0, q.o1, of).toFixed(2));
      });
    };
    el.addEventListener('click', (e) => { if (e.target.closest('.ref')) return; const b = e.target.closest('.f05-sn-grid button'); if (b) { oto = false; kur(+b.dataset.i); } });
    kur(0);
    return ticker(el, (dt) => {
      if (RM) return;
      t += dt;
      if (oto) { otoT += dt; if (otoT > 8.8) { otoT = 0; kur((sec + 1) % S.length); return; } }
      ciz();
    });
  };

  /* ---------- 5 · Kolinesterazlar: AChE ve neostigmin · psödokolinesteraz ve süksametonyum ---------- */
  VIZ.f05_kolin = (el) => {
    const RX = [60, 112, 164, 216, 268, 320], EX = [86, 138, 190, 242, 294], RY = 190, EY = 160;
    const KA = 0.3, KB = 1 / 6, KD = 0.15, PULS = 1.6;
    el.innerHTML = `<div class="viz-head"><div class="seg" role="group" aria-label="Vista"><button type="button" data-g="nmk" aria-pressed="true">Unión: AChE y neostigmina</button><button type="button" data-g="pl" aria-pressed="false">Plasma: pseudocolinesterasa</button></div></div>
      <div class="f05-ko" data-p="nmk">
        <svg class="f05-ko-svg" viewBox="0 0 380 250" role="img" aria-label="Unión neuromuscular: liberación de ACh, acetilcolinesterasa, receptores nicotínicos y relajante muscular competitivo">
          <rect class="f05-sinir" x="26" y="6" width="328" height="60" rx="20"/>
          <text class="f05-ko-l b" x="42" y="30">terminal nerviosa motora</text>
          ${[206, 248, 290, 332].map((x) => `<circle class="f05-vez" cx="${x}" cy="38" r="10"/>`).join('')}
          <text class="f05-ko-l m" x="372" y="122" text-anchor="end">espacio sináptico</text>
          <rect class="f05-kas" x="14" y="${RY}" width="352" height="56"/>
          <text class="f05-ko-l r" x="26" y="236">membrana muscular · placa motora</text>
          ${RX.map((x) => `<path class="f05-res" d="M${x - 13} ${RY - 16}V${RY}H${x + 13}V${RY - 16}"/>`).join('')}
          <g class="f05-slot">${RX.map((x) => `<g transform="translate(${x},${RY - 7})"><circle class="sa" r="6"/><rect class="sb" x="-6" y="-6" width="12" height="12" transform="rotate(45)"/></g>`).join('')}</g>
          <g class="f05-ache">${EX.map((x) => `<g transform="translate(${x},${EY})"><path class="pc" d="M0 0L11 -6A12.5 12.5 0 1 0 11 6Z"/><rect class="neo" x="2" y="-4" width="8" height="8" rx="1.5"/></g>`).join('')}</g>
          <g class="f05-ach"></g><g class="f05-ndm"></g>
        </svg>
        <div class="f05-ko-yan">
          <div class="btn-row"><button type="button" class="btn ghost f05-tg" data-t="nd" aria-pressed="false">Relajante no despolarizante</button><button type="button" class="btn ghost f05-tg" data-t="neo" aria-pressed="false">Neostigmina</button></div>
          <div class="f05-key" style="margin-top:12px"><span><i class="ka"></i>ACh</span><span><i class="kb"></i>relajante</span><span><i class="ke"></i>AChE</span><span><i class="kn"></i>neostigmina</span></div>
          <div class="f05-ko-bar"><span>receptores ocupados por ACh</span><span class="trk"><i class="a"></i></span><b data-o="a">0%</b></div>
          <div class="f05-ko-bar"><span>receptores ocupados por el relajante</span><span class="trk"><i class="b"></i></span><b data-o="b">0%</b></div>
          <div class="f05-ko-bar"><span>nivel relativo de ACh en la hendidura</span><span class="trk"><i class="c"></i></span><b data-o="c"></b></div>
        </div>
      </div>
      <div class="f05-ko" data-p="pl" hidden>
        <svg class="f05-pl-svg" viewBox="0 0 380 216" role="img" aria-label="Nivel plasmático de succinilcolina: al disminuir la actividad de la pseudocolinesterasa, el nivel permanece más tiempo por encima del umbral de bloqueo">
          <rect class="f05-ch-bg" x="46" y="12" width="320" height="150" rx="6"/>
          <line class="f05-esik" x1="46" x2="366"/><text class="f05-ax f05-esik-t" x="40" text-anchor="end">umbral</text>
          <path class="f05-pl-n"/><path class="f05-pl-c"/><circle class="f05-pl-p" r="5.5"/>
          <text class="f05-ax" x="40" y="168" text-anchor="end">0</text>
          <text class="f05-ax" x="18" y="90" text-anchor="middle" transform="rotate(-90 18 90)">nivel plasmático</text>
          <text class="f05-ax" x="48" y="182">bloqueo con actividad normal</text><line class="f05-sure n" y1="188" y2="188" x1="46"/>
          <text class="f05-ax f05-sure-t" x="48" y="203"></text><line class="f05-sure c" y1="209" y2="209" x1="46"/>
          <text class="f05-ax" x="366" y="176" text-anchor="end">tiempo →</text>
        </svg>
        <div class="f05-ko-yan">
          <label class="f05-rng"><span>Actividad de la pseudocolinesterasa <b data-o="pk">100%</b></span><input type="range" min="5" max="100" step="5" value="100" data-r="pk"></label>
          <div class="f05-durum" data-o="du"></div>
        </div>
      </div>
      <p class="viz-cap" aria-live="polite"></p>
      <p class="viz-foot" data-o="foot"></p>`;
    const $ = (s) => el.querySelector(s);
    const cap = $('.viz-cap'), foot = $('[data-o="foot"]'), achG = $('.f05-ach'), ndG = $('.f05-ndm');
    const slotA = [...el.querySelectorAll('.f05-slot .sa')], slotB = [...el.querySelectorAll('.f05-slot .sb')], ache = [...el.querySelectorAll('.f05-ache > g')];
    const O = {}; el.querySelectorAll('[data-o]').forEach((b) => { O[b.dataset.o] = b; });
    const bars = { a: $('.f05-ko-bar .a'), b: $('.f05-ko-bar .b'), c: $('.f05-ko-bar .c') };
    let gor = 'nmk', nd = false, neo = false, A = 0, B = 0, tp = 0, tA = 0, tB = 0, slot = RX.map(() => 0), par = [], ndp = [], last = '', pk = 1, pt = 0;
    const kh = () => (neo ? 0.05 : 2.5);
    // görsel ACh tanecikleri
    const MAXP = 34;
    achG.innerHTML = Array.from({ length: MAXP }, () => '<circle r="3.6"/>').join('');
    ndG.innerHTML = Array.from({ length: 5 }, () => '<rect x="-5" y="-5" width="10" height="10" transform="rotate(45)"/>').join('');
    const achC = [...achG.children], ndC = [...ndG.children];
    const yeniP = (ust) => ({ x: lerp(60, 320, Math.random()), y: ust ? 70 : lerp(76, 170, Math.random()), vx: (Math.random() - 0.5) * 30, vy: ust ? 40 + Math.random() * 30 : (Math.random() - 0.5) * 30, o: 1, olu: false });
    for (let i = 0; i < 5; i++) ndp.push(yeniP(false));
    const kararli = () => { const per = PULS, k = kh() + KD; return (1 / per) / k; }; // ortalama ACh (RM için)
    const nmkCiz = () => {
      const den = 1 + A / KA + B / KB, thA = A / KA / den, thB = B / KB / den;
      tA += (thA - tA) * 0.25; tB += (thB - tB) * 0.25;
      // reseptör yuvaları
      const nA = Math.round(tA * 6), nB = Math.min(6 - nA, Math.round(tB * 6));
      const sayA = slot.filter((v) => v === 1).length, sayB = slot.filter((v) => v === 2).length;
      const bos = () => slot.map((v, i) => (v === 0 ? i : -1)).filter((i) => i >= 0);
      const sec = (arr) => arr[Math.floor(Math.random() * arr.length)];
      if (sayA > nA) slot[sec(slot.map((v, i) => (v === 1 ? i : -1)).filter((i) => i >= 0))] = 0;
      if (sayB > nB) slot[sec(slot.map((v, i) => (v === 2 ? i : -1)).filter((i) => i >= 0))] = 0;
      if (slot.filter((v) => v === 2).length < nB && bos().length) slot[sec(bos())] = 2;
      if (slot.filter((v) => v === 1).length < nA && bos().length) slot[sec(bos())] = 1;
      slot.forEach((v, i) => { slotA[i].setAttribute('opacity', v === 1 ? 1 : 0); slotB[i].setAttribute('opacity', v === 2 ? 1 : 0); });
      ache.forEach((g) => g.classList.toggle('inh', neo));
      achC.forEach((c, i) => { const p = par[i]; if (!p) { c.setAttribute('opacity', 0); return; } c.setAttribute('cx', p.x.toFixed(1)); c.setAttribute('cy', p.y.toFixed(1)); c.setAttribute('opacity', p.o.toFixed(2)); });
      ndC.forEach((c, i) => { const p = ndp[i]; c.setAttribute('transform', `translate(${p.x.toFixed(1)},${p.y.toFixed(1)}) rotate(45)`); c.setAttribute('opacity', (B * 0.95).toFixed(2)); });
      O.a.textContent = pct(tA) + '\x25'; O.b.textContent = pct(tB) + '\x25'; bars.a.style.width = pct(tA) + '%'; bars.b.style.width = pct(tB) + '%';
      const cr = clamp(A / 4, 0, 1); bars.c.style.width = (cr * 100).toFixed(0) + '%'; O.c.textContent = cr > 0.66 ? 'alto' : cr > 0.25 ? 'orta' : 'bajo';
      let c;
      if (!nd && !neo) c = '<b>Transmisión normal.</b> La ACh liberada de la terminación nerviosa se une a los receptores; la AChE del espacio sináptico la hidroliza con rapidez y la transmisión termina. [[K1 s. 20]]';
      else if (!nd && neo) c = '<b>Neostigmina, sin relajante.</b> Como la AChE está inhibida, la ACh se acumula en el espacio y mantiene ocupados los receptores durante más tiempo. [[K1 s. 20]]';
      else if (nd && !neo) c = '<b>Bloqueo no despolarizante.</b> El relajante ocupa la mayoría de los receptores; la ACh liberada solo llega a un pequeño número de ellos y la AChE la degrada con rapidez. [[K1 s. 20]]';
      else c = '<b>Reversión con neostigmina.</b> La neostigmina inhibe de forma reversible la AChE; la ACh aumenta en el espacio y desplaza competitivamente de sus receptores al relajante no despolarizante. [[K1 s. 20]]';
      if (c !== last) { cap.innerHTML = REF(c); last = c; }
    };
    const nmkAdim = (dt) => {
      tp += dt;
      if (tp >= PULS) { tp -= PULS; A += 1; const k = Math.min(12, MAXP - par.length); for (let i = 0; i < k; i++) par.push(yeniP(true)); }
      A -= A * (kh() + KD) * dt; B += ((nd ? 1 : 0) - B) * (1 - Math.exp(-dt / 1.2));
      const hedef = Math.round(clamp(A, 0, 4.8) * 7);
      // fazla tanecikleri AChE yanında "yık"
      let fazla = par.filter((p) => !p.olu).length - hedef;
      if (fazla > 0) {
        const aday = par.filter((p) => !p.olu).map((p) => ({ p, dd: neo ? Math.random() : Math.min(...EX.map((x) => Math.hypot(p.x - x, p.y - EY))) })).sort((a, b) => a.dd - b.dd);
        for (let i = 0; i < fazla && i < aday.length; i++) aday[i].p.olu = true;
      }
      par.forEach((p) => {
        p.vx += (Math.random() - 0.5) * 160 * dt; p.vy += (Math.random() - 0.5) * 160 * dt + 18 * dt;
        p.vx *= 0.96; p.vy *= 0.96; p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.y < 72) { p.y = 72; p.vy = Math.abs(p.vy); } if (p.y > RY - 20) { p.y = RY - 20; p.vy = -Math.abs(p.vy); }
        if (p.x < 22) { p.x = 22; p.vx = Math.abs(p.vx); } if (p.x > 358) { p.x = 358; p.vx = -Math.abs(p.vx); }
        if (p.olu) p.o -= dt * 4;
      });
      par = par.filter((p) => p.o > 0);
      ndp.forEach((p) => { p.vx += (Math.random() - 0.5) * 90 * dt; p.vy += (Math.random() - 0.5) * 90 * dt; p.vx *= 0.95; p.vy *= 0.95; p.x = clamp(p.x + p.vx * dt, 30, 350); p.y = clamp(p.y + p.vy * dt, 84, 150); });
    };
    // plazma görünümü
    const X0 = 46, X1 = 366, YT = 24, YB = 162, C0 = 10, ESIK = 1, K = Math.LN10; // normalde süre = 1 birim
    const Yc = (c) => YB - (c / C0) * (YB - YT);
    const sure = (a) => Math.LN10 / (K * a);
    const plCiz = () => {
      const D = sure(pk), XM = Math.max(1.6, D * 1.25), X = (t) => X0 + (t / XM) * (X1 - X0);
      const yolu = (a) => { let s = ''; for (let i = 0; i <= 120; i++) { const t = (i / 120) * XM; s += (i ? 'L' : 'M') + X(t).toFixed(1) + ',' + Yc(C0 * Math.exp(-K * a * t)).toFixed(1); } return s; };
      $('.f05-pl-n').setAttribute('d', yolu(1)); $('.f05-pl-c').setAttribute('d', yolu(pk));
      const ye = Yc(ESIK); el.querySelector('.f05-esik').setAttribute('y1', ye); el.querySelector('.f05-esik').setAttribute('y2', ye); el.querySelector('.f05-esik-t').setAttribute('y', ye + 4);
      const sn = el.querySelector('.f05-sure.n'), sc = el.querySelector('.f05-sure.c'), st = el.querySelector('.f05-sure-t');
      sn.setAttribute('x2', X(1).toFixed(1)); sc.setAttribute('x2', X(D).toFixed(1));
      st.textContent = pk >= 0.999 ? 'bloqueo del paciente: igual al normal' : 'bloqueo del paciente';
      const tc = RM ? D * 0.5 : Math.min(1, (pt % 7) / 6) * XM, cc = C0 * Math.exp(-K * pk * tc);
      const pp = el.querySelector('.f05-pl-p'); pp.setAttribute('cx', X(tc).toFixed(1)); pp.setAttribute('cy', Yc(cc).toFixed(1));
      O.pk.textContent = Math.round(pk * 100) + '\x25';
      O.du.innerHTML = cc > ESIK ? '<b class="f05-par">la parálisis continúa</b>' : '<b class="f05-don">la fuerza muscular vuelve</b>';
      const c = pk >= 0.9 ? '<b>Pseudocolinesterasa normal.</b> La enzima plasmática degrada con rapidez la succinilcolina (y el mivacurio); el nivel del fármaco desciende pronto por debajo del umbral de bloqueo y la parálisis es breve. [[K1 s. 20]]'
        : '<b>Actividad reducida.</b> El fármaco se degrada más despacio en el plasma, el nivel permanece más tiempo por encima del umbral y la parálisis se prolonga. En pacientes sin la enzima o con actividad reducida, este cuadro se llama apnea por succinilcolina. [[K1 s. 20]]';
      if (c !== last) { cap.innerHTML = REF(c); last = c; }
    };
    const FOOT = {
      nmk: 'Modelo esquemático (Nota del Atlas): unión competitiva; la velocidad de degradación de la ACh es proporcional a la actividad de la AChE; las cifras son relativas. El mecanismo procede del libro. [[K1 s. 20]]',
      pl: 'Modelo esquemático (Nota del Atlas): se supuso que el nivel plasmático disminuye a una velocidad proporcional a la actividad enzimática; los ejes son relativos y no se da una duración real. El cuadro clínico procede del libro. [[K1 s. 20]]',
    };
    const goster = (g) => {
      gor = g; last = '';
      el.querySelectorAll('[data-g]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.g === g)));
      el.querySelectorAll('.f05-ko').forEach((p) => { p.hidden = p.dataset.p !== g; });
      foot.innerHTML = REF(FOOT[g]);
      if (g === 'pl') plCiz(); else nmkCiz();
    };
    el.addEventListener('click', (e) => {
      if (e.target.closest('.ref')) return;
      const g = e.target.closest('[data-g]'); if (g) { goster(g.dataset.g); return; }
      const t = e.target.closest('[data-t]'); if (!t) return;
      if (t.dataset.t === 'nd') nd = !nd; else neo = !neo;
      t.setAttribute('aria-pressed', String(t.dataset.t === 'nd' ? nd : neo));
      if (RM) { A = kararli() * 1.4; B = nd ? 1 : 0; tA = tB = 0; }
      nmkCiz();
    });
    el.addEventListener('input', (e) => { const r = e.target.closest('[data-r]'); if (!r) return; pk = +r.value / 100; pt = 0; plCiz(); });
    if (RM) A = kararli() * 1.4;
    goster('nmk');
    return ticker(el, (dt) => {
      if (gor === 'nmk') { if (!RM) nmkAdim(dt); nmkCiz(); }
      else { pt += dt; plCiz(); }
    });
  };

  /* ---------- 6 · Kofaktör ve koenzim: sınıflama ağacı (docs/tasarim/fiz05.md) ---------- */
  VIZ.f05_kofaktor = (el) => {
    const CAP = {
      prot: '<b>Solo proteína.</b> Algunas enzimas están formadas solo por proteína y catalizan la reacción por sí solas. [[K1 s. 19]]',
      kof: '<b>Cofactor.</b> Otras enzimas necesitan, para su actividad, moléculas auxiliares no proteicas, los cofactores. El cofactor puede ser inorgánico u orgánico. [[K1 s. 19]]',
      zn: '<b>Zn²⁺ · anhidrasa carbónica.</b> El agua se une al zinc del sitio activo; cuando la histidina toma el H⁺, queda un OH⁻ activo en el zinc (figura de la AC, más arriba). [[K1 s. 18–19]]',
      fe: '<b>Fe²⁺ · citocromo P450.</b> Según el libro, todas las enzimas del grupo P450 contienen hierro; esta superfamilia metaboliza la mayoría de los fármacos anestésicos. [[K1 s. 19–20]]',
      co: '<b>Co²⁺ · vitamina B₁₂.</b> En la lista del libro, la vitamina B₁₂ contiene cobalto. [[K1 s. 19]]',
      cu: '<b>Cu²⁺ · superóxido dismutasa.</b> En la lista del libro, la superóxido dismutasa contiene cobre. [[K1 s. 19]]',
      mg: '<b>Mg²⁺ · hexocinasa.</b> En la lista del libro, la hexocinasa contiene magnesio. [[K1 s. 19]]',
      coa: '<b>Coenzima A (CoA).</b> Coenzima que muchas enzimas (p. ej., la acetil-CoA carboxilasa) usan para transferir el grupo acilo. [[K1 s. 19]]',
      nad: '<b>NAD⁺ (dinucleótido de nicotinamida y adenina).</b> Coenzima que acepta el ion hidruro (H⁻); se usa, por ejemplo, junto con la alcohol deshidrogenasa. [[K1 s. 19]]',
    };
    const ION = [['zn', 'Zn²⁺', ['anhidrasa', 'carbónica']], ['fe', 'Fe²⁺', ['citocromo', 'grupo P450', '(todos)']], ['co', 'Co²⁺', ['B₁₂', 'vitamina']], ['cu', 'Cu²⁺', ['superóxido', 'dismutasa']], ['mg', 'Mg²⁺', ['hexocinasa']]];
    const KO = [['coa', 'CoA (coenzima A)', 'lleva un grupo acilo', 'p. ej., acetil-CoA carboxilasa'], ['nad', 'NAD⁺', 'acepta el ion hidruro (H⁻)', 'p. ej., alcohol deshidrogenasa']];
    const INOR = ION.map((i) => i[0]).join(' '), ORG = 'coa nad', ALT = INOR + ' ' + ORG, HEPSI = 'prot kof ' + ALT;
    const RENK = { prot: '--c-basic', kof: '--accent', coa: '--c-clin', nad: '--c-clin' };
    ION.forEach((i) => { RENK[i[0]] = '--c-basic'; });
    const bt = (k, p) => `role="button" tabindex="0" aria-pressed="false" data-k="${k}" data-p="${p}"`;
    // protein lekesi (+ isteğe bağlı kofaktör dairesi) — cx, cy merkez
    const blob = (cx, cy, kof) => {
      const r = 17, n = 40, pts = [];
      for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, rr = r + 1.8 * Math.sin(3 * a) + 1.1 * Math.cos(5 * a); pts.push((cx + rr * Math.cos(a)).toFixed(1) + ',' + (cy + rr * Math.sin(a)).toFixed(1)); }
      const nx = cx + 12, ny = cy - 12;
      return `<g class="f05-kf-blob"><polygon points="${pts.join(' ')}"/><circle class="f05-kf-centik" cx="${nx}" cy="${ny}" r="7.5"/>${kof ? `<circle class="f05-kf-kofd" cx="${nx}" cy="${ny}" r="5.5"/>` : ''}</g>`;
    };
    const ln = (d, p) => `<path class="f05-kf-ln" data-p="${p}" d="${d}"/>`;
    const kutu = (k, p, x, y, w, h, cls, baslik, alt, ikon) => `<g class="f05-kf-kt ${cls}" ${k ? bt(k, p) : `data-p="${p}"`}>
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/>${ikon || ''}
        <text class="f05-kf-b" x="${ikon ? x + 56 : x + w / 2}" y="${alt.length ? y + 23 : y + h / 2 + 5}" text-anchor="${ikon ? 'start' : 'middle'}">${baslik}</text>
        ${alt.map((s, i) => `<text class="f05-kf-s" x="${ikon ? x + 56 : x + w / 2}" y="${y + 41 + i * 14}" text-anchor="${ikon ? 'start' : 'middle'}">${s}</text>`).join('')}</g>`;
    const IX = [44, 122, 200, 278, 356];
    const svg = `<svg class="f05-kf-svg" viewBox="0 0 640 360" role="img" aria-label="Clasificación de los cofactores: enzimas solo de proteína y enzimas que requieren cofactor; iones metálicos inorgánicos Zn, Fe, Co, Cu, Mg y coenzimas orgánicas CoA y NAD⁺">
      <defs><marker id="f05-kf-ok" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0L8,4L0,8z" class="f05-kf-okuc"/></marker></defs>
      <g class="f05-kf-lns">
        ${ln('M320,50V60', HEPSI)}${ln('M320,60H126V70', 'prot')}${ln('M320,60H430V70', 'kof ' + ALT)}
        ${ln('M430,136V144', ALT)}${ln('M430,144H250V154', INOR)}${ln('M430,144H520V154', ORG)}
        ${ln('M250,206V216', INOR)}${IX.map((x, i) => ln(`M250,216H${x}V230`, ION[i][0])).join('')}
        ${ln('M520,206V214H418', ORG)}${ln('M418,214V253H430', 'coa')}${ln('M418,214V319H430', 'nad')}
      </g>
      ${kutu('', HEPSI, 262, 16, 116, 34, 'kok', 'Enzima', [])}
      ${kutu('prot', 'prot', 16, 70, 220, 66, 'prot', 'Solo proteína', ['cataliza la reacción', 'por sí sola'], blob(44, 103, false))}
      ${kutu('kof', 'kof ' + ALT, 316, 70, 228, 66, 'kofk', 'Proteína + cofactor', ['requiere una molécula', 'auxiliar no proteica'], blob(344, 103, true))}
      ${kutu('', INOR, 150, 154, 200, 52, 'inor', 'Inorgánico · ion metálico', ['metal del sitio activo'])}
      ${kutu('', ORG, 410, 154, 220, 52, 'org', 'Orgánico · coenzima', ['el cofactor orgánico se llama coenzima'])}
      ${ION.map(([k, ion, et], i) => `<g class="f05-kf-ion" ${bt(k, k)}><circle cx="${IX[i]}" cy="252" r="22"/><text class="f05-kf-iy" x="${IX[i]}" y="257" text-anchor="middle">${ion}</text>${et.map((s, j) => `<text class="f05-kf-s" x="${IX[i]}" y="${292 + j * 14}" text-anchor="middle">${s}</text>`).join('')}</g>`).join('')}
      ${KO.map(([k, ad, a1, a2], i) => { const y = i ? 292 : 226; return `<g class="f05-kf-ko" ${bt(k, k)}><rect x="430" y="${y}" width="202" height="54" rx="10"/>
        <text class="f05-kf-b" x="440" y="${y + 19}">${ad}</text><text class="f05-kf-s" x="440" y="${y + 35}">${a1}</text><text class="f05-kf-s" x="440" y="${y + 48}">${a2}</text>
        ${i ? `<text class="f05-kf-ik" x="532" y="${y + 19}">H⁻</text><path class="f05-kf-oki" d="M549,${y + 15}H568" marker-end="url(#f05-kf-ok)"/><text class="f05-kf-ik" x="572" y="${y + 19}">NADH</text>`
            : `<circle class="f05-kf-e" cx="566" cy="${y + 15}" r="7"/><path class="f05-kf-oki" d="M575,${y + 15}H600" marker-end="url(#f05-kf-ok)"/><circle class="f05-kf-e" cx="611" cy="${y + 15}" r="7"/><text class="f05-kf-ik" x="588" y="${y + 5}" text-anchor="middle">acilo</text>`}</g>`; }).join('')}
    </svg>`;
    const ikonH = (kof) => `<svg class="f05-kf-hi" viewBox="0 0 44 44" aria-hidden="true">${blob(22, 23, kof)}</svg>`;
    const dar = `<div class="f05-kf-dar">
        <div class="f05-kf-nk" data-p="${HEPSI}">Enzima</div>
        <div class="f05-kf-n2">
          <div class="f05-kf-nb prot" ${bt('prot', 'prot')}>${ikonH(false)}<span><b>Solo proteína</b><small>cataliza la reacción por sí sola</small></span></div>
          <div class="f05-kf-nb kofk" ${bt('kof', 'kof ' + ALT)}>${ikonH(true)}<span><b>Proteína + cofactor</b><small>requiere una molécula auxiliar no proteica</small></span></div>
        </div>
        <div class="f05-kf-nd inor">
          <div class="f05-kf-nh" data-p="${INOR}"><b>Inorgánico · ion metálico</b><small>metal del sitio activo</small></div>
          <div class="f05-kf-ng">${ION.map(([k, ion, et]) => `<div class="f05-kf-ni" ${bt(k, k)}><i>${ion}</i><small>${et.join(' ')}</small></div>`).join('')}</div>
        </div>
        <div class="f05-kf-nd org">
          <div class="f05-kf-nh" data-p="${ORG}"><b>Orgánico · coenzima</b><small>el cofactor orgánico se llama coenzima</small></div>
          ${KO.map(([k, ad, a1, a2], i) => `<div class="f05-kf-nc" ${bt(k, k)}><b>${ad}<em>${i ? 'H⁻ → NADH' : 'acilo →'}</em></b><small>${a1} · ${a2}</small></div>`).join('')}
        </div>
      </div>`;
    el.innerHTML = `<div class="f05-kf">${svg}${dar}</div><p class="viz-foot">${REF('Dibujo esquemático; muestra la lista del libro [[K1 s. 19]]. La corrección de las cargas iónicas y del lugar de la B₁₂ en la lista está en la Nota del Atlas de la página.')}</p>`;
    const kok = el.querySelector('.f05-kf'), viz = el.closest('.viz'), cap = viz && viz.querySelector('.viz-cap'), cap0 = cap ? cap.innerHTML : '';
    let sec = null;
    const uygula = () => {
      kok.classList.toggle('sec', !!sec);
      if (sec) kok.style.setProperty('--kf-c', `var(${RENK[sec]})`); else kok.style.removeProperty('--kf-c');
      kok.querySelectorAll('[data-p]').forEach((n) => {
        const on = !!sec && n.dataset.p.split(' ').includes(sec);
        n.classList.toggle('on', on);
        if (n.dataset.k) n.setAttribute('aria-pressed', String(n.dataset.k === sec));
        if (on && n.classList.contains('f05-kf-ln')) n.parentNode.appendChild(n);
      });
      if (cap) cap.innerHTML = sec ? REF(CAP[sec]) : cap0;
    };
    const sec_ = (k) => { sec = sec === k ? null : k; uygula(); };
    const tik = (e) => { if (e.target.closest('.ref')) return; const b = e.target.closest('[data-k]'); if (b && kok.contains(b)) sec_(b.dataset.k); };
    const tus = (e) => { if (e.key !== 'Enter' && e.key !== ' ') return; const b = e.target.closest('[data-k]'); if (b && kok.contains(b)) { e.preventDefault(); sec_(b.dataset.k); } };
    kok.addEventListener('click', tik); kok.addEventListener('keydown', tus);
    return () => { kok.removeEventListener('click', tik); kok.removeEventListener('keydown', tus); if (cap) cap.innerHTML = cap0; };
  };
})();
