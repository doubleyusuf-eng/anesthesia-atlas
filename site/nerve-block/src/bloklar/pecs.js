// PECS II bloğu (ön aksiller çizgiye yakın, 3.–4. kaburga: pektoralis majör–minör arası + pektoralis minör–serratus arası)
import * as THREE from 'three';
import { Arac, fmt, RENK, etiketKurucu, etiketler, kamera, centroid } from '../blok.js';
import { L } from '../dil.js';

export default {
  id: 'pecs',
  ad: L({ tr: 'PECS II bloğu', en: 'PECS II block', es: 'Bloqueo PECS II' }),
  kisa: L({ tr: 'PECS II', en: 'PECS II', es: 'PECS II' }),
  grup: L({ tr: 'Gövde', en: 'Trunk', es: 'Tronco' }),
  bolge: 'gogus',
  yatis: 'sirtustu',
  kur,
};

const PMJ = ['Clavicular_head_of_pectoralis_major_muscler', 'Sternocostal_head_of_pectoralis_major_muscler', '(Abdominal_part_of_pectoralis_major_muscle)r'];
const PMI = 'Pectoralis_minor_muscler';
const SA = 'Serratus_anterior_muscler';
const K3 = 'Third_ribr';
const K4 = 'Fourth_ribr';
const LPN = 'Lateral_pectoral_nerver';
const MPN = 'Medial_pectoral_nerver';
const PDAL = 'Pectoral_branches_of_thoraco-acromial_arteryr';
const SINIRLER = [LPN, MPN, 'Long_thoracic_nerver', 'Thoracodorsal_nerver', 'Intercostal_nervesr'];

/** İkinci hedef küresi ve pektoraller arasındaki LA cebi */
function ikinciHedef(a, P, T2, boyut) {
  const hedef2 = new THREE.Mesh(new THREE.SphereGeometry(0.0022, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffb03f, depthTest: false, transparent: true }));
  hedef2.position.copy(T2);
  hedef2.renderOrder = 18;
  const la2 = a.laCebi(P, { tohum: [T2], boyut, kas: 9, plan: [PMI], renk: 0xffd27f });
  return { hedef2, la2 };
}

