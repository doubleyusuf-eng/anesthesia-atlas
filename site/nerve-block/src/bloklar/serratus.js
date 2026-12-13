// Serratus anterior plan bloğu (orta aksiller çizgi, 5. kaburga; derin yaklaşım: serratus ile kaburga arası)
import * as THREE from 'three';
import { Arac, fmt, RENK, etiketKurucu, etiketler, kamera } from '../blok.js';
import { L } from '../dil.js';

export default {
  id: 'serratus',
  ad: L({ tr: 'Serratus anterior plan bloğu', en: 'Serratus anterior plane block', es: 'Bloqueo del plano del serrato anterior' }),
  kisa: L({ tr: 'Serratus', en: 'Serratus', es: 'Serrato' }),
  grup: L({ tr: 'Gövde', en: 'Trunk', es: 'Tronco' }),
  bolge: 'gogus',
  yatis: 'sirtustu',
  kur,
};

const SA = 'Serratus_anterior_muscler';
const LD = 'Latissimus_dorsi_muscler';
const K5 = 'Fifth_ribr';
const ICK = ['External_intercostal_musclesr', 'Internal_intercostal_musclesr'];
const TDA = 'Thoracodorsal_arteryr';
const LTA = 'Lateral_thoracic_arteryr';
const SINIRLER = ['Intercostal_nervesr', 'Long_thoracic_nerver', 'Thoracodorsal_nerver'];

