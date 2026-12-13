// Rektus kılıf bloğu (göbek hizası; rektus abdominisin arka yüzü ile arka rektus kılıfı arası)
import * as THREE from 'three';
import { Arac, fmt, RENK, etiketKurucu, etiketler, kamera } from '../blok.js';
import { L } from '../dil.js';

export default {
  id: 'rektus',
  ad: L({ tr: 'Rektus kılıf bloğu', en: 'Rectus sheath block', es: 'Bloqueo de la vaina de los rectos' }),
  kisa: L({ tr: 'Rektus kılıf', en: 'Rectus sheath', es: 'Vaina de los rectos' }),
  grup: L({ tr: 'Gövde', en: 'Trunk', es: 'Tronco' }),
  bolge: 'karin',
  yatis: 'sirtustu',
  katmanAdlari: { fasya: L({ tr: 'Transversalis fasya', en: 'Transversalis fascia', es: 'Fascia transversalis' }), kemik: L({ tr: 'Kemik ve linea alba', en: 'Bone and linea alba', es: 'Hueso y línea alba' }) },
  kur,
};

const RA = 'Rectus_abdominis_muscler';
const EO = 'External_abdominal_oblique_muscler';
const IO = 'Internal_abdominal_oblique_muscler';
const TA = 'Transversus_abdominis_muscler';
const SINIR = 'Intercostal_nervesr';
const IEA = 'Inferior_epigastric_arteryr';
const IEV = 'Inferior_epigastric_veinr';
const SEA = 'Superior_epigastric_arteryr';
const LA = 'Linea_alba';

