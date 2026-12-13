// Erektör spina plan (ESP) bloğu — T5, parasagital, in-plane kraniyalden kaudale
import * as THREE from 'three';
import { Arac, fmt, RENK, etiketKurucu, etiketler, kamera, centroid } from '../blok.js';
import { L } from '../dil.js';

export default {
  id: 'esp',
  ad: L({ tr: 'Erektör spina plan (ESP) bloğu', en: 'Erector spinae plane (ESP) block', es: 'Bloqueo del plano del erector de la columna (ESP)' }),
  kisa: 'ESP',
  grup: L({ tr: 'Gövde', en: 'Trunk', es: 'Tronco' }),
  bolge: 'sirt',
  yatis: 'yuzustu',
  katmanAdlari: { organ: L({ tr: 'Plevra', en: 'Pleura', es: 'Pleura' }) },
  kur,
};

const TRAP = ['Descending_part_of_trapezius_muscler', 'Transverse_part_of_trapezius_muscler'];
const RMA = 'Rhomboid_major_muscler';
const RMI = 'Rhomboid_minor_muscler';
const LT = 'Longissimus_thoracis_muscler';
const IC = 'Iliocostalis_thoracis_muscler';
const SP = 'Spinalis_thoracis_muscler';
const ES = [LT, IC, SP];
const DERIN_KAS = ['Semispinalis_thoracis_muscler', 'Multifidus_thoracis_muscler', 'Rotatoresr', 'Levatores_longi_costarumr', 'Levatores_breves_costarumr'];
const T5 = 'Vertebra_T5';
const T6 = 'Vertebra_T6';
const ICN = 'Intercostal_nervesr';

/** Bir omurun sağ transvers çıkıntısı: uç, arka yüz ve merkez */
export function transversCikinti(a, omur) {
  const vs = a.verts(omur);
  const xMid = centroid(vs).x;
  const sag = vs.filter((v) => v.x < xMid - 0.018);
  const uc = sag.reduce((m, v) => (v.x < m.x ? v : m));
  // ucun 1 cm medialine kadar olan bölüm: transvers çıkıntının lateral kısmı
  const lat = sag.filter((v) => v.x < uc.x + 0.01);
  const merkez = centroid(lat);
  const arka = centroid(lat.filter((v) => v.z < merkez.z));
  return { xMid, uc, lat, merkez, arka };
}

/** Bir dikenli çıkıntının arka ucu */
export function dikenUcu(a, omur) {
  return a.verts(omur).reduce((m, v) => (v.z < m.z ? v : m));
}

