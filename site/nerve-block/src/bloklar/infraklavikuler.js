// İnfraklaviküler brakiyal pleksus bloğu (lateral sagital yaklaşım: korakoidin medialinde, kordlar aksiller arterin çevresinde)
import * as THREE from 'three';
import { Arac, V, fmt, RENK, etiketKurucu, etiketler, kamera } from '../blok.js';
import { L } from '../dil.js';

export default {
  id: 'infraklavikuler',
  ad: L({ tr: 'İnfraklaviküler blok', en: 'Infraclavicular block', es: 'Bloqueo infraclavicular' }),
  kisa: L({ tr: 'İnfraklaviküler', en: 'Infraclavicular', es: 'Infraclavicular' }),
  grup: L({ tr: 'Üst ekstremite', en: 'Upper limb', es: 'Miembro superior' }),
  bolge: 'gogus',
  yatis: 'sirtustu',
  kur,
};

const ART = 'Axillary_arteryr';
const VEN = 'Axillary_veinr';
const PK = 'Posterior_cord_of_brachial_plexusr';
const MED = 'Median_nerver';
const ULN = 'Ulnar_nerver';
const KORDLAR = [PK, MED, ULN, 'Radial_nerver', 'Axillary_nerver',
  'Anterior_division_of_superior_trunk_of_brachial_plexusr', 'Posterior_division_of_superior_trunk_of_brachial_plexusr',
  'Anterior_division_of_middle_trunk_of_brachial_plexusr', 'Posterior_division_of_middle_trunk_of_brachial_plexusr',
  'Anterior_division_of_inferior_trunk_of_brachial_plexusr', 'Posterior_division_of_inferior_trunk_of_brachial_plexusr'];
const PMJ = ['Clavicular_head_of_pectoralis_major_muscler', 'Sternocostal_head_of_pectoralis_major_muscler'];
const PMI = 'Pectoralis_minor_muscler';
const KLAV = 'Clavicler';