function kur(anat, isaretler) {
  const a = new Arac(anat);
  const { SARI, KIRMIZI, BEYAZ, PEMBE, CAMGOBEGI, KAS, KEMIK, PROB, KESIT, ORGAN } = RENK;
  const TURUNCU = '#ffb03f';

  // Pektoralis minörün serratus anteriorun üzerine bindiği yer, 3.–4. kaburga üzerinde (ön aksiller çizgiye yakın)
  const pmi = a.verts(PMI);
  const kab = [...a.verts(K3), ...a.verts(K4)];
  const yakinMi = (v, dizi, r, adim) => { for (let i = 0; i < dizi.length; i += adim) if (dizi[i].distanceToSquared(v) < r * r) return true; return false; };
  const ortak = a.verts(SA).filter((v, i) => i % 2 === 0 && yakinMi(v, pmi, 0.012, 2) && yakinMi(v, kab, 0.015, 3));
  const H0 = centroid(ortak) || a.merkez(PMI);
  let R4 = kab[0];
  for (const k of kab) if (k.distanceToSquared(H0) < R4.distanceToSquared(H0)) R4 = k;

  // Prob: ön-yan göğüs duvarında oblik; uzun eksen kraniyal-medial ↔ kaudal-lateral (aksillaya doğru), iğne kraniyal-medial uçtan
  const uIpucu = new THREE.Vector3(0.4, 1, 0).normalize();
  const P1 = a.probYerlestir(H0, new THREE.Vector3(-0.45, 0.1, 1), uIpucu, { bas: 0.12, enCokDer: 25 });
  const P = a.probYerlestir(H0, P1.n, uIpucu, { bas: 0.12, enCokDer: 3 });
  // Merkez kesit serratusun iki dişi arasından geçiyor. Komşu kesitte minör, serratus ve
  // 4. kaburganın aynı ışında üst üste geldiği yeri bul; iki hedef de ekranda kalsın.
  let yan = 0;
  const komsu = { ...P, S: P.S.clone().addScaledVector(P.mz, 0.008) };
  for (let i = 16; i >= 10; i--) {
    const kayma = -i * 0.001;
    const [, alt] = a.isinDerinlik(komsu, PMI, kayma);
    const [ust] = a.isinDerinlik(komsu, SA, kayma);
    const [kabUst] = a.isinDerinlik(komsu, K4, kayma);
    if (!(alt < ust && ust < kabUst)) continue;
    const deri = a.deriVur(komsu.S.clone().addScaledVector(P.u, kayma / 2).addScaledVector(P.n, 0.05), P.b);
    if (!deri) continue;
    P.S = deri.p;
    yan = kayma / 2;
    break;
  }
  const { S, n, b, u } = P;
  const kesit = a.kesitci(P, { derinlik: 0.07, yariGenislik: 0.03 });

  // Geniş bir banttaki uç değerler farklı ışınlara ait olabilir.
  const katman = (ad) => {
    const [ust, alt] = a.isinDerinlik(P, ad, yan);
    return alt != null ? { ust, alt } : a.derinlikler(P, ad, { genislik: 0.006 });
  };
  const dPmj = katman(PMJ[1]) || katman(PMJ[0]);
  const dPmi = katman(PMI);
  const dSa = katman(SA) || a.derinlikler(P, SA, { genislik: 0.012, tol: 0.007 });
  const dK4 = katman(K4) || katman(K3);
  const derin = (d) => S.clone().addScaledVector(u, yan).addScaledVector(b, d);
  const Pmj = dPmj ? derin((dPmj.ust + dPmj.alt) / 2) : kesit(PMJ);
  const Pmi = dPmi ? derin((dPmi.ust + dPmi.alt) / 2) : kesit(PMI);
  const Sa = dSa ? derin((dSa.ust + dSa.alt) / 2) : kesit(SA);
  const Kb = dK4 ? derin((dK4.ust + dK4.alt) / 2) : kesit([K3, K4], 0.004);
  const Pl = kesit('Pleura', 0.004);
  const Pdal = kesit(PDAL, 0.006);
  const Lpn = kesit(LPN, 0.006);

  // Hedefler: 1) derin — pektoralis minör ile serratus anterior arası (4. kaburga üzerinde)
  //           2) yüzeyel — pektoralis majör ile pektoralis minör arası (PECS I planı)
  const tDerin = dPmi && dSa ? (dPmi.alt + dSa.ust) / 2 : dPmi ? dPmi.alt + 0.002 : dK4 ? dK4.ust - 0.006 : 0.025;
  const T = derin(tDerin);
  const ig = a.igneYolu(P, T, { aci: 45, enCok: 0.03 });
  const { E, derinlikCm, aciDer, girisProbKenariCm } = ig;
  // Geri çekilirken iğne hattının majörden çıktığı ve minöre girdiği noktaların arası.
  const yon = T.clone().sub(E).normalize();
  const yol = { S: E, u, b: yon, n: yon.clone().negate() };
  const [, majorAlt] = a.isinDerinlik(yol, PMJ[1]);
  const [minorUst] = a.isinDerinlik(yol, PMI);
  const T2 = majorAlt < minorUst
    ? E.clone().addScaledVector(yon, (majorAlt + minorUst) / 2)
    : derin(dPmj && dPmi ? (dPmj.alt + dPmi.ust) / 2 : tDerin - 0.01);
  const derinCm = tDerin * 100;
  const yuzCm = T2.clone().sub(S).dot(b) * 100;

  // Yüzey işaretleri: klavikula lateral üçte biri ve korakoid (taramanın başladığı infraklaviküler bölge)
  const klav = a.verts('Clavicler');
  const klavMinX = Math.min(...klav.map((v) => v.x)), klavMaxX = Math.max(...klav.map((v) => v.x));
  const klavLat = a.merkez('Clavicler', (v) => Math.abs(v.x - (klavMinX + (klavMaxX - klavMinX) / 3)) < 0.008);
  const klavDeri = klavLat && a.deriVur(klavLat.clone().add(new THREE.Vector3(0, 0.03, 0.12)), new THREE.Vector3(0, -0.25, -1).normalize())?.p;
  const kor = isaretler?.korakoid ? new THREE.Vector3(...isaretler.korakoid) : null;
  const korDeri = kor && a.deriVur(kor.clone().add(new THREE.Vector3(0, 0.02, 0.12)), new THREE.Vector3(0, -0.15, -1).normalize())?.p;

  const { grup, objects } = a.nesneler(P, {
    E, T,
    kesitDerinlik: 0.05,
    la: { tohum: [T], boyut: new THREE.Vector3(0.019, 0.0032, 0.021), kas: 9, plan: [PMI, SA] },
    isaretler: [[klavDeri, 0xffe14d], [korDeri, 0xffe14d], [S, 0x35e07a]],
  });
  const { hedef2, la2 } = ikinciHedef(a, P, T2, new THREE.Vector3(0.013, 0.0023, 0.019));
  grup.add(hedef2, la2);
  objects.hedef2 = hedef2;
  objects.la2 = la2;

  // ---- Kameralar: hastanın sağ ön-yanından ----
  const genel = kamera(S.clone().add(new THREE.Vector3(0.04, 0.02, 0)), new THREE.Vector3(-0.45, 0.3, 1), 0.55);
  const orta = kamera(T.clone(), new THREE.Vector3(-0.5, 0.3, 0.85), 0.3);
  // yakın: kesit düzlemine olabildiğince karşıdan (düzlem normali + biraz deri normali)
  const yakin = kamera(T.clone().lerp(S, 0.35), P.mz.clone().multiplyScalar(0.75).add(n.clone().multiplyScalar(0.6)), 0.24);

  const probUst = S.clone().addScaledVector(n, 0.1);
  const isaretNokta = S.clone().addScaledVector(u, 0.0215).addScaledVector(n, 0.011);
  const kesitNokta = S.clone().addScaledVector(b, 0.04).addScaledVector(u, -0.019);
  const odak = [...PMJ, PMI, SA, ...SINIRLER, PDAL, 'Thoraco-acromial_arteryr', 'Lateral_thoracic_arteryr', 'Thoracodorsal_arteryr'];
  const katmanYakin = { deri: 0.25, kas: 0.45, sinir: 1, arter: 0.9, ven: 0.5, kemik: 0.6, organ: 0.1 };

  const steps = [
    {
      baslik: L({ tr: 'Pozisyon ve yüzey işaretleri', en: 'Positioning and surface landmarks', es: 'Posición y referencias de superficie' }),
      metin: L({
        tr: 'Hasta sırtüstü, kol 90° abdüksiyonda. Prob önce klavikulanın lateral üçte birinin altına konur; pektoralis majör, minör ve torakoakromiyal arterin pektoral dalı bulunur. Sonra kaburgalar sayılarak ön aksiller çizgiye doğru, 3.–4. kaburga seviyesine kaydırılır. Kaynak modelde kol gövdeye yapışık olduğundan kol modelden çıkarılmıştır.',
        en: 'Patient supine, arm abducted 90°. The probe is first placed below the lateral third of the clavicle; identify pectoralis major, minor and the pectoral branch of the thoracoacromial artery. Then, counting ribs, slide it toward the anterior axillary line to the level of the 3rd–4th ribs. In the source model the arm was fused to the trunk, so the arm has been removed from the model.',
        es: 'Paciente en decúbito supino, brazo en abducción de 90°. La sonda se coloca primero por debajo del tercio lateral de la clavícula; se identifican el pectoral mayor, el menor y la rama pectoral de la arteria toracoacromial. Después, contando las costillas, se desliza hacia la línea axilar anterior hasta el nivel de la 3.ª–4.ª costilla. En el modelo de origen el brazo estaba unido al tronco, por lo que se ha retirado del modelo.',
      }),
      katman: { deri: 1, kemik: 0.8 },
      vurgu: [K3, K4, 'Clavicler'],
      goster: ['isaretler'],
      etiket: etiketler(genel, [
        [L({ tr: 'Klavikula lateral üçte biri:\nbaşlangıç noktası', en: 'Lateral third of clavicle:\nstarting point', es: 'Tercio lateral de la clavícula:\npunto de inicio' }), klavDeri, SARI, 0.02, 0.08],
        [L({ tr: 'Korakoid', en: 'Coracoid', es: 'Coracoides' }), korDeri, SARI, -0.09, 0.02],
        [L({ tr: 'Prob yeri: 3.–4. kaburga,\nön aksiller çizgiye yakın', en: 'Probe site: 3rd–4th rib,\nnear anterior axillary line', es: 'Lugar de la sonda: 3.ª–4.ª costilla,\ncerca de la línea axilar anterior' }), S, PROB, 0.08, -0.06],
      ]),
      kamera: genel,
    },
    {
      baslik: L({ tr: 'Göğüs duvarının kas planları', en: 'Muscle planes of the chest wall', es: 'Planos musculares de la pared torácica' }),
      metin: L({
        tr: 'Ön-yan göğüs duvarında yüzeyelden derine pektoralis majör, pektoralis minör ve serratus anterior bulunur. Lateral ve medial pektoral sinirler iki pektoral kas arasındaki planda ilerler (PECS I\'in hedefi). İnterkostal sinirlerin lateral kutanöz dalları, uzun torasik ve torakodorsal sinirler serratus anteriorun yüzeyindeki plana ulaşır (PECS II\'nin derin enjeksiyonu). İnterkostobrakiyal sinir bu modelde ayrı çizilmemiştir.',
        en: 'On the anterolateral chest wall, from superficial to deep, lie pectoralis major, pectoralis minor and serratus anterior. The lateral and medial pectoral nerves run in the plane between the two pectoral muscles (the target of PECS I). The lateral cutaneous branches of the intercostal nerves and the long thoracic and thoracodorsal nerves reach the plane on the surface of serratus anterior (the deep injection of PECS II). The intercostobrachial nerve is not drawn separately in this model.',
        es: 'En la pared torácica anterolateral se encuentran, de superficial a profundo, el pectoral mayor, el pectoral menor y el serrato anterior. Los nervios pectorales lateral y medial discurren en el plano entre los dos músculos pectorales (objetivo del PECS I). Las ramas cutáneas laterales de los nervios intercostales y los nervios torácico largo y toracodorsal alcanzan el plano sobre la superficie del serrato anterior (inyección profunda del PECS II). El nervio intercostobraquial no está dibujado por separado en este modelo.',
      }),
      katman: { deri: 0.3, kas: 0.7, sinir: 1, arter: 1, ven: 0.4, kemik: 0.8, organ: 0.1 },
      vurgu: [LPN, MPN],
      odak,
      goster: [],
      etiket: etiketler(orta, [
        [L({ tr: 'Pektoralis majör', en: 'Pectoralis major', es: 'Pectoral mayor' }), a.merkez(PMJ[1], (v) => v.distanceTo(T) < 0.04), KAS],
        [L({ tr: 'Pektoralis minör', en: 'Pectoralis minor', es: 'Pectoral menor' }), a.merkez(PMI), KAS],
        [L({ tr: 'Serratus anterior', en: 'Serratus anterior', es: 'Serrato anterior' }), a.merkez(SA, (v) => v.distanceTo(T) < 0.05 && v.x < T.x), KAS],
        [L({ tr: 'Lateral pektoral sinir', en: 'Lateral pectoral nerve', es: 'Nervio pectoral lateral' }), a.merkez(LPN, (v) => v.distanceTo(T) < 0.05), SARI],
        [L({ tr: 'Torakoakromiyal arter\npektoral dalı', en: 'Thoracoacromial artery,\npectoral branch', es: 'Arteria toracoacromial,\nrama pectoral' }), a.merkez(PDAL), KIRMIZI],
        [L({ tr: 'Uzun torasik sinir', en: 'Long thoracic nerve', es: 'Nervio torácico largo' }), a.merkez('Long_thoracic_nerver', (v) => v.distanceTo(T) < 0.06), SARI],
      ], { olcek: 0.6, uzaklik: 0.05 }),
      etiketOlcek: 0.6,
      kamera: orta,
    },
    {
      baslik: L({ tr: 'Sono-anatomi', en: 'Sonoanatomy', es: 'Sonoanatomía' }),
      metin: L({
        tr: 'Ön aksiller çizgiye yakın oblik kesitte en üstte pektoralis majör, altında pektoralis minör, onun altında serratus anterior ve 3.–4. kaburgalar (parlak çizgi ve akustik gölge) görülür; kaburgaların arasında derinde plevra parlak, solunumla kayan bir hattır. İki pektoral kas arasındaki planda torakoakromiyal arterin pektoral dalı renkli Doppler ile bulunur.',
        en: 'In an oblique view near the anterior axillary line, pectoralis major is uppermost, pectoralis minor below it, and below that serratus anterior and the 3rd–4th ribs (bright line with acoustic shadow); between the ribs, deep, the pleura is a bright line sliding with respiration. The pectoral branch of the thoracoacromial artery is found with color Doppler in the plane between the two pectoral muscles.',
        es: 'En un corte oblicuo cerca de la línea axilar anterior se ven, arriba, el pectoral mayor; debajo, el pectoral menor; y por debajo, el serrato anterior y las costillas 3.ª y 4.ª (línea brillante con sombra acústica); entre las costillas, en profundidad, la pleura es una línea brillante que se desliza con la respiración. La rama pectoral de la arteria toracoacromial se localiza con Doppler color en el plano entre los dos músculos pectorales.',
      }),
      katman: katmanYakin,
      vurgu: [PMI, SA],
      odak,
      goster: ['kesit'],
      etiket: etiketler(yakin, [
        [L({ tr: 'Pektoralis majör', en: 'Pectoralis major', es: 'Pectoral mayor' }), Pmj, KAS],
        [L({ tr: 'Pektoralis minör', en: 'Pectoralis minor', es: 'Pectoral menor' }), Pmi, KAS],
        [L({ tr: 'Serratus anterior', en: 'Serratus anterior', es: 'Serrato anterior' }), Sa, KAS],
        [L({ tr: 'Kaburga', en: 'Rib', es: 'Costilla' }), Kb, KEMIK],
        [L({ tr: 'Plevra', en: 'Pleura', es: 'Pleura' }), Pl, ORGAN],
        [L({ tr: 'Pektoral dal (arter)', en: 'Pectoral branch (artery)', es: 'Rama pectoral (arteria)' }), Pdal, KIRMIZI],
      ], { olcek: 0.45, uzaklik: 0.04 }),
      etiketOlcek: 0.45,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Prob yerleşimi', en: 'Probe placement', es: 'Colocación de la sonda' }),
      metin: L({
        tr: 'Lineer prob ön aksiller çizgiye yakın, 3.–4. kaburgalar üzerinde oblik konur: kaudal-lateral ucu aksillaya doğru bakar. Prob işareti iğnenin gireceği kraniyal-medial uca çevrilir. Üç kas katmanı, kaburgalar ve plevra aynı görüntüde olmalıdır.',
        en: 'Place the linear probe obliquely over the 3rd–4th ribs near the anterior axillary line, with its caudal-lateral end pointing toward the axilla. The probe marker faces the cranial-medial end, where the needle will enter. The three muscle layers, the ribs and the pleura should be in the same image.',
        es: 'La sonda lineal se coloca en oblicuo sobre las costillas 3.ª y 4.ª, cerca de la línea axilar anterior, con su extremo caudal-lateral orientado hacia la axila. La marca de la sonda se dirige al extremo craneal-medial, por donde entrará la aguja. Las tres capas musculares, las costillas y la pleura deben verse en la misma imagen.',
      }),
      katman: katmanYakin,
      vurgu: [],
      odak,
      goster: ['prob', 'kesit'],
      etiket: etiketler(yakin, [
        [L({ tr: 'Lineer prob', en: 'Linear probe', es: 'Sonda lineal' }), probUst, BEYAZ],
        [L({ tr: 'Prob işareti → kraniyal-medial', en: 'Probe marker → cranial-medial', es: 'Marca de la sonda → craneal-medial' }), isaretNokta, PROB],
        [L({ tr: 'USG kesit düzlemi', en: 'US scan plane', es: 'Plano de corte ecográfico' }), kesitNokta, KESIT],
        [L({ tr: 'Pektoralis minör', en: 'Pectoralis minor', es: 'Pectoral menor' }), Pmi, KAS],
      ], { olcek: 0.45, uzaklik: 0.04 }),
      etiketOlcek: 0.45,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'İğne giriş noktası ve yolu', en: 'Needle entry point and trajectory', es: 'Punto de entrada y trayectoria de la aguja' }),
      metin: L({
        tr: `In-plane, kraniyal-medialden kaudal-laterale. İğne önce pektoralis minör ile serratus anterior arasındaki plana, 4. kaburganın üzerine ilerletilir (derin enjeksiyon). Sonra geri çekilerek pektoralis majör ile minör arasına ikinci enjeksiyon yapılır (yüzeyel enjeksiyon = PECS I planı). Kaburga, iğnenin plevraya ilerlemesine karşı dayanak olarak kullanılır. Bu modelde giriş–derin hedef ≈ ${fmt(derinlikCm)} cm, deriyle açı ≈ ${Math.round(aciDer)}°; derin plan ≈ ${fmt(derinCm)} cm, yüzeyel plan ≈ ${fmt(yuzCm)} cm derinde.`,
        en: `In-plane, cranial-medial to caudal-lateral. The needle is first advanced into the plane between pectoralis minor and serratus anterior, over the 4th rib (deep injection). It is then withdrawn and a second injection is made between pectoralis major and minor (superficial injection = PECS I plane). The rib serves as a backstop against advancing the needle into the pleura. In this model, entry–deep target ≈ ${fmt(derinlikCm)} cm, angle to skin ≈ ${Math.round(aciDer)}°; deep plane ≈ ${fmt(derinCm)} cm, superficial plane ≈ ${fmt(yuzCm)} cm deep.`,
        es: `En plano, de craneal-medial a caudal-lateral. La aguja se avanza primero hasta el plano entre el pectoral menor y el serrato anterior, sobre la 4.ª costilla (inyección profunda). Después se retira y se realiza una segunda inyección entre el pectoral mayor y el menor (inyección superficial = plano del PECS I). La costilla sirve de tope frente al avance de la aguja hacia la pleura. En este modelo, entrada–objetivo profunda ≈ ${fmt(derinlikCm)} cm, ángulo con la piel ≈ ${Math.round(aciDer)}°; plano profundo a ≈ ${fmt(derinCm)} cm y plano superficial a ≈ ${fmt(yuzCm)} cm de profundidad.`,
      }),
      katman: katmanYakin,
      vurgu: [],
      odak,
      goster: ['prob', 'kesit', 'igne', 'giris', 'hedef', 'hedef2'],
      probSaydam: true,
      etiket: etiketler(yakin, [
        [L({
          tr: `İğne giriş noktası\nprob kenarının ~${fmt(girisProbKenariCm)} cm ötesi`,
          en: `Needle entry point\n~${fmt(girisProbKenariCm)} cm beyond probe edge`,
          es: `Punto de entrada de la aguja\n~${fmt(girisProbKenariCm)} cm más allá del borde de la sonda`,
        }), E, PEMBE],
        [L({ tr: `≈ ${fmt(derinlikCm)} cm · ${Math.round(aciDer)}°`, en: `≈ ${fmt(derinlikCm)} cm · ${Math.round(aciDer)}°`, es: `≈ ${fmt(derinlikCm)} cm · ${Math.round(aciDer)}°` }), E.clone().lerp(T, 0.5), BEYAZ],
        [L({ tr: '1. derin: minör–serratus arası', en: '1. deep: minor–serratus', es: '1. profunda: menor–serrato' }), T, CAMGOBEGI],
        [L({ tr: '2. yüzeyel: majör–minör arası', en: '2. superficial: major–minor', es: '2. superficial: mayor–menor' }), T2, TURUNCU],
      ], { olcek: 0.45, uzaklik: 0.04 }),
      etiketOlcek: 0.45,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Lokal anestezik yayılımı', en: 'Local anesthetic spread', es: 'Distribución del anestésico local' }),
      metin: L({
        tr: 'Derin enjeksiyon serratus anteriorun yüzeyinde yayılarak interkostal sinirlerin lateral kutanöz dallarını (yaklaşık T2–T6, değişken), interkostobrakiyal, uzun torasik ve torakodorsal sinirleri etkiler; yüzeyel enjeksiyon pektoral sinirleri bloke eder. Meme cerrahisi ve göğüs ön-yan duvarı girişimlerinde analjezi sağlar; sternum çevresi (ön dallar) ve viseral ağrı karşılanmaz. İki enjeksiyonun toplamı hacimli olduğundan lokal anestezik dozu hesaplanmalıdır.',
        en: 'The deep injection spreads over the surface of serratus anterior and affects the lateral cutaneous branches of the intercostal nerves (approximately T2–T6, variable) and the intercostobrachial, long thoracic and thoracodorsal nerves; the superficial injection blocks the pectoral nerves. It provides analgesia for breast surgery and anterolateral chest wall procedures; the parasternal area (anterior branches) and visceral pain are not covered. As the two injections together are large in volume, the local anesthetic dose must be calculated.',
        es: 'La inyección profunda se distribuye sobre la superficie del serrato anterior y afecta a las ramas cutáneas laterales de los nervios intercostales (aproximadamente T2–T6, variable) y a los nervios intercostobraquial, torácico largo y toracodorsal; la inyección superficial bloquea los nervios pectorales. Proporciona analgesia en cirugía de mama y en procedimientos de la pared torácica anterolateral; no cubre la región paraesternal (ramas anteriores) ni el dolor visceral. Como el volumen total de ambas inyecciones es elevado, debe calcularse la dosis de anestésico local.',
      }),
      katman: katmanYakin,
      vurgu: [LPN, MPN],
      odak,
      goster: ['prob', 'kesit', 'igne', 'hedef', 'la', 'la2'],
      probSaydam: true,
      etiket: etiketler(yakin, [
        [L({ tr: 'Derin · minör–serratus', en: 'Deep · minor–serratus', es: 'Profunda · menor–serrato' }), T, CAMGOBEGI],
        [L({ tr: 'Yüzeyel · majör–minör', en: 'Superficial · major–minor', es: 'Superficial · mayor–menor' }), T2, TURUNCU],
        [L({ tr: 'Serratus anterior', en: 'Serratus anterior', es: 'Serrato anterior' }), Sa, KAS],
      ], { olcek: 0.45, uzaklik: 0.04 }),
      etiketOlcek: 0.45,
      kamera: yakin,
    },
  ];

  const olcum = {
    derinlikCm, aciDer, derinCm, yuzCm, girisProbKenariCm,
    katmanlarCm: [dPmj, dPmi, dSa, dK4].map((d) => d && [+(d.ust * 100).toFixed(1), +(d.alt * 100).toFixed(1)]),
    metin: L({
      tr: `yüzeyel plan (majör–minör) ≈ ${fmt(yuzCm)} cm, derin plan (minör–serratus) ≈ ${fmt(derinCm)} cm, giriş–derin hedef ≈ ${fmt(derinlikCm)} cm, iğne–deri açısı ≈ ${Math.round(aciDer)}°`,
      en: `superficial plane (major–minor) ≈ ${fmt(yuzCm)} cm, deep plane (minor–serratus) ≈ ${fmt(derinCm)} cm, entry–deep target ≈ ${fmt(derinlikCm)} cm, needle–skin angle ≈ ${Math.round(aciDer)}°`,
      es: `plano superficial (mayor–menor) ≈ ${fmt(yuzCm)} cm, plano profundo (menor–serrato) ≈ ${fmt(derinCm)} cm, entrada–objetivo profunda ≈ ${fmt(derinlikCm)} cm, ángulo aguja–piel ≈ ${Math.round(aciDer)}°`,
    }),
    kesitBulundu: { pektoralisMajor: !!dPmj, pektoralisMinor: !!dPmi, serratus: !!dSa, kaburga: !!Kb, plevra: !!Pl },
  };
  const usgYapilar = new Map([[Pmj, PMJ], [Pmi, PMI], [Sa, SA], [Kb, [K3, K4]], [Pl, 'Pleura'], [Pdal, PDAL], [Lpn, LPN]]);
  return { grup, objects, usgYapilar, steps, etiketleriKur: etiketKurucu(steps), olcum, P, noktalar: { S, E, T, T2, H0, R4, Pmj, Pmi, Sa, Kb, Pl, Pdal, Lpn } };
}
