/* EDAIC’e Hazırlık Atlası · Part II sözlü pratik (#/sozlu).
   Gerçek SOE düzeni: 10 dk hazırlık, 25 dk sözlü, 5 yönlendirilmiş soru, her biri 0/1/2.
   Olgular: node tools/sozlu-uret.cjs → data/sozlu-olgular.js (sayfa açılınca yüklenir). Geçmiş: localStorage 'edaic-sozlu-v1'. */
(function () {
  'use strict';
  const DIL = ({ en: 'en', es: 'es' })[document.documentElement.lang] || 'tr';
  const T = {
    tr: {
      nav: 'Sözlü pratik', eyebrow: 'Part II · SOE pratiği', baslik: 'Sözlü sınav pratiği',
      lede: 'Gerçek sözlü sınavın düzeninde olgular: 10 dakika hazırlık, ardından 25 dakikada beş yönlendirilmiş soru. Cevabınızı sesli verin, sonra beklenen yanıtla karşılaştırıp kendinize 0, 1 ya da 2 verin. Olgular bu atlas için yazılmıştır, resmi sınav sorusu değildir.',
      yukleniyor: 'Olgular yükleniyor…', yuklenemedi: 'Olgular yüklenemedi. Bağlantınızı kontrol edip sayfayı yenileyin.',
      nasil: 'Nasıl çalışır?', nasilM: ['Hazırlık: senaryoyu okuyun, not alın (10 dk; isterseniz erken başlayın).', 'Sözlü: her soruyu yüksek sesle, yapılandırılmış biçimde cevaplayın; ek sorular sınavcının sondalarıdır.', '“Beklenen yanıt”ı açın, söylediğiniz maddeleri işaretleyin ve kendinizi resmi ölçütle puanlayın.', 'Bir arkadaşınız sınavcı olursa ekranı o tutsun: soruları o okusun, puanı o versin.'],
      bicim: 'Part II sınav biçimi →',
      gun: 'Sözlü günü denemesi', gunA: '2 temel bilim + 2 klinik olgu, arka arkaya', tumu: 'Tümü', temel: 'Temel bilim', klinik: 'Klinik',
      basla: 'Başla', tekrar: 'Yeniden çöz', son: (p) => `Son puan ${p}/10`,
      hazirlik: 'Hazırlık', soe: 'Sözlü', olgu: (i, n) => `Olgu ${i} / ${n}`, kalan: 'kalan', sureBitti: 'süre doldu',
      hazirim: 'Hazırım, sözlüye geç →', notlar: 'Notlarınız (isteğe bağlı; yalnız bu tarayıcıda kalır)',
      soru: (i) => `Soru ${i} / 5`, ekAc: 'Sınavcı devam ediyor…', ekBaslik: 'Sınavcının ek soruları',
      cevapAc: 'Beklenen yanıtı göster', beklenen: 'İki puanlık cevabın maddeleri · söylediklerinizi işaretleyin',
      tehlike: 'Sıfır puan getiren hata', dersler: 'Derste çalışın', puanVer: 'Kendinizi puanlayın',
      oneri: (n, t, p) => `${t} maddeden ${n} tanesini işaretlediniz · öneri: ${p}`,
      P: [['0', 'Kalır', 'Yönlendirmeye rağmen cevap yok ya da tehlikeli yaklaşım; konu kavranmamış.'], ['1', 'Sınırda', 'Açıklamasız ezber, yüzeysel ya da dağınık; ama tehlikeli karar yok.'], ['2', 'Geçer', 'Akıcı, yapılandırılmış, uygulamaya dönük; hatasını kendisi düzeltebiliyor.']],
      sonraki: 'Sonraki soru →', olguBitti: 'Olguyu bitir', sonrakiOlgu: 'Sonraki olguya geç →', onceki: '← Önceki soru',
      zil: 'Zil: 12,5. dakika, sınavcılar rol değiştirir.', cik: 'Listeye dön',
      sonuc: 'Sonuç', puan: 'Puan', sabah: 'Sabah (temel bilim)', ogle: 'Öğleden sonra (klinik)', toplam: 'Toplam',
      esikNot: 'Gerçek sınavda her soruyu iki sınavcı ayrı puanlar ve 8 sınavcının toplamı kullanılır: sabah ve öğleden sonra en az 25/40, toplam en az 60/80. Tek kişilik öz puanda bu, yarım gün için kabaca %62,5, gün toplamı için %75 demektir. Öz puan bir yaklaşımdır.',
      esik: (p) => `kabaca eşik ${p}`, gecti: 'eşiğin üstünde', kaldi: 'eşiğin altında',
      yeniOturum: 'Listeye dön', zayif: 'Tekrar edilecek konular', yok: 'Bu seçimde olgu yok.',
      ornek: 'ÖRNEK · bu atlas için yazıldı, resmi soru değildir', sifirla: 'Geçmişi sıfırla', emin: 'Emin misiniz? Tekrar basın',
      MOD: { fizyoloji: 'Fizyoloji', farmakoloji: 'Farmakoloji', fizik: 'Fizik', anatomi: 'Anatomi', klinik: 'Klinik', yogun: 'Yoğun bakım', resus: 'Resüsitasyon', agri: 'Ağrı', literatur: 'Literatür' },
      yokDil: '',
    },
    en: {
      nav: 'Oral practice', eyebrow: 'Part II · SOE practice', baslik: 'Oral exam practice',
      lede: 'Cases in the format of the real oral exam: 10 minutes of preparation, then five guided questions in 25 minutes. Answer aloud, then compare with the expected answer and give yourself 0, 1 or 2. The cases were written for this atlas and are not official exam questions.',
      yukleniyor: 'Loading cases…', yuklenemedi: 'The cases could not be loaded. Check your connection and refresh the page.',
      nasil: 'How does it work?', nasilM: ['Preparation: read the scenario and take notes (10 min; you may start early).', 'Oral: answer each question aloud, in a structured way; the follow-up questions are the examiner’s probes.', 'Open the “expected answer”, tick the points you made and score yourself against the official descriptors.', 'If a colleague acts as examiner, let them hold the screen: they read the questions and give the score.'],
      bicim: 'Part II exam format →',
      gun: 'Mock oral exam day', gunA: '2 basic science + 2 clinical cases, back to back', tumu: 'All', temel: 'Basic science', klinik: 'Clinical',
      basla: 'Start', tekrar: 'Try again', son: (p) => `Last score ${p}/10`,
      hazirlik: 'Preparation', soe: 'Oral', olgu: (i, n) => `Case ${i} / ${n}`, kalan: 'left', sureBitti: 'time is up',
      hazirim: 'I am ready, start the oral →', notlar: 'Your notes (optional; stay in this browser only)',
      soru: (i) => `Question ${i} / 5`, ekAc: 'The examiner continues…', ekBaslik: 'Examiner’s follow-up questions',
      cevapAc: 'Show the expected answer', beklenen: 'Points of a 2-mark answer · tick the ones you made',
      tehlike: 'Error that scores zero', dersler: 'Study in the lesson', puanVer: 'Score yourself',
      oneri: (n, t, p) => `You ticked ${n} of ${t} points · suggestion: ${p}`,
      P: [['0', 'Fail', 'No answer despite prompting, or a dangerous approach; the topic is not understood.'], ['1', 'Borderline', 'Rote facts without explanation, superficial or disorganised; but no dangerous decision.'], ['2', 'Pass', 'Fluent, structured, applied; corrects their own mistakes.']],
      sonraki: 'Next question →', olguBitti: 'Finish the case', sonrakiOlgu: 'Go to the next case →', onceki: '← Previous question',
      zil: 'Bell: minute 12.5, the examiners swap roles.', cik: 'Back to the list',
      sonuc: 'Result', puan: 'Score', sabah: 'Morning (basic science)', ogle: 'Afternoon (clinical)', toplam: 'Total',
      esikNot: 'In the real exam two examiners score each question separately and the total of 8 examiners is used: at least 25/40 in the morning and in the afternoon, and at least 60/80 overall. For a single self-score this is roughly 62.5% per half-day and 75% for the day. A self-score is an approximation.',
      esik: (p) => `rough threshold ${p}`, gecti: 'above the threshold', kaldi: 'below the threshold',
      yeniOturum: 'Back to the list', zayif: 'Topics to revise', yok: 'No cases match this selection.',
      ornek: 'EXAMPLE · written for this atlas, not an official question', sifirla: 'Reset history', emin: 'Are you sure? Press again',
      MOD: { fizyoloji: 'Physiology', farmakoloji: 'Pharmacology', fizik: 'Physics', anatomi: 'Anatomy', klinik: 'Clinical', yogun: 'Intensive care', resus: 'Resuscitation', agri: 'Pain', literatur: 'Literature' },
      yokDil: 'The oral practice cases are being translated; for now they are available in Turkish.',
    },
    es: {
      nav: 'Práctica oral', eyebrow: 'Part II · práctica SOE', baslik: 'Práctica del examen oral',
      lede: 'Casos con el formato del examen oral real: 10 minutos de preparación y luego cinco preguntas guiadas en 25 minutos. Responda en voz alta, compare con la respuesta esperada y póngase 0, 1 o 2. Los casos se escribieron para este atlas y no son preguntas oficiales del examen.',
      yukleniyor: 'Cargando casos…', yuklenemedi: 'No se pudieron cargar los casos. Compruebe la conexión y recargue la página.',
      nasil: '¿Cómo funciona?', nasilM: ['Preparación: lea el escenario y tome notas (10 min; puede empezar antes).', 'Oral: responda cada pregunta en voz alta y de forma estructurada; las preguntas adicionales son las del examinador.', 'Abra la «respuesta esperada», marque los puntos que dijo y puntúese con los criterios oficiales.', 'Si un compañero hace de examinador, que él tenga la pantalla: lee las preguntas y pone la nota.'],
      bicim: 'Formato del Part II →',
      gun: 'Simulacro del día oral', gunA: '2 casos de ciencias básicas + 2 clínicos, seguidos', tumu: 'Todos', temel: 'Ciencias básicas', klinik: 'Clínico',
      basla: 'Empezar', tekrar: 'Repetir', son: (p) => `Última nota ${p}/10`,
      hazirlik: 'Preparación', soe: 'Oral', olgu: (i, n) => `Caso ${i} / ${n}`, kalan: 'restante', sureBitti: 'se acabó el tiempo',
      hazirim: 'Estoy listo, empezar el oral →', notlar: 'Sus notas (opcional; solo en este navegador)',
      soru: (i) => `Pregunta ${i} / 5`, ekAc: 'El examinador continúa…', ekBaslik: 'Preguntas adicionales del examinador',
      cevapAc: 'Mostrar la respuesta esperada', beklenen: 'Puntos de una respuesta de 2 · marque los que dijo',
      tehlike: 'Error que puntúa cero', dersler: 'Estudie en la lección', puanVer: 'Puntúese',
      oneri: (n, t, p) => `Marcó ${n} de ${t} puntos · sugerencia: ${p}`,
      P: [['0', 'Suspenso', 'Sin respuesta pese a la ayuda, o enfoque peligroso; no entiende el tema.'], ['1', 'Límite', 'Datos memorizados sin explicación, superficial o desordenado; pero sin decisiones peligrosas.'], ['2', 'Aprobado', 'Fluido, estructurado, aplicado; corrige sus propios errores.']],
      sonraki: 'Siguiente pregunta →', olguBitti: 'Terminar el caso', sonrakiOlgu: 'Ir al siguiente caso →', onceki: '← Pregunta anterior',
      zil: 'Timbre: minuto 12,5, los examinadores cambian de papel.', cik: 'Volver a la lista',
      sonuc: 'Resultado', puan: 'Nota', sabah: 'Mañana (ciencias básicas)', ogle: 'Tarde (clínico)', toplam: 'Total',
      esikNot: 'En el examen real dos examinadores puntúan cada pregunta por separado y se usa la suma de 8 examinadores: al menos 25/40 por la mañana y por la tarde, y al menos 60/80 en total. Para una autoevaluación individual esto es aproximadamente un 62,5 % por media jornada y un 75 % para el día. La autoevaluación es una aproximación.',
      esik: (p) => `umbral aproximado ${p}`, gecti: 'por encima del umbral', kaldi: 'por debajo del umbral',
      yeniOturum: 'Volver a la lista', zayif: 'Temas para repasar', yok: 'Ningún caso coincide con esta selección.',
      ornek: 'EJEMPLO · escrito para este atlas, no es una pregunta oficial', sifirla: 'Reiniciar historial', emin: '¿Seguro? Pulse otra vez',
      MOD: { fizyoloji: 'Fisiología', farmakoloji: 'Farmacología', fizik: 'Física', anatomi: 'Anatomía', klinik: 'Clínica', yogun: 'Cuidados intensivos', resus: 'Reanimación', agri: 'Dolor', literatur: 'Literatura' },
      yokDil: 'Los casos de práctica oral se están traduciendo; por ahora están disponibles en turco.',
    },
  }[DIL];

  const ANAH = 'edaic-sozlu-v1', HAZ = 600, SURE = 1500;
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const REF = (s) => (window.REF ? window.REF(s) : s);
  const mmss = (s) => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const sayi = (n) => (DIL === 'en' ? String(n) : String(n).replace('.', ','));
  const oku = () => { try { return JSON.parse(localStorage.getItem(ANAH)) || {}; } catch (e) { return {}; } };
  const yaz = (d) => { try { localStorage.setItem(ANAH, JSON.stringify(d)); } catch (e) { /* gizli pencere */ } };
  const karistir = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  let yukPromise = null;
  function yukle() {
    if (window.SOZLU_OLGULAR) return Promise.resolve();
    if (yukPromise) return yukPromise;
    return (yukPromise = new Promise((ok, no) => {
      const s = document.createElement('script'); s.src = 'data/sozlu-olgular.js'; s.async = true;
      s.onload = ok; s.onerror = () => { yukPromise = null; no(new Error('sozlu')); }; document.head.appendChild(s);
    }));
  }
  const olgu = (id) => window.SOZLU_OLGULAR.find((o) => o.id === id);

  /* oturum bileşenin dışında: sayfadan çıkıp dönünce sürer */
  let filtre = 'tumu';
  let O = null; // { liste:[id], k, faz:'haz'|'soe'|'son', bitis, q, ek[], acik[], isaret[[]], puan[[]], not[] }

  function baslat(liste) {
    O = { liste, k: 0, faz: 'haz', bitis: Date.now() + HAZ * 1000, q: 0, olgular: liste.map(() => ({ ek: [0, 0, 0, 0, 0], acik: [0, 0, 0, 0, 0], isaret: [[], [], [], [], []], puan: [null, null, null, null, null], not: ['', '', '', '', ''], hazNot: '' })) };
  }
  const D = () => O.olgular[O.k];
  const toplam = (d) => d.puan.reduce((t, p) => t + (p || 0), 0);

  function listeHtml() {
    const S = window.SOZLU_OLGULAR, gec = oku();
    const goster = S.filter((o) => filtre === 'tumu' || o.tur === filtre);
    const seg = `<div class="seg" role="group" data-filtre>${[['tumu', T.tumu], ['temel', T.temel], ['klinik', T.klinik]].map(([v, t]) => `<button type="button" data-v="${v}" aria-pressed="${v === filtre}">${t}</button>`).join('')}</div>`;
    const temelSay = S.filter((o) => o.tur === 'temel').length, klinikSay = S.filter((o) => o.tur === 'klinik').length;
    return `${T.yokDil ? `<div class="note" style="margin-bottom:16px">${T.yokDil}</div>` : ''}
<div class="cols sz-ust">
  <div class="card"><h3>${T.nasil}</h3><ol class="sz-adim">${T.nasilM.map((m) => `<li>${m}</li>`).join('')}</ol><p class="small"><a href="#/sinav/part2">${T.bicim}</a></p></div>
  <div class="card sz-gun"><h3>${T.gun}</h3><p>${T.gunA}</p><div class="btn-row"><button class="btn" type="button" data-a="gun" ${temelSay >= 2 && klinikSay >= 2 ? '' : 'disabled'}>${T.basla}</button></div></div>
</div>
<div class="sz-filtre">${seg}</div>
${goster.length ? `<div class="sz-izgara">${goster.map((o) => {
      const g = gec[o.id];
      return `<article class="card sz-kart"><p class="sz-et"><span class="tag ${o.tur === 'temel' ? 'basic' : 'clin'}">${o.tur === 'temel' ? T.temel : T.klinik}</span> ${esc(o.alan)}</p>
<h3>${esc(o.baslik)}</h3><p class="small">${esc(o.ozet)}</p>
<div class="btn-row"><button class="btn${g ? ' ghost' : ''}" type="button" data-a="olgu" data-id="${o.id}">${g ? T.tekrar : T.basla}</button>${g ? `<span class="small muted">${T.son(g[0])}</span>` : ''}</div></article>`;
    }).join('')}</div>` : `<p>${T.yok}</p>`}
${Object.keys(gec).length ? `<p class="small" style="margin-top:18px"><button type="button" class="sb-link" data-a="sifirla">${T.sifirla}</button></p>` : ''}`;
  }

  function ustHtml(o) {
    const n = O.liste.length, faz = O.faz === 'haz' ? T.hazirlik : T.soe;
    return `<div class="sb-ust sz-bas"><span class="tag ${o.tur === 'temel' ? 'basic' : 'clin'}">${o.tur === 'temel' ? T.temel : T.klinik}</span>
<b>${esc(o.baslik)}</b>${n > 1 ? `<span class="muted small">${T.olgu(O.k + 1, n)}</span>` : ''}
<span class="sb-sag sz-saat"><span class="muted small">${faz} · </span><span class="sb-saat" data-saat></span></span>
<button class="btn ghost" type="button" data-a="cik">${T.cik}</button></div>`;
  }
  const veriHtml = (o) => (o.veri && o.veri.length ? `<div class="tbl-wrap"><table class="tbl sz-veri"><tbody>${o.veri.map(([a, b]) => `<tr><th>${esc(a)}</th><td>${esc(b)}</td></tr>`).join('')}</tbody></table></div>` : '');

  function hazHtml() {
    const o = olgu(O.liste[O.k]);
    return `${ustHtml(o)}<div class="card sz-giris"><p class="sz-et">${T.hazirlik} · ${esc(o.alan)}</p><p class="sz-senaryo">${REF(esc(o.giris))}</p>${veriHtml(o)}
<label class="sz-not"><span class="small muted">${T.notlar}</span><textarea data-hnot rows="4">${esc(D().hazNot)}</textarea></label>
<div class="btn-row"><button class="btn" type="button" data-a="soe">${T.hazirim}</button></div></div>`;
  }

  function oneri(d, q, i) {
    const t = q.beklenen.length, n = d.isaret[i].length, r = n / t;
    return T.oneri(n, t, r >= 0.75 ? 2 : r >= 0.4 ? 1 : 0);
  }

  function soeHtml() {
    const o = olgu(O.liste[O.k]), d = D(), i = O.q, q = o.sorular[i];
    const noktalar = `<div class="sz-nokta">${o.sorular.map((_, j) => `<button type="button" data-git="${j}" aria-current="${j === i}" class="${d.puan[j] !== null ? 'dolu' : ''}">${j + 1}</button>`).join('')}</div>`;
    const ders = (q.dersler || []).map((x) => { const [m, id] = x.split(':'); const ad = (window.SOZLU_DERS || {})[x]; return `<a href="#/dersler/${m}/${id}">${T.MOD[m] || m} ${id}${ad ? ' · ' + esc(ad) : ''}</a>`; }).join('<br>');
    const cevap = d.acik[i] ? `<div class="sz-cevap"><h4>${T.beklenen}</h4><ul class="sz-liste">${q.beklenen.map((b, j) => `<li><label><input type="checkbox" data-isaret="${j}" ${d.isaret[i].includes(j) ? 'checked' : ''}> <span>${REF(esc(b)).replace(/^(Atlas notu[^:]*:)/, '<b class="sz-atlas">$1</b>')}</span></label></li>`).join('')}</ul>
${q.tehlike && q.tehlike.length ? `<div class="note sz-tehlike"><b>${T.tehlike}:</b> ${q.tehlike.map(esc).join(' · ')}</div>` : ''}
<p class="small sz-ders"><b>${T.dersler}:</b><br>${ders}</p>
<h4>${T.puanVer}</h4><p class="small muted">${oneri(d, q, i)}</p>
<div class="sz-puan">${T.P.map(([v, ad, ac]) => `<button type="button" data-puan="${v}" aria-pressed="${d.puan[i] === +v}"><b>${v} · ${ad}</b><span>${ac}</span></button>`).join('')}</div></div>`
      : `<div class="btn-row"><button class="btn" type="button" data-a="cevap">${T.cevapAc}</button></div>`;
    const son = i === 4, sonOlgu = O.k === O.liste.length - 1;
    const ileri = son ? `<button class="btn" type="button" data-a="olguBitir" ${d.puan.every((p) => p !== null) ? '' : 'disabled'}>${sonOlgu ? T.olguBitti : T.sonrakiOlgu}</button>`
      : `<button class="btn${d.puan[i] === null ? ' ghost' : ''}" type="button" data-a="sonraki">${T.sonraki}</button>`;
    return `${ustHtml(o)}${noktalar}<div class="sz-zil small" data-zil hidden>${T.zil}</div>
<details class="sz-ozet"><summary>${T.hazirlik}: ${esc(o.alan)}</summary><p>${REF(esc(o.giris))}</p>${veriHtml(o)}</details>
<article class="card sz-soru"><p class="sz-et">${T.soru(i + 1)} · ${esc(q.baslik)}</p><p class="sz-q">${esc(q.soru)}</p>
${q.ek && q.ek.length ? (d.ek[i] ? `<div class="sz-ek"><h4>${T.ekBaslik}</h4><ol>${q.ek.map((e) => `<li>${esc(e)}</li>`).join('')}</ol></div>` : `<p><button type="button" class="sb-link" data-a="ek">${T.ekAc}</button></p>`) : ''}
<label class="sz-not"><span class="small muted">${T.notlar}</span><textarea data-not rows="3">${esc(d.not[i])}</textarea></label>
${cevap}
<div class="btn-row sb-alt">${i > 0 ? `<button class="btn ghost" type="button" data-a="onceki">${T.onceki}</button>` : ''}<span class="sb-sag"></span>${ileri}</div>
<p class="small muted" style="margin:10px 0 0">${T.ornek}</p></article>`;
  }

  function sonucHtml() {
    const satir = (o, d) => `<article class="card sb-kart"><h3>${esc(o.baslik)} <span class="sb-puan">${toplam(d)}/10</span></h3><ol class="sz-sonuc">${o.sorular.map((q, j) => `<li><span class="tag ${d.puan[j] === 2 ? 'ok' : d.puan[j] === 1 ? 'warn' : 'crit'}">${d.puan[j]}</span> ${esc(q.baslik)}${d.puan[j] < 2 ? ' · ' + q.dersler.map((x) => { const [m, id] = x.split(':'); return `<a href="#/dersler/${m}/${id}">${T.MOD[m] || m} ${id}</a>`; }).join(', ') : ''}</li>`).join('')}</ol></article>`;
    const kartlar = O.liste.map((id, k) => satir(olgu(id), O.olgular[k])).join('');
    let ozet = '';
    if (O.liste.length === 4) {
      const p = O.liste.map((id, k) => [olgu(id).tur, toplam(O.olgular[k])]);
      const sab = p.filter((x) => x[0] === 'temel').reduce((t, x) => t + x[1], 0), og = p.filter((x) => x[0] === 'klinik').reduce((t, x) => t + x[1], 0);
      const blok = (ad, v, max, esik) => `<div class="sz-blok"><span class="small muted">${ad}</span><b class="sb-puan">${v}/${max}</b><span class="tag ${v >= esik ? 'ok' : 'crit'}">${v >= esik ? T.gecti : T.kaldi}</span><span class="small muted">${T.esik(sayi(esik))}</span></div>`;
      ozet = `<div class="card sz-gunsonuc">${blok(T.sabah, sab, 20, 12.5)}${blok(T.ogle, og, 20, 12.5)}${blok(T.toplam, sab + og, 40, 30)}</div>`;
    }
    return `<h2 class="sb-h">${T.sonuc}</h2>${ozet}${kartlar}<p class="small muted">${T.esikNot}</p>
<div class="btn-row"><button class="btn" type="button" data-a="cik">${T.yeniOturum}</button></div>`;
  }

  window.VIZ = window.VIZ || {};
  window.VIZ.sozlu = (el) => {
    let saat = null, kapandi = false, sifirOnay = false;
    const ciz = () => {
      sifirOnay = false;
      if (!O) el.innerHTML = listeHtml();
      else if (O.faz === 'haz') el.innerHTML = hazHtml();
      else if (O.faz === 'soe') el.innerHTML = soeHtml();
      else el.innerHTML = sonucHtml();
      tik();
    };
    const tik = () => {
      if (!O || O.faz === 'son') return;
      const k = (O.bitis - Date.now()) / 1000, s = el.querySelector('[data-saat]');
      if (s) { s.textContent = k > 0 ? mmss(k) : T.sureBitti; s.classList.toggle('sz-bitti', k <= 0); }
      const z = el.querySelector('[data-zil]'); if (z && O.faz === 'soe') z.hidden = !(k <= SURE / 2 && k > SURE / 2 - 20);
    };
    const ustaGit = () => { const r = el.getBoundingClientRect(); if (r.top < 0) window.scrollTo(0, window.scrollY + r.top - 90); };
    el.innerHTML = `<p class="muted">${T.yukleniyor}</p>`;
    yukle().then(() => { if (kapandi) return; ciz(); saat = setInterval(tik, 1000); }).catch(() => { el.innerHTML = `<p>${T.yuklenemedi}</p>`; });

    el.addEventListener('click', (e) => {
      const f = e.target.closest('[data-filtre] button'); if (f) { filtre = f.dataset.v; ciz(); return; }
      const g = e.target.closest('[data-git]'); if (g && O) { O.q = +g.dataset.git; ciz(); return; }
      const p = e.target.closest('[data-puan]'); if (p && O) { D().puan[O.q] = +p.dataset.puan; ciz(); return; }
      const a = e.target.closest('[data-a]'); if (!a) return;
      const act = a.dataset.a;
      if (act === 'olgu') { baslat([a.dataset.id]); ciz(); ustaGit(); return; }
      if (act === 'gun') {
        const S = window.SOZLU_OLGULAR, sec = (t) => karistir(S.filter((o) => o.tur === t)).slice(0, 2).map((o) => o.id);
        baslat(sec('temel').concat(sec('klinik'))); ciz(); ustaGit(); return;
      }
      if (act === 'sifirla') { if (!sifirOnay) { sifirOnay = true; a.textContent = T.emin; return; } try { localStorage.removeItem(ANAH); } catch (er) { /* yok */ } ciz(); return; }
      if (act === 'cik') { O = null; ciz(); ustaGit(); return; }
      if (act === 'soe') { O.faz = 'soe'; O.q = 0; O.bitis = Date.now() + SURE * 1000; ciz(); ustaGit(); return; }
      if (act === 'ek') { D().ek[O.q] = 1; ciz(); return; }
      if (act === 'cevap') { D().acik[O.q] = 1; ciz(); return; }
      if (act === 'sonraki') { O.q++; ciz(); ustaGit(); return; }
      if (act === 'onceki') { O.q--; ciz(); ustaGit(); return; }
      if (act === 'olguBitir') {
        const d = oku(); d[O.liste[O.k]] = [toplam(D()), new Date().toISOString().slice(0, 10)]; yaz(d);
        if (O.k < O.liste.length - 1) { O.k++; O.faz = 'haz'; O.q = 0; O.bitis = Date.now() + HAZ * 1000; } else O.faz = 'son';
        ciz(); ustaGit();
      }
    });
    el.addEventListener('change', (e) => {
      const c = e.target.closest('[data-isaret]'); if (!c || !O) return;
      const j = +c.dataset.isaret, l = D().isaret[O.q];
      if (c.checked) { if (!l.includes(j)) l.push(j); } else l.splice(l.indexOf(j), 1);
      const o = el.querySelector('.sz-cevap .small.muted'); if (o) o.textContent = oneri(D(), olgu(O.liste[O.k]).sorular[O.q], O.q);
    });
    el.addEventListener('input', (e) => {
      if (!O) return;
      if (e.target.matches('[data-not]')) D().not[O.q] = e.target.value;
      else if (e.target.matches('[data-hnot]')) D().hazNot = e.target.value;
    });
    return () => { kapandi = true; if (saat) clearInterval(saat); };
  };

  window.SAYFALAR = window.SAYFALAR || {};
  window.SAYFALAR.sozlu = { grup: 'sozlu', eyebrow: T.eyebrow, baslik: T.baslik, lede: T.lede, html: '<section class="wrap sz"><div data-viz="sozlu"></div></section>' };
  /* üst menü: Soru bankasından sonra */
  const once = document.querySelector('.topnav a[data-tab="sorular"]') || document.querySelector('.topnav a[data-tab="dersler"]');
  if (once && !document.querySelector('.topnav a[data-tab="sozlu"]')) {
    const a = document.createElement('a'); a.href = '#/sozlu'; a.dataset.tab = 'sozlu'; a.textContent = T.nav; once.after(a);
  }
})();