function kur(anat) {
  const a = new Arac(anat);
  const { SARI, KIRMIZI, BEYAZ, PEMBE, CAMGOBEGI, KAS, KEMIK, PROB, KESIT, ORGAN } = RENK;
  const TURUNCU = '#ffb03f';

  // 5. kaburganın en lateral noktası (orta aksiller çizgi) ve çevresi
  const k5 = a.verts(K5);
  const Lm = k5.reduce((m, v) => (v.x < m.x ? v : m));
  const disari0 = new THREE.Vector3(-1, 0, 0.2).normalize();
  const probKur = (H) => {
    const ry = a.dogrultu(K5, H, 0.02) || new THREE.Vector3(0, -0.6, 0.8);
    const P1 = a.probYerlestir(H, disari0, new THREE.Vector3(0, 1, 0), { bas: 0.12, enCokDer: 25 });
    // prob kaburgaya dik: uzun eksen ön-üst ↔ arka-alt; iğne ön-üst uçtan
    let uI = ry.clone().cross(P1.n).normalize();
    if (uI.y < 0) uI.negate();
    return a.probYerlestir(H, P1.n, uI, { bas: 0.12, enCokDer: 3 });
  };
  // Prob iki ucunun da deriye oturduğu (aksilla boşluğuna taşmayan) ilk aday: lateral uçtan öne doğru
  const deriVar = (Q, s) => {
    const p = Q.S.clone().addScaledVector(Q.u, s);
    const h = a.deriVur(p.clone().addScaledVector(Q.n, 0.05), Q.b);
    return !!h && h.p.distanceTo(p) < 0.012;
  };
  const adaylar = k5.filter((v) => v.x < Lm.x + 0.012 && v.z >= Lm.z - 0.005).sort((p, q) => p.z - q.z);
  let P = null, H0 = Lm;
  for (let i = 0; i < adaylar.length; i += Math.max(1, Math.floor(adaylar.length / 40))) {
    const Q = probKur(adaylar[i]);
    if (deriVar(Q, 0.024) && deriVar(Q, -0.024) && a.deriVur(Q.S.clone().addScaledVector(Q.n, 0.05), Q.b)) { P = Q; H0 = adaylar[i]; break; }
  }
  if (!P) P = probKur(Lm);
  const { S, n, b, u, mz } = P;
  const kesit = a.kesitci(P, { derinlik: 0.05, yariGenislik: 0.03 });

  const gen = { genislik: 0.012, tol: 0.006 };
  const dSa = a.derinlikler(P, SA, { genislik: 0.006 }) || a.derinlikler(P, SA, gen);
  const dLd = a.derinlikler(P, LD, gen);
  const dK5 = a.derinlikler(P, K5, { genislik: 0.008 });
  const derin = (d) => S.clone().addScaledVector(b, d);
  const Sa = dSa ? derin((dSa.ust + dSa.alt) / 2) : kesit(SA);
  const Ld = dLd ? derin((dLd.ust + dLd.alt) / 2) : kesit(LD, 0.004);
  const Kb = a.kesitIci(P, K5, dK5 ? derin(dK5.ust + 0.003) : kesit(K5));
  const Ic = a.kesitIci(P, ICK, kesit(ICK, 0.004, (v, d) => Math.abs(d.dot(u)) > 0.008));
  const Pl = kesit('Pleura', 0.004);
  const Tda = kesit(TDA, 0.008);

  // Hedef (derin SAP): serratus anteriorun derin yüzü ile 5. kaburga arası
  const saD = a.isinDerinlik(P, SA), k5D = a.isinDerinlik(P, K5); // prob ortasında kesin yüzeyler
  const tDerin = saD.length && k5D.length ? Math.min((saD[saD.length - 1] + k5D[0]) / 2, k5D[0] - 0.0005) : dK5 ? dK5.ust - 0.0015 : 0.015;
  // Yüzeyel SAP: serratusun yüzeyi (latissimus varsa onunla arası)
  const saUst = saD[0] ?? dSa?.ust;
  const tYuz = saUst !== undefined ? (dLd && dLd.alt < saUst ? (dLd.alt + saUst) / 2 : saUst - 0.001) : tDerin - 0.006;
  const T = derin(tDerin);
  const T2 = derin(tYuz);
  const ig = a.igneYolu(P, T, { aci: 45, enCok: 0.03 });
  const { E, derinlikCm, aciDer, girisProbKenariCm } = ig;
  const derinCm = tDerin * 100;
  const yuzCm = tYuz * 100;

  const hedef2 = new THREE.Mesh(new THREE.SphereGeometry(0.002, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffb03f, depthTest: false, transparent: true }));
  hedef2.position.copy(T2);
  hedef2.renderOrder = 18;

  // Yüzey işaretleri: 5. kaburganın lateral kısmı ve aksilla tepesi (orta aksiller çizginin başladığı yer)
  // 5. kaburganın H0'ın ~4 cm önündeki kısmı (kemik üzerinde etiket için)
  const k5On = k5.filter((v) => Math.abs(v.z - (H0.z + 0.04)) < 0.004);
  const k5Nokta = k5On.length ? k5On.reduce((m, v) => (v.x < m.x ? v : m)) : H0;

  // Derin plan: serratusun altı, kaburgalar ve interkostal kasların üstü
  const KABUK = [...anat.parts.keys()].filter((ad) => /_ribr$|External_intercostal/.test(ad));
  // İki yandaki dış interkostal yüzeylerden göğüs duvarının kesitteki eğimini bul.
  const aralik = 0.012;
  const [on] = a.isinDerinlik(P, ICK[0], aralik);
  const [arka] = a.isinDerinlik(P, ICK[0], -aralik);
  const boyunca = u.clone();
  if (on != null && arka != null) boyunca.addScaledVector(b, (on - arka) / (2 * aralik)).normalize();
  const dik = boyunca.clone().cross(mz).normalize();
  const { grup, objects } = a.nesneler(P, {
    E, T,
    kesitDerinlik: 0.045,
    la: {
      tohum: [T], eksenler: [boyunca, dik, mz], boyut: new THREE.Vector3(0.021, 0.0036, 0.023),
      kas: 2, plan: KABUK, engel: ICK,
    },
    isaretler: [[S, 0x35e07a]],
  });
  grup.add(hedef2);
  objects.hedef2 = hedef2;

  // ---- Kameralar: hastanın sağ yanından ----
  const genel = kamera(S.clone().add(new THREE.Vector3(0.02, 0.03, 0)), new THREE.Vector3(-1, 0.2, 0.45), 0.55);
  const orta = kamera(T.clone(), new THREE.Vector3(-1, 0.15, 0.55), 0.3);
  let yy = mz.clone();
  if (yy.z < 0) yy.negate();
  const yakin = kamera(T.clone().lerp(S, 0.35), yy.multiplyScalar(0.75).add(n.clone().multiplyScalar(0.6)), 0.22);

  const probUst = S.clone().addScaledVector(n, 0.1);
  const isaretNokta = S.clone().addScaledVector(u, 0.0215).addScaledVector(n, 0.011);
  const kesitNokta = S.clone().addScaledVector(b, 0.038).addScaledVector(u, -0.019);
  const odak = [SA, LD, ...ICK, ...SINIRLER, TDA, LTA, 'Thoracodorsal_veinr', 'Lateral_thoracic_veinr'];
  const katmanYakin = { deri: 0.25, kas: 0.5, sinir: 1, arter: 0.9, ven: 0.6, kemik: 0.7, organ: 0.1 };

  const steps = [
    {
      baslik: L({ tr: 'Pozisyon ve yüzey işaretleri', en: 'Positioning and surface landmarks', es: 'Posición y referencias de superficie' }),
      metin: L({
        tr: 'Hasta sırtüstü (kol abdüksiyonda) ya da yan yatar. Kaburgalar önden sayılır; prob orta aksiller çizgide 5. kaburga üzerine konacak. Kaynak modelde kol gövdeye yapışık olduğundan kol modelden çıkarılmıştır (yandaki boşluk aksilladır); prob bu nedenle aksillanın hemen altında, orta aksiller çizginin biraz önündedir.',
        en: 'Patient supine (arm abducted) or lateral decubitus. Count the ribs from the front; the probe will be placed over the 5th rib in the midaxillary line. In the source model the arm was fused to the trunk, so the arm has been removed from the model (the gap at the side is the axilla); the probe is therefore just below the axilla, slightly anterior to the midaxillary line.',
        es: 'Paciente en decúbito supino (brazo en abducción) o en decúbito lateral. Las costillas se cuentan desde delante; la sonda se colocará sobre la 5.ª costilla en la línea axilar media. En el modelo de origen el brazo estaba unido al tronco, por lo que se ha retirado del modelo (el hueco lateral es la axila); por ello la sonda está justo por debajo de la axila, algo anterior a la línea axilar media.',
      }),
      katman: { deri: 1, kemik: 0.8 },
      vurgu: [K5],
      goster: ['isaretler'],
      etiket: etiketler(genel, [
        [L({ tr: '5. kaburga', en: '5th rib', es: '5.ª costilla' }), k5Nokta, KEMIK, 0.07, -0.05],
        [L({ tr: 'Prob yeri: orta aksiller çizgi,\n5. kaburga', en: 'Probe site: midaxillary line,\n5th rib', es: 'Sitio de la sonda: línea axilar\nmedia, 5.ª costilla' }), S, PROB, -0.02, 0.08],
      ]),
      kamera: genel,
    },
    {
      baslik: L({ tr: 'Göğüs yan duvarının katmanları', en: 'Layers of the lateral chest wall', es: 'Capas de la pared torácica lateral' }),
      metin: L({
        tr: 'Serratus anterior üst 8–9 kaburgadan başlayıp skapulanın medial kenarına uzanır; arkada üzerini latissimus dorsi örter. İnterkostal sinirlerin (yaklaşık T2–T9) lateral kutanöz dalları orta aksiller çizgide interkostal kasları delip serratusun derininden yüzeyine geçer. Uzun torasik sinir ve lateral torasik arter serratusun yüzeyinde iner; torakodorsal sinir ve arter latissimus ile serratus arasındadır. İnterkostobrakiyal sinir modelde ayrı çizilmemiştir.',
        en: 'Serratus anterior arises from the upper 8–9 ribs and extends to the medial border of the scapula; posteriorly it is covered by latissimus dorsi. The lateral cutaneous branches of the intercostal nerves (approximately T2–T9) pierce the intercostal muscles at the midaxillary line and pass from deep to superficial through serratus. The long thoracic nerve and lateral thoracic artery descend on the surface of serratus; the thoracodorsal nerve and artery lie between latissimus and serratus. The intercostobrachial nerve is not drawn separately in the model.',
        es: 'El serrato anterior se origina en las 8–9 costillas superiores y se extiende hasta el borde medial de la escápula; por detrás lo cubre el dorsal ancho. Las ramas cutáneas laterales de los nervios intercostales (aproximadamente T2–T9) perforan los músculos intercostales en la línea axilar media y pasan de la profundidad a la superficie del serrato. El nervio torácico largo y la arteria torácica lateral descienden sobre la superficie del serrato; el nervio y la arteria toracodorsales están entre el dorsal ancho y el serrato. El nervio intercostobraquial no está dibujado por separado en el modelo.',
      }),
      katman: { deri: 0.3, kas: 0.7, sinir: 1, arter: 1, ven: 0.5, kemik: 0.9, organ: 0.1 },
      vurgu: SINIRLER,
      odak,
      goster: [],
      etiket: etiketler(orta, [
        [L({ tr: 'Serratus anterior', en: 'Serratus anterior', es: 'Serrato anterior' }), a.merkez(SA, (v) => v.distanceTo(T) < 0.04), KAS],
        [L({ tr: 'Latissimus dorsi', en: 'Latissimus dorsi', es: 'Dorsal ancho' }), a.merkez(LD, (v) => v.distanceTo(T) < 0.07), KAS],
        [L({ tr: '5. kaburga', en: '5th rib', es: '5.ª costilla' }), H0, KEMIK],
        [L({ tr: 'Uzun torasik sinir', en: 'Long thoracic nerve', es: 'Nervio torácico largo' }), a.merkez('Long_thoracic_nerver', (v) => v.distanceTo(T) < 0.05), SARI],
        [L({ tr: 'Torakodorsal arter', en: 'Thoracodorsal artery', es: 'Arteria toracodorsal' }), a.merkez(TDA), KIRMIZI],
        [L({ tr: 'İnterkostal sinirler', en: 'Intercostal nerves', es: 'Nervios intercostales' }), a.merkez('Intercostal_nervesr', (v) => v.distanceTo(T) < 0.03), SARI],
      ], { olcek: 0.6, uzaklik: 0.05 }),
      etiketOlcek: 0.6,
      kamera: orta,
    },
    {
      baslik: L({ tr: 'Sono-anatomi', en: 'Sonoanatomy', es: 'Sonoanatomía' }),
      metin: L({
        tr: 'Orta aksiller çizgide yüzeyelden derine: deri altı doku, (daha arkada) latissimus dorsi, serratus anterior, ardından kaburgalar (parlak çizgi ve akustik gölge) ile aralarındaki interkostal kaslar; en derinde plevra parlak, solunumla kayan bir hattır. Torakodorsal arter latissimus–serratus planının Doppler işaretidir.',
        en: 'At the midaxillary line, from superficial to deep: subcutaneous tissue, (more posteriorly) latissimus dorsi, serratus anterior, then the ribs (bright line with acoustic shadow) with the intercostal muscles between them; deepest, the pleura is a bright line sliding with respiration. The thoracodorsal artery is the Doppler landmark of the latissimus–serratus plane.',
        es: 'En la línea axilar media, de superficial a profundo: tejido subcutáneo, (más posterior) dorsal ancho, serrato anterior y, a continuación, las costillas (línea brillante con sombra acústica) con los músculos intercostales entre ellas; en lo más profundo, la pleura es una línea brillante que se desliza con la respiración. La arteria toracodorsal es la referencia Doppler del plano dorsal ancho–serrato.',
      }),
      katman: katmanYakin,
      vurgu: [SA],
      odak,
      goster: ['kesit'],
      etiket: etiketler(yakin, [
        [L({ tr: 'Serratus anterior', en: 'Serratus anterior', es: 'Serrato anterior' }), Sa, KAS],
        [L({ tr: '5. kaburga', en: '5th rib', es: '5.ª costilla' }), Kb, KEMIK],
        [L({ tr: 'İnterkostal kaslar', en: 'Intercostal muscles', es: 'Músculos intercostales' }), Ic, KAS],
        [L({ tr: 'Plevra', en: 'Pleura', es: 'Pleura' }), Pl, ORGAN],
        ...(Ld ? [[L({ tr: 'Latissimus dorsi', en: 'Latissimus dorsi', es: 'Dorsal ancho' }), Ld, KAS]] : []),
      ], { olcek: 0.45, uzaklik: 0.035 }),
      etiketOlcek: 0.45,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Prob yerleşimi', en: 'Probe placement', es: 'Colocación de la sonda' }),
      metin: L({
        tr: 'Lineer prob orta aksiller çizgide, 5. kaburganın üzerinde, kaburgaya dik (ön-üst ↔ arka-alt doğrultusunda) konur; prob işareti iğnenin gireceği ön-üst uca bakar. Serratus anterior, kaburga ve plevra aynı görüntüde olmalıdır.',
        en: 'Place the linear probe at the midaxillary line over the 5th rib, perpendicular to the rib (oriented anterosuperior ↔ posteroinferior); the probe marker faces the anterosuperior end, where the needle will enter. Serratus anterior, the rib and the pleura should be in the same image.',
        es: 'La sonda lineal se coloca en la línea axilar media, sobre la 5.ª costilla, perpendicular a la costilla (en dirección anterosuperior ↔ posteroinferior); la marca de la sonda mira hacia el extremo anterosuperior, por donde entrará la aguja. El serrato anterior, la costilla y la pleura deben verse en la misma imagen.',
      }),
      katman: katmanYakin,
      vurgu: [],
      odak,
      goster: ['prob', 'kesit'],
      etiket: etiketler(yakin, [
        [L({ tr: 'Lineer prob', en: 'Linear probe', es: 'Sonda lineal' }), probUst, BEYAZ],
        [L({ tr: 'Prob işareti → ön-üst', en: 'Probe marker → anterosuperior', es: 'Marca de la sonda → anterosuperior' }), isaretNokta, PROB],
        [L({ tr: 'USG kesit düzlemi', en: 'US scan plane', es: 'Plano de corte ecográfico' }), kesitNokta, KESIT],
        [L({ tr: 'Serratus anterior', en: 'Serratus anterior', es: 'Serrato anterior' }), Sa, KAS],
      ], { olcek: 0.45, uzaklik: 0.035 }),
      etiketOlcek: 0.45,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'İğne giriş noktası ve yolu', en: 'Needle entry point and trajectory', es: 'Punto de entrada y trayectoria de la aguja' }),
      metin: L({
        tr: `In-plane, ön-üstten arka-alta. Derin yaklaşımda iğne serratus anterioru geçip 5. kaburganın yüzeyine değene dek ilerletilir; ilaç serratus ile kaburga arasına verilir. Kaburga, iğnenin plevraya ilerlemesine karşı dayanak olur. Yüzeyel yaklaşımda hedef serratusun yüzeyi (latissimus ile arası) olur. Bu modelde giriş–hedef ≈ ${fmt(derinlikCm)} cm, deriyle açı ≈ ${Math.round(aciDer)}°; derin plan ≈ ${fmt(derinCm)} cm, yüzeyel plan ≈ ${fmt(yuzCm)} cm derinde.`,
        en: `In-plane, anterosuperior to posteroinferior. In the deep approach the needle passes through serratus anterior and is advanced until it contacts the surface of the 5th rib; the LA is injected between serratus and the rib. The rib acts as a backstop against advancing the needle into the pleura. In the superficial approach the target is the surface of serratus (between it and latissimus). In this model, entry-to-target ≈ ${fmt(derinlikCm)} cm, angle to skin ≈ ${Math.round(aciDer)}°; deep plane ≈ ${fmt(derinCm)} cm, superficial plane ≈ ${fmt(yuzCm)} cm deep.`,
        es: `En plano, de anterosuperior a posteroinferior. En el abordaje profundo la aguja atraviesa el serrato anterior y se avanza hasta contactar con la superficie de la 5.ª costilla; el AL se inyecta entre el serrato y la costilla. La costilla sirve de tope frente al avance de la aguja hacia la pleura. En el abordaje superficial el objetivo es la superficie del serrato (entre este y el dorsal ancho). En este modelo, entrada–objetivo ≈ ${fmt(derinlikCm)} cm, ángulo con la piel ≈ ${Math.round(aciDer)}°; plano profundo a ≈ ${fmt(derinCm)} cm y plano superficial a ≈ ${fmt(yuzCm)} cm de profundidad.`,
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
        [L({ tr: 'Derin: serratus–kaburga arası', en: 'Deep: serratus–rib', es: 'Profundo: serrato–costilla' }), T, CAMGOBEGI],
        [L({ tr: 'Yüzeyel: serratusun yüzeyi', en: 'Superficial: surface of serratus', es: 'Superficial: superficie del serrato' }), T2, TURUNCU],
      ], { olcek: 0.45, uzaklik: 0.035 }),
      etiketOlcek: 0.45,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Lokal anestezik yayılımı', en: 'Local anesthetic spread', es: 'Distribución del anestésico local' }),
      metin: L({
        tr: 'İlaç serratus anteriorun derininde (ya da yüzeyinde) kraniyal-kaudal yönde yayılır ve interkostal sinirlerin lateral kutanöz dallarını (yaklaşık T2–T9, değişken) etkiler: göğüs yan duvarı için analjezi (kaburga kırıkları, meme cerrahisi, torakoskopi). Ön dallar (sternum çevresi) ve viseral ağrı genellikle karşılanmaz. Hacimli bir plan bloğu olduğundan toplam lokal anestezik dozu hesaplanmalıdır.',
        en: 'The LA spreads cranio-caudally deep to (or on the surface of) serratus anterior and affects the lateral cutaneous branches of the intercostal nerves (approximately T2–T9, variable): analgesia for the lateral chest wall (rib fractures, breast surgery, thoracoscopy). The anterior cutaneous branches (parasternal area) and visceral pain are usually not covered. As it is a high-volume plane block, the total local anesthetic dose must be calculated.',
        es: 'El AL se distribuye en sentido craneocaudal por debajo (o por encima) del serrato anterior y afecta a las ramas cutáneas laterales de los nervios intercostales (aproximadamente T2–T9, variable): analgesia de la pared torácica lateral (fracturas costales, cirugía de mama, toracoscopia). Las ramas cutáneas anteriores (región paraesternal) y el dolor visceral no suelen quedar cubiertos. Al ser un bloqueo de plano de gran volumen, debe calcularse la dosis total de anestésico local.',
      }),
      katman: katmanYakin,
      vurgu: [SA],
      odak,
      goster: ['prob', 'kesit', 'igne', 'hedef', 'la'],
      probSaydam: true,
      etiket: etiketler(yakin, [
        [L({ tr: 'Lokal anestezik\nserratus ile kaburga arasında', en: 'Local anesthetic\nbetween serratus and rib', es: 'Anestésico local\nentre serrato y costilla' }), T, CAMGOBEGI],
        [L({ tr: 'Serratus anterior', en: 'Serratus anterior', es: 'Serrato anterior' }), Sa, KAS],
        [L({ tr: '5. kaburga', en: '5th rib', es: '5.ª costilla' }), Kb, KEMIK],
      ], { olcek: 0.45, uzaklik: 0.035 }),
      etiketOlcek: 0.45,
      kamera: yakin,
    },
  ];

  const olcum = {
    derinlikCm, aciDer, derinCm, yuzCm, girisProbKenariCm,
    katmanlarCm: [dLd, dSa, dK5].map((d) => d && [+(d.ust * 100).toFixed(1), +(d.alt * 100).toFixed(1)]),
    metin: L({
      tr: `serratus–kaburga (derin) planı ≈ ${fmt(derinCm)} cm, serratus yüzeyi ≈ ${fmt(yuzCm)} cm, giriş–hedef ≈ ${fmt(derinlikCm)} cm, iğne–deri açısı ≈ ${Math.round(aciDer)}°`,
      en: `serratus–rib (deep) plane ≈ ${fmt(derinCm)} cm, serratus surface ≈ ${fmt(yuzCm)} cm, entry-to-target ≈ ${fmt(derinlikCm)} cm, needle–skin angle ≈ ${Math.round(aciDer)}°`,
      es: `plano serrato–costilla (profundo) ≈ ${fmt(derinCm)} cm, superficie del serrato ≈ ${fmt(yuzCm)} cm, entrada–objetivo ≈ ${fmt(derinlikCm)} cm, ángulo aguja–piel ≈ ${Math.round(aciDer)}°`,
    }),
    kesitBulundu: { serratus: !!dSa, kaburga: !!dK5, interkostal: !!Ic, plevra: !!Pl },
  };
  const usgYapilar = new Map([[Sa, SA], [Kb, K5], [Ic, ICK], [Pl, 'Pleura'], [Tda, TDA]]);
  return { grup, objects, usgYapilar, steps, etiketleriKur: etiketKurucu(steps), olcum, P, noktalar: { S, E, T, T2, H0, Lm, Sa, Ld, Kb, Ic, Pl, Tda, k5Nokta } };
}