function kur(anat, isaretler) {
  const a = new Arac(anat);
  const { SARI, KIRMIZI, MAVI, BEYAZ, PEMBE, CAMGOBEGI, KAS, KEMIK, ORGAN, PROB, KESIT } = RENK;

  // Göbek (bölge modelinin işaret dosyasından) ve orta hat
  const gobek = new THREE.Vector3(...isaretler.gobek);
  const xOrta = gobek.x;
  // Seviye: göbek hizası (T10 dermatomu); modelde bir interkostal ön dal bu seviyede rektusun arkasına girer
  const yL = gobek.y + 0.004;
  const ra = a.verts(RA).filter((v) => Math.abs(v.y - yL) < 0.004);
  const raLat = Math.min(...ra.map((v) => v.x));
  const raMed = Math.max(...ra.map((v) => v.x));
  const xc = (raLat + raMed) / 2;
  const raMerkez = a.merkez(RA, (v) => Math.abs(v.y - yL) < 0.004 && Math.abs(v.x - xc) < 0.006);

  // Prob: göbek hizasında, rektusun ortasında transvers; iğne lateral uçtan (lateralden mediale)
  const P = a.probYerlestir(raMerkez, new THREE.Vector3(0, 0, 1), new THREE.Vector3(-1, 0, 0), { bas: 0.12, enCokDer: 15 });
  const { S, n, b, u } = P;
  const kesit = a.kesitci(P, { derinlik: 0.06 });
  const dRA = a.derinlikler(P, RA), dTA = a.derinlikler(P, TA), dIO = a.derinlikler(P, IO), dEO = a.derinlikler(P, EO);
  const derin = (d) => S.clone().addScaledVector(b, d);
  // Arka kılıfın lateral bölümünde kasla arası açık; ortada iki yüzey neredeyse çakışıyor.
  const uHedef = 0.008;
  const raD = a.isinDerinlik(P, RA, uHedef);
  const raAlt = raD.length ? raD[raD.length - 1] : dRA ? dRA.alt : 0.03;
  const kilifUst = a.isinDerinlik(P, IO, uHedef).find((x) => x > raAlt - 0.0005) ?? (dTA && dTA.ust > raAlt ? dTA.ust : raAlt + 0.004);
  const tD = Math.min(raAlt + 0.0012, (raAlt + kilifUst) / 2);
  const T = derin(tD).addScaledVector(u, uHedef);
  const ig = a.igneYolu(P, T, { aci: 45, enCok: 0.02 });
  const { E, derinlikCm, aciDer, girisProbKenariCm } = ig;

  // Kesitteki yapılar
  const raK = dRA ? derin((dRA.ust + dRA.alt) / 2) : kesit(RA);
  const onKilif = dRA ? derin(Math.max(0.003, dRA.ust - 0.001)).addScaledVector(u, -0.006) : null;
  const arkaKilif = derin(kilifUst).addScaledVector(u, uHedef);
  const sinirK = kesit(SINIR, 0.004, (v, d) => Math.abs(d.dot(b) - tD) < 0.012);
  const arterK = kesit([IEA, SEA], 0.004, (v, d) => d.dot(b) > raAlt - 0.012);
  const bagirsakK = kesit('Jejunum', 0.004, (v, d) => d.dot(b) > kilifUst);

  // Arkuat çizgi: prob hizasında aşağı inerken TA'nın rektusun arkasından öne geçtiği ilk seviye
  let yArk = null;
  for (let y = yL; y > yL - 0.16; y -= 0.004) {
    const serit = (nm) => a.verts(nm).filter((v) => Math.abs(v.y - y) < 0.003 && Math.abs(v.x - xc) < 0.006);
    const r = serit(RA);
    if (r.length < 3) continue;
    const raArka = Math.min(...r.map((v) => v.z));
    const arkada = serit(TA).filter((v) => v.z < raArka + 0.001).length + serit(IO).filter((v) => v.z < raArka + 0.001).length;
    if (!arkada) { yArk = y; break; }
  }
  const arkuatCm = yArk === null ? null : (gobek.y - yArk) * 100;
  const arkuatNokta = yArk === null ? null : a.merkez(RA, (v) => Math.abs(v.y - yArk) < 0.003 && Math.abs(v.x - xc) < 0.006);

  // Yüzey işaretleri
  const ileri = new THREE.Vector3(0, 0, -1);
  const gobekDeri = a.deriVur(gobek.clone().add(new THREE.Vector3(0, 0, 0.1)), ileri)?.p;
  const albaDeri = a.deriVur(new THREE.Vector3(xOrta, yL + 0.07, gobek.z + 0.1), ileri)?.p;
  const semiDeri = a.deriVur(new THREE.Vector3(raLat, yL, gobek.z + 0.1), ileri)?.p;

  const { grup, objects } = a.nesneler(P, {
    E, T,
    kesitDerinlik: 0.05,
    la: { tohum: [T], boyut: new THREE.Vector3(0.022, 0.007, 0.026), kas: 1.5, engel: [IO, TA], plan: [IO] }, // arka kılıfı geçmez, kası öne kaldırır
    isaretler: [[gobekDeri, 0xffe14d], [albaDeri, 0xffe14d], [semiDeri, 0xffe14d], [S, 0x35e07a]],
  });

  // ---- Kameralar: önden, hastanın sağından ----
  const genel = kamera(gobek.clone().add(new THREE.Vector3(-0.02, 0.0, 0)), new THREE.Vector3(-0.3, 0.25, 0.92), 0.5);
  const orta = kamera(T.clone().add(new THREE.Vector3(0.005, -0.015, 0)), new THREE.Vector3(-0.55, -0.2, 0.81), 0.27);
  const yakin = kamera(T.clone().lerp(S, 0.35), new THREE.Vector3(-0.3, 0.65, 0.7), 0.15);

  const probUst = S.clone().addScaledVector(n, 0.05);
  const probKam = kamera(T.clone().lerp(S, 0.35), new THREE.Vector3(-0.3, 0.65, 0.7), 0.24);
  const isaretNokta = S.clone().addScaledVector(u, 0.0215).addScaledVector(n, 0.011);
  const kesitNokta = S.clone().addScaledVector(b, 0.045).addScaledVector(u, -0.019);
  const odak = [RA, EO, IO, TA, SINIR, IEA, IEV, SEA, 'Superior_epigastric_veinsr'];
  const katmanYakin = { deri: 0.25, kas: 0.55, fasya: 0.4, sinir: 1, arter: 0.9, ven: 0.8, kemik: 0.7, bag: 0.6, organ: 0.18 };
  const arkuatMetin = arkuatCm === null ? '' : L({ tr: ` Bu modelde arkuat çizgi göbeğin ≈ ${fmt(arkuatCm)} cm altında.`, en: ` In this model the arcuate line is ≈ ${fmt(arkuatCm)} cm below the umbilicus.`, es: ` En este modelo la línea arcuata está ≈ ${fmt(arkuatCm)} cm por debajo del ombligo.` });

  const steps = [
    {
      baslik: L({ tr: 'Pozisyon ve yüzey işaretleri', en: 'Positioning and surface landmarks', es: 'Posición y referencias de superficie' }),
      metin: L({
        tr: 'Hasta sırtüstü. Göbek ve orta hat (linea alba) bulunur; rektus abdominis orta hattın iki yanında, lateral kenarı (linea semilunaris) ile sınırlanır. Prob göbek hizasında, orta hattın lateralinde rektusun üzerine transvers konacak. Blok T7–T11 ön dallarını hedefler; göbek çevresi ve orta hat kesilerinde iki taraflı yapılır.',
        en: 'Patient supine. Identify the umbilicus and the midline (linea alba); the rectus abdominis lies on either side of the midline, bounded by its lateral border (linea semilunaris). The probe will be placed transversely over the rectus at the level of the umbilicus, lateral to the midline. The block targets the anterior branches of T7–T11; for periumbilical and midline incisions it is performed bilaterally.',
        es: 'Paciente en decúbito supino. Se localizan el ombligo y la línea media (línea alba); el recto del abdomen está a ambos lados de la línea media, limitado por su borde lateral (línea semilunar). La sonda se colocará en transversal sobre el recto, a la altura del ombligo y lateral a la línea media. El bloqueo se dirige a las ramas anteriores de T7–T11; en incisiones periumbilicales y de la línea media se realiza bilateralmente.',
      }),
      katman: { deri: 1, kemik: 0.3, bag: 0.7 },
      vurgu: [LA],
      goster: ['isaretler'],
      etiket: etiketler(genel, [
        [L({ tr: 'Göbek', en: 'Umbilicus', es: 'Ombligo' }), gobekDeri, SARI, 0.07, -0.03],
        [L({ tr: 'Linea alba (orta hat)', en: 'Linea alba (midline)', es: 'Línea alba (línea media)' }), albaDeri, SARI, 0.07, 0.04],
        [L({ tr: 'Rektusun lateral kenarı\n(linea semilunaris)', en: 'Lateral border of rectus\n(linea semilunaris)', es: 'Borde lateral del recto\n(línea semilunar)' }), semiDeri, SARI, -0.09, 0.04],
        [L({ tr: 'Prob seviyesi', en: 'Probe level', es: 'Nivel de la sonda' }), S, PROB, -0.08, -0.05],
      ]),
      kamera: genel,
    },
    {
      baslik: L({ tr: 'Rektus kılıfı ve sinirler', en: 'Rectus sheath and nerves', es: 'Vaina de los rectos y nervios' }),
      metin: L({
        tr: `Rektus abdominis, oblik kasların ve transversus abdominisin aponevrozlarından oluşan kılıfın içindedir. Arkuat çizginin üstünde arka kılıf internal obliğin arka yaprağı ile transversus abdominis aponevrozundan oluşur; altında bütün aponevrozlar kasın önüne geçer ve arkada yalnız transversalis fasya kalır. T7–T11 ön dalları lateralden, internal oblik ile transversus abdominis arasından gelip kılıfa girer ve kasın arka yüzü boyunca ilerleyip kası deler. Epigastrik damarlar da kasın arka yüzündedir.${arkuatMetin}`,
        en: `The rectus abdominis lies within a sheath formed by the aponeuroses of the oblique muscles and the transversus abdominis. Above the arcuate line the posterior sheath is formed by the posterior lamina of the internal oblique and the transversus abdominis aponeurosis; below it all the aponeuroses pass anterior to the muscle and only the transversalis fascia remains posteriorly. The anterior branches of T7–T11 come from lateral, between the internal oblique and transversus abdominis, enter the sheath, run along the posterior surface of the muscle and then pierce it. The epigastric vessels also lie on the posterior surface of the muscle.${arkuatMetin}`,
        es: `El recto del abdomen se encuentra dentro de una vaina formada por las aponeurosis de los músculos oblicuos y del transverso del abdomen. Por encima de la línea arcuata la vaina posterior está formada por la hoja posterior del oblicuo interno y la aponeurosis del transverso del abdomen; por debajo, todas las aponeurosis pasan por delante del músculo y por detrás solo queda la fascia transversalis. Las ramas anteriores de T7–T11 llegan desde lateral, entre el oblicuo interno y el transverso del abdomen, entran en la vaina, recorren la cara posterior del músculo y luego lo perforan. Los vasos epigástricos también están en la cara posterior del músculo.${arkuatMetin}`,
      }),
      katman: { deri: 0.25, kas: 0.7, fasya: 0.35, sinir: 1, arter: 1, ven: 0.8, kemik: 0.7, bag: 0.7 },
      vurgu: [SINIR, IEA],
      odak,
      goster: [],
      etiket: etiketler(orta, [
        [L({ tr: 'Rektus abdominis', en: 'Rectus abdominis', es: 'Recto del abdomen' }), a.merkez(RA, (v) => Math.abs(v.y - yL - 0.05) < 0.01 && Math.abs(v.x - xc) < 0.01), KAS],
        [L({ tr: 'İnterkostal sinir ön dalı\n(kasın arka yüzünde)', en: 'Intercostal nerve anterior branch\n(on posterior surface of muscle)', es: 'Rama anterior del n. intercostal\n(en la cara posterior del músculo)' }), sinirK || a.merkez(SINIR, (v) => Math.abs(v.y - yL) < 0.006 && v.x > raLat), SARI],
        [L({ tr: 'İnferior epigastrik arter', en: 'Inferior epigastric artery', es: 'Arteria epigástrica inferior' }), a.merkez(IEA, (v) => Math.abs(v.y - yL + 0.03) < 0.01), KIRMIZI],
        [L({ tr: 'Arkuat çizgi (yaklaşık)', en: 'Arcuate line (approximate)', es: 'Línea arcuata (aproximada)' }), arkuatNokta, BEYAZ],
        [L({ tr: 'Transversus abdominis\n(aponevrozu arka kılıfta)', en: 'Transversus abdominis\n(aponeurosis in posterior sheath)', es: 'Transverso del abdomen\n(aponeurosis en la vaina posterior)' }), a.merkez(TA, (v) => Math.abs(v.y - yL) < 0.008 && v.x < raLat && v.x > raLat - 0.03 && v.z > S.z - 0.06), KAS],
      ], { olcek: 0.65, uzaklik: 0.05 }),
      etiketOlcek: 0.65,
      kamera: orta,
    },
    {
      baslik: L({ tr: 'Sono-anatomi', en: 'Sonoanatomy', es: 'Sonoanatomía' }),
      metin: L({
        tr: 'Transvers kesitte yüzeyelden derine: deri ve cilt altı yağ, parlak ön rektus kılıfı, oval hipoekoik rektus kası, kasın arkasında parlak arka kılıf (ve transversalis fasya), en derinde periton ve hareketli bağırsak. Kasın arka yüzündeki epigastrik arter Doppler ile görülür. Hedef, rektusun arka yüzü ile arka kılıf arasıdır.',
        en: 'In the transverse view from superficial to deep: skin and subcutaneous fat, the bright anterior rectus sheath, the oval hypoechoic rectus muscle, the bright posterior sheath (and transversalis fascia) behind the muscle, and deepest the peritoneum and moving bowel. The epigastric artery on the posterior surface of the muscle is seen with Doppler. The target is between the posterior surface of the rectus and the posterior sheath.',
        es: 'En el corte transversal, de superficial a profundo: piel y grasa subcutánea, la vaina anterior del recto brillante, el músculo recto ovalado e hipoecoico, por detrás del músculo la vaina posterior brillante (y la fascia transversalis) y, en lo más profundo, el peritoneo y el intestino en movimiento. La arteria epigástrica en la cara posterior del músculo se ve con Doppler. El objetivo está entre la cara posterior del recto y la vaina posterior.',
      }),
      katman: katmanYakin,
      vurgu: [RA, TA],
      odak,
      goster: ['kesit'],
      etiket: etiketler(yakin, [
        [L({ tr: 'Ön rektus kılıfı', en: 'Anterior rectus sheath', es: 'Vaina anterior del recto' }), onKilif, BEYAZ],
        [L({ tr: 'Rektus abdominis', en: 'Rectus abdominis', es: 'Recto del abdomen' }), raK, KAS],
        [L({ tr: 'Arka rektus kılıfı\n(İO arka yaprağı + TA aponevrozu)', en: 'Posterior rectus sheath\n(posterior IO lamina + TA aponeurosis)', es: 'Vaina posterior del recto\n(hoja posterior del OI + aponeurosis del TA)' }), arkaKilif, BEYAZ],
        [L({ tr: 'İnferior epigastrik arter', en: 'Inferior epigastric artery', es: 'Arteria epigástrica inferior' }), arterK, KIRMIZI],
        [L({ tr: 'Periton ve bağırsak', en: 'Peritoneum and bowel', es: 'Peritoneo e intestino' }), bagirsakK, ORGAN],
        [L({ tr: 'Hedef plan', en: 'Target plane', es: 'Plano objetivo' }), T, CAMGOBEGI],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Prob yerleşimi', en: 'Probe placement', es: 'Colocación de la sonda' }),
      metin: L({
        tr: 'Lineer prob göbek hizasında, orta hattın lateralinde rektusun üzerine transvers konur; prob işareti laterale (iğnenin gireceği uca) bakar. Kasın lateral kenarı ve arka kılıf net görülene kadar prob mediale-laterale kaydırılır.',
        en: 'Place the linear probe transversely over the rectus at the level of the umbilicus, lateral to the midline, probe marker pointing laterally (towards the needle entry end). Slide the probe medially–laterally until the lateral border of the muscle and the posterior sheath are clearly seen.',
        es: 'La sonda lineal se coloca en transversal sobre el recto, a la altura del ombligo y lateral a la línea media, con la marca de la sonda hacia lateral (hacia el extremo por donde entrará la aguja). Se desliza la sonda en sentido medial-lateral hasta ver con claridad el borde lateral del músculo y la vaina posterior.',
      }),
      katman: katmanYakin,
      vurgu: [],
      odak,
      goster: ['prob', 'kesit'],
      etiket: etiketler(probKam, [
        [L({ tr: 'Lineer prob', en: 'Linear probe', es: 'Sonda lineal' }), probUst, BEYAZ],
        [L({ tr: 'Prob işareti → lateral', en: 'Probe marker → lateral', es: 'Marca de la sonda → lateral' }), isaretNokta, PROB],
        [L({ tr: 'USG kesit düzlemi', en: 'US scan plane', es: 'Plano de corte ecográfico' }), kesitNokta, KESIT],
        [L({ tr: 'Hedef plan', en: 'Target plane', es: 'Plano objetivo' }), T, CAMGOBEGI],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: probKam,
    },
    {
      baslik: L({ tr: 'İğne giriş noktası ve yolu', en: 'Needle entry point and trajectory', es: 'Punto de entrada y trayectoria de la aguja' }),
      metin: L({
        tr: `In-plane, lateralden mediale: iğne probun lateral ucundan girer, cilt altı, ön kılıf ve rektus kası geçilerek uç kasın arka yüzüne, arka kılıfın hemen üstüne getirilir. Küçük test dozuyla ilacın kas içinde değil kas ile arka kılıf arasında açıldığı görülür. Uç arka kılıfı geçmemelidir: derininde periton ve bağırsak vardır. Bu modelde giriş–hedef ≈ ${fmt(derinlikCm)} cm, deriyle açı ≈ ${Math.round(aciDer)}°, hedef derinliği ≈ ${fmt(tD * 100)} cm.`,
        en: `In-plane, lateral to medial: the needle enters at the lateral end of the probe and passes through the subcutaneous tissue, anterior sheath and rectus muscle; the tip is brought to the posterior surface of the muscle, just above the posterior sheath. A small test dose confirms that the injectate spreads between the muscle and the posterior sheath rather than within the muscle. The tip must not pass the posterior sheath: the peritoneum and bowel lie deep to it. In this model entry-to-target ≈ ${fmt(derinlikCm)} cm, angle to skin ≈ ${Math.round(aciDer)}°, target depth ≈ ${fmt(tD * 100)} cm.`,
        es: `En plano, de lateral a medial: la aguja entra por el extremo lateral de la sonda, atraviesa el tejido subcutáneo, la vaina anterior y el músculo recto, y la punta se lleva a la cara posterior del músculo, justo por encima de la vaina posterior. Con una pequeña dosis de prueba se comprueba que el fármaco se distribuye entre el músculo y la vaina posterior, no dentro del músculo. La punta no debe atravesar la vaina posterior: en profundidad están el peritoneo y el intestino. En este modelo entrada–objetivo ≈ ${fmt(derinlikCm)} cm, ángulo con la piel ≈ ${Math.round(aciDer)}°, profundidad del objetivo ≈ ${fmt(tD * 100)} cm.`,
      }),
      katman: katmanYakin,
      vurgu: [],
      odak,
      goster: ['prob', 'kesit', 'igne', 'giris', 'hedef'],
      probSaydam: true,
      etiket: etiketler(yakin, [
        [L({ tr: `İğne giriş noktası\nprob kenarının ~${fmt(girisProbKenariCm)} cm lateralinde`, en: `Needle entry point\n~${fmt(girisProbKenariCm)} cm lateral to probe edge`, es: `Punto de entrada de la aguja\n~${fmt(girisProbKenariCm)} cm lateral al borde de la sonda` }), E, PEMBE],
        [`≈ ${fmt(derinlikCm)} cm · ${Math.round(aciDer)}°`, E.clone().lerp(T, 0.5), BEYAZ],
        [L({ tr: 'Hedef: rektus arka yüzü –\narka kılıf arası', en: 'Target: between posterior rectus\nsurface and posterior sheath', es: 'Objetivo: entre la cara posterior\ndel recto y la vaina posterior' }), T, CAMGOBEGI],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Lokal anestezik yayılımı', en: 'Local anesthetic spread', es: 'Distribución del anestésico local' }),
      metin: L({
        tr: 'Doğru planda ilaç kasın arka yüzü ile arka kılıf arasında iğ biçiminde hipoekoik bir alan oluşturur ve kası kılıftan ayırır; kas içine verilirse lifler arasında dağılır. Her iki tarafa ayrı ayrı uygulanır. Orta hattın somatik ağrısını azaltır, viseral ağrıyı karşılamaz. Toplam lokal anestezik dozu hesaplanmalıdır.',
        en: 'In the correct plane the drug forms a spindle-shaped hypoechoic pocket between the posterior surface of the muscle and the posterior sheath and separates the muscle from the sheath; if injected intramuscularly it spreads between the fibres. It is performed separately on each side. It reduces midline somatic pain but does not cover visceral pain. Calculate the total local anesthetic dose.',
        es: 'En el plano correcto el fármaco forma un área hipoecoica fusiforme entre la cara posterior del músculo y la vaina posterior y separa el músculo de la vaina; si se inyecta dentro del músculo se distribuye entre las fibras. Se realiza por separado en cada lado. Reduce el dolor somático de la línea media, pero no cubre el dolor visceral. Debe calcularse la dosis total de anestésico local.',
      }),
      katman: katmanYakin,
      vurgu: [RA],
      odak,
      goster: ['prob', 'kesit', 'igne', 'hedef', 'la'],
      probSaydam: true,
      etiket: etiketler(yakin, [
        [L({ tr: 'Lokal anestezik\nrektus ile arka kılıf arasında', en: 'Local anesthetic\nbetween rectus and posterior sheath', es: 'Anestésico local\nentre el recto y la vaina posterior' }), T, CAMGOBEGI],
        [L({ tr: 'Rektus abdominis', en: 'Rectus abdominis', es: 'Recto del abdomen' }), raK, KAS],
        [L({ tr: 'Arka rektus kılıfı', en: 'Posterior rectus sheath', es: 'Vaina posterior del recto' }), arkaKilif, BEYAZ],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
  ];

  const olcum = {
    derinlikCm, aciDer, girisProbKenariCm,
    hedefDerinlikCm: tD * 100,
    rektusKalinlikCm: dRA ? (dRA.alt - dRA.ust) * 100 : null,
    arkuatCm,
    katmanlarCm: [dEO, dIO, dRA, dTA].map((d) => d && [+(d.ust * 100).toFixed(1), +(d.alt * 100).toFixed(1)]),
    metin: L({
      tr: `hedef (rektus arka yüzü) derinliği ≈ ${fmt(tD * 100)} cm, rektus kalınlığı ≈ ${dRA ? fmt((dRA.alt - dRA.ust) * 100) : '?'} cm, giriş–hedef ≈ ${fmt(derinlikCm)} cm, iğne–deri açısı ≈ ${Math.round(aciDer)}°${arkuatCm === null ? '' : `; arkuat çizgi göbeğin ≈ ${fmt(arkuatCm)} cm altında`}`,
      en: `target (posterior rectus surface) depth ≈ ${fmt(tD * 100)} cm, rectus thickness ≈ ${dRA ? fmt((dRA.alt - dRA.ust) * 100) : '?'} cm, entry-to-target ≈ ${fmt(derinlikCm)} cm, needle–skin angle ≈ ${Math.round(aciDer)}°${arkuatCm === null ? '' : `; arcuate line ≈ ${fmt(arkuatCm)} cm below the umbilicus`}`,
      es: `profundidad del objetivo (cara posterior del recto) ≈ ${fmt(tD * 100)} cm, grosor del recto ≈ ${dRA ? fmt((dRA.alt - dRA.ust) * 100) : '?'} cm, entrada–objetivo ≈ ${fmt(derinlikCm)} cm, ángulo aguja–piel ≈ ${Math.round(aciDer)}°${arkuatCm === null ? '' : `; línea arcuata ≈ ${fmt(arkuatCm)} cm por debajo del ombligo`}`,
    }),
    kesitBulundu: { rektus: !!dRA, arkaKilif: !!dTA && dTA.ust > raAlt - 0.002, sinir: !!sinirK, arter: !!arterK, bagirsak: !!bagirsakK },
  };
  const usgYapilar = new Map([[raK, RA], [arterK, IEA], [bagirsakK, 'Jejunum']]);
  return { grup, objects, usgYapilar, steps, etiketleriKur: etiketKurucu(steps), olcum, P, noktalar: { S, E, T, gobek, raK } };
}
