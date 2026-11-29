(() => {
  'use strict';
  // Metin ve kaynak düğmeleri, dersin okunabilir HTML sürümünden alınır.
  function dallar(el) {
    return Array.from(el.children, p => ({
      ad: p.querySelector('b').textContent,
      metin: p.querySelector('span').innerHTML
    }));
  }

  function akisiCiz(S, kutular) {
    const x = S.w / 2;
    const en = Math.min(S.w - 26, 410);
    return kutular.map((yazi, i) => {
      const y = 8 + i * 65;
      const ok = i ? S.ok([ [x, y - 23], [x, y - 3] ], { renk: 'accent' }) : '';
      const satirlar = [''];
      for (const kelime of yazi.split(' ')) {
        const son = satirlar.length - 1;
        if (S.dar && satirlar[son].length + kelime.length > 28) satirlar.push(kelime);
        else satirlar[son] = (satirlar[son] + ' ' + kelime).trim();
      }
      return ok + S.kutu(x - en / 2, y, en, 42, {
        yazi: satirlar.map(S.esc), renk: i === 2 ? 'accent' : 'line', dolgu: i === 2 ? 'accent-soft' : 'paper'
      });
    }).join('');
  }

  function secim(el, baslik, yollar, adimli = false) {
    const dallarim = dallar(el);
    const boyut = { baslik, vb: [580, 184], vbDar: [320, 184] };
    if (adimli) {
      return SEKIL.adim(el, { ...boyut, oto: false,
        adimlar: dallarim.map((dal, i) => ({ ...dal, ciz: S => akisiCiz(S, yollar[i]) }))
      });
    }
    return SEKIL.sahne(el, { ...boyut,
      secenek: { id: 'dal', ad: baslik, liste: dallarim.map((d, i) => ({ d: String(i), ad: d.ad })) },
      ciz: (S, t, p) => akisiCiz(S, yollar[p.dal]),
      metin: p => dallarim[p.dal].metin
    });
  }

  function cihaz(el, baslik, dosya, boy, noktalar) {
    const bilgi = dallar(el);
    return SEKIL.cizim(el, {
      baslik, giris: bilgi[0].metin,
      gorunumler: [{ ad: baslik, resim: dosya, en: 1024, boy,
        noktalar: noktalar.map(([x, y], i) => ({ x, y, ...bilgi[i] }))
      }]
    });
  }

  VIZ.kl03h_greft = el => secim(el, 'Greftin dolaşım yanıtı', [
    ['Vagal etkinin kaybı', 'İstirahat', 'Kalp hızı 100–120/dk'],
    ['Egzersiz', 'Dolaşımdaki katekolaminler artar', 'Debi görece yavaş artar'],
    ['Diyastol sonu hacim', 'Starling yanıtı korunur', 'Debi doluşa bağlıdır'],
    ['Hızlı vazodilatasyon', 'Refleks hız artışı yok', 'Vazodilatasyona duyarlılık']
  ]);
  VIZ.kl03h_lvad = el => cihaz(el, 'LVAD akım yolu', 'img/klinik/03h-lvad.webp', 1102, [ [621, 886], [627, 1008], [437, 282] ]);
  VIZ.kl03h_senkop = el => secim(el, 'Senkopun olası nedenleri', [
    ['Ani ritim değişimi', 'Kalp debisinde düşme', 'Beyin perfüzyonunda azalma'],
    ['Ventrikül işlevi', 'Sol, sağ veya iki ventrikül', 'İleri akımda azalma'],
    ['Kalp dışı nedenler', 'Artmış refleks veya postür değişimi', 'Vazovagal senkop / postüral hipotansiyon'],
    ['Diğer olasılıklar', 'Valsalva, serebrovasküler olay, nöbet', 'Metabolik nedenleri de araştır']
  ]);

  // Şematik merdiven diyagramı. Yatay konum yalnız olay sırasını gösterir.
  VIZ.kl03h_blok = el => {
    const turler = dallar(el);
    return SEKIL.sahne(el, {
      baslik: 'Atriyumdan ventriküle iletim, şematik', vb: [580, 148], vbDar: [320, 148],
      secenek: { id: 'tip', ad: 'Blok tipini seçin', liste: turler.map((t, i) => ({ d: String(i), ad: t.ad })) },
      ciz: (S, t, p) => {
        const tip = Number(p.tip);
        const bas = 31, aralik = (S.w - 97) / 4;
        let svg = S.t(9, 18, 'Atriyum · P', { c: 'b' }) + S.t(9, 141, 'Ventrikül · QRS', { c: 'b' });
        for (const y of [41, 106]) svg += S.cizgi([ [10, y], [S.w - 10, y] ], { renk: 'line' });
        const qrs = x => S.kutu(x - 7, 99, 14, 14, { r: 2, renk: 'accent', dolgu: 'accent' });
        for (let i = 0; i < 5; i++) {
          const x = bas + i * aralik;
          svg += S.daire(x, 41, 5, { dolgu: 'ink' });
          if (tip === 3) continue;
          if ((tip === 1 || tip === 2) && i === 3) {
            svg += S.cizgi([ [x, 48], [x, 72] ], { renk: 'crit', kesik: true }) +
              S.cizgi([ [x - 6, 73], [x + 6, 73] ], { renk: 'crit', w: 3 });
            continue;
          }
          const gecikme = tip === 0 ? .52 : tip === 2 ? .22 : .16 + (i % 4) * .18;
          const hedef = x + aralik * gecikme;
          svg += S.ok([ [x, 48], [hedef, 96] ], { renk: 'accent' }) + qrs(hedef);
        }
        if (tip === 3) for (const oran of [.13, .48, .83]) svg += qrs(oran * S.w);
        return svg;
      },
      metin: p => turler[p.tip].metin
    });
  };

  VIZ.kl03h_kacis = el => secim(el, 'Kaçış ritmini yorumlayın', [
    ['Blok His demetinin üzerinde', 'Sağlam His demetinden kaçış', 'Distal iletim sağlamsa dar QRS'],
    ['His demetinde blok', 'Daha distal odaktan kaçış', 'Yavaş ve sıklıkla kararsız ritim'],
    ['Geniş QRS', 'Eşlik eden distal dal bloğu olabilir', 'His odağı dışlanamaz']
  ]);
  VIZ.kl03h_karar = el => secim(el, 'Ameliyat ne kadar bekleyebilir?', [
    ['Semptomatik olası bifasiküler blok', 'Kalça kırığı acil onarılacak', 'İndüksiyondan önce geçici uyarım'],
    ['Cerrahi 24–48 saat ertelenebilir', 'Seri EKG, sürekli izlem, eko, belirteçler', 'Altta yatan kalp hastalığını araştır']
  ]);
  VIZ.kl03h_elektrot = el => cihaz(el, 'Sağ ventrikülde geçici elektrot', 'img/klinik/03h-elektrot.webp', 1121, [ [329, 381], [519, 751], [585, 1061] ]);
  VIZ.kl03h_mod = el => secim(el, 'Uyarım biçimi', [
    ['Asenkron ayar', 'Sabit aralıklı uyarı', 'Ayarlanan hızda uyarım'],
    ['Spontan etkinlik', 'Jeneratör algılar', 'Sıradaki uyarı baskılanır'],
    ['Atriyal elektrottan uyarı', 'Genellikle 150–200 ms gecikme', 'Ventriküler elektrottan uyarı']
  ]);
  VIZ.kl03h_kod = el => {
    const alanlar = dallar(el);
    return SEKIL.sahne(el, {
      baslik: 'Beş konumlu pil kodu', vb: [580, 112], vbDar: [320, 112],
      secenek: { id: 'alan', ad: 'Kod alanı', liste: alanlar.map((d, i) => ({ ad: d.ad, d: String(i) })) },
      ciz: (S, t, p) => {
        const secili = Number(p.alan);
        const adim = Math.min((S.w - 70) / 5, 70);
        return ['VVI', 'DDD'].map((kod, sira) => {
          const y = 8 + sira * 50;
          let cizim = S.t(4, y + 25, kod, { c: 'b' });
          for (let i = 0; i < 5; i++) {
            const etkin = i === secili;
            cizim += S.kutu(53 + adim * i, y, adim - 4, 38, {
              yazi: kod[i] || '–', dolgu: etkin ? 'accent-soft' : 'paper', renk: etkin ? 'accent' : 'line'
            });
          }
          return cizim;
        }).join('');
      },
      metin: p => alanlar[p.alan].metin
    });
  };
  VIZ.kl03h_izlem = el => secim(el, 'Pil işlevinin doğrulanması', [
    ['Kendi hızı < pil hızı', 'EKG’de pil dikenlerini bul', 'Diken sıklığını ayarla karşılaştır'],
    ['Kendi hızı > pil hızı', 'Uygun algılama', 'Pil dikeni beklenmez'],
    ['Ventriküler pil dikeni', 'QRS ile elektriksel yakalama', 'Nabız ile mekanik yanıt']
  ]);
  VIZ.kl03h_ariza = el => secim(el, 'Geçici pil işlev kaybı', [
    ['Solunan oksijen %100', 'Bağlantılar ve batarya', 'Uyarı göstergesini kontrol et'],
    ['Asenkron mod ve en yüksek çıkış', 'Elektrot–endokart temasını değerlendir', 'Uyarırken yavaş ilerlet, yakalamayı izle'],
    ['Geçici ilaç desteği', 'Yeterli basınç sağlanamıyorsa resüsitasyon', 'Yeni elektrot / jeneratör veya dış uyarım']
  ], true);
})();
