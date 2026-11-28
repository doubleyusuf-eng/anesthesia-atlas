(function () {
  'use strict';
  const VIZ = window.VIZ;
  const boyut = { vb:[560,204], vbDar:[300,204] };
  const ortada = {a:'middle', c:'b'};
  function akis(S, yol) {
    const x = S.w/2, en = Math.min(370,S.w-18);
    return yol.map((ad,i) => {
      const y = 5+i*70;
      const ok = i ? S.ok([[x,y-24],[x,y-3]],{renk:'muted'}) : '';
      const satirlar=[''];
      for(const kelime of ad.split(' ')) {
        const son=satirlar.length-1;
        if(S.dar && satirlar[son] && satirlar[son].length+kelime.length>29) satirlar.push(kelime);
        else satirlar[son]=(satirlar[son]+' '+kelime).trim();
      }
      return ok+S.kutu(x-en/2,y,en,45,{yazi:satirlar.map(S.esc),dolgu:i===2?'clin-soft':'paper',renk:i===2?'clin':'line'});
    }).join('');
  }
  function dal(el, ad, soru, ekCizim) {
    const dallar = KL22B_DALLAR[ad];
    return SEKIL.sahne(el,{
      ...boyut, baslik:soru,
      secenek:{id:'dal',ad:soru,liste:dallar.map(([ad],i)=>({ad,d:String(i)}))},
      ciz(S,t,p) {
        const i=Number(p.dal);
        return ekCizim ? ekCizim(S,i) : akis(S,dallar[i][1]);
      },
      metin:p=>dallar[Number(p.dal)][2]
    });
  }
  VIZ.kl22b_lif = el => dal(el,'lif','Hangi blok düzeyi?',(S,secili)=>{
    const taban=172, sol=35, gen=(S.w-sol-10)/3;
    let svg=S.ok([[18,taban],[18,30]],{renk:'muted'})+S.t(9,18,'Kraniyal');
    ['Sempatik','Duyu','Motor'].forEach((ad,i)=>{
      const x=sol+gen*i, y=40+40*i, etkin=secili===i;
      svg+=S.kutu(x+gen*.24,y,gen*.52,taban-y,{renk:etkin?'clin':'line',dolgu:etkin?'clin-soft':'chip'});
      svg+=S.t(x+gen/2,194,ad,{a:'middle',c:etkin?'b':'m'});
    });
    return svg;
  });
  VIZ.kl22b_dolasim = el => dal(el,'dolasim','Damar yatağı veya blok düzeyi');
  VIZ.kl22b_konum = el => SEKIL.cizim(el,{
    baslik:'Baş aşağı eğimli masada yatan hasta',
    giris:'Baş aşağı pozisyon venöz göllenmeye karşı ototransfüzyon sağlayabilir. [[K7 s. 1803]]',
    gorunumler:[{ad:'Yandan',resim:'img/klinik/22b-bas-asagi.webp',en:1024,boy:512,noktalar:[
      {x:115,y:184,ad:'Baş tarafı',metin:'Hipotansiyonda başın aşağı alınması ototransfüzyon sağlayabilir. [[K7 s. 1803]]'},
      {x:820,y:147,ad:'Alt ekstremite',metin:'Sempatik blokta venöz kapasite damarlarının genişlemesi alt ekstremitelerde ve visseral yatakta kan göllenmesine yol açar. [[K7 s. 1802]]'}
    ]}]
  });
  VIZ.kl22b_organ = el => dal(el,'organ','Organ yanıtı');
  VIZ.kl22b_secim = el => dal(el,'secim','Kontrendikasyon sınıfı');
  VIZ.kl22b_oral = el => dal(el,'oral','Oral anti-Xa ajanı');
  VIZ.kl22b_hedef = el => dal(el,'hedef','İlaç hedefi');
  VIZ.kl22b_klirens = el => dal(el,'klirens','Kreatinin klirensi (mL/dk)');
  VIZ.kl22b_trombosit = el => dal(el,'trombosit','Kateter sonrası tedavi');
  VIZ.kl22b_heparin = el => dal(el,'heparin','Standart heparin rejimi');
  VIZ.kl22b_dmah = el => dal(el,'dmah','DMAH rejimi');
  VIZ.kl22b_uyanik = el => dal(el,'uyanik','Ponksiyon düzeyi ve hasta grubu');

  const dozlar = [
    ['UFH · düşük doz','4–6 saatten fazla'],['UFH · orta doz','En az 12 saat'],['UFH · yüksek doz','En az 24 saat'],
    ['DMAH · düşük doz','En az 12 saat'],['DMAH · orta doz','Belirli süre yok'],['DMAH · yüksek doz','En az 24 saat']
  ];
  const dusuk='Risk muhtemelen düşük', tart='Bireysel riskleri tart', kacin='Girişimden kaçınmayı düşün', belirsiz='Belirli bir süre önerilemiyor';
  function karar(grup, sureDoldu, testUygun) {
    if(grup===4) return belirsiz;
    if(grup>=3) return sureDoldu ? dusuk : kacin;
    if(grup===0) return sureDoldu || testUygun ? dusuk : tart;
    if(grup===2) return sureDoldu && testUygun ? dusuk : kacin;
    if(sureDoldu) return testUygun ? dusuk : tart;
    return testUygun ? tart : kacin;
  }
  VIZ.kl22b_soap = el => {
    el.innerHTML = `<div class="kl22b-kontroller">
      <label>Obstetrik doz grubu<select data-alan="grup">${dozlar.map(([ad],i)=>`<option value="${i}">${ad}</option>`).join('')}</select></label>
      <label>Son dozdan geçen süre<select data-alan="sure"><option value="0"></option><option value="1"></option></select></label>
      <label>Normal aPTT veya saptanamayan anti-Xa<select data-alan="test"><option value="0">Gösterilmedi</option><option value="1">Gösterildi</option></select></label>
      </div><div class="kl22b-karar"></div>`;
    const grup=el.querySelector('[data-alan="grup"]'), sure=el.querySelector('[data-alan="sure"]'), test=el.querySelector('[data-alan="test"]');
    const alan=el.querySelector('.kl22b-karar');
    let kapat;
    function yenile() {
      if(kapat) kapat();
      const i=Number(grup.value), doldu=sure.value==='1', uygun=test.value==='1';
      const kosul=dozlar[i][1];
      sure.options[0].textContent=i===0 ? '4–6 saatlik aralık aşılmadı' : kosul.replace('En az ','')+' dolmadı';
      sure.options[1].textContent=i===0 ? '4–6 saatlik aralık aşıldı' : kosul+' geçti';
      sure.closest('label').hidden=i===4;
      test.closest('label').hidden=i>=3 || (i===0 && doldu) || (i===2 && !doldu);
      const sonuc=karar(i,doldu,uygun);
      let aciklama;
      if(sonuc===belirsiz) aciklama='Orta doz DMAH için 12–24 saat aralığında belirli bir gecikmeyi destekleyen yeterli veri yoktur.';
      else if(sonuc===dusuk) aciklama='Bu dalda, şemanın varsayımları geçerliyse nöroaksiyel girişimin riski muhtemelen düşüktür.';
      else if(sonuc===tart) aciklama='Zor hava yolunu değerlendirin, genel anestezi ve spinal epidural hematom risklerini klinik aciliyet ve komorbiditelerle birlikte tartın.';
      else if(i===2 && !doldu) aciklama='Yüksek doz UFH sonrasında 24 saat dolmadan riski belirleyecek veri çok azdır, artmış hematom olasılığı nedeniyle girişimden kaçınma düşünülür.';
      else aciklama=i>=3 ? 'Spinal epidural hematom riskindeki olası artışı genel anestezinin riskiyle tartarak girişimden kaçınmayı düşünün.' : 'Spinal epidural hematom riski artmış olabilir, nöroaksiyel girişimden kaçınmayı düşünün.';
      const zaman=i===4 ? '12–24 saat arası' : (doldu?'Süre karşılandı':'Süre karşılanmadı');
      kapat=SEKIL.sahne(alan,{...boyut,baslik:'Seçilen obstetrik karar dalı',
        ciz:S=>akis(S,[dozlar[i][0],zaman,sonuc]),
        metin:()=>aciklama+(i<3?' [[K7 s. 1813–1814]]':' [[K7 s. 1814]]')
      });
    }
    el.addEventListener('change',yenile);
    yenile();
    return ()=>{el.removeEventListener('change',yenile); kapat();};
  };
})();
