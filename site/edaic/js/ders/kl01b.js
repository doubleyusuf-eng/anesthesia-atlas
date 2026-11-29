(function () {
  // Etiketleri sözcük sınırında bölerek dar ekranda aynı okuma sırasını koru.
  function satirlar(yazi, sinir) {
    const satir = [''];
    for (const kelime of yazi.split(' ')) {
      const son = satir.length - 1;
      const yeni = (satir[son] + ' ' + kelime).trim();
      if (satir[son] && yeni.length > sinir) satir.push(kelime);
      else satir[son] = yeni;
    }
    return satir;
  }

  function yol(S, dal) {
    const gen = S.dar ? 276 : 184;
    const yuk = S.dar ? 60 : 82;
    const etiketler = dal.slice(1, 4);
    return etiketler.map((ad, i) => {
      const x = S.dar ? (S.w - gen) / 2 : 8 + 218 * i;
      const y = S.dar ? 8 + 84 * i : 12;
      const ok = i === 2 ? '' : S.dar
        ? S.ok([ [S.w / 2, y + yuk], [S.w / 2, y + 82] ], {renk:'muted'})
        : S.ok([ [x + gen, y + yuk / 2], [x + 215, y + yuk / 2] ], {renk:'muted'});
      return ok + S.kutu(x, y, gen, yuk, {
        yazi: satirlar(ad, S.dar ? 29 : 18), lh: 18,
        renk: i === 2 ? 'clin' : 'line', dolgu: i === 2 ? 'clin-soft' : 'paper'
      });
    }).join('');
  }
  function goster(el, id, baslik, zamanli) {
    const dallar = KL01B_DALLAR[id];
    const temel = {baslik, vb:[640,106], vbDar:[296,244]};
    if (zamanli) {
      return SEKIL.adim(el, {...temel, oto:false, adimlar: dallar.map(dal => ({
        ad: dal[0], metin: dal[4], ciz: S => yol(S, dal)
      }))});
    }
    return SEKIL.sahne(el, {...temel,
      secenek: {id:'dal', ad:baslik, liste:dallar.map((dal,i) => ({d:String(i), ad:dal[0]}))},
      ciz: (S, t, p) => yol(S, dallar[p.dal]), metin: p => dallar[p.dal][4]
    });
  }
  VIZ.kl01b_ilac = el => goster(el, 'ilac', 'Premedikasyon endikasyonu');
  VIZ.kl01b_once = el => goster(el, 'once', 'Değerlendirmeden son kontrole', true);
  VIZ.kl01b_sira = el => goster(el, 'sira', 'Ameliyathane kayıt türü');
  VIZ.kl01b_sonra = el => goster(el, 'sonra', 'Derlenmenin zaman çizelgesi', true);
  VIZ.kl01b_olgu = el => goster(el, 'olgu', 'İhmal iddiasının dört unsuru', true);
  VIZ.kl01b_kanit = el => goster(el, 'kanit', 'Kanıt ve nedensellik');
})();
