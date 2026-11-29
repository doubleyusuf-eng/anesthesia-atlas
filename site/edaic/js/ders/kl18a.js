(function () {
  'use strict';
  const boyut = {vb:[520,190], vbDar:[320,190]};
  const ortala = {a:'middle', c:'b'};
  const secenek = (ad, adlar) => ({id:'kip', ad, liste:adlar.map((ad,i)=>({ad,d:String(i)}))});
  function yol(S, satirlar) {
    const w = Math.min(S.w - 32, 310), x = (S.w-w)/2;
    return satirlar.map((yazi,i) => {
      const y = 5 + i*64;
      const ok = i ? S.ok([ [S.w/2,y-20],[S.w/2,y-3] ],{renk:'clin'}) : '';
      return ok+S.kutu(x,y,w,42,{yazi,renk:i===2?'clin':'line',dolgu:i===2?'clin-soft':'paper'});
    }).join('');
  }
  function resim(el,ad,dosya,baslik,yerler) {
    const bilgiler=KL18A_OKUMA[ad];
    return SEKIL.cizim(el,{baslik,giris:bilgiler[0],gorunumler:[{
      ad:baslik,resim:dosya,en:1024,boy:683,
      noktalar:yerler.map(([x,y,ad],i)=>({x,y,ad,metin:bilgiler[i+1]}))
    }]});
  }
  VIZ.kl18a_risk = el => SEKIL.sahne(el,{...boyut,baslik:'Sonuç ölçütleri ve paydaları',
    secenek:secenek('Ölçütü seçin',['Anne ölümü','Ağır morbidite','Anesteziye bağlı ölüm']),
    ciz(S,t,p) {
      const veriler = [
        ['100.000 canlı doğum','ABD · 2018','17,4 ölüm'],
        ['1000 doğum','Birleşik Krallık','12 ağır morbidite'],
        ['1.000.000 canlı doğum','Genel / rejyonal · 1985–1990','32 / 1,9 ölüm']
      ];
      const [payda,grup,sonuc]=veriler[p.kip];
      return S.t(S.w/2,27,grup,ortala)+S.kutu(12,50,S.w-24,44,{yazi:sonuc,dolgu:'clin-soft',renk:'clin'})+
        S.cizgi([ [24,104],[S.w-24,104] ],{renk:'ink'})+S.kutu(12,114,S.w-24,44,{yazi:payda});
    },metin:p=>KL18A_OKUMA.risk[p.kip]
  });
  VIZ.kl18a_kama = el => resim(el,'kama','img/klinik/18a-kama.webp','Sağ kalça altındaki kama',[
    [265,415,'Sağ kalça'],[186,545,'Kama'],[570,248,'Gebe uterusun konumu']
  ]);
  VIZ.kl18a_agri = el => SEKIL.sahne(el,{...boyut,baslik:'Evreye göre kaynak, yol ve duyu alanı',
    secenek:secenek('Doğum evresi',['Latent faz','Aktif faz','İkinci evre']),
    ciz(S,t,p) {
      const yollar = [
        ['Kontraksiyon ve servikal açılma','Visseral afferentler','Başlangıçta T11–T12'],
        ['Uterovajinal pleksus','İnferior hipogastrik pleksus','Omuriliğe giriş · T10–L1'],
        ['Pelvis ve perinede gerilme','Pudendal katkı · S2–S4','Gerekli toplam alan · T10–S4']
      ];
      return yol(S,yollar[p.kip]);
    },metin:p=>KL18A_OKUMA.agri[p.kip]
  });
  VIZ.kl18a_lamaze = el => SEKIL.adim(el,{...boyut,baslik:'Kontraksiyonda nefes ve dikkat',oto:false,
    adimlar:['Başlangıç','Kontraksiyon sürerken','Dikkati yönelt'].map((ad,i)=>({
      ad,metin:KL18A_OKUMA.lamaze[i],ciz(S) {
        const x=S.w/2;
        if(i===2) return S.daire(x,80,39,{renk:'clin',dolgu:'clin-soft'})+
          S.daire(x,80,12,{renk:'clin',dolgu:'clin'})+S.t(x,157,'Odadaki bir nesneye odaklan',ortala);
        const pts=[];
        for(let k=0;k<=96;k++){
          const u=k/96, h=i===0?68:15;
          pts.push([20+u*(S.w-40),115-h*Math.pow(Math.sin(Math.PI*u*(i===0?1:6)),2)]);
        }
        return S.cizgi(pts,{renk:'clin',w:4})+S.t(x,157,i===0?'Derin bir nefes al':'Hızlı ve yüzeyel solu',ortala);
      }
    }))
  });
  VIZ.kl18a_ilac = el => SEKIL.sahne(el,{...boyut,baslik:'Uygulama yolu ve zaman penceresi',
    secenek:secenek('İlacı ve yolu seçin',['Meperidin IV','Meperidin IM','Fentanil IV']),
    ciz(S,t,p) {
      const yollar=[
        ['İntravenöz 10–25 mg','10–20 dakika sonra','En belirgin solunum depresyonu'],
        ['İntramüsküler 25–50 mg','1–3 saat sonra','En belirgin solunum depresyonu'],
        ['İntravenöz 25–100 mikrogram','3–10 dakikada analjezi başlar','İlk dozun etkisi yaklaşık 60 dakika']
      ];
      return yol(S,yollar[p.kip]);
    },metin:p=>KL18A_OKUMA.ilac[p.kip]
  });
  VIZ.kl18a_pudendal = el => resim(el,'pudendal','img/klinik/18a-pudendal.webp','Pudendal blok için transvajinal yaklaşım',[
    [598,311,'İskial spina'],[278,322,'Sakrospinöz bağ'],[369,566,'İğne kılavuzu'],[506,412,'İğne']
  ]);
  VIZ.kl18a_secim = el => SEKIL.sahne(el,{...boyut,baslik:'Klinik gereksinim ve teknik seçimi',
    secenek:secenek('Durumu seçin',['Eylemden doğuma','Şiddetli erken ağrı','Sezaryen']),
    ciz(S,t,p) {
      const yollar=[
        ['İlk evrede ağrı','Sürekli lomber epidural','Vajinal doğum veya sezaryen'],
        ['Erken şiddetli ağrı / yakın doğum','Kombine spinal–epidural','Analjezi veya anestezi'],
        ['Sezaryende rejyonal seçenek','Spinal · hızlı ve öngörülebilir','Epidural · düzey kontrolü']
      ];
      if(p.kip!=='2') return yol(S,yollar[p.kip]);
      return S.kutu(12,9,S.w-24,42,{yazi:yollar[2][0]})+
        [0,1].map(i=>{
          const x=S.w*(i?0.75:0.25);
          return S.ok([ [S.w/2,52],[x,88] ],{renk:'clin'})+
            S.kutu(x-S.w*.235,93,S.w*.47,70,{yazi:i?['Epidural','Düzey kontrolü']:['Spinal','Hızlı başlangıç'],dolgu:'clin-soft',renk:'clin'});
        }).join('');
    },metin:p=>KL18A_OKUMA.secim[p.kip]
  });
})();