function kur(anat) {
  const a = new Arac(anat);
  const { SARI, KIRMIZI, BEYAZ, PEMBE, CAMGOBEGI, KAS, KEMIK, PROB, KESIT, ORGAN } = RENK;

  const tp5 = transversCikinti(a, T5);
  const tp6 = transversCikinti(a, T6);
  const xMid = tp5.xMid;
  const diken5 = dikenUcu(a, T5);
  const diken7 = dikenUcu(a, 'Vertebra_C7');

  // Hedef: T5 transvers çıkıntısının lateral kısmının arka yüzü (2 mm yüzeyelinde, kas ile kemik arası)
  const tpYuzey = tp5.lat.filter((v) => Math.abs(v.y - tp5.arka.y) < 0.006).reduce((m, v) => (v.z < m.z ? v : m));
  const hedef0 = new THREE.Vector3(tp5.uc.x + 0.006, tp5.arka.y, tpYuzey.z);

  // Prob: parasagital, işaret (ve iğne) kraniyalde
  // Deri normalini fazla izleyince merkez ışını transvers çıkıntının lateralinden kaburgaya kaçıyor.
  const P = a.probYerlestir(hedef0, new THREE.Vector3(0, 0, -1), new THREE.Vector3(0, 1, 0), { bas: 0.12, enCokDer: 7 });
  const { S, n, b, u, mz } = P;
  const kesit = a.kesitci(P, { derinlik: 0.07, yariGenislik: 0.035 });
  const derin = (names) => {
    let r = null;
    for (const nm of [].concat(names)) {
      const d = a.derinlikler(P, nm, { genislik: 0.005, tol: 0.004 });
      if (!d) continue;
      r = r ? { ust: Math.min(r.ust, d.ust), alt: Math.max(r.alt, d.alt) } : d;
    }
    return r;
  };
  const dTrap = derin(TRAP), dRh = derin([RMA, RMI]), dEs = derin(ES);
  const dTp = a.derinlikler(P, T5, { genislik: 0.008, tol: 0.006 });
  const tpIsin = a.isinDerinlik(P, T5);
  const tpD = tpIsin[0] ?? dTp?.ust ?? hedef0.clone().sub(S).dot(b);
  const nokta = (d) => S.clone().addScaledVector(b, d);
  const T = nokta(tpD - 0.002);
  // Yeni kesitte longissimus iki demet halinde; etiketi demetlerin arasına düşürme.
  const kasNoktasi = (adlar, d) => {
    const ds = a.isinDerinlik(P, adlar[0]);
    if (ds.length >= 2) return nokta((ds[0] + ds[1]) / 2);
    return d ? nokta((d.ust + Math.min(d.alt, tpD)) / 2) : kesit(adlar);
  };
  const Tr = kasNoktasi(TRAP, dTrap);
  const Rh = kasNoktasi([RMA, RMI], dRh);
  const Es = kasNoktasi(ES, dEs);
  const Tp = nokta((tpD + (tpIsin[1] ?? tpD + 0.006)) / 2);
  const Tp6 = kesit(T6, 0.004, (v) => v.y < tp5.merkez.y - 0.01);
  const Pl = kesit('Pleura', 0.004);

  const ig = a.igneYolu(P, T, { aci: 40, enCok: 0.035 });
  const { E, derinlikCm, aciDer, girisProbKenariCm } = ig;
  const tpDerinlikCm = tpD * 100;
  const lateralCm = (xMid - S.x) * 100;
  const dikenTpCm = (diken5.y - tp5.merkez.y) * 100;

  // Yüzey işaretleri
  const arkadan = (p) => (p ? a.deriVur(p.clone().add(new THREE.Vector3(0, 0, -0.12)), new THREE.Vector3(0, 0, 1))?.p : null);
  const c7Deri = arkadan(diken7);
  const t5Deri = arkadan(diken5);
  const skp = a.verts('Scapular');
  const altAci = skp.length ? skp.reduce((m, v) => (v.y < m.y ? v : m)) : null;
  const altAciDeri = arkadan(altAci);

  const { grup, objects } = a.nesneler(P, {
    E, T,
    kesitDerinlik: 0.06,
    kesitGenislik: 0.038,
    // Korteks üzerinde ince bir şerit; kraniyo-kaudal uzanım korunur.
    la: { tohum: [T], boyut: new THREE.Vector3(0.034, 0.003, 0.014), kas: 8 },
    isaretler: [[c7Deri, 0xffe14d], [t5Deri, 0xffe14d], [altAciDeri, 0xffe14d], [S, 0x35e07a]],
  });

  // ---- Kameralar: arkadan; yakın görünüm sağ-arka-üstten (parasagital kesit düzlemine yandan) ----
  const genel = kamera(S.clone().add(new THREE.Vector3(0.03, 0.02, 0)), new THREE.Vector3(-0.3, 0.25, -1), 0.62);
  const orta = kamera(T.clone().add(new THREE.Vector3(0.0, 0.005, -0.01)), new THREE.Vector3(-0.4, 0.35, -0.85), 0.33);
  const yakin = kamera(T.clone().lerp(S, 0.45), new THREE.Vector3(-0.75, 0.32, -0.58), 0.26);

  const probUst = S.clone().addScaledVector(n, 0.1);
  const isaretNokta = S.clone().addScaledVector(u, 0.0215).addScaledVector(n, 0.011);
  const kesitNokta = S.clone().addScaledVector(b, 0.05).addScaledVector(u, -0.019);
  const odak = [...TRAP, RMA, RMI, ...ES, ICN, 'Posterior_intercostal_arteriesr'];
  const katmanYakin = { deri: 0.25, kas: 0.45, sinir: 1, arter: 0.6, ven: 0.5, kemik: 0.6, bag: 0.4, organ: 0 };
  const kemikVurgu = [T5];

  const steps = [
    {
      baslik: L({ tr: 'Pozisyon ve yüzey işaretleri', en: 'Positioning and surface landmarks', es: 'Posición y referencias de superficie' }),
      metin: L({
        tr: `Hasta yüzüstü ya da oturur ve öne eğik. Boynun tabanında en belirgin diken genellikle C7'dir (vertebra prominens); aşağı doğru sayılarak T5 dikeni bulunur. Skapulanın alt açısı yaklaşık T7 hizasındadır. Torakal dikenler aşağı eğimli olduğundan bir dikenin ucu kendi transvers çıkıntısının altında kalır (bu modelde T5 dikeninin ucu T5 transvers çıkıntısının ≈ ${fmt(Math.abs(dikenTpCm))} cm kaudalinde); seviye ultrasonla doğrulanır. Prob orta hattın ≈ ${fmt(lateralCm)} cm lateraline, parasagital konacak.`,
        en: `Patient prone, or sitting and leaning forward. The most prominent spinous process at the base of the neck is usually C7 (vertebra prominens); count down to find the T5 spinous process. The inferior angle of the scapula is at about the T7 level. Because thoracic spinous processes slope downward, the tip of a spinous process lies below its own transverse process (in this model the tip of the T5 spinous process is ≈ ${fmt(Math.abs(dikenTpCm))} cm caudal to the T5 transverse process); confirm the level with ultrasound. The probe will be placed parasagittally, ≈ ${fmt(lateralCm)} cm lateral to the midline.`,
        es: `Paciente en decúbito prono, o sentado e inclinado hacia delante. La apófisis espinosa más prominente en la base del cuello suele ser C7 (vertebra prominens); contando hacia abajo se localiza la espinosa de T5. El ángulo inferior de la escápula está aproximadamente a nivel de T7. Como las apófisis espinosas torácicas se inclinan hacia abajo, la punta de una espinosa queda por debajo de su propia apófisis transversa (en este modelo la punta de la espinosa de T5 está ≈ ${fmt(Math.abs(dikenTpCm))} cm caudal a la apófisis transversa de T5); el nivel se confirma con ecografía. La sonda se colocará en parasagital, ≈ ${fmt(lateralCm)} cm lateral a la línea media.`,
      }),
      katman: { deri: 1, kemik: 0.8, bag: 0.6 },
      vurgu: ['Vertebra_C7', T5],
      goster: ['isaretler'],
      etiket: etiketler(genel, [
        [L({ tr: 'C7 dikeni\n(vertebra prominens)', en: 'C7 spinous process\n(vertebra prominens)', es: 'Espinosa de C7\n(vertebra prominens)' }), c7Deri, SARI, 0.09, 0.04],
        [L({ tr: 'T5 dikeni', en: 'T5 spinous process', es: 'Espinosa de T5' }), t5Deri, SARI, 0.1, -0.01],
        [L({ tr: 'Skapula alt açısı (≈ T7)', en: 'Inferior angle of scapula (≈ T7)', es: 'Ángulo inferior de la escápula (≈ T7)' }), altAciDeri, SARI, -0.04, -0.07],
        [L({ tr: `Prob yeri: orta hattın\n≈ ${fmt(lateralCm)} cm lateralinde`, en: `Probe site:\n≈ ${fmt(lateralCm)} cm lateral to midline`, es: `Sitio de la sonda:\n≈ ${fmt(lateralCm)} cm lateral a la línea media` }), S, PROB, -0.1, 0.03],
      ]),
      kamera: genel,
    },
    {
      baslik: L({ tr: 'Sırt kasları ve erektör spina planı', en: 'Back muscles and the erector spinae plane', es: 'Músculos de la espalda y plano del erector de la columna' }),
      metin: L({
        tr: 'Yüzeyelden derine: trapezius, rhomboid majör ve erektör spina (bu seviyede çoğunlukla longissimus torasis; lateralinde iliokostalis, medialinde spinalis). Erektör spinanın derininde transvers çıkıntılar ve kaburgalar bulunur. ESP bloğunda ilaç, erektör spina ile transvers çıkıntı arasındaki fasyal plana verilir. Spinal sinirlerin dorsal dalları bu plandan geçer (modelde dorsal dallar yok); ventral dallar (interkostal sinirler) ve paravertebral alan transvers çıkıntıların önündedir.',
        en: 'From superficial to deep: trapezius, rhomboid major and erector spinae (at this level mostly longissimus thoracis; iliocostalis lateral to it, spinalis medial). Deep to the erector spinae lie the transverse processes and ribs. In the ESP block the drug is injected into the fascial plane between the erector spinae and the transverse process. The dorsal rami of the spinal nerves pass through this plane (dorsal rami are not in the model); the ventral rami (intercostal nerves) and the paravertebral space lie anterior to the transverse processes.',
        es: 'De superficial a profundo: trapecio, romboides mayor y erector de la columna (a este nivel sobre todo longísimo torácico; lateral a él el iliocostal, medial el espinoso). Profundas al erector de la columna están las apófisis transversas y las costillas. En el bloqueo ESP el fármaco se inyecta en el plano fascial entre el erector de la columna y la apófisis transversa. Los ramos dorsales de los nervios espinales atraviesan este plano (el modelo no incluye ramos dorsales); los ramos ventrales (nervios intercostales) y el espacio paravertebral están anteriores a las apófisis transversas.',
      }),
      katman: { deri: 0.3, kas: 0.85, sinir: 1, arter: 0.6, kemik: 0.75, bag: 0.4 },
      vurgu: [LT, IC, SP],
      odak,
      goster: [],
      etiket: etiketler(orta, [
        [L({ tr: 'Trapezius', en: 'Trapezius', es: 'Trapecio' }), a.merkez(TRAP, (v) => Math.abs(v.y - S.y - 0.03) < 0.01 && Math.abs(v.x - S.x) < 0.02), KAS],
        [L({ tr: 'Rhomboid majör', en: 'Rhomboid major', es: 'Romboides mayor' }), a.merkez(RMA, (v) => Math.abs(v.y - S.y - 0.02) < 0.01 && v.x < S.x), KAS],
        [L({ tr: 'Longissimus torasis', en: 'Longissimus thoracis', es: 'Longísimo torácico' }), a.merkez(LT, (v) => Math.abs(v.y - S.y + 0.03) < 0.01), KAS],
        [L({ tr: 'İliokostalis torasis', en: 'Iliocostalis thoracis', es: 'Iliocostal torácico' }), a.merkez(IC, (v) => Math.abs(v.y - S.y + 0.04) < 0.01), KAS],
        [L({ tr: 'T5 transvers çıkıntısı', en: 'T5 transverse process', es: 'Apófisis transversa de T5' }), tp5.merkez, KEMIK],
        [L({ tr: 'İnterkostal sinir (ventral dal)', en: 'Intercostal nerve (ventral ramus)', es: 'Nervio intercostal (ramo ventral)' }),a.merkez(ICN, (v) => Math.abs(v.y - tp6.merkez.y + 0.01) < 0.008 && v.x < S.x - 0.01 && v.x > S.x - 0.04), SARI],
      ], { olcek: 0.7, uzaklik: 0.05 }),
      etiketOlcek: 0.7,
      kamera: orta,
    },
    {
      baslik: L({ tr: 'Sono-anatomi', en: 'Sonoanatomy', es: 'Sonoanatomía' }),
      metin: L({
        tr: 'Parasagital görüntüde yüzeyelden derine trapezius, rhomboid majör ve erektör spina kas katmanları görülür. Transvers çıkıntılar düz, köşeli ("kare") hiperekoik çizgiler ve arkalarında akustik gölge olarak seçilir. Prob laterale kayınca kaburgalar yuvarlak görünür ve aralarında kayan plevra çizgisi belirir; mediale kayınca laminalar neredeyse kesintisiz bir çizgi oluşturur. Bu ayrım transvers çıkıntıyı tanımada kullanılır.',
        en: 'In the parasagittal view the trapezius, rhomboid major and erector spinae muscle layers are seen from superficial to deep. The transverse processes appear as flat, squared-off ("square") hyperechoic lines with acoustic shadowing behind them. Sliding the probe laterally, the ribs look rounded with the sliding pleural line between them; sliding medially, the laminae form an almost continuous line. This distinction is used to identify the transverse process.',
        es: 'En la imagen parasagital se ven, de superficial a profundo, las capas musculares del trapecio, el romboides mayor y el erector de la columna. Las apófisis transversas aparecen como líneas hiperecoicas planas y angulosas ("cuadradas") con sombra acústica posterior. Al deslizar la sonda hacia lateral, las costillas se ven redondeadas y entre ellas aparece la línea pleural deslizante; al deslizarla hacia medial, las láminas forman una línea casi continua. Esta distinción sirve para identificar la apófisis transversa.',
      }),
      katman: { ...katmanYakin, organ: 0.3 },
      vurgu: kemikVurgu,
      odak,
      goster: ['kesit'],
      etiket: etiketler(yakin, [
        [L({ tr: 'Trapezius', en: 'Trapezius', es: 'Trapecio' }), Tr, KAS],
        [L({ tr: 'Rhomboid majör', en: 'Rhomboid major', es: 'Romboides mayor' }), Rh, KAS],
        [L({ tr: 'Erektör spina', en: 'Erector spinae', es: 'Erector de la columna' }), Es, KAS],
        [L({ tr: 'T5 transvers çıkıntısı', en: 'T5 transverse process', es: 'Apófisis transversa de T5' }), Tp, KEMIK],
        [L({ tr: 'T6 transvers çıkıntısı', en: 'T6 transverse process', es: 'Apófisis transversa de T6' }), Tp6, KEMIK],
        [L({ tr: 'Plevra (derinde)', en: 'Pleura (deep)', es: 'Pleura (profunda)' }), Pl, ORGAN],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Prob yerleşimi', en: 'Probe placement', es: 'Colocación de la sonda' }),
      metin: L({
        tr: `Lineer prob T5 transvers çıkıntısının üzerine parasagital (uzun ekseni kraniyo-kaudal) konur; prob işareti kraniyale bakar. Genellikle önce lateralde kaburgalar bulunur, prob mediale kaydırılarak kare transvers çıkıntı görüntüsü ortalanır. Bu modelde prob orta hattın ≈ ${fmt(lateralCm)} cm lateralinde, transvers çıkıntı ≈ ${fmt(tpDerinlikCm)} cm derinliktedir.`,
        en: `Place the linear probe parasagittally (long axis cranio-caudal) over the T5 transverse process, probe marker pointing cranially. Usually the ribs are found laterally first, then the probe is slid medially to centre the square transverse process image. In this model the probe is ≈ ${fmt(lateralCm)} cm lateral to the midline and the transverse process is ≈ ${fmt(tpDerinlikCm)} cm deep.`,
        es: `La sonda lineal se coloca en parasagital (eje largo craneocaudal) sobre la apófisis transversa de T5, con la marca de la sonda hacia craneal. Habitualmente se localizan primero las costillas en lateral y luego se desliza la sonda hacia medial para centrar la imagen cuadrada de la apófisis transversa. En este modelo la sonda está ≈ ${fmt(lateralCm)} cm lateral a la línea media y la apófisis transversa a ≈ ${fmt(tpDerinlikCm)} cm de profundidad.`,
      }),
      katman: katmanYakin,
      vurgu: kemikVurgu,
      odak,
      goster: ['prob', 'kesit'],
      etiket: etiketler(yakin, [
        [L({ tr: 'Lineer prob (parasagital)', en: 'Linear probe (parasagittal)', es: 'Sonda lineal (parasagital)' }), probUst, BEYAZ],
        [L({ tr: 'Prob işareti → kraniyal', en: 'Probe marker → cranial', es: 'Marca de la sonda → craneal' }), isaretNokta, PROB],
        [L({ tr: 'USG kesit düzlemi', en: 'US scan plane', es: 'Plano de corte ecográfico' }), kesitNokta, KESIT],
        [L({ tr: 'T5 transvers çıkıntısı', en: 'T5 transverse process', es: 'Apófisis transversa de T5' }), Tp, KEMIK],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'İğne giriş noktası ve yolu', en: 'Needle entry point and trajectory', es: 'Punto de entrada y trayectoria de la aguja' }),
      metin: L({
        tr: `In-plane, kraniyalden kaudale: iğne probun kraniyal ucundan girer; trapezius, rhomboid majör ve erektör spina geçilir, uç transvers çıkıntının arka yüzüne değdirilir (kemik teması derinlik sınırıdır). Aspirasyondan sonra 2–3 mL ile hidrodiseksiyon yapılır: sıvı erektör spinayı transvers çıkıntıdan kaldırmalıdır. Bu modelde giriş–hedef ≈ ${fmt(derinlikCm)} cm, iğne–deri açısı ≈ ${Math.round(aciDer)}°.`,
        en: `In-plane, cranial to caudal: the needle enters at the cranial end of the probe, passes through trapezius, rhomboid major and erector spinae, and the tip is brought into contact with the posterior surface of the transverse process (bone contact is the depth limit). After aspiration, hydrodissect with 2–3 mL: the fluid should lift the erector spinae off the transverse process. In this model entry-to-target ≈ ${fmt(derinlikCm)} cm, needle–skin angle ≈ ${Math.round(aciDer)}°.`,
        es: `En plano, de craneal a caudal: la aguja entra por el extremo craneal de la sonda, atraviesa trapecio, romboides mayor y erector de la columna, y la punta se apoya en la cara posterior de la apófisis transversa (el contacto óseo es el límite de profundidad). Tras la aspiración se realiza hidrodisección con 2–3 mL: el líquido debe despegar el erector de la columna de la apófisis transversa. En este modelo entrada–objetivo ≈ ${fmt(derinlikCm)} cm, ángulo aguja–piel ≈ ${Math.round(aciDer)}°.`,
      }),
      katman: katmanYakin,
      vurgu: kemikVurgu,
      odak,
      goster: ['prob', 'kesit', 'igne', 'giris', 'hedef'],
      probSaydam: true,
      etiket: etiketler(yakin, [
        [L({ tr: `İğne giriş noktası\nprob kenarının ~${fmt(girisProbKenariCm)} cm kraniyali`, en: `Needle entry point\n~${fmt(girisProbKenariCm)} cm cranial to probe edge`, es: `Punto de entrada de la aguja\n~${fmt(girisProbKenariCm)} cm craneal al borde de la sonda` }), E, PEMBE],
        [`≈ ${fmt(derinlikCm)} cm · ${Math.round(aciDer)}°`, E.clone().lerp(T, 0.5), BEYAZ],
        [L({ tr: 'Hedef: transvers çıkıntının\narka yüzü (ES altı)', en: 'Target: posterior surface of\ntransverse process (deep to ES)', es: 'Objetivo: cara posterior de la\napófisis transversa (bajo el ES)' }), T, CAMGOBEGI],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Lokal anestezik yayılımı', en: 'Local anesthetic spread', es: 'Distribución del anestésico local' }),
      metin: L({
        tr: 'Doğru planda ilaç erektör spina kasının altında kraniyo-kaudal doğrultuda yayılır ve kası transvers çıkıntıdan ayırır (genellikle 20–30 mL). Dorsal dalların blokajı tutarlıdır; ilacın kostotransvers bağlar arasından ön dallara (interkostal sinirler) ve paravertebral alana geçişi ise değişkendir, bu yüzden duyusal blok yaygınlığı hastadan hastaya farklılık gösterir. Plevra ve nöraksiyel yapılardan uzak, yüzeyel bir plan bloğu olması güvenlik avantajıdır; toplam lokal anestezik dozu hesaplanmalıdır.',
        en: 'In the correct plane the drug spreads cranio-caudally deep to the erector spinae muscle and separates the muscle from the transverse process (usually 20–30 mL). Blockade of the dorsal rami is consistent; passage of the drug between the costotransverse ligaments to the ventral rami (intercostal nerves) and the paravertebral space is variable, so the extent of sensory block varies from patient to patient. Being a superficial plane block away from the pleura and neuraxial structures is a safety advantage; calculate the total local anesthetic dose.',
        es: 'En el plano correcto el fármaco se distribuye en sentido craneocaudal bajo el músculo erector de la columna y lo separa de la apófisis transversa (habitualmente 20–30 mL). El bloqueo de los ramos dorsales es constante; el paso del fármaco entre los ligamentos costotransversos hacia los ramos ventrales (nervios intercostales) y el espacio paravertebral es variable, por lo que la extensión del bloqueo sensitivo varía de un paciente a otro. Ser un bloqueo de plano superficial, alejado de la pleura y de las estructuras neuroaxiales, es una ventaja de seguridad; debe calcularse la dosis total de anestésico local.',
      }),
      katman: katmanYakin,
      vurgu: [...ES],
      odak,
      goster: ['prob', 'kesit', 'igne', 'hedef', 'la'],
      probSaydam: true,
      etiket: etiketler(yakin, [
        [L({ tr: 'Lokal anestezik:\nerektör spina altında, kraniyo-kaudal', en: 'Local anesthetic:\ndeep to erector spinae, cranio-caudal', es: 'Anestésico local:\nbajo el erector, craneocaudal' }), T.clone().addScaledVector(u, -0.012), CAMGOBEGI],
        [L({ tr: 'Erektör spina', en: 'Erector spinae', es: 'Erector de la columna' }), Es, KAS],
        [L({ tr: 'T5 transvers çıkıntısı', en: 'T5 transverse process', es: 'Apófisis transversa de T5' }), Tp, KEMIK],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
  ];

  const olcum = {
    derinlikCm, aciDer, tpDerinlikCm, lateralCm, girisProbKenariCm, dikenTpCm,
    katmanlarCm: { trapez: dTrap, rhomboid: dRh, es: dEs, tp: dTp },
    metin: L({
      tr: `T5 transvers çıkıntısı ≈ ${fmt(tpDerinlikCm)} cm derinlikte, prob orta hattın ≈ ${fmt(lateralCm)} cm lateralinde; giriş–hedef ≈ ${fmt(derinlikCm)} cm, iğne–deri açısı ≈ ${Math.round(aciDer)}°`,
      en: `T5 transverse process ≈ ${fmt(tpDerinlikCm)} cm deep, probe ≈ ${fmt(lateralCm)} cm lateral to the midline; entry-to-target ≈ ${fmt(derinlikCm)} cm, needle–skin angle ≈ ${Math.round(aciDer)}°`,
      es: `Apófisis transversa de T5 a ≈ ${fmt(tpDerinlikCm)} cm de profundidad, sonda ≈ ${fmt(lateralCm)} cm lateral a la línea media; entrada–objetivo ≈ ${fmt(derinlikCm)} cm, ángulo aguja–piel ≈ ${Math.round(aciDer)}°`,
    }),
    kesitBulundu: { trapez: !!Tr, rhomboid: !!Rh, erektorSpina: !!dEs, transvers: !!dTp },
  };
  const usgYapilar = new Map([[Tr, TRAP], [Rh, [RMA, RMI]], [Es, ES], [Tp, T5], [Tp6, T6], [Pl, 'Pleura']]);
  return { grup, objects, usgYapilar, steps, etiketleriKur: etiketKurucu(steps), olcum, P, noktalar: { S, E, T, Tr, Rh, Es, Tp, tp5: tp5.merkez } };
}
