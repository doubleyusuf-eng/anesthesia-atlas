(function () {
  'use strict';
  const VIZ = window.VIZ;
  VIZ.fek88_dag = el => SEKIL.sahne(el, {
    baslik: 'Presiones de gases arteriales en el mal de montaña crónico',
    vb: [640, 185], vbDar: [360, 185],
    ciz: S => {
      const orta = S.w / 2;
      const genislik = Math.min(180, orta - 16);
      return S.t(orta, 26, 'Respuesta alterada a la hipoxia', { a: 'middle', c: 'b' })
        + [ ['PaO₂', 'Baja', 'basic'], ['PaCO₂', 'Alta', 'clin'] ].map(([ad, durum, renk], i) => {
          const x = orta + (i ? 1 : -1) * (genislik / 2 + 6);
          return S.kutu(x - genislik / 2, 48, genislik, 122, { renk, dolgu: renk + '-soft' })
            + S.t(x, 76, ad, { a: 'middle', c: 'b' })
            + S.ok([[x, i ? 122 : 93], [x, i ? 93 : 122]], { renk, w: 3 })
            + S.t(x, 152, durum, { a: 'middle' });
        }).join('');
    },
    metin: () => 'En la sangre arterial, la presión parcial de oxígeno es baja y la de dióxido de carbono es alta. [[K2 s. 445]]'
  });

  const etkiler = {
    renk: ['4 G', 'Retina', 'Pérdida de color y detalle', 'Con una aceleración cefálica de 4 G resulta difícil distinguir los colores y los detalles finos (visión gris). [[K2 s. 445]]'],
    gorme: ['4,5–5 G', 'Retina', 'Pérdida de visión', 'A 4,5–5 G, la reducción de la perfusión retiniana provoca pérdida de la visión («blackout»). [[K2 s. 445]]'],
    bilinc: ['Más de 5 G', 'Cerebro', 'Pérdida de conciencia', 'Por encima de 5 G, al disminuir el flujo sanguíneo cerebral se pierde la conciencia. [[K2 s. 445]]']
  };
  VIZ.fek88_ivme = el => SEKIL.sahne(el, {
    baslik: 'Función afectada según el nivel de aceleración',
    vb: [640, 176], vbDar: [360, 176],
    secenek: { id: 'duzey', ad: 'Aceleración cefálica', liste: Object.entries(etkiler).map(([d, satir]) => ({ d, ad: satir[0] })) },
    ciz: (S, t, p) => {
      const [ivme, organ, sonuc] = etkiler[p.duzey];
      const x = S.w / 2;
      return S.t(x, 26, ivme + ' · Aceleración cefálica', { a: 'middle', c: 'b' })
        + S.kutu(x - 102, 45, 204, 40, { yazi: organ + ' flujo ↓', renk: 'basic', dolgu: 'basic-soft' })
        + S.ok([[x, 88], [x, 112]], { renk: 'clin' })
        + S.kutu(x - 126, 116, 252, 44, { yazi: sonuc, renk: 'clin', dolgu: 'clin-soft' });
    },
    metin: p => etkiler[p.duzey][3]
  });

  VIZ.fek88_akciger = el => SEKIL.sahne(el, {
    baslik: 'Respuesta regional del pulmón a la aceleración',
    vb: [640, 185], vbDar: [360, 185],
    secenek: { id: 'bolge', ad: 'Zona pulmonar', liste: [{ d: 'apeks', ad: 'Vértice' }, { d: 'taban', ad: 'Base' }] },
    ciz: (S, t, p) => {
      const apeks = p.bolge === 'apeks';
      const x = S.w / 2 - 24;
      const y = apeks ? 55 : 136;
      return S.cizgi([[x-60,156],[x-48,102],[x-24,54],[x-5,27],[x+7,30],[x+10,150],[x-60,156]], { dolgu: 'basic-soft', renk: 'basic' })
        + S.daire(x - 5, y, 6, { dolgu: 'clin', renk: 'clin' })
        + S.ok([[x + 3,y],[x + 38,y]], { renk: 'clin' })
        + S.t(x + 46, y - 4, apeks ? 'Vértice' : 'Base', { c: 'b' })
        + S.t(x + 46, y + 19, apeks ? 'V/Q alta' : 'V/Q baja');
    },
    metin: p => p.bolge === 'apeks'
      ? 'Los alveolos apicales están totalmente distendidos y se ventilan poco. [[K2 s. 445]] Al caer la perfusión a cero, la V/Q aumenta mucho. [[K2 s. 445]]'
      : 'A los alveolos basales llega abundante sangre. [[K2 s. 445]] La ventilación también aumenta, pero como el incremento del flujo sanguíneo es mayor, la V/Q disminuye. [[K2 s. 445]]'
  });

  const hacimYaniti = [
    { ad: 'Redistribución', neden: 'Miembros inferiores', sonuc: 'Tórax, cuello y cabeza', metin: 'Unos 2 L de líquido corporal se desplazan desde las zonas declives hacia el tórax, el cuello y la cabeza. [[K2 s. 446]]' },
    { ad: 'Estiramiento', neden: 'Presión venosa ↑', sonuc: 'Estiramiento de los receptores de volumen', metin: 'El aumento de la presión venosa estira los receptores de volumen de las aurículas y las vénulas. [[K2 s. 446]]' },
    { ad: 'Respuesta hormonal', neden: 'Receptores de volumen', sonuc: 'ADH ↓     PNA ↑', metin: 'Disminuye la producción de hormona antidiurética (ADH) y aumenta el péptido natriurético auricular (PNA). [[K2 s. 446]]' },
    { ad: 'Diuresis', neden: 'Diuresis ↑', sonuc: 'Volumen sanguíneo torácico ↓', metin: 'La diuresis reduce el volumen sanguíneo intratorácico, aumentado al principio. [[K2 s. 446]]' }
  ];
  VIZ.fek88_sivi = el => SEKIL.adim(el, {
    baslik: 'Fases de la respuesta a los cambios de volumen en la ingravidez',
    vb: [640, 165], vbDar: [360, 165], oto: false,
    adimlar: hacimYaniti.map(({ ad, metin, neden, sonuc }) => ({
      ad, metin, ciz: S => {
        const x = S.w / 2;
        return S.kutu(x - 145, 12, 290, 48, { yazi: neden, renk: 'basic', dolgu: 'basic-soft' })
          + S.ok([[x, 64], [x, 95]], { renk: 'accent' })
          + S.kutu(x - 150, 99, 300, 48, { yazi: sonuc, renk: 'clin', dolgu: 'clin-soft' });
      }
    }))
  });
})();
