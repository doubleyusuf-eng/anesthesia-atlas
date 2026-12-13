// Lateral TAP bloğu (orta aksiller çizgi; internal oblik ile transversus abdominis arası)
import * as THREE from 'three';
import { Arac, fmt, RENK, etiketKurucu, etiketler, kamera } from '../blok.js';
import { L } from '../dil.js';

export default {
  id: 'tap',
  ad: L({ tr: 'TAP bloğu (lateral)', en: 'TAP block (lateral)', es: 'Bloqueo TAP (lateral)' }),
  kisa: 'TAP',
  grup: L({ tr: 'Gövde', en: 'Trunk', es: 'Tronco' }),
  bolge: 'karin',
  yatis: 'sirtustu',
  katmanAdlari: { fasya: L({ tr: 'Transversalis fasya', en: 'Transversalis fascia', es: 'Fascia transversalis' }) },
  kur,
};

const EO = 'External_abdominal_oblique_muscler';
const IO = 'Internal_abdominal_oblique_muscler';
const TA = 'Transversus_abdominis_muscler';
const RA = 'Rectus_abdominis_muscler';
const SINIRLER = ['Intercostal_nervesr', 'Iliohypogastric_nerver', 'Ilio-inguinal_nerver'];

function kur(anat) {
  const a = new Arac(anat);
  const { SARI, KIRMIZI, BEYAZ, PEMBE, CAMGOBEGI, KAS, KEMIK, PROB, KESIT } = RENK;

  // İliak krest (kalça kemiğinin en lateral 4 cm'lik kısmının tepesi) ve kosta kenarı (10. kaburga, lateral)
  const kalca = a.verts('Hip_boner');
  const kalcaMinX = Math.min(...kalca.map((v) => v.x));
  const krest = kalca.filter((v) => v.x < kalcaMinX + 0.04).reduce((m, v) => (v.y > m.y ? v : m));
  const kosta = [...a.verts('Tenth_ribr'), ...a.verts('Costal_cartilage_of_tenth_ribr')];
  const kostaMinX = Math.min(...kosta.map((v) => v.x));
  const kostaAlt = kosta.filter((v) => v.x < kostaMinX + 0.04).reduce((m, v) => (v.y < m.y ? v : m));
  const yL = (krest.y + kostaAlt.y) / 2;

  // Orta aksiller çizgi: bu seviyede derinin en lateral noktası
  const deri = a.verts('Deri').filter((v) => Math.abs(v.y - yL) < 0.005 && v.x < 0);
  const yan = deri.reduce((m, v) => (v.x < m.x ? v : m));
  const hedef0 = yan.clone().add(new THREE.Vector3(0.03, 0, 0));

  // Prob: orta aksiller çizgide transvers; iğne anterior (medial) uçtan
  const P = a.probYerlestir(hedef0, new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, 0, 1), { bas: 0.1, enCokDer: 20 });
  const { S, n, b, u } = P;
  const kesit = a.kesitci(P, { derinlik: 0.05 });
  const dEO = a.derinlikler(P, EO), dIO = a.derinlikler(P, IO), dTA = a.derinlikler(P, TA);
  const derin = (d) => S.clone().addScaledVector(b, d);
  const Eo = dEO ? derin((dEO.ust + dEO.alt) / 2) : kesit(EO);
  const Io = dIO ? derin((dIO.ust + dIO.alt) / 2) : kesit(IO);
  const Ta = dTA ? derin((dTA.ust + dTA.alt) / 2) : kesit(TA);
  // Hedef: IO'nun derin yüzü ile TA'nın yüzeyel yüzü arası
  const tapD = dIO && dTA ? (dIO.alt + dTA.ust) / 2 : 0.02;
  const T = derin(tapD);
  const ig = a.igneYolu(P, T, { aci: 30, enCok: 0.035 });
  const { E, derinlikCm, aciDer, girisProbKenariCm } = ig;
  const tapDerinlikCm = tapD * 100;

  const krestDeri = a.deriVur(krest.clone().add(new THREE.Vector3(-0.1, 0.0, 0)), new THREE.Vector3(1, 0, 0))?.p;
  const kostaDeri = a.deriVur(kostaAlt.clone().add(new THREE.Vector3(-0.1, 0.0, 0)), new THREE.Vector3(1, 0, 0))?.p;

  // Uçtan posteriora doğru TA'nın üst yüzü derinleşir. Yayılımın uzun eksenini
  // bu eğime yatır; ince İO tabakası cebin yüzeyel sınırı olarak kalsın.
  const arkaU = -0.016;
  const taOrta = a.isinDerinlik(P, TA)[0];
  const taArka = a.isinDerinlik(P, TA, arkaU)[0];
  const ePlan = u.clone();
  if (taOrta != null && taArka != null) ePlan.addScaledVector(b, (taArka - taOrta) / arkaU).normalize();
  const eksenler = [ePlan, ePlan.clone().cross(P.mz).normalize(), P.mz];
  const { grup, objects } = a.nesneler(P, {
    E, T,
    kesitDerinlik: 0.045,
    // Kesit dışında da iliohipogastrik sinirin çevresinde pay bırak.
    la: { tohum: [T], boyut: new THREE.Vector3(0.026, 0.005, 0.022), kas: 9, plan: [TA], engel: [IO], eksenler, pay: 0.0004 },
    isaretler: [[krestDeri, 0xffe14d], [kostaDeri, 0xffe14d], [S, 0x35e07a]],
  });

  // ---- Kameralar: hastanın sağ yanından, önden ----
  const genel = kamera(S.clone().add(new THREE.Vector3(0.06, 0.0, 0.03)), new THREE.Vector3(-0.75, 0.25, 0.6), 0.6);
  const orta = kamera(T.clone(), new THREE.Vector3(-0.7, 0.3, 0.65), 0.3);
  const yakin = kamera(T.clone().lerp(S, 0.3), new THREE.Vector3(-0.45, 0.45, 0.77), 0.24);

  const probUst = S.clone().addScaledVector(n, 0.1);
  const isaretNokta = S.clone().addScaledVector(u, 0.0215).addScaledVector(n, 0.011);
  const kesitNokta = S.clone().addScaledVector(b, 0.04).addScaledVector(u, -0.019);
  const odak = [EO, IO, TA, RA, ...SINIRLER, 'Transversalis_fascia'];
  const katmanYakin = { deri: 0.25, kas: 0.55, fasya: 0.35, sinir: 1, arter: 0.6, ven: 0.6, kemik: 0.7 };

  const steps = [
    {
      baslik: L({ tr: 'Pozisyon ve yüzey işaretleri', en: 'Positioning and surface landmarks', es: 'Posición y referencias de superficie' }),
      metin: L({
        tr: 'Hasta sırtüstü. Kosta kenarı ile iliak krest arasında, orta aksiller çizgide çalışılır. Prob bu iki kemik işaretin ortasına, transvers konacak. Lateral TAP esas olarak alt karın duvarını (≈ T10–T12) etkiler; göbek üstü için subkostal yaklaşım tercih edilir.',
        en: 'Patient supine. Work in the midaxillary line, between the costal margin and the iliac crest. The probe will be placed transversely, midway between these two bony landmarks. The lateral TAP mainly covers the lower abdominal wall (≈ T10–T12); for the area above the umbilicus the subcostal approach is preferred.',
        es: 'Paciente en decúbito supino. Se trabaja en la línea axilar media, entre el reborde costal y la cresta ilíaca. La sonda se colocará en transversal, a mitad de camino entre estas dos referencias óseas. El TAP lateral actúa principalmente sobre la pared abdominal inferior (≈ T10–T12); por encima del ombligo se prefiere el abordaje subcostal.',
      }),
      katman: { deri: 1, kemik: 0.8 },
      vurgu: ['Hip_boner', 'Tenth_ribr'],
      goster: ['isaretler'],
      etiket: etiketler(genel, [
        [L({ tr: 'Kosta kenarı', en: 'Costal margin', es: 'Reborde costal' }), kostaDeri, SARI, -0.06, 0.05],
        [L({ tr: 'İliak krest', en: 'Iliac crest', es: 'Cresta ilíaca' }), krestDeri, SARI, -0.06, -0.05],
        [L({ tr: 'Orta aksiller çizgi:\nprob seviyesi', en: 'Midaxillary line:\nprobe level', es: 'Línea axilar media:\nnivel de la sonda' }), S, PROB, -0.09, 0.0],
      ]),
      kamera: genel,
    },
    {
      baslik: L({ tr: 'Karın duvarı katmanları', en: 'Abdominal wall layers', es: 'Capas de la pared abdominal' }),
      metin: L({
        tr: 'Lateral karın duvarı yüzeyelden derine: eksternal oblik, internal oblik ve transversus abdominis kasları; onların altında transversalis fasya ve periton. T7–L1 sinirlerinin ön dalları internal oblik ile transversus abdominis arasındaki fasyal planda (TAP) öne doğru ilerler.',
        en: 'Lateral abdominal wall from superficial to deep: external oblique, internal oblique and transversus abdominis muscles; beneath them the transversalis fascia and peritoneum. The anterior rami of T7–L1 run forward in the fascial plane between the internal oblique and transversus abdominis (TAP).',
        es: 'Pared abdominal lateral de superficial a profundo: músculos oblicuo externo, oblicuo interno y transverso del abdomen; por debajo, la fascia transversalis y el peritoneo. Los ramos anteriores de T7–L1 avanzan hacia delante en el plano fascial entre el oblicuo interno y el transverso del abdomen (TAP).',
      }),
      katman: { deri: 0.3, kas: 0.9, fasya: 0.4, sinir: 1, kemik: 0.7 },
      vurgu: SINIRLER,
      odak,
      goster: [],
      etiket: etiketler(orta, [
        [L({ tr: 'Eksternal oblik', en: 'External oblique', es: 'Oblicuo externo' }), a.merkez(EO, (v) => Math.abs(v.y - yL - 0.04) < 0.01 && v.z > S.z + 0.02), KAS],
        [L({ tr: 'İnternal oblik', en: 'Internal oblique', es: 'Oblicuo interno' }), a.merkez(IO, (v) => Math.abs(v.y - yL) < 0.01 && v.z > S.z + 0.03), KAS],
        [L({ tr: 'Transversus abdominis', en: 'Transversus abdominis', es: 'Transverso del abdomen' }), a.merkez(TA, (v) => Math.abs(v.y - yL + 0.03) < 0.01 && v.z > S.z), KAS],
        [L({ tr: 'İnterkostal sinirler (TAP planında)', en: 'Intercostal nerves (in TAP plane)', es: 'Nervios intercostales (en el plano TAP)' }), a.merkez('Intercostal_nervesr', (v) => Math.abs(v.y - yL - 0.05) < 0.02 && v.x < S.x + 0.06), SARI],
        [L({ tr: 'İliyohipogastrik sinir', en: 'Iliohypogastric nerve', es: 'Nervio iliohipogástrico' }), a.merkez('Iliohypogastric_nerver', (v) => v.x < S.x + 0.05), SARI],
      ], { olcek: 0.7, uzaklik: 0.05 }),
      etiketOlcek: 0.7,
      kamera: orta,
    },
    {
      baslik: L({ tr: 'Sono-anatomi', en: 'Sonoanatomy', es: 'Sonoanatomía' }),
      metin: L({
        tr: 'Ultrasonda üç kas katmanı üst üste hipoekoik bantlar olarak görülür; aralarındaki fasyalar parlak çizgilerdir. En derinde transversus abdominisin altında periton ve bağırsak hareketi seçilir. Hedef, internal oblik ile transversus abdominis arasındaki parlak fasyal çizgidir.',
        en: 'On ultrasound the three muscle layers appear as stacked hypoechoic bands; the fasciae between them are bright lines. Deepest, beneath the transversus abdominis, the peritoneum and bowel peristalsis are seen. The target is the bright fascial line between the internal oblique and transversus abdominis.',
        es: 'En la ecografía las tres capas musculares se ven como bandas hipoecoicas superpuestas; las fascias entre ellas son líneas brillantes. En lo más profundo, bajo el transverso del abdomen, se identifican el peritoneo y el movimiento intestinal. El objetivo es la línea fascial brillante entre el oblicuo interno y el transverso del abdomen.',
      }),
      katman: katmanYakin,
      vurgu: [IO, TA],
      odak,
      goster: ['kesit'],
      etiket: etiketler(yakin, [
        [L({ tr: 'Eksternal oblik', en: 'External oblique', es: 'Oblicuo externo' }), Eo, KAS],
        [L({ tr: 'İnternal oblik', en: 'Internal oblique', es: 'Oblicuo interno' }), Io, KAS],
        [L({ tr: 'Transversus abdominis', en: 'Transversus abdominis', es: 'Transverso del abdomen' }), Ta, KAS],
        [L({ tr: 'TAP planı', en: 'TAP plane', es: 'Plano TAP' }), T, CAMGOBEGI],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Prob yerleşimi', en: 'Probe placement', es: 'Colocación de la sonda' }),
      metin: L({
        tr: 'Lineer prob orta aksiller çizgide, kosta kenarı ile iliak krest arasında transvers konur; prob işareti anteriora bakar. Üç kas katmanı net görülene kadar prob hafifçe kaydırılır ve eğilir.',
        en: 'Place the linear probe transversely in the midaxillary line, between the costal margin and the iliac crest, probe marker pointing anteriorly. Slide and tilt the probe slightly until all three muscle layers are clearly seen.',
        es: 'La sonda lineal se coloca en transversal en la línea axilar media, entre el reborde costal y la cresta ilíaca, con la marca de la sonda hacia anterior. Se desliza e inclina ligeramente la sonda hasta ver con claridad las tres capas musculares.',
      }),
      katman: katmanYakin,
      vurgu: [],
      odak,
      goster: ['prob', 'kesit'],
      etiket: etiketler(yakin, [
        [L({ tr: 'Lineer prob', en: 'Linear probe', es: 'Sonda lineal' }), probUst, BEYAZ],
        [L({ tr: 'Prob işareti → anterior', en: 'Probe marker → anterior', es: 'Marca de la sonda → anterior' }), isaretNokta, PROB],
        [L({ tr: 'USG kesit düzlemi', en: 'US scan plane', es: 'Plano de corte ecográfico' }), kesitNokta, KESIT],
        [L({ tr: 'TAP planı', en: 'TAP plane', es: 'Plano TAP' }), T, CAMGOBEGI],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'İğne giriş noktası ve yolu', en: 'Needle entry point and trajectory', es: 'Punto de entrada y trayectoria de la aguja' }),
      metin: L({
        tr: `In-plane, anteriordan: iğne probun anterior ucundan sığ bir açıyla girer, eksternal ve internal oblik geçilir; uç internal oblik ile transversus abdominis arasındaki fasyaya yerleştirilir. Küçük bir test dozuyla (hidrodiseksiyon) kas içinde olmadığı doğrulanır. Bu modelde giriş–hedef ≈ ${fmt(derinlikCm)} cm, deriyle açı ≈ ${Math.round(aciDer)}°, TAP derinliği ≈ ${fmt(tapDerinlikCm)} cm.`,
        en: `In-plane, from anterior: the needle enters at a shallow angle from the anterior end of the probe and passes through the external and internal oblique; the tip is placed in the fascia between the internal oblique and transversus abdominis. A small test dose (hydrodissection) confirms the tip is not intramuscular. In this model entry-to-target ≈ ${fmt(derinlikCm)} cm, angle to skin ≈ ${Math.round(aciDer)}°, TAP depth ≈ ${fmt(tapDerinlikCm)} cm.`,
        es: `En plano, desde anterior: la aguja entra con un ángulo poco pronunciado por el extremo anterior de la sonda y atraviesa el oblicuo externo y el interno; la punta se sitúa en la fascia entre el oblicuo interno y el transverso del abdomen. Una pequeña dosis de prueba (hidrodisección) confirma que la punta no se encuentra dentro del músculo. En este modelo entrada–objetivo ≈ ${fmt(derinlikCm)} cm, ángulo con la piel ≈ ${Math.round(aciDer)}°, profundidad del TAP ≈ ${fmt(tapDerinlikCm)} cm.`,
      }),
      katman: katmanYakin,
      vurgu: [],
      odak,
      goster: ['prob', 'kesit', 'igne', 'giris', 'hedef'],
      probSaydam: true,
      etiket: etiketler(yakin, [
        [L({ tr: `İğne giriş noktası\nprob kenarının ~${fmt(girisProbKenariCm)} cm anterioru`, en: `Needle entry point\n~${fmt(girisProbKenariCm)} cm anterior to probe edge`, es: `Punto de entrada de la aguja\n~${fmt(girisProbKenariCm)} cm anterior al borde de la sonda` }), E, PEMBE],
        [`≈ ${fmt(derinlikCm)} cm · ${Math.round(aciDer)}°`, E.clone().lerp(T, 0.5), BEYAZ],
        [L({ tr: 'Hedef: İO–TA arası fasya', en: 'Target: IO–TA fascia', es: 'Objetivo: fascia entre OI y TA' }), T, CAMGOBEGI],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Lokal anestezik yayılımı', en: 'Local anesthetic spread', es: 'Distribución del anestésico local' }),
      metin: L({
        tr: 'Doğru planda ilaç internal oblik ile transversus abdominis arasında iğ (mercek) şeklinde hipoekoik bir alan oluşturur ve kasları birbirinden ayırır. Blok somatik karın duvarı ağrısını azaltır, viseral ağrıyı karşılamaz; orta hat kesilerinde iki taraflı uygulanır. Hacim gerektiren bir plan bloğu olduğundan toplam lokal anestezik dozu hesaplanmalıdır.',
        en: 'In the correct plane the drug forms a spindle-shaped (lens-shaped) hypoechoic pocket between the internal oblique and transversus abdominis and separates the muscles. The block reduces somatic abdominal wall pain but does not cover visceral pain; for midline incisions it is performed bilaterally. As a volume-dependent plane block, calculate the total local anesthetic dose.',
        es: 'En el plano correcto el fármaco forma un área hipoecoica fusiforme (lenticular) entre el oblicuo interno y el transverso del abdomen y separa ambos músculos. El bloqueo reduce el dolor somático de la pared abdominal pero no cubre el dolor visceral; en incisiones de la línea media se realiza bilateralmente. Al ser un bloqueo de plano dependiente de volumen, debe calcularse la dosis total de anestésico local.',
      }),
      katman: katmanYakin,
      vurgu: [IO, TA],
      odak,
      goster: ['prob', 'kesit', 'igne', 'hedef', 'la'],
      probSaydam: true,
      etiket: etiketler(yakin, [
        [L({ tr: 'Lokal anestezik\nİO ile TA arasında', en: 'Local anesthetic\nbetween IO and TA', es: 'Anestésico local\nentre OI y TA' }), T, CAMGOBEGI],
        [L({ tr: 'İnternal oblik', en: 'Internal oblique', es: 'Oblicuo interno' }), Io, KAS],
        [L({ tr: 'Transversus abdominis', en: 'Transversus abdominis', es: 'Transverso del abdomen' }), Ta, KAS],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
  ];

  const olcum = {
    derinlikCm, aciDer, tapDerinlikCm, girisProbKenariCm,
    katmanlarCm: [dEO, dIO, dTA].map((d) => d && [+(d.ust * 100).toFixed(1), +(d.alt * 100).toFixed(1)]),
    metin: L({
      tr: `TAP planı derinliği ≈ ${fmt(tapDerinlikCm)} cm, giriş–hedef ≈ ${fmt(derinlikCm)} cm, iğne–deri açısı ≈ ${Math.round(aciDer)}°`,
      en: `TAP plane depth ≈ ${fmt(tapDerinlikCm)} cm, entry-to-target ≈ ${fmt(derinlikCm)} cm, needle–skin angle ≈ ${Math.round(aciDer)}°`,
      es: `Profundidad del plano TAP ≈ ${fmt(tapDerinlikCm)} cm, entrada–objetivo ≈ ${fmt(derinlikCm)} cm, ángulo aguja–piel ≈ ${Math.round(aciDer)}°`,
    }),
    kesitBulundu: { eo: !!dEO, io: !!dIO, ta: !!dTA },
  };
  const usgYapilar = new Map([[Eo, EO], [Io, IO], [Ta, TA]]);
  return { grup, objects, usgYapilar, steps, etiketleriKur: etiketKurucu(steps), olcum, P, noktalar: { S, E, T, Eo, Io, Ta, krest, kostaAlt } };
}
