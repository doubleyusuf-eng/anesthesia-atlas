VERI.sorular = VERI.sorular || {};
(() => {
  const soru = (no, kok, kaynak, satirlar) => ({
    no, kok, kaynak, kagit: 'Paper B · Klinik anestezi',
    onermeler: satirlar.map(([t, d, n]) => ({ t, d, n })),
  });
  VERI.sorular['kl13b-1'] = soru(1, 'Portal hipertansiyon ve kanama', '[[K7 s. 1376–1380]]', [
    ['Portal hipertansiyon hepatosit nekrozunu zorunlu kılar.', false, 'Konjenital hepatik fibroziste hepatosit işlevi korunurken portal hipertansiyon gelişebilir. [[K7 s. 1376]]'],
    ['Varis kanaması ensefalopatiyi tetikleyebilir.', true, 'Bağırsakta parçalanan kandan emilen azot yükü artar. [[K7 s. 1378]]'],
    ['TIPS sonrası ensefalopati sıklığının azalması beklenir.', false, 'Portal basınç ve kanama azalabilirken ensefalopati sıklığı artabilir. [[K7 s. 1379]]'],
    ['Konjestif splenomegali lökopeniye katkıda bulunur.', true, 'Dalak konjesyonu hem lökopeniyi hem trombositopeniyi büyük ölçüde açıklar. [[K7 s. 1380]]'],
    ['Fibrinolitik aktivatörlerin klirensi artar.', false, 'Klirensin azalması fibrinolizi artırabilir. [[K7 s. 1380]]'],
  ]);
  VERI.sorular['kl13b-2'] = soru(2, 'Kardiyopulmoner değerlendirme', '[[K7 s. 1381–1384]]', [
    ['Düşük ard yük sol ventrikül disfonksiyonunu maskeleyebilir.', true, 'Azalan sistemik direnç nedeniyle ilk ekokardiyografi normal yorumlanabilir. [[K7 s. 1381]]'],
    ['Ortodeoksi, oturunca veya ayağa kalkınca oksijen satürasyonunun düşmesidir.', true, 'Desatürasyon otururken veya ayakta ortaya çıkar. [[K7 s. 1382]]'],
    ['HPS taraması için kitap oda havasında yatarak ölçüm önerir.', false, 'Kitabın araştırma eşiği otururken oda havasında SpO₂ <%96 olarak verilir. [[K7 s. 1383]]'],
    ['POPH’de nakil sırasında sağ ventrikül işlevi belirleyicidir.', true, 'Sağ ventrikül artan debi, hacim ve pulmoner dirence uyum sağlamalıdır. [[K7 s. 1384]]'],
    ['HPS için küratif tedavi karaciğer naklidir.', true, 'Tıbbi kür bulunmaz ve düzelme nakilden sonra zaman alır. [[K7 s. 1383]]'],
  ]);
  VERI.sorular['kl13b-3'] = soru(3, 'Asitli hastada perioperatif kararlar', '[[K7 s. 1385–1389]]', [
    ['Yalnız asiti olan hastada diürezle günde 1 kg kayıp hedeflenir.', false, 'Periferik ödem yoksa günlük kayıp 0,5 kg’ı aşmamalıdır. [[K7 s. 1386]]'],
    ['Hepatorenal sendrom agresif diürezi izleyebilir.', true, 'Aşırı diürez, kanama, sepsis ve büyük cerrahi işlevsel böbrek bozukluğunu tetikleyebilir. [[K7 s. 1385]]'],
    ['Roküronyum idame dozunu da yükleme dozu gibi artırmak gerekir.', false, 'Geniş dağılım hacmi yüklemeyi artırabilirken hepatik eliminasyona bağımlılık daha küçük idame dozunu gerektirir. [[K7 s. 1387]]'],
    ['Geniş intrapulmoner şantta hasta azot protoksiti tolere edemeyebilir.', true, 'Şant ve oksijenlenme bozukluğu anestezik gaz seçimini sınırlandırabilir. [[K7 s. 1388]]'],
    ['Eritrosit transfüzyonunda sitrat plazma kalsiyumunu bağlar.', true, 'Sirozda sitrat metabolizması aksayabilir ve intravenöz kalsiyum gerekebilir. [[K7 s. 1389]]'],
  ]);
})();