function kur(anat, isaretler) {
  const a = new Arac(anat);
  const { SARI, KIRMIZI, MAVI, BEYAZ, PEMBE, CAMGOBEGI, KAS, KEMIK, PROB, KESIT, ORGAN } = RENK;

  // Korakoid çıkıntı (kemik işareti) ve parasagital kesit seviyesi: korakoidin ~2 cm medialı
  const kor = isaretler?.korakoid ? V(isaretler.korakoid) : a.uc('Scapular', new THREE.Vector3(0, 0, 1), () => true, 0.01);
  const xP = kor.x + 0.02;
  const A0 = a.merkez(ART, (v) => Math.abs(v.x - xP) < 0.004);

  // Prob: klavikulanın altında parasagital; uzun eksen kraniyal-kaudal, iğne kraniyal uçtan.
  // Önce deri normali bulunur, sonra prob arterin tam üstüne (normal doğrultusunda) ortalanır.
  const yukari = new THREE.Vector3(0, 1, 0);
  const P1 = a.probYerlestir(A0, new THREE.Vector3(0, 0.1, 1), yukari, { bas: 0.12, enCokDer: 15 });
  let P = a.probYerlestir(A0, P1.n, yukari, { bas: 0.12, enCokDer: 3 });
  // Probun kraniyal ucu klavikulanın kaudal kenarının altında kalmalı: gerekirse prob kaudale kaydırılır
  const klavKenar = (Q) => {
    const us = a.verts(KLAV).map((v) => v.clone().sub(Q.S)).filter((d) => Math.abs(d.dot(Q.mz)) < 0.01).map((d) => d.dot(Q.u));
    return us.length ? Math.min(...us) : Infinity;
  };
  const kayma = 0.021 - (klavKenar(P) - 0.004);
  if (kayma > 0) P = a.probYerlestir(A0.clone().addScaledVector(P.u, -kayma), P.n, yukari, { bas: 0.12, enCokDer: 3 });
  const { S, n, b, u } = P;
  const kesit = a.kesitci(P, { derinlik: 0.07, yariGenislik: 0.03 });
  const yakinA = (r) => (v) => v.distanceTo(A0) < r;
  const Ak = kesit(ART, 0.004) || A0;
  const Vk = kesit(VEN, 0.004, yakinA(0.03));
  const Pmj = kesit(PMJ, 0.004);
  const Pmi = kesit(PMI, 0.004);
  const Pkk = kesit(PK, 0.005, yakinA(0.03));
  const Mk = kesit(MED, 0.005, yakinA(0.03));
  const Uk = kesit(ULN, 0.005, yakinA(0.03));
  const Pl = kesit('Pleura', 0.004);
  const Kb = kesit(['Second_ribr', 'Third_ribr'], 0.004);

  // Hedef: arterin derin (posterior) kenarının ~2,5 mm ötesi ("saat 6")
  // Arka duvarı doğrudan kesit ışınında bul; komşu kesitlerin en derin noktasını alma.
  const yan = Ak.clone().sub(S).dot(u);
  const artDerin = a.isinDerinlik(P, ART, yan)[1] ?? Ak.clone().sub(S).dot(b) + 0.004;
  const T = S.clone().addScaledVector(u, yan).addScaledVector(b, artDerin + 0.0025);

  // İğne: kraniyalden in-plane; klavikulaya çarpmayan en yatık açı
  const klavMesh = anat.parts.get(KLAV);
  const klavCarpar = (E) => {
    if (!klavMesh) return false;
    const yon = T.clone().sub(E);
    const L = yon.length();
    a.ray.set(E, yon.normalize());
    const h = a.ray.intersectObject(klavMesh, false)[0];
    return !!h && h.distance < L;
  };
  let ig = null;
  for (const aci of [50, 55, 60, 65, 70, 75]) {
    ig = a.igneYolu(P, T, { aci, enAz: 0.003, enCok: 0.015 });
    if (!klavCarpar(ig.E)) break;
  }
  const { E, derinlikCm, aciDer, girisProbKenariCm } = ig;
  const arterDerinlikCm = Ak.clone().sub(S).dot(b) * 100;
  const hedefDerinlikCm = T.clone().sub(S).dot(b) * 100;
  const plevraDerinlikCm = Pl ? Pl.clone().sub(S).dot(b) * 100 : null;

  // Yüzey işaretleri: korakoid ve klavikula üzerindeki deri
  const ileri = new THREE.Vector3(0, 0.2, 1).normalize();
  const korDeri = a.deriVur(kor.clone().addScaledVector(ileri, 0.12), ileri.clone().negate())?.p;
  const klavLat = a.merkez(KLAV, (v) => Math.abs(v.x - xP) < 0.006);
  const klavDeri = klavLat && a.deriVur(klavLat.clone().add(new THREE.Vector3(0, 0.04, 0.12)), new THREE.Vector3(0, -0.3, -1).normalize())?.p;

  const { grup, objects } = a.nesneler(P, {
    E, T,
    kesitDerinlik: 0.065,
    // U'nun kaudal kolu, venin altında medial kordu temsil eden ulnar sinir başlangıcını izler.
    la: { tohum: [T], boyut: new THREE.Vector3(0.014, 0.0105, 0.014), kas: 5, plan: [ART, ULN] },
    isaretler: [[korDeri, 0xffe14d], [klavDeri, 0xffe14d], [S, 0x35e07a]],
  });

  // ---- Kameralar: hastanın sağ önünden; yakın görünüm parasagital kesiti yandan (lateralden) görür ----
  const genel = kamera(S.clone().add(new THREE.Vector3(0.03, -0.02, 0)), new THREE.Vector3(-0.35, 0.3, 1), 0.5);
  const orta = kamera(Ak.clone().lerp(S, 0.3), new THREE.Vector3(-0.3, 0.25, 1), 0.3);
  const yakin = kamera(Ak.clone().lerp(S, 0.4), new THREE.Vector3(-0.75, 0.2, 0.62), 0.27);

  const probUst = S.clone().addScaledVector(n, 0.1);
  const isaretNokta = S.clone().addScaledVector(u, 0.0215).addScaledVector(n, 0.011);
  const kesitNokta = S.clone().addScaledVector(b, 0.055).addScaledVector(u, -0.019);
  const odak = [ART, VEN, ...KORDLAR, ...PMJ, PMI, 'Cephalic_veinr', 'Thoraco-acromial_arteryr',
    'Lateral_pectoral_nerver', 'Medial_pectoral_nerver'];
  const katmanYakin = { deri: 0.25, kas: 0.35, sinir: 1, arter: 1, ven: 0.8, kemik: 0.3, organ: 0.15 };

  const steps = [
    {
      baslik: L({ tr: 'Pozisyon ve yüzey işaretleri', en: 'Positioning and surface landmarks', es: 'Posición y referencias de superficie' }),
      metin: L({
        tr: 'Hasta sırtüstü, baş karşı tarafa hafif dönük. Kol yanda kalabilir; 90° abdüksiyon pleksusu yüzeyelleştirir ve klavikuladan uzaklaştırır. Korakoid çıkıntı palpe edilir. Prob korakoidin hemen medialinde, klavikulanın altında parasagital (gövdenin uzun eksenine paralel) konacak.',
        en: 'Patient supine, head turned slightly to the opposite side. The arm may stay at the side; 90° abduction makes the plexus more superficial and moves it away from the clavicle. Palpate the coracoid process. The probe will be placed just medial to the coracoid, below the clavicle, in a parasagittal plane (parallel to the long axis of the body).',
        es: 'Paciente en decúbito supino, con la cabeza ligeramente girada hacia el lado contrario. El brazo puede quedar junto al cuerpo; la abducción a 90° hace el plexo más superficial y lo aleja de la clavícula. Se palpa la apófisis coracoides. La sonda se colocará justo medial a la coracoides, por debajo de la clavícula, en un plano parasagital (paralelo al eje longitudinal del cuerpo).',
      }),
      katman: { deri: 1, kemik: 0.8 },
      vurgu: [KLAV, 'Scapular'],
      goster: ['isaretler'],
      etiket: etiketler(genel, [
        [L({ tr: 'Korakoid çıkıntı', en: 'Coracoid process', es: 'Apófisis coracoides' }), korDeri, SARI, -0.08, 0.03],
        [L({ tr: 'Klavikula', en: 'Clavicle', es: 'Clavícula' }), klavDeri, SARI, -0.02, 0.07],
        [L({ tr: 'Prob yeri: korakoidin\nmedialı, klavikulanın altı', en: 'Probe site: medial to\ncoracoid, below clavicle', es: 'Lugar de la sonda: medial a\nla coracoides, bajo la clavícula' }), S, PROB, 0.08, -0.03],
      ]),
      kamera: genel,
    },
    {
      baslik: L({ tr: 'Kordlar ve aksiller arter', en: 'Cords and axillary artery', es: 'Fascículos y arteria axilar' }),
      metin: L({
        tr: 'İnfraklaviküler bölgede pleksus kordlar düzeyindedir. Lateral, medial ve posterior kordlar aksiller arterin 2. kısmını çevreler ve pektoralis minörün derininde yer alır; adlarını artere göre konumlarından alırlar. Aksiller ven arterin kaudal-medialindedir. Derinde kaburgalar ve plevra vardır. Bu modelde lateral ve medial kord ayrı çizilmemiştir: median ve ulnar sinirlerin başlangıç kısımları onların yerini gösterir; posterior kord modelde vardır.',
        en: 'In the infraclavicular region the plexus is at the level of the cords. The lateral, medial and posterior cords surround the second part of the axillary artery and lie deep to pectoralis minor; they are named for their position relative to the artery. The axillary vein lies caudal and medial to the artery. Deeper lie the ribs and pleura. In this model the lateral and medial cords are not drawn separately: the initial segments of the median and ulnar nerves mark their positions; the posterior cord is present in the model.',
        es: 'En la región infraclavicular el plexo está a nivel de los fascículos. Los fascículos lateral, medial y posterior rodean la segunda porción de la arteria axilar y se sitúan profundos al pectoral menor; deben su nombre a su posición respecto a la arteria. La vena axilar se sitúa caudal y medial a la arteria. En profundidad están las costillas y la pleura. En este modelo los fascículos lateral y medial no están dibujados por separado: los segmentos iniciales de los nervios mediano y cubital indican su posición; el fascículo posterior sí está en el modelo.',
      }),
      katman: { deri: 0.3, kas: 0.5, sinir: 1, arter: 1, ven: 0.8, kemik: 0.9, organ: 0.2 },
      vurgu: [PK, MED, ULN],
      odak,
      goster: [],
      etiket: etiketler(orta, [
        [L({ tr: 'Aksiller arter', en: 'Axillary artery', es: 'Arteria axilar' }), Ak, KIRMIZI],
        [L({ tr: 'Aksiller ven', en: 'Axillary vein', es: 'Vena axilar' }), Vk || a.merkez(VEN), MAVI],
        [L({ tr: 'Posterior kord', en: 'Posterior cord', es: 'Fascículo posterior' }), a.merkez(PK), SARI],
        [L({ tr: 'Median sinir başlangıcı\n(lateral + medial kord yerine)', en: 'Origin of median nerve\n(in place of lateral + medial cord)', es: 'Origen del nervio mediano\n(en lugar de fascículos lateral + medial)' }), a.merkez(MED, yakinA(0.03)), SARI],
        [L({ tr: 'Pektoralis minör', en: 'Pectoralis minor', es: 'Pectoral menor' }), a.merkez(PMI, (v) => Math.abs(v.x - xP) < 0.012), KAS],
        [L({ tr: 'Korakoid', en: 'Coracoid', es: 'Coracoides' }), kor, KEMIK],
      ], { olcek: 0.6, uzaklik: 0.05 }),
      etiketOlcek: 0.6,
      kamera: orta,
    },
    {
      baslik: L({ tr: 'Sono-anatomi', en: 'Sonoanatomy', es: 'Sonoanatomía' }),
      metin: L({
        tr: 'Parasagital kesitte yüzeyelden derine pektoralis majör ve pektoralis minör görülür. Minörün altında aksiller arter kısa eksende yuvarlak ve pulsatildir; ven arterin kaudalinde, basıyla kollabe olur. Kordlar arterin çevresinde hiperekoik yapılardır: klasik olarak lateral kord arterin kraniyalinde, posterior kord derininde, medial kord arter ile ven arasındadır; bireysel farklılık sıktır. En derinde plevra solunumla kayan parlak bir hattır.',
        en: 'In the parasagittal view, pectoralis major and pectoralis minor are seen from superficial to deep. Beneath the minor, the axillary artery is round and pulsatile in short axis; the vein lies caudal to the artery and collapses with pressure. The cords are hyperechoic structures around the artery: classically the lateral cord is cranial to the artery, the posterior cord deep to it, and the medial cord between artery and vein; individual variation is common. Deepest, the pleura is a bright line sliding with respiration.',
        es: 'En el corte parasagital se ven, de superficial a profundo, el pectoral mayor y el pectoral menor. Bajo el menor, la arteria axilar es redonda y pulsátil en eje corto; la vena es caudal a la arteria y se colapsa con la presión. Los fascículos son estructuras hiperecoicas alrededor de la arteria: clásicamente el fascículo lateral es craneal a la arteria, el posterior profundo a ella y el medial entre la arteria y la vena; la variabilidad individual es frecuente. En lo más profundo, la pleura es una línea brillante que se desliza con la respiración.',
      }),
      katman: katmanYakin,
      vurgu: [PK, MED, ULN],
      odak,
      goster: ['kesit'],
      etiket: etiketler(yakin, [
        [L({ tr: 'Pektoralis majör', en: 'Pectoralis major', es: 'Pectoral mayor' }), Pmj, KAS],
        [L({ tr: 'Pektoralis minör', en: 'Pectoralis minor', es: 'Pectoral menor' }), Pmi, KAS],
        [L({ tr: 'Aksiller arter', en: 'Axillary artery', es: 'Arteria axilar' }), Ak, KIRMIZI],
        [L({ tr: 'Aksiller ven', en: 'Axillary vein', es: 'Vena axilar' }), Vk, MAVI],
        [L({ tr: 'Posterior kord', en: 'Posterior cord', es: 'Fascículo posterior' }), Pkk, SARI],
        [L({ tr: 'Ulnar sinir başlangıcı\n(medial kord yerine)', en: 'Origin of ulnar nerve\n(in place of medial cord)', es: 'Origen del nervio cubital\n(en lugar del fascículo medial)' }), Uk, SARI],
        [L({ tr: 'Plevra', en: 'Pleura', es: 'Pleura' }), Pl, ORGAN],
      ], { olcek: 0.45, uzaklik: 0.04 }),
      etiketOlcek: 0.45,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Prob yerleşimi', en: 'Probe placement', es: 'Colocación de la sonda' }),
      metin: L({
        tr: 'Lineer prob (iri hastada konveks gerekebilir) korakoidin hemen medialinde, klavikulanın altında parasagital konur; prob işareti kraniyale bakar. Arter kısa eksende yuvarlak görülene ve çevresindeki kordlar seçilene kadar prob hafifçe kaydırılır ve eğilir. Kordlar bu blokta derindedir; derinlik ayarı buna göre yapılır.',
        en: 'Place the linear probe (a curvilinear probe may be needed in larger patients) just medial to the coracoid, below the clavicle, in a parasagittal plane; probe marker facing cranial. Slide and tilt the probe slightly until the artery appears round in short axis and the surrounding cords can be identified. The cords are deep in this block; adjust the depth accordingly.',
        es: 'La sonda lineal (en pacientes corpulentos puede necesitarse una convexa) se coloca justo medial a la coracoides, por debajo de la clavícula, en plano parasagital; la marca de la sonda mira hacia craneal. Se desliza e inclina ligeramente la sonda hasta ver la arteria redonda en eje corto y distinguir los fascículos que la rodean. En este bloqueo los fascículos son profundos; ajuste la profundidad en consecuencia.',
      }),
      katman: katmanYakin,
      vurgu: [],
      odak,
      goster: ['prob', 'kesit'],
      etiket: etiketler(yakin, [
        [L({ tr: 'Lineer prob', en: 'Linear probe', es: 'Sonda lineal' }), probUst, BEYAZ],
        [L({ tr: 'Prob işareti → kraniyal', en: 'Probe marker → cranial', es: 'Marca de la sonda → craneal' }), isaretNokta, PROB],
        [L({ tr: 'USG kesit düzlemi', en: 'US scan plane', es: 'Plano de corte ecográfico' }), kesitNokta, KESIT],
        [L({ tr: 'Aksiller arter', en: 'Axillary artery', es: 'Arteria axilar' }), Ak, KIRMIZI],
      ], { olcek: 0.45, uzaklik: 0.04 }),
      etiketOlcek: 0.45,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'İğne giriş noktası ve yolu', en: 'Needle entry point and trajectory', es: 'Punto de entrada y trayectoria de la aguja' }),
      metin: L({
        tr: `In-plane, kraniyalden kaudale: iğne klavikulanın hemen altından, probun kraniyal ucundan girer; derin hedef nedeniyle açı yüzeyel bloklardakinden diktir. Pektoralis majör ve minör geçilir; uç arterin arkasına ("saat 6" yönü) ilerletilir. Hedef derin olduğundan iğne ucu her an görülmeli; plevraya doğru ilerletilmez. Bu modelde giriş–hedef ≈ ${fmt(derinlikCm)} cm, deriyle açı ≈ ${Math.round(aciDer)}°, arter derinliği ≈ ${fmt(arterDerinlikCm)} cm.`,
        en: `In-plane, cranial to caudal: the needle enters just below the clavicle at the cranial end of the probe; because the target is deep, the angle is steeper than in superficial blocks. Pass through pectoralis major and minor; advance the tip behind the artery (the "6 o\'clock" position). As the target is deep, the needle tip must be visible at all times; do not advance toward the pleura. In this model, entry-to-target ≈ ${fmt(derinlikCm)} cm, angle to skin ≈ ${Math.round(aciDer)}°, artery depth ≈ ${fmt(arterDerinlikCm)} cm.`,
        es: `En plano, de craneal a caudal: la aguja entra justo por debajo de la clavícula, por el extremo craneal de la sonda; al ser profundo el objetivo, el ángulo es más pronunciado que en los bloqueos superficiales. Se atraviesan el pectoral mayor y el menor; la punta se avanza por detrás de la arteria (posición de "las 6"). Como el objetivo es profundo, la punta de la aguja debe verse en todo momento; no se avanza hacia la pleura. En este modelo, entrada–objetivo ≈ ${fmt(derinlikCm)} cm, ángulo con la piel ≈ ${Math.round(aciDer)}°, profundidad de la arteria ≈ ${fmt(arterDerinlikCm)} cm.`,
      }),
      katman: katmanYakin,
      vurgu: [],
      odak,
      goster: ['prob', 'kesit', 'igne', 'giris', 'hedef'],
      probSaydam: true,
      etiket: etiketler(yakin, [
        [L({
          tr: `İğne giriş noktası\nprob kenarının ~${fmt(girisProbKenariCm)} cm kraniyali`,
          en: `Needle entry point\n~${fmt(girisProbKenariCm)} cm cranial to probe edge`,
          es: `Punto de entrada de la aguja\n~${fmt(girisProbKenariCm)} cm craneal al borde de la sonda`,
        }), E, PEMBE],
        [L({ tr: `≈ ${fmt(derinlikCm)} cm · ${Math.round(aciDer)}°`, en: `≈ ${fmt(derinlikCm)} cm · ${Math.round(aciDer)}°`, es: `≈ ${fmt(derinlikCm)} cm · ${Math.round(aciDer)}°` }), E.clone().lerp(T, 0.5), BEYAZ],
        [L({ tr: 'Hedef: arterin arkası\n("saat 6")', en: 'Target: behind the artery\n("6 o\'clock")', es: 'Objetivo: detrás de la arteria\n("las 6")' }), T, CAMGOBEGI],
        [L({ tr: 'Aksiller arter', en: 'Axillary artery', es: 'Arteria axilar' }), Ak, KIRMIZI],
        [L({ tr: 'Plevra', en: 'Pleura', es: 'Pleura' }), Pl, ORGAN],
      ], { olcek: 0.45, uzaklik: 0.04 }),
      etiketOlcek: 0.45,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Lokal anestezik yayılımı', en: 'Local anesthetic spread', es: 'Distribución del anestésico local' }),
      metin: L({
        tr: 'Arterin arkasına yapılan tek enjeksiyonla ilaç çoğu zaman arterin çevresinde "U" biçiminde yayılır ve üç kordu birlikte sarar. Bu modelde posterior kord normalden derinde durduğu için gösterilen yayılımın dışında kalır. Yayılım yetersizse iğne lateral ve medial kord çevresine yeniden yönlendirilebilir. Aspirasyon ve küçük bölünmüş dozlarla enjeksiyon; damar içi enjeksiyon ve (düşük de olsa) pnömotoraks riski unutulmamalı. Diyafram felci interskalen ve supraklavikülere göre daha seyrektir. İlaç ve hacim kurum protokolüne göre belirlenir.',
        en: 'With a single injection behind the artery, the LA often spreads around the artery in a "U" shape and surrounds all three cords together. In this model the posterior cord sits deeper than usual, so it lies outside the illustrated spread. If spread is insufficient, the needle can be redirected around the lateral and medial cords. Aspirate and inject in small divided doses; keep in mind the risk of intravascular injection and (albeit low) pneumothorax. Diaphragmatic paralysis is less frequent than with interscalene and supraclavicular blocks. Drug and volume follow institutional protocol.',
        es: 'Con una única inyección por detrás de la arteria, el AL suele distribuirse alrededor de la arteria en forma de "U" y rodea los tres fascículos a la vez. En este modelo, el fascículo posterior está más profundo de lo habitual y queda fuera de la distribución ilustrada. Si la distribución es insuficiente, la aguja puede redirigirse alrededor de los fascículos lateral y medial. Aspiración e inyección en pequeñas dosis fraccionadas; no olvide el riesgo de inyección intravascular y (aunque bajo) de neumotórax. La parálisis diafragmática es menos frecuente que en los bloqueos interescalénico y supraclavicular. El fármaco y el volumen se ajustan al protocolo del centro.',
      }),
      katman: katmanYakin,
      vurgu: [PK, MED, ULN],
      odak,
      goster: ['prob', 'kesit', 'igne', 'hedef', 'la'],
      probSaydam: true,
      etiket: etiketler(yakin, [
        [L({ tr: 'Lokal anestezik\narterin arkasında "U" biçiminde', en: 'Local anesthetic\nbehind the artery, "U" shape', es: 'Anestésico local\ndetrás de la arteria, en "U"' }), T, CAMGOBEGI],
        [L({ tr: 'Aksiller arter', en: 'Axillary artery', es: 'Arteria axilar' }), Ak, KIRMIZI],
        [L({ tr: 'Posterior kord', en: 'Posterior cord', es: 'Fascículo posterior' }), Pkk, SARI],
      ], { olcek: 0.45, uzaklik: 0.04 }),
      etiketOlcek: 0.45,
      kamera: yakin,
    },
  ];

  const olcum = {
    kaymaCm: Math.max(0, kayma) * 100,
    derinlikCm, aciDer, arterDerinlikCm, hedefDerinlikCm, plevraDerinlikCm, girisProbKenariCm,
    metin: L({
      tr: `aksiller arter derinliği ≈ ${fmt(arterDerinlikCm)} cm, hedef (arterin arkası) ≈ ${fmt(hedefDerinlikCm)} cm, giriş–hedef ≈ ${fmt(derinlikCm)} cm, iğne–deri açısı ≈ ${Math.round(aciDer)}°`,
      en: `axillary artery depth ≈ ${fmt(arterDerinlikCm)} cm, target (behind the artery) ≈ ${fmt(hedefDerinlikCm)} cm, entry-to-target ≈ ${fmt(derinlikCm)} cm, needle–skin angle ≈ ${Math.round(aciDer)}°`,
      es: `profundidad de la arteria axilar ≈ ${fmt(arterDerinlikCm)} cm, objetivo (detrás de la arteria) ≈ ${fmt(hedefDerinlikCm)} cm, entrada–objetivo ≈ ${fmt(derinlikCm)} cm, ángulo aguja–piel ≈ ${Math.round(aciDer)}°`,
    }),
    kesitBulundu: { arter: !!kesit(ART, 0.004), ven: !!Vk, posteriorKord: !!Pkk, ulnar: !!Uk, pektoralisMajor: !!Pmj, pektoralisMinor: !!Pmi, plevra: !!Pl },
  };
  return { grup, objects, steps, etiketleriKur: etiketKurucu(steps), olcum, P, noktalar: { S, E, T, A0, Ak, Vk, Pkk, Mk, Uk, Pmj, Pmi, Pl, Kb, kor } };
}
