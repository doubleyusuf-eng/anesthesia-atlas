(function () {
  'use strict';
  const VIZ = window.VIZ;

  function yol(S, baslangic, sonuc) {
    const x = S.w / 2, genislik = S.w - (S.dar ? 16 : 90);
    return S.kutu(x - genislik / 2, 8, genislik, 42, { yazi: baslangic, renk: 'basic', dolgu: 'basic-soft' })
      + S.ok([ [x, 53], [x, 78] ], { renk: 'accent' })
      + S.kutu(x - genislik / 2, 82, genislik, 44, { yazi: sonuc, renk: 'clin', dolgu: 'clin-soft' });
  }

  function secim(el, id, baslik) {
    const dallar = AG01E_SEMA[id];
    return SEKIL.sahne(el, {
      baslik, vb: [570, 134], vbDar: [360, 134],
      secenek: { id: 'dal', ad: baslik, liste: dallar.map(([ad], i) => ({ d: String(i), ad })) },
      ciz: (S, t, p) => yol(S, dallar[p.dal][1], dallar[p.dal][2]),
      metin: p => dallar[p.dal][3],
    });
  }

  function resim(el, id, baslik) {
    const { resim, boy, giris, noktalar } = AG01E_RESIM[id];
    return SEKIL.cizim(el, { baslik, giris, gorunumler: [
      { ad: baslik, resim, en: 1024, boy, noktalar },
    ] });
  }

  VIZ.ag01e_cox = el => secim(el, 'cox', 'Siklooksijenaz seçimi ve sonuçları');
  VIZ.ag01e_sinir = el => secim(el, 'sinir', 'Nöropatik ağrıda hedef seçimi');
  VIZ.ag01e_kas = el => secim(el, 'kas', 'Kas spazmında ilaç hedefleri');
  VIZ.ag01e_steroid = el => secim(el, 'steroid', 'Kortikosteroid riskleri');
  VIZ.ag01e_infuzyon = el => secim(el, 'infuzyon', 'İnfüzyon sırasında karar');
  VIZ.ag01e_morfin = el => SEKIL.adim(el, {
    baslik: 'Oral morfinle idame ve kurtarma tedavisi', vb: [570, 134], vbDar: [360, 134], oto: false,
    adimlar: AG01E_SEMA.morfin.map(([ad, girdi, sonuc, metin]) => ({ ad, metin, ciz: S => yol(S, girdi, sonuc) })),
  });
  VIZ.ag01e_pompa = el => resim(el, 'pompa', 'İntratekal pompa ve kateterin kesitteki konumu');
  VIZ.ag01e_bant = el => resim(el, 'bant', 'Rezervuarlı fentanil bandı ve deri kesiti');
  VIZ.ag01e_yolsec = el => secim(el, 'yolsec', 'Opioid tedavisinde değişen klinik durum');
  VIZ.ag01e_plato = el => {
    const dallar = AG01E_SEMA.plato;
    const duzeyler = [null, 1, 1.5, 2];
    return SEKIL.sahne(el, {
      baslik: 'Nominal bant hızı ve ortalama plazma düzeyi', vb: [570, 150], vbDar: [360, 150],
      secenek: { id: 'bant', ad: 'Bant hızı', liste: dallar.map(([ad], i) => ({ d: String(i), ad })) },
      ciz: (S, t, p) => {
        const d = duzeyler[p.bant], x = 24, w = S.w - 48;
        let svg = S.t(S.w / 2, 25, dallar[p.bant][1], { a: 'middle' });
        if (d !== null) {
          svg += S.kutu(x, 48, w, 28, { kesik: true });
          svg += S.kutu(x, 48, w * d / 2, 28, { dolgu: 'accent-soft', renk: 'accent' });
          svg += S.t(S.w - x, 100, '2 ng/mL', { a: 'end' });
        }
        return svg + S.t(S.w / 2, 138, dallar[p.bant][2], { a: 'middle', c: 'b' });
      },
      metin: p => dallar[p.bant][3],
    });
  };
})();
