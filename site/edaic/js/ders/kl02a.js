(() => {
  'use strict';
  function akis(S, satir) {
    return satir.slice(1, 4).map((ad, i) => {
      const y = 6 + i * 60;
      const ok = i ? S.ok([[166,y-19],[166,y-3]], {renk:'accent'}) : '';
      return ok + S.kutu(5,y,322,40,{yazi:ad, dolgu:i === 2 ? 'accent-soft' : 'paper'});
    }).join('');
  }
  function secim(el, id, ciz = akis) {
    return SEKIL.adim(el, {
      baslik:KL02A_BASLIK[id], vb:[332,174], oto:false,
      adimlar:KL02A_SECIM[id].map((s,i)=>({ad:s[0], metin:s[4], ciz:S=>ciz(S,s,i)}))
    });
  }
  VIZ.kl02a_rutin = el => secim(el,'rutin');
  VIZ.kl02a_sinir = el => secim(el,'sinir');
  VIZ.kl02a_damak = el => secim(el,'damak',(S,s,i) => {
    const yapilar = ['Sert damak','Yumuşak damak','Uvula','Pilikalar'];
    const gorunum = [
      ['Görünür','Görünür','Görünür','Tabana kadar'],
      ['Görünür','Görünür','Büyük bölümü','Üst bölümü'],
      ['Görünür','Görünür','Seçilmez','Seçilmez'],
      ['Görünür','Seçilmez','Seçilmez','Seçilmez']
    ];
    return yapilar.map((ad,k)=>{
      const bulgu = gorunum[i][k], gorulur = bulgu !== 'Seçilmez';
      const y = 5 + 42*k;
      return S.t(10,y+23,ad,{c:'b'}) + S.kutu(145,y,178,34,{yazi:bulgu, dolgu:gorulur?'ok-soft':'paper',kesik:!gorulur});
    }).join('');
  });
  VIZ.kl02a_rezerv = el => secim(el,'rezerv');
  VIZ.kl02a_sorun = el => secim(el,'sorun');
  VIZ.kl02a_ultrason = el => secim(el,'ultrason');
  VIZ.kl02a_tutus = el => secim(el,'tutus');
  const dosyalar = {
    kanul:'img/klinik/02a-kanul.webp',
    maske:'img/klinik/02a-maske.webp',
    rampa:'img/klinik/02a-rampa.webp'
  };
  function resim(el,id,boy,noktalar) {
    return SEKIL.cizim(el,{
      baslik:KL02A_BASLIK[id], giris:KL02A_RESIM[id][0],
      gorunumler:[{ad:KL02A_BASLIK[id],resim:dosyalar[id],en:1024,boy,
        noktalar:noktalar.map(([x,y,ad],i)=>({x,y,ad,metin:KL02A_RESIM[id][i+1]}))}]
    });
  }
  VIZ.kl02a_kanul = el => resim(el,'kanul',683,[[306,324,'Orofaringeal kanül'],[712,269,'Nazofaringeal kanül'],[618,619,'Nazal kanülün ucu']]);
  VIZ.kl02a_maske = el => resim(el,'maske',683,[[415,61,'Devre bağlantısı'],[500,297,'Saydam gövde'],[556,583,'Yüzle temas eden kenar']]);
  VIZ.kl02a_rampa = el => resim(el,'rampa',342,[[113,196,'Rampa'],[241,71,'Yükseltilen gövde']]);
})();