// Şema verileri hem sayfanın ilk okuma görünümünde hem etkileşimli çizimde kullanılır.
const KL13B_YOLLAR = {
  hasar: [
    ['Doku', 'Hepatosit nekrozu', 'Fibrozis ve nodüler yenilenme', 'Hepatosit hasarını izleyen fibrozis ve nodüler rejenerasyon karaciğerin hücresel ve damarsal düzenini değiştirir. [[K7 s. 1376]]'],
    ['Portal akım', 'Damarsal düzenin bozulması', 'Portal hipertansiyon ve varis', 'Yeniden şekillenen dokuda portal venöz kanın ilerlemesi güçleşir ve varisler gelişir. [[K7 s. 1376]]'],
    ['Organ işlevi', 'Sentez ve metabolizma kaybı', 'Çoklu organ disfonksiyonu', 'Karaciğerin temizleyemediği toksinlerin yaygın endotel hasarı oluşturması, sentez ve metabolizma kaybıyla birlikte başka organları da etkileyebilir. [[K7 s. 1376]]'],
  ],
  kanama: [
    ['İlk destek', 'Aktif varis kanaması', 'Damar içi kaybı karşıla', 'Kaybedilen kanın yerine intravenöz sıvı ve kan ürünleri verilir. [[K7 s. 1379]]'],
    ['Endoskopi', 'Kanama odağını bul', 'Lokal kanama kontrolü', 'Endoskopi odağı gösterir ve sklerozan enjeksiyon, elektrokoagülasyon, hemoklip veya bant uygulamasına olanak verir. Endoskopik unipolar koter takılı kalp pili ve defibrilatör cihazlarını olumsuz etkileyebilir. [[K7 s. 1378–1379]]'],
    ['Portal basınç', 'Portal hipertansiyon', 'TIPS ile şant', 'Perkütan transjuguler intrahepatik portosistemik şant (TIPS) portal basıncı ve sonraki kanamayı azaltabilir, ancak ensefalopati sıklığını artırabilir. [[K7 s. 1379]]'],
    ['Süren kanama', 'Kanama sürüyor veya yineliyor', 'Acil cerrahiyi değerlendir', 'Cerrahi gerekirse karaciğer rezervi riski belirler: kitap düşük riskte genellikle şant, yüksek riskte ablasyon, özofagus transeksiyonu veya gastrik devaskülarizasyon tarif eder. [[K7 s. 1379]]'],
  ],
  rezerv: [
    ['Grup A', 'Bilirubin <2,0 mg/dL', 'Albümin >3,5 g/dL', 'Asit ve ensefalopati yoktur, beslenme çok iyidir ve tablodaki mortalite %2–5’tir. [[K7 s. 1379]]'],
    ['Grup B', 'Bilirubin 2,0–3,0 mg/dL', 'Albümin 3,0–3,5 g/dL', 'Asit kontrol altındadır, ensefalopati minimaldir, beslenme iyidir ve tablodaki mortalite %10’dur. [[K7 s. 1379]]'],
    ['Grup C', 'Bilirubin >3,0 mg/dL', 'Albümin <3,0 g/dL', 'Asit güç kontrol edilir, hasta komadadır, beslenme kötüdür ve tablodaki mortalite %50’dir. [[K7 s. 1379]]'],
  ],
  akciger: [
    ['HPS', 'Arteriyoler dilatasyon', 'Sağdan sola şant', 'İleri karaciğer hastalığına intrapulmoner arteriyol genişlemesi ve düşük satürasyon eşlik ettiğinde hepatopulmoner sendrom (HPS) düşünülür. [[K7 s. 1382]]'],
    ['POPH', 'Vazokonstriksiyon ve fibrozis', 'Sağ ventrikülde yük artışı', 'Portal hipertansiyona pulmoner hipertansiyonun eşlik ettiği portopulmoner hipertansiyonda (POPH) düz kas ve intima proliferasyonu, vazokonstriksiyon ve sonunda fibrozis akıma direnci artırır. [[K7 s. 1382–1383]]'],
  ],
  poph: [
    ['Hafif', 'mPAP 25–35 mmHg', 'Reperfüzyonda debi artışı', 'Hafif POPH’de nakil mortalitesi artmış görünmez, ancak yeni greftte kan akımı başlayınca debi belirgin yükselirse erken derlenme zorlaşabilir. [[K7 s. 1384]]'],
    ['Orta', '35 < mPAP < 45 mmHg', 'Nakil riski artar', 'Bu grupta nakil mortalitesi belirgindir; sağ ventrikülün artan kan hacmi, debi ve pulmoner damar direnci karşısındaki işlevini değerlendirin. [[K7 s. 1384]]'],
    ['Ağır', 'mPAP >45 mmHg', 'Sağ ventrikül rezervini değerlendir', 'Ağır POPH’de nakil mortalitesi belirgindir; sağ ventrikül yetmezliği gelişmesi greftte konjesyon ve kayıp riski doğurur. [[K7 s. 1384]]'],
  ],
  kontrast: [
    ['Tarama', 'Otururken oda havası', 'SpO₂ <%96 ise araştır', 'Nabız oksimetresi tarama aracıdır; düşük satürasyon saptanınca karaciğer hastalığına eşlik eden gaz değişimi bozukluğu ve intrapulmoner damar bağlantıları araştırılır. [[K7 s. 1382–1383]]'],
    ['Gaz değişimi', 'Alveol ile arter arasındaki fark', 'Oksijen gradyanı >15 mmHg', 'Artan alveol–arter oksijen gradyanı, karaciğer hastalığı ve pulmoner arteriyovenöz bağlantılarla birlikte HPS tanı ölçütleri arasında yer alır. [[K7 s. 1382]]'],
    ['Kontrast eko', 'Önce sağ kalpte kontrast', '4–6 atım sonra sol kalpte', 'Çalkalanmış salin sağ boşluklarda görüldükten sonra atımları sayın; sol kalpteki gecikmiş görünüm intrapulmoner arteriyovenöz geçişi gösterir. [[K7 s. 1382]]'],
    ['Sintigrafi', 'Teknesyum-99m ile perfüzyon', 'Beyin tutulumu >%6', 'Makroagregat albüminle akciğer perfüzyon incelemesinde beyin tutulumunun bu eşiği aşması pulmoner arteriyovenöz bağlantıları göstermenin diğer yoludur. [[K7 s. 1382]]'],
  ],
  diurez: [
    ['Yalnız asit', 'Periferik ödem yok', 'En çok 0,5 kg/gün kayıp', 'Asiti birkaç günde azaltırken her gün tartın: tek başına asitte günlük ağırlık kaybı yarım kilogramı geçmemelidir. [[K7 s. 1386]]'],
    ['Asit ve ödem', 'Periferik ödem de var', 'En çok 1 kg/gün kayıp', 'Asite periferik ödem eşlik ettiğinde günlük üst sınır 1 kg’dır ve tartı izlemi damar içi hacmin aşırı azalmasını önlemeye yardım eder. [[K7 s. 1386]]'],
    ['Hiponatremi', 'Serum Na⁺ <130 mEq/L', 'Su alımı <1,5 L/gün', 'Dilüsyonel hiponatremide sodyum bu eşiğin altındaysa su da kısıtlanır ve potasyum açığı ameliyattan önce yerine konur. [[K7 s. 1385–1386]]'],
  ],
  bobrek: [
    ['Tetiklenme', 'Kanama, diürez, sepsis, cerrahi', 'Böbrek işlevi bozulur', 'Sirozlu hastada gastrointestinal kanamadan, agresif diürezden, sepsisten veya büyük cerrahiden sonra ilerleyen oligüri ortaya çıkarsa hepatorenal sendrom düşünülür. [[K7 s. 1385]]'],
    ['Damar yanıtı', 'Splanknik damarlar genişler', 'Böbrek damarları daralır', 'Splanknik vazodilatasyon böbrek damarlarındaki artmış vazokonstriksiyonu açıklayabilir; böbreğin filtrasyon hızı düşerken idrar miktarı giderek azalır. [[K7 s. 1385]]'],
    ['Klinik tablo', 'Sodyum tutulumu ve azotemi', 'Dirençli asit ve oligüri', 'Böbrek çok az idrar çıkarırken sodyumu tutmayı sürdürür; tedaviye dirençli asit ve azoteminin eşlik ettiği bu tablonun mortalitesi çok yüksektir. [[K7 s. 1385]]'],
    ['Tedavi', 'Damar içi açığı düzelt', 'Albümin ve vazokonstriktör', 'Desteğin amacı böbrek işlevini korumaktır; medikal tedavide albümin infüzyonu vazokonstriktörle birleştirilir, ancak karaciğer nakli yapılmadığında destek sıklıkla yetersiz kalır. [[K7 s. 1385–1386]]'],
    ['Uzayan hasar', 'Akut tübüler nekroz', 'Kombine nakil olasılığı', 'Başlangıçtaki işlevsel bozukluk uzun sürerse akut tübüler nekroz gelişir ve bu durumda karaciğerle birlikte böbrek nakli de gündeme gelebilir. [[K7 s. 1385–1386]]'],
  ],
  beyin: [
    ['Tetikleyici', 'Sindirim kanalında kan', 'Emilen azot yükü artar', 'Varis kanaması hem dolaşımı bozar hem de sindirilen kan yoluyla ensefalopatiyi tetikleyebilir. [[K7 s. 1378–1379]]'],
    ['Laktüloz', 'Ağızdan 30–50 mL', '8 saatte bir', 'Laktüloz ozmotik laksatiftir ve bağırsak bakterilerinin amonyak üretimini de muhtemelen baskılar. [[K7 s. 1386–1387]]'],
    ['Neomisin', 'Ağızdan 500 mg', '6 saatte bir', 'Neomisin de bağırsaktan amonyak emilimini azaltmada yararlıdır ve bakteriyel amonyak üretimini muhtemelen baskılar. [[K7 s. 1386–1387]]'],
  ],
  induksiyon: [
    ['Rejyonal', 'Koagülasyon ve trombositler', 'Hipotansiyondan kaçın', 'Koagülopati ve trombositopeni yoksa rejyonal anestezi kullanılabilir, ancak hepatik arter perfüzyonu korunmalıdır. [[K7 s. 1387]]'],
    ['Genel', 'Propofol ile indüksiyon', 'İzofluran veya sevofluran', 'Genel anestezide sık kullanılan yaklaşım, propofolü takiben oksijen–hava karışımıyla izofluran veya sevoflurandır. [[K7 s. 1387]]'],
    ['Aktif kanama', 'İnstabilite veya aktif kanama', 'Uyanık entübasyon veya hızlı seri', 'Hızlı seri indüksiyon seçilirse kitap ketamin veya etomidata süksinilkolin veya roküronyum eklenmesini önerir. [[K7 s. 1388]]'],
  ],
  izlem: [
    ['Hipoksemi', 'Satürasyon ve arter kan gazı', 'Şant ve gaz değişimini değerlendir', 'Geniş intrapulmoner şantta azot protoksit tolere edilemeyebilir ve ventilasyon/perfüzyon uyumsuzluğuna bağlı hipoksemi için PEEP gerekebilir. [[K7 s. 1388]]'],
    ['Oligüri', 'Damar içi hacmi değerlendir', 'İdrar çıkışını yeniden izle', 'Yeterli damar içi sıvı replasmanına karşın düşük idrar çıkışı sürerse mannitol düşünülebilir. [[K7 s. 1388]]'],
    ['Asit boşaltılması', 'Hızlı sıvı yer değişimi', 'Hacim ve böbrek perfüzyonu', 'Çok miktarda asit boşaltıldıktan sonra derin hipotansiyon ve akut böbrek hasarı ya da yetmezliğini önlemek için sıklıkla yoğun intravenöz replasman gerekir. [[K7 s. 1388–1389]]'],
  ],
};

(() => {
  const nav = [['hasar','Siroz'],['kanama','Varis kanaması'],['rezerv','Rezerv ve kan ürünleri'],['akciger','Kalp ve pulmoner damar'],['asit','Solunum mekaniği'],['diurez','Böbrek ve sıvı'],['beyin','Ensefalopati'],['induksiyon','Anestezi tekniği'],['izlem','İntraoperatif izlem'],['p1','Part I'],['p2','Part II'],['ozet','Özet']];
  const sekil = (id, ad, aciklama) => `<figure class="viz kl13b-sekil"><h3 class="viz-head">${ad}</h3><div data-viz="kl13b_${id}">${(KL13B_YOLLAR[id] || []).map(([etiket, ilk, son, metin]) => `<p><b>${etiket} · ${ilk} · ${son}.</b> ${metin}</p>`).join('')}</div><figcaption class="viz-cap" aria-live="polite">${aciklama}</figcaption></figure>`;
  SAYFALAR['dersler/klinik/13b'] = {
    grup: 'dersler', eyebrow: 'Klinik · Bölüm 13 · Ders 13b',
    baslik: 'Siroz: çoklu organ etkileri ve perioperatif yönetim',
    lede: 'Varis kanamasıyla gelen hastada dolaşımı desteklerken ensefalopatiyi, solunumu ve böbrek perfüzyonunu nasıl hesaba katarsınız?',
    html: `<nav class="wrap ders-nav" aria-label="Bu derste">${nav.map(([id,ad]) => `<button type="button" data-scroll="kl13b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl13b-hasar"><h2>Karaciğer hasarından çoklu organ hastalığına</h2>
<p class="intro">Siroz, inflamasyon ve hepatosit hasarını izleyen fibrozis ve rejenerasyonla ilerler ve sonunda karaciğer yetmezliğine yol açar. [[K7 s. 1375–1376]]</p>
${sekil('hasar','Hangi işlev neden bozulur?','Portal akımın engellenmesi ile hepatosit işlev kaybı farklı komplikasyonlara zemin hazırlar. [[K7 s. 1376]]')}
<h3>Nedeni ve rezervi birlikte değerlendirin</h3>
<p>Kitabın ABD verilerinde, morbid obezite yaygınlaştıkça alkole bağlı sirozun önüne nonalkolik steatohepatit (NASH, yağlı karaciğer) geçmiştir. [[K7 s. 1375–1376]] Kronik aktif hepatit postnekrotik siroza, kronik sağ kalp yetmezliği kardiyak siroza yol açabilir. [[K7 s. 1376]]</p>
<p>Kronik biliyer inflamasyon veya tıkanma (primer biliyer siroz, sklerozan kolanjit), otoimmün hepatit, hemokromatozis, Wilson hastalığı ve α₁-antitripsin eksikliği diğer nedenlerdir; bir grup kriptojeniktir. [[K7 s. 1376]]</p>
<ul><li><b>Başvuru.</b> Bulgular hastalığın ağırlığını iyi yansıtmayabilir: başlangıç sessiz olabilir, zamanla çoğu hastada sarılık ve asit gelişir. [[K7 s. 1376]] Örümcek anjiyom, palmar eritem, jinekomasti ve splenomegali görülebilir. [[K7 s. 1376]]</li>
<li><b>Üç büyük komplikasyon.</b> Portal hipertansiyona bağlı varis kanaması, asit ve hepatorenal sendromla seyreden dirençli sıvı tutulumu, hepatik ensefalopati veya koma öne çıkar. [[K7 s. 1376]] Yaklaşık %10 en az bir kez spontan bakteriyel peritonit geçirir. [[K7 s. 1376]] Özellikle viral etiyolojide, antivirallerle virüs ortadan kaldırıldıktan sonra da hepatoselüler karsinom gelişebilir. [[K7 s. 1376]]</li>
<li><b>İleri hastalık.</b> İşlevsel rezerv sınırlı olduğundan ameliyat çevresinde karaciğer işlevleri kötüleşebilir. [[K7 s. 1377]] Son evre karaciğer hastalığı modeli (MELD) skorunun yüksekliği naklin aciliyetini yansıtır; nakilsiz yaşam beklentisi sınırlı hastada belirgin kondisyon kaybı, kırılganlık, ağır kas kaybı ve litrelerce asitle gergin karın görülebilir. [[K7 s. 1377]]</li></ul>
<h3>Portal hipertansiyonun diğer yolları</h3>
<p>Şistozomiyazis, idiyopatik portal fibrozis (Banti sendromu) ve konjenital hepatik fibroziste nekroz ve nodüler rejenerasyon olmadan fibrozis gelişebilir. [[K7 s. 1376]] Hepatosit işlevi çoğu kez korunmasına rağmen portal hipertansiyonun komplikasyonları ortaya çıkabilir. [[K7 s. 1376]]</p>
<p>Budd–Chiari sendromunda hepatik venler veya vena kava inferior düzeyinde çıkış engellenir. [[K7 s. 1376]] Neden hiperkoagülabiliteye bağlı venöz tromboz, örneğin böbrek kanserinden tümör trombüsü veya sublobüler hepatik venlerin tıkayıcı hastalığı olabilir. [[K7 s. 1376]]</p></section>

<section class="wrap blk ders-sec" id="kl13b-kanama"><h2>Varis kanamasında iki tehdit</h2>
<p class="intro">Masif gastroözofageal varis kanaması önemli bir morbidite ve ölüm nedenidir: akut kan kaybına bağırsakta parçalanan kanın azot yükü eklenir. [[K7 s. 1378]]</p>
${sekil('kanama','Kanama odağından sonraki karara','Destek tedavisine çoğu kez endoskopik tanı ve kanama kontrolü eşlik eder. [[K7 s. 1378–1379]]')}
<p>Portal basınç yükselince gastroözofageal, hemoroidal, periumbilikal ve retroperitoneal bölgelerde portosistemik venöz kollateraller açılır. [[K7 s. 1378]] Geniş karın duvarı venleri (caput medusae), muayenede portal hipertansiyonu düşündürür. [[K7 s. 1378]] Özofagus varisleri, hemoroidler ve gastrointestinal kanama sindirim sistemi bulgularındandır. [[K7 s. 1377]]</p>
<ul><li><b>Endoskopi öncesi.</b> Fizyolojik rezervi sınırlı hasta akut hipovolemik ve hipotansif olabilir; ensefalopati iş birliğini bozarken mide kan ve yiyecekle dolu olabilir. [[K7 s. 1379]] Endoskopik unipolar elektrokoter implante kalp pili ve defibrilatörlerin çalışmasını bozabilir. [[K7 s. 1379]]</li>
<li><b>Cerrahi dışı seçenekler.</b> Vazopressin, somatostatin ve propranolol kan kaybını yavaşlatır; Sengstaken–Blakemore tüpüyle balon tamponadı da seçenekler arasındadır. [[K7 s. 1379]]</li>
<li><b>Vazopressin sırasında.</b> Yüksek doz konjestif kalp yetmezliğine veya miyokart iskemisine yol açabilir. [[K7 s. 1379]] Birlikte intravenöz nitrogliserin infüzyonu hem bu komplikasyonların olasılığını hem kanamayı azaltabilir. [[K7 s. 1379]]</li></ul>
${sekil('tamponad','Balon tamponadı için kullanılan tüp','Sengstaken–Blakemore tüpü varis kanamasında cerrahi dışı tamponad seçeneklerinden biridir. [[K7 s. 1379]]')}
${sekil('tamponad_res','Sengstaken–Blakemore tüpünün anatomik yerleşimi','Özofageal balon varislere bası yaparken gastrik balon kardiada tüpü sabitler. [[K7 s. 1379]]')}</section>

<section class="wrap blk ders-sec" id="kl13b-rezerv"><h2>Hepatik rezerv ve kan ürünleri</h2>
<p class="intro">Varis cerrahisinin perioperatif riski, klinik bulgular ve laboratuvar sonuçlarıyla değerlendirilen hepatik işlev kaybının derecesine bağlıdır. [[K7 s. 1379]]</p>
${sekil('rezerv','Child sınıflamasında grupları karşılaştırın','Kitabın Child tablosu bilirubin, albümin, asit, ensefalopati ve beslenme durumunu birlikte gösterir. [[K7 s. 1379]]')}
<details class="card"><summary>Child gruplarını aynı anda okuyun</summary>
<dl><dt><b>Grup A · Mortalitenin en düşük olduğu grup</b></dt><dd>Serum bilirubini 2,0 mg/dL’nin altında ve albümin 3,5 g/dL’nin üzerindedir. [[K7 s. 1379]] Asit veya ensefalopati yoktur; beslenme çok iyidir ve tabloda bildirilen mortalite %2–5’tir. [[K7 s. 1379]]</dd>
<dt><b>Grup B · Kontrol altındaki asit</b></dt><dd>Serum bilirubini 2,0–3,0 mg/dL ve albümin 3,0–3,5 g/dL aralığındadır. [[K7 s. 1379]] Asit kontrol altında, ensefalopati minimal ve beslenme iyidir; tabloda bildirilen mortalite %10’dur. [[K7 s. 1379]]</dd>
<dt><b>Grup C · Rezervin en düşük olduğu grup</b></dt><dd>Serum bilirubini 3,0 mg/dL’nin üzerinde ve albümin 3,0 g/dL’nin altındadır. [[K7 s. 1379]] Asit yeterince kontrol edilemez, koma ve kötü beslenme söz konusudur; tabloda bildirilen mortalite %50’dir. [[K7 s. 1379]]</dd></dl></details>
<h3>Preoperatif kan sayımını ve hemostazı okuyun</h3>
<ul><li><b>Anemi.</b> Genellikle birden çok neden bulunur: kanama, eritrosit yıkımında artış, kemik iliği baskılanması ve beslenme eksiklikleri. [[K7 s. 1379–1380]]</li>
<li><b>Hipersplenizm.</b> Portal hipertansiyon dalağı konjeste edip büyütür; trombositopeni ve daha seyrek görülen lökopeniden büyük ölçüde bu sorumludur. [[K7 s. 1379–1380]]</li>
<li><b>Koagülopati.</b> Karaciğerde sentezin bozulması pıhtılaşma faktörlerini azaltır; fibrinolitik aktivatörlerin yavaş temizlenmesi de fibrinolizi artırabilir. [[K7 s. 1380]] <a href="#/dersler/klinik/13a">Karaciğer hastalığında koagülasyon</a></li>
<li><b>Transfüzyon kararı.</b> Ameliyat öncesi kan ürünü gereksinimini ek azot yüküyle birlikte tartın: fazla transfüzyondan gelen proteinin yıkımı ensefalopatiyi tetikleyebilir. [[K7 s. 1380]] Kitap cerrahi öncesi koagülopatinin düzeltilmesini ve faktörlerin uygun kan ürünüyle, örneğin taze donmuş plazma veya kriyopresipitatla yerine konmasını önerir. [[K7 s. 1380]]</li>
<li><b>Zamanlama.</b> Trombosit sayısı 50.000/µL’nin altındaysa ameliyattan hemen önce trombosit transfüzyonu düşünülür. [[K7 s. 1380]] Viskoelastik inceleme, pıhtılaşma sistemini bir bütün olarak değerlendirip tedaviyi yönlendirebilir. [[K7 s. 1380]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl13b-akciger"><h2>Hipoksemi mi, sağ ventrikül yüklenmesi mi?</h2>
<p class="intro">Siroz pulmoner damarlarda iki farklı tablo oluşturabilir: genişleme şant ve kronik hipoksemiye, daralma ve damar duvarının kalınlaşması ise yüksek direnç ve pulmoner hipertansiyona yol açabilir. [[K7 s. 1382]]</p>
${sekil('akciger','Pulmoner damar yanıtını seçin','Pulmoner arteriyollerde genişleme ile akıma karşı direnç artışının klinik sonuçları farklıdır. [[K7 s. 1382–1383]]')}
<h3>Önce kalp ve akciğerin diğer hastalıklarını ayırt edin</h3>
<p>Tipik hiperdinamik dolaşımda kalp hızı, kalp debisi ve dolaşan hacim artarken sistemik damar direnci düşer; sistemik arteriyovenöz şantlar bulunabilir. [[K7 s. 1377]] [[K7 s. 1381]] Düşük ard yük, sol ventrikül işlevini olduğundan iyi gösterebilir: ekokardiyogram ilk bakışta normal görünse de sistolik ve diyastolik işlev bozukluğu sıktır. [[K7 s. 1381]]</p>
<p>Sirotik kardiyomiyopati sıklıkla gözden kaçar; streste kontraktil yanıt azalabilir ve diyastolik gevşeme bozulabilir. [[K7 s. 1380–1381]] β-adrenerjik reseptörlerde azalma, β-agonistlere zayıf yanıt ve elektrofizyolojik değişiklikler görülebilir. [[K7 s. 1380–1381]] Koroner hastalık olasılığı için 50 yaş üstünde veya kardiyak risk faktörü olanlarda sıklıkla noninvaziv stres görüntülemesi kullanılır. [[K7 s. 1381]]</p>
<ul><li><b>Primer nedenler.</b> KOAH, konjestif kalp yetmezliği, astım, restriktif akciğer hastalığı ve pnömoni ayırıcı tanıdadır. [[K7 s. 1380]]</li>
<li><b>Sirozun yükü.</b> Asit, plevral efüzyon ve kas kaybı kardiyopulmoner yakınmalara katkıda bulunabilir. [[K7 s. 1381]]</li>
<li><b>Ortak nedenler.</b> Alkolik karaciğer hastalığına alkolik kardiyomiyopati, hemokromatozise demir yükü kardiyomiyopatisi, α₁-antitripsin eksikliğine panasiner amfizem, primer biliyer siroza fibrozan alveolit eşlik edebilir. [[K7 s. 1381]]</li></ul>
<h3>Hepatopulmoner sendrom: otururken oksijenlenme</h3>
<p>HPS nakil adaylarının yaklaşık %30’unda bulunur; genişlemiş intrapulmoner damarlardaki sağdan sola şant alveol–arter oksijen gradyanını artırır. [[K7 s. 1382]] Dispne, siyanoz, çomak parmak ve kutanöz telenjiektazilere bakın. [[K7 s. 1382]] Hasta yatınca daha rahat soluyabilir (platipne), oturunca veya ayağa kalkınca satürasyonu düşebilir (ortodeoksi). [[K7 s. 1382]]</p>
<ol><li><b>Tarama.</b> Otururken oda havasında nabız oksimetresiyle SpO₂ <%96 ise ileri inceleme gerekir. [[K7 s. 1383]]</li>
<li><b>Gaz değişimi.</b> Tanı ölçütleri karaciğer hastalığı (çoğunlukla siroz ve portal hipertansiyonla birlikte), alveol–arter oksijen gradyanı >15 mmHg ve pulmoner arteriyovenöz bağlantıların gösterilmesidir. [[K7 s. 1382]]</li>
<li><b>Bağlantının kanıtı.</b> Çalkalanmış salinle kontrast ekokardiyografide sağ boşluklar opaklaştıktan 4–6 kalp atımı sonra sol boşluklara kontrast geçer. [[K7 s. 1382]] Alternatif bulgu, teknesyum-99m makroagregat albüminle akciğer perfüzyon sintigrafisinde beyin tutulumunun %6’yı aşmasıdır. [[K7 s. 1382]]</li>
<li><b>Seyir.</b> HPS ilerleyicidir ve medikal tedavisi yoktur; kür sağlayan karaciğer naklinden sonra düzelme 6 ay ile 2 yıl alır. [[K7 s. 1382–1383]]</li></ol>
${sekil('kontrast','Tarama bulgusundan şant kanıtına','Kontrast ekokardiyografi ve perfüzyon sintigrafisi pulmoner arteriyovenöz bağlantıları gösterebilir. [[K7 s. 1382]]')}
<h3>Portopulmoner hipertansiyon: basınç, direnç ve sağ kalp</h3>
<p>Kitabın istirahat ölçütleri ortalama pulmoner arter basıncı (mPAP) >25 mmHg, pulmoner damar direnci >240 dyn·s·cm⁻⁵ ve normal pulmoner kapiller kama basıncıdır. [[K7 s. 1383]] Transpulmoner gradyan, mPAP’tan pulmoner arter oklüzyon basıncının çıkarılmasıyla bulunur; >12 mmHg olması akım engelini yansıtır ve hacim ile direncin katkısını ayırt ettirir. [[K7 s. 1383–1384]]</p>
${sekil('poph','Basınç sınıfına göre nakil değerlendirmesi','Kitabın basınç sınıflamasında sağ ventrikülün yanıtı nakil sonucunun belirleyicisidir. [[K7 s. 1384]]')}
<ul><li><b>Hafif, 25–35 mmHg.</b> Nakil mortalitesinde artış bildirilmez; yeni greftin reperfüzyonuyla debi belirgin artarsa erken derlenme güç olabilir. [[K7 s. 1384]]</li>
<li><b>Orta, >35 ve <45 mmHg; ağır, >45 mmHg.</b> Her iki grupta nakil mortalitesi belirgindir ve risk özellikle mPAP >35 mmHg olduğunda artar. [[K7 s. 1383–1384]]</li>
<li><b>Sağ ventrikül.</b> Nakil sırasında ve sonrasında debi, hacim ve pulmoner direnç artarken sağ ventrikülün işlevini sürdürebilmesi belirleyicidir. [[K7 s. 1384]] Yüklenme sağ kalp yetmezliğine ve hepatik konjesyona, nakledilen greftte konjesyon ise greft kaybına ve ölüme yol açabilir. [[K7 s. 1383–1384]] Sağ ventrikülün transözofageal ekokardiyografiyle (TEE) değerlendirilmesi gerekir. [[K7 s. 1384]]</li></ul>
<p>POPH tedavisinde naklin yeri kesinleşmemiştir; vazodilatöre yanıt verenlerde sonuç en iyidir. [[K7 s. 1384]] Bazı hastalarda basınç hızla düzelir, bazıları aylarca veya yıllarca vazodilatör gerektirir, bazılarında sağ ventrikül yetmezliğine ilerler. [[K7 s. 1384]] HPS’li bazı hastalarda nakil sonrası pulmoner hipertansiyon gelişmesi iki patolojinin bir arada bulunabileceğini düşündürür. [[K7 s. 1384]]</p>
<div class="note plain"><b>Atlas notu.</b> Kitap POPH tanısı için mPAP &gt;25 mmHg ve PVR &gt;240 dyn·s·cm⁻⁵ verir; 2022 ESC/ERS tanımında eşikler mPAP &gt;20 mmHg, PAOP ≤15 mmHg ve PVR &gt;2 Wood birimidir (≈160 dyn·s·cm⁻⁵). Nakil riski için 35 ve 45 mmHg eşikleri kullanılmaya devam eder.</div></section>

<section class="wrap blk ders-sec" id="kl13b-asit"><h2>Gergin karın solunumu nasıl değiştirir?</h2>
<p class="intro">Asit diyaframı yukarı iter, özellikle fonksiyonel rezidüel kapasiteyi azaltır ve atelektaziye zemin hazırlar. [[K7 s. 1384]]</p>
${sekil('asit','Asitten akciğer tabanına','Masif asit restriktif ventilasyon kusuru oluşturarak solunum işini artırır. [[K7 s. 1384]]')}
<p>Gaz değişimi de bozulabilir: mutlak şant artmış pulmoner arteriyovenöz bağlantılardan, göreli şant ventilasyon/perfüzyon uyumsuzluğundan kaynaklanır. [[K7 s. 1384]] Sağdan sola şant kalp debisinin %40’ına ulaşabilir ve hipoksemi sıktır. [[K7 s. 1384]] Hiperventilasyon sık görülür ve primer solunumsal alkaloza neden olur; büyük plevral efüzyonlar da sıktır. [[K7 s. 1384]]</p>
<p>Muayenede atelektazi, efüzyon veya hipoksemi fark edilmeyebilir; bu nedenle preoperatif akciğer grafisi ve arter kan gazı yararlıdır. [[K7 s. 1385]] Solunumu bozan masif asitte parasentez dikkat gerektirir: aşırı sıvı çekilmesi dolaşım kollapsına yol açabilir. [[K7 s. 1385]]</p></section>

<section class="wrap blk ders-sec" id="kl13b-diurez"><h2>Asiti azaltırken böbreği korumak</h2>
<p class="intro">Karında sıvı fazlalığı böbrek perfüzyonunun yeterli olduğunu göstermez; siroz ve asitte böbrek akımı azalır, sodyum geri emilimi artar ve serbest su klirensi bozulur. [[K7 s. 1385]]</p>
${sekil('diurez','Diürez hedefini hangi bulgu değiştirir?','Günlük kilo kaybı sınırı, asite periferik ödemin eşlik edip etmemesine göre değişir. [[K7 s. 1386]]')}
<h3>Periton boşluğuna sıvı neden birikir?</h3>
<ol><li>Portal hipertansiyon hidrostatik basıncı artırır ve sıvının bağırsaktan periton boşluğuna transüdasyonunu kolaylaştırır. [[K7 s. 1385]]</li>
<li>Hipoalbüminemi plazmanın onkotik basıncını düşürerek sıvının damar dışına geçmesini kolaylaştırır. [[K7 s. 1385]]</li>
<li>Karaciğerde lenf kanallarının biçimi ve açıklığı bozulur; protein açısından zengin lenf serozal yüzeyden sızar. [[K7 s. 1385]]</li>
<li>Böbrek sodyum ve suyu güçlü biçimde tutar; hem proksimal hem distal sodyum geri emilimi artar. [[K7 s. 1385]]</li></ol>
<p>İntrarenal hemodinami değişir; katekolamin artışı muhtemelen artmış sempatik çıkışı yansıtır. [[K7 s. 1385]] Renin ve anjiyotensin II yükselir, dolaşımdaki atriyal natriüretik peptide duyarlılık azalır. [[K7 s. 1385]] Hiponatremi genellikle dilüsyoneldir; hipokalemi sekonder hiperaldosteronizm veya diüretiklerle idrardan fazla potasyum kaybını yansıtır. [[K7 s. 1385]] Hipernatremi, hipokalsemi, hipomagnezemi, hipoalbüminemi ve hipoglisemi de metabolik bulgular arasındadır. [[K7 s. 1378]]</p>
<h3>Hepatorenal sendromu tanıyın</h3>
${sekil('bobrek','Oligüri nasıl ilerler?','Hepatorenal sendrom sirozda görülen böbrek perfüzyonu ve sıvı dengesi bozukluğunun en ağır biçimidir. [[K7 s. 1385]]')}
<p>Gastrointestinal kanama, agresif diürez, sepsis veya büyük cerrahiyi izleyebilen bu işlevsel böbrek bozukluğunda renal vazokonstriksiyon artar; bu, splanknik vazodilatasyona yanıt olabilir. [[K7 s. 1385]] Glomerüler filtrasyon düşer, yoğun sodyum tutulumu ile oligüri ilerler, azotemi ve dirençli asit gelişir. [[K7 s. 1385]] Mortalite çok yüksektir ve destek tedavisi karaciğer nakli yapılmadıkça çoğu kez başarısızdır. [[K7 s. 1385]]</p>
<ul><li><b>Diüretik sırası.</b> Asit ve ödemi birkaç günde azaltın; aşırı preoperatif diürezden kaçının ve akut damar içi sıvı açığını kolloidle düzeltin. [[K7 s. 1386]] Yatak istirahati, tuz kısıtlaması (&lt;2 g NaCl/gün) ve spironolakton yetersiz kalırsa kıvrım diüretiğine geçilir. [[K7 s. 1386]]</li>
<li><b>Medikal destek.</b> Albümin infüzyonuna vazopressin, midodrin veya noradrenalin gibi vazokonstriktörler eklenebilir; kitap vazopressin analoğu terlipressini de olası seçenek olarak verir. [[K7 s. 1386]] Uzayan böbrek bozukluğu akut tübüler nekrozla sonuçlanırsa karaciğer–böbrek nakli gerekebilir. [[K7 s. 1386]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl13b-beyin"><h2>Bilinç değişikliğinde önce tetikleyiciyi arayın</h2>
<p class="intro">Hepatik ensefalopatinin derecesi hem hepatosit hasarıyla hem de portal kanın karaciğeri atlayıp sistemik dolaşıma geçme derecesiyle ilişkili görünür. [[K7 s. 1386]]</p>
${sekil('beyin','Bağırsaktan gelen azot ve tedavi seçenekleri','Preoperatif tedavide tetikleyici düzeltilir ve bağırsaktan amonyak emilimi azaltılır. [[K7 s. 1386–1387]]')}
<p>Normalde karaciğerde metabolize edilen bağırsak kaynaklı maddelerin birikimi suçlanır; amonyak ve kısa zincirli yağ asitleri biriken nörotoksinler arasındadır. [[K7 s. 1386]] Mental durum değişikliğine dalgalanan asteriksis, hiperrefleksi veya ters plantar yanıt eşlik edebilir. [[K7 s. 1386]] EEG’de simetrik, yüksek voltajlı yavaş dalgalar görülebilir ve bazı hastalarda intrakraniyal basınç artar. [[K7 s. 1386]]</p>
<ul><li><b>Azot yükü.</b> Gastrointestinal kanamayı ve diyetle protein alımındaki artışı sorgulayın. [[K7 s. 1386]]</li>
<li><b>Metabolik ve sistemik nedenler.</b> Kusmaya veya diüreze bağlı hipokalemik alkaloz, enfeksiyon ve karaciğer işlevinin kötüleşmesi ensefalopatiyi tetikleyebilir. [[K7 s. 1386]]</li>
<li><b>İlaçlar.</b> Santral sinir sistemi depresanları tetikleyici olabilir; sedatifler, özellikle benzodiazepinler hepatik komayı başlatabileceğinden bunlardan kaçınılmalıdır. [[K7 s. 1386–1387]] Ensefalopati ameliyattan önce etkin biçimde tedavi edilmelidir. [[K7 s. 1386]]</li></ul>
<div class="note plain"><b>Atlas notu.</b> Kitap neomisini laktüloza seçenek olarak verir; güncel AASLD/EASL kılavuzlarında laktüloza eklenecek ajan rifaksimindir. Neomisin oto- ve nefrotoksisitesi nedeniyle artık nadiren kullanılır.</div></section>
<section class="wrap blk ders-sec" id="kl13b-induksiyon"><h2>Hava yolu ve anestezik seçimi</h2>
<p class="intro">Portal venöz akım azaldığından sirotik karaciğer hepatik arter akımına bağımlıdır; perfüzyonu korumak ve karaciğer işlevini olumsuz etkileyebilecek ajanlardan kaçınmak önemlidir. [[K7 s. 1387]]</p>
${sekil('induksiyon','Klinik duruma göre tekniği seçin','Aktif kanama ve hemodinamik durum indüksiyon planını değiştirir. [[K7 s. 1387–1388]]')}
<p>Bulantı, kusma, üst gastrointestinal kanama veya masif asite bağlı abdominal distansiyon varsa indüksiyon özellikle dikkatle planlanır. [[K7 s. 1387–1388]] Kitap bu koşullarda preoksijenasyonun ardından krikoid basıyla hızlı seri indüksiyon ve entübasyonun sıklıkla uygulandığını belirtir. [[K7 s. 1388]] Hepatit B veya C’ye bağlı postnekrotik sirozda taşıyıcılar bulaştırıcı olabilir; kan ve vücut sıvılarıyla temasa karşı evrensel önlemler her hastada uygulanır. [[K7 s. 1387]]</p>
<h3>Yükleme ile idameyi ayrı düşünün</h3>
<p>Santral sinir sisteminin duyarlılığı, dağılım hacmi, proteine bağlanma, metabolizma ve eliminasyon değiştiği için anestezik yanıt öngörülemez. [[K7 s. 1387]]</p>
<ul><li><b>Nöromüsküler blokerler.</b> Genişleyen hücre dışı sıvı kompartımanı yüksek düzeyde iyonize ilaçların dağılım hacmini artırır; görünürdeki direnç daha büyük yükleme dozu gerektirebilir. [[K7 s. 1387]] Hepatik eliminasyona bağımlı roküronyum ve veküronyumun idame dozları ise normalden küçük olmalıdır. [[K7 s. 1387]]</li>
<li><b>Alternatif ajanlar.</b> Hepatik metabolizmaya bağımlı olmayan sisatraküryum tercih edilebilir. [[K7 s. 1387]] Düşük psödokolinesteraz düzeyi süksinilkolinin etkisini uzatabilir, ancak bu nadiren klinik önem taşır. [[K7 s. 1387]]</li>
<li><b>Opioidler.</b> Opioid eklemek gereken volatil ajan dozunu düşürür; sıklıkla belirgin uzayan opioid yarı ömrü postoperatif solunum depresyonuna yol açabilir. [[K7 s. 1387]]</li></ul>
<p><a href="#/dersler/fizyoloji/65">Karaciğerin kanlanmasını gözden geçirin</a></p></section>

<section class="wrap blk ders-sec" id="kl13b-izlem"><h2>İntraoperatif izlem ve hacim replasmanı</h2>
<p class="intro">Çoğu hastada ameliyat öncesi sodyum kısıtlanır; ameliyat sırasında öncelik damar içi hacmi ve idrar çıkışını korumaktır. [[K7 s. 1388]]</p>
${sekil('izlem','İzlem bulgusundan müdahaleye','Sıvı tedavisi sırasında gaz değişimi, dolaşım ve böbrek yanıtı birlikte izlenir. [[K7 s. 1388–1389]]')}
<ul><li><b>Oksijenlenme ve asit–baz.</b> Nabız oksimetresine arter kan gazını ekleyerek asit–baz durumunu değerlendirin. [[K7 s. 1388]] Vazopressin infüzyonunda koroner vazokonstriksiyona bağlı miyokart iskemisi açısından izleyin. [[K7 s. 1388]]</li>
<li><b>Hemodinami.</b> Kanama ve cerrahi manipülasyonla instabilite sık olduğundan sürekli intraarteriyel basınç izlemi sıklıkla kullanılır. [[K7 s. 1388]] Hacim durumunu değerlendirmek güçtür; özofageal Doppler, arter dalga biçimi analizi, pletismografik değişkenlik indeksi (PVI) veya TEE ile hedefe yönelik hemodinami ve sıvı tedavisi düşünülmelidir. [[K7 s. 1388]] Bu yaklaşım akut böbrek hasarını önlemeye yardım edebilir. [[K7 s. 1388]]</li>
<li><b>Perfüzyon.</b> İdrar çıkışını yakından izleyin; vazopresör destek gerekirse noradrenalin ve vazopressin infüzyonları sıklıkla yararlıdır. [[K7 s. 1388]]</li></ul>
<h3>Kanama ile sıvı yer değişimini ayırt edin</h3>
<p>Abdominal cerrahide portal hipertansiyona bağlı venöz dolgunluk, varisler, önceki ameliyatlara bağlı yapışıklıkların açılması ve koagülopati kan kaybını artırır. [[K7 s. 1388]] Asitin boşaltılması ve cerrahinin uzaması ise büyük sıvı kaymalarına yol açar. [[K7 s. 1388–1389]] İntravenöz replasman her iki kaybı da karşılamalıdır. [[K7 s. 1388–1389]]</p>
<p>Sodyum yükünü sınırlamak ve plazma onkotik basıncını artırmak için albümin ağırlıklı kolloid tedavisi tercih edilebilir. [[K7 s. 1388]] Serum albümini düşük olduğundan bol kristalloid yaygın ödem yapabilir ve bu durumda kolloidler genellikle tercih edilir. [[K7 s. 1389]]</p>
<p>Hastaların çoğu ameliyat öncesinde anemik ve koagülopatiktir. [[K7 s. 1389]] Depolanmış eritrositlerin antikoagülanı sitrat plazma kalsiyumunu bağlar; sirotik karaciğerde metabolizma yavaşladığından transfüzyon hipokalsemiye yol açabilir ve intravenöz kalsiyum gerekebilir. [[K7 s. 1389]]</p></section>

<section class="wrap blk ders-sec" id="kl13b-p1"><h2>Part I · Çoklu doğru–yanlış</h2>
<p>Her önermeyi ayrı değerlendirin.</p>
<div class="viz"><div data-viz="mtf" data-q="kl13b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl13b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl13b-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl13b-p2"><h2>Part II · SOE 3 · Klinik anestezi</h2>
<div class="card soe-soru"><h3>Vaka açılışı · Acil endoskopi</h3><p>Aktif varis kanaması için endoskopiye alınacak sirozlu hastayı değerlendiriyorsunuz; kitap bu tabloda hipovolemi, hipotansiyon, ensefalopati ve kanla dolu mideye dikkat çeker. [[K7 s. 1378–1379]] İlk dakikalarda hangi tehlikelere öncelik verir, hava yolu ile dolaşım planınızı nasıl birleştirirsiniz?</p></div>
<h3>Cevap iskeleti</h3><ol class="iskelet">
<li>Kan kaybını sıvı ve kan ürünleriyle karşıla, bilinç ve iş birliğini değerlendir, dolu mideyi hesaba kat. [[K7 s. 1379]]</li>
<li>Preoksijenasyonu planla; aktif kanama veya instabilitede uyanık entübasyon ile hızlı seri indüksiyon seçeneklerini tart. [[K7 s. 1388]]</li>
<li>Hepatik arter perfüzyonunu koru, kanama ve manipülasyon sırasında sürekli arter basıncı izlemini düşün. [[K7 s. 1387–1388]]</li>
<li>Endoskopik odağı ve tedavi seçeneklerini belirt; kanama sürer veya yinelerse acil cerrahi gerekebileceğini açıkla. [[K7 s. 1378–1379]]</li>
<li>Artan azot yükünün ensefalopatiyi ağırlaştırabileceğini, idrar çıkışının ve transfüzyon sırasında kalsiyumun önemini açıkla. [[K7 s. 1378]] [[K7 s. 1388–1389]]</li></ol>
<div class="note"><b>Çizin/Anlatın.</b> Varis kanamasından iki ok çıkarın: birini akut hacim kaybına, diğerini sindirilen kandan emilen azot ve ensefalopatiye bağlayın. [[K7 s. 1378–1379]] Her dal için ilk müdahalenizi gerekçelendirin.</div>
<div class="note plain"><b>Ek sorular.</b> TIPS kanama riskini azaltırken ensefalopatiyi nasıl etkileyebilir? [[K7 s. 1379]] Hangi bulguda ameliyattan hemen önce trombosit vermeyi düşünürsünüz? [[K7 s. 1380]] Asit boşaltılırken idrar çıkışı ve damar içi hacmi neden birlikte izlersiniz? [[K7 s. 1388–1389]]</div></section>
<section class="wrap blk ders-sec" id="kl13b-ozet"><h2>Özet</h2><ul class="ozet">
<li>Portal hipertansiyon varis kanamasına zemin hazırlar; bağırsakta parçalanan kan ensefalopatiyi tetikleyebilir. [[K7 s. 1376]] [[K7 s. 1378]]</li>
<li>HPS’de oksijenlenme ve intrapulmoner şant, POPH’de pulmoner direnç ve sağ ventrikül işlevi değerlendirmeyi yönlendirir. [[K7 s. 1382–1384]]</li>
<li>Asitli hastada ameliyat öncesi diürez yavaş yürütülür; ameliyatta damar içi hacim ile idrar çıkışı önceliklidir. [[K7 s. 1386]] [[K7 s. 1388]]</li>
<li>İndüksiyonu kanama ve dolu mideye göre planlayın, hepatik arter perfüzyonunu koruyun ve ilaçların uzayan etkisini gözetin. [[K7 s. 1387–1388]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="13b"></div>
<nav class="ders-gec" aria-label="Dersler arasında"><a href="#/dersler/klinik/13a">← Karaciğer hastalığında koagülasyon ve akut/kronik hepatit</a><a href="#/dersler/klinik/13c">Sonraki: Karaciğer rezeksiyonu ve karaciğer nakli →</a></nav></section>`,
  };
})();
