// Aksiller brakiyal pleksus bloğu: aksiller kıvrımda arter çevresindeki terminal sinirler + ayrı muskulokutan enjeksiyon
import * as THREE from 'three';
import { Arac, fmt, RENK, etiketKurucu, etiketler, kamera, V } from '../blok.js';
import { L } from '../dil.js';

export default {
  id: 'aksiller',
  ad: L({ tr: 'Aksiller blok', en: 'Axillary block', es: 'Bloqueo axilar' }),
  kisa: L({ tr: 'Aksiller', en: 'Axillary', es: 'Axilar' }),
  grup: L({ tr: 'Üst ekstremite', en: 'Upper limb', es: 'Miembro superior' }),
  bolge: 'kol',
  yatis: 'kolAcik',
  katmanAdlari: { fasya: L({ tr: 'Brakiyal fasya', en: 'Brachial fascia', es: 'Fascia braquial' }) },
  kur,
};

const ART = 'Brachial_arteryr'; // kaynak modelde aksiller kıvrım seviyesindeki damarın adı (bkz. adlar/kol.js)
const MED = 'Median_nerver';
const ULN = 'Ulnar_nerver';
const RAD = 'Radial_nerver';
const MC = 'Musculocutaneous_nerver';
const BAZ = 'Basilic_veinr';
const BRV = 'Brachial_veinsr';
const BIC = ['Short_head_of_biceps_brachiir', 'Long_head_of_biceps_brachiir'];
const CB = 'Coracobrachialis_muscler';
const TRI = ['Long_head_of_triceps_brachiir', 'Medial_head_of_triceps_brachiir', 'Lateral_head_of_triceps_brachiir'];
const KON = ['Latissimus_dorsi_muscler', 'Teres_major_muscler'];
const SINIRLER = [MED, ULN, RAD, MC];

function kur(anat, isaretler) {
  const a = new Arac(anat);
  const { SARI, KIRMIZI, MAVI, BEYAZ, PEMBE, CAMGOBEGI, KAS, KEMIK, PROB, KESIT } = RENK;

  // Seviye: pektoralis majörün humerusa yapışmasının ~2,5 cm distali (aksiller kıvrım)
  const pek = V(isaretler.pektoralisYapisma);
  const epi = V(isaretler.medialEpikondil);
  const yL = pek.y - 0.025;
  const A = a.merkez(ART, (v) => Math.abs(v.y - yL) < 0.004);

  // Prob: kolun iç yüzünde, artere (humerusa) dik; ışın laterale (humerusa); iğne anterior (biseps) uçtan
  let P = a.probYerlestir(A, new THREE.Vector3(1, 0, 0.25), new THREE.Vector3(0, 0, 1), { bas: 0.1, enCokDer: 25 });
  const d = a.dogrultu(ART, A, 0.02);
  if (d) {
    if (d.y < 0) d.negate();
    const uh = P.n.clone().cross(d).normalize();
    if (uh.z < 0) uh.negate();
    P = a.eksenAyarla(P, uh);
  }
  const { S, n, b, u, mz } = P;
  const kesit = a.kesitci(P, { derinlik: 0.05, yariGenislik: 0.03 });
  const Ak = kesit(ART, 0.004, (v) => v.distanceTo(A) < 0.012) || A;
  const Me = kesit(MED, 0.004);
  const Ul = kesit(ULN, 0.004);
  const Ra = kesit(RAD, 0.004);
  const Mc = kesit(MC, 0.004);
  const Ba = kesit(BAZ, 0.004);
  const Bv = kesit(BRV, 0.004);
  const Bi = kesit(BIC, 0.004);
  const Cb = kesit(CB, 0.004);
  const Ko = kesit(KON, 0.004);
  const Hu = kesit('Humerusr', 0.004);
  const derin = (p) => (p ? p.clone().sub(S).dot(b) * 100 : null);
  const artCm = derin(Ak);
  const mcDerinCm = derin(Mc);
  const meUlFark = Me && Ul ? (derin(Me) + derin(Ul)) / 2 - artCm : null;

  // Hedef 1: arterin derin (6 saat) yüzü; hedef 2: muskulokutan sinir (aynı girişten yönlendirme)
  const T = Ak.clone().addScaledVector(b, 0.006);
  const T2 = Mc ? Mc.clone().addScaledVector(b, -0.002) : T.clone();
  const { E, derinlikCm, aciDer, girisProbKenariCm } = a.igneYolu(P, T, { aci: 35, enCok: 0.03 });
  const mcYolCm = T2.distanceTo(E) * 100;
  const mcAciDer = THREE.MathUtils.radToDeg(Math.asin(THREE.MathUtils.clamp(T2.clone().sub(E).normalize().dot(b), -1, 1)));

  const { grup, objects } = a.nesneler(P, {
    E, T,
    kesitDerinlik: 0.05,
    // perivasküler LA: arteri ve çevresindeki sinirleri saran birikim
    la: { merkez: Ak.clone().addScaledVector(b, 0.003), boyut: new THREE.Vector3(0.012, 0.011, 0.018) },
    isaretler: [[S, 0x35e07a]],
  });

  // ---- İkinci hedef: muskulokutan sinire yönlendirilen iğne, hedef ve LA (ana nesnelerle eşzamanlı canlanır) ----
  const dir2 = T2.clone().sub(E).normalize();
  const bas2 = E.clone().addScaledVector(dir2, -0.03);
  const L2 = T2.distanceTo(bas2);
  const igne2 = new THREE.Mesh(new THREE.CylinderGeometry(0.0007, 0.0007, L2, 10),
    new THREE.MeshStandardMaterial({ color: 0xc8ccd2, metalness: 0.6, roughness: 0.3, transparent: true, opacity: 0.55, depthWrite: false }));
  igne2.position.copy(bas2.clone().add(T2).multiplyScalar(0.5));
  igne2.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir2);
  objects.igne2 = igne2;
  const hedef2 = new THREE.Mesh(new THREE.SphereGeometry(0.0026, 16, 12), new THREE.MeshBasicMaterial({ color: 0x3ff0ff, depthTest: false, transparent: true }));
  hedef2.position.copy(T2);
  hedef2.renderOrder = 18;
  hedef2.onBeforeRender = () => hedef2.scale.copy(objects.hedef.scale);
  objects.hedef2 = hedef2;
  const la2 = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), new THREE.MeshStandardMaterial({
    color: 0x7fe3ff, transparent: true, opacity: 0.45, depthWrite: false, roughness: 0.2,
  }));
  la2.applyMatrix4(new THREE.Matrix4().makeBasis(u, b, mz));
  la2.position.copy(T2);
  la2.userData.tam = new THREE.Vector3(0.006, 0.005, 0.013);
  la2.scale.copy(la2.userData.tam);
  la2.renderOrder = 4;
  la2.onBeforeRender = () => {
    const k = objects.la.scale.x / objects.la.userData.tam.x;
    la2.scale.copy(la2.userData.tam).multiplyScalar(k);
  };
  objects.la2 = la2;
  grup.add(igne2, hedef2, la2);

  // ---- Kameralar: kolun iç (medial) yüzünden ----
  const kolOrta = S.clone().lerp(epi, 0.45);
  const genel = kamera(kolOrta, new THREE.Vector3(1, 0.12, 0.42), 0.6);
  const orta = kamera(Ak.clone().add(new THREE.Vector3(0, -0.02, 0)), new THREE.Vector3(1, 0.25, 0.5), 0.3);
  const yakin = kamera(Ak.clone().lerp(S, 0.25).addScaledVector(b, 0.008), new THREE.Vector3(0.55, 0.75, 0.37), 0.21);

  const probUst = S.clone().addScaledVector(n, 0.1);
  const isaretNokta = S.clone().addScaledVector(u, 0.0215).addScaledVector(n, 0.011);
  const kesitNokta = S.clone().addScaledVector(b, 0.045).addScaledVector(u, -0.017);
  const pekDeri = a.deriVur(pek.clone().add(new THREE.Vector3(0.1, 0, 0.03)), new THREE.Vector3(-1, 0, -0.3).normalize())?.p || pek;
  const epiDeri = a.deriVur(epi.clone().add(new THREE.Vector3(0.1, 0, 0)), new THREE.Vector3(-1, 0, 0))?.p || epi;
  const seviye = (name, dy) => a.merkez(name, (v) => Math.abs(v.y - (yL + dy)) < 0.004);
  const odak = [ART, BAZ, BRV, ...SINIRLER, ...BIC, CB, ...KON];
  const katmanYakin = { deri: 0.25, kas: 0.3, fasya: 0, arter: 1, ven: 0.9, sinir: 1, kemik: 0.8 };

  const steps = [
    {
      baslik: L({ tr: 'Pozisyon ve yüzey işaretleri', en: 'Positioning and surface landmarks', es: 'Posición y referencias de superficie' }),
      metin: L({
        tr: 'Hasta sırtüstü; kol 90° abdüksiyonda ve dış rotasyonda, dirsek fleksiyonda. Prob aksiller kıvrıma, pektoralis majörün humerusa yapıştığı yerin hemen distaline, kolun uzun eksenine dik konur; aksiller arterin nabzı burada ele gelir. Modeldeki kol gövde yanında (addüksiyonda) duruyor; uygulamada kol 90° abdüksiyon ve dış rotasyonda olur. Bu bölge modeli yalnız kolu içerir. Kaynak veride kolun göğüs duvarına değen iç yüzünün derisi olmadığından bu yüz yeniden oluşturuldu.',
        en: 'Patient supine; arm abducted 90° and externally rotated, elbow flexed. The probe is placed at the axillary crease, just distal to the insertion of pectoralis major on the humerus, perpendicular to the long axis of the arm; the axillary artery pulse is palpable here. The arm in the model rests at the side (adducted); in practice the arm is abducted 90° and externally rotated. This regional model contains only the arm. The source data lacked skin on the inner surface of the arm that touches the chest wall, so this surface was reconstructed.',
        es: 'Paciente en decúbito supino; brazo en abducción de 90° y rotación externa, codo en flexión. La sonda se coloca en el pliegue axilar, justo distal a la inserción del pectoral mayor en el húmero, perpendicular al eje longitudinal del brazo; aquí se palpa el pulso de la arteria axilar. En el modelo el brazo está junto al tronco (en aducción); en la práctica el brazo está en abducción de 90° y rotación externa. Este modelo regional contiene solo el brazo. Los datos de origen no tenían piel en la cara interna del brazo que toca la pared torácica, por lo que esta cara se reconstruyó.',
      }),
      katman: { deri: 1, kemik: 0.8 },
      vurgu: ['Humerusr'],
      goster: ['isaretler'],
      etiket: etiketler(genel, [
        [L({ tr: 'Prob seviyesi:\naksiller kıvrım', en: 'Probe level:\naxillary crease', es: 'Nivel de la sonda:\npliegue axilar' }), S, PROB, 0.09, 0.02],
        [L({ tr: 'Pektoralis majör yapışma\nyeri (humerus)', en: 'Pectoralis major\ninsertion (humerus)', es: 'Inserción del pectoral\nmayor (húmero)' }), pekDeri, SARI, 0.09, 0.07],
        [L({ tr: 'Medial epikondil', en: 'Medial epicondyle', es: 'Epicóndilo medial' }), epiDeri, SARI, 0.08, -0.03],
      ]),
      kamera: genel,
    },
    {
      baslik: L({ tr: 'Aksiller kıvrımda sinirler ve damarlar', en: 'Nerves and vessels at the axillary crease', es: 'Nervios y vasos en el pliegue axilar' }),
      metin: L({
        tr: 'Bu seviyede brakiyal pleksusun terminal dalları aksiller arterin çevresindedir: median sinir sıklıkla arterin anterolateralinde, ulnar sinir medialinde (ikisi de yüzeyel tarafta), radial sinir arterin derin-arka tarafında, latissimus dorsi–teres majör ortak tendonunun üzerindedir. Muskulokutan sinir bu seviyede çoğunlukla kılıftan ayrılmış olarak biseps ile korakobrakiyalis arasında ilerler; ayrıca bloklanmalıdır. Sinirlerin arter çevresindeki dizilimi kişiden kişiye belirgin değişir. Kaynak modelde bu seviyedeki damar "brakiyal arter" adını taşır; klasik tanımla teres majörün alt kenarına kadar aksiller arterdir.',
        en: 'At this level the terminal branches of the brachial plexus surround the axillary artery: the median nerve is usually anterolateral to the artery, the ulnar nerve medial (both on the superficial side), and the radial nerve deep and posterior to the artery, on the conjoint tendon of latissimus dorsi–teres major. At this level the musculocutaneous nerve has usually left the sheath and runs between biceps and coracobrachialis; it must be blocked separately. The arrangement of the nerves around the artery varies markedly between individuals. In the source model the vessel at this level is named "brachial artery"; by the classic definition it is the axillary artery up to the lower border of teres major.',
        es: 'A este nivel las ramas terminales del plexo braquial rodean la arteria axilar: el nervio mediano suele ser anterolateral a la arteria, el cubital medial (ambos en el lado superficial) y el radial profundo y posterior a la arteria, sobre el tendón común del dorsal ancho–redondo mayor. A este nivel el nervio musculocutáneo suele haber abandonado la vaina y discurre entre el bíceps y el coracobraquial; debe bloquearse por separado. La disposición de los nervios alrededor de la arteria varía notablemente entre individuos. En el modelo de origen el vaso a este nivel se denomina "arteria braquial"; según la definición clásica es arteria axilar hasta el borde inferior del redondo mayor.',
      }),
      katman: { deri: 0.3, kas: 0.55, fasya: 0, arter: 1, ven: 1, sinir: 1, kemik: 0.8 },
      vurgu: SINIRLER,
      odak,
      goster: [],
      etiket: etiketler(orta, [
        [L({ tr: 'Aksiller arter', en: 'Axillary artery', es: 'Arteria axilar' }), seviye(ART, -0.03), KIRMIZI],
        [L({ tr: 'Median sinir', en: 'Median nerve', es: 'Nervio mediano' }), seviye(MED, -0.045), SARI],
        [L({ tr: 'Ulnar sinir', en: 'Ulnar nerve', es: 'Nervio cubital' }), seviye(ULN, -0.06), SARI],
        [L({ tr: 'Radial sinir', en: 'Radial nerve', es: 'Nervio radial' }), seviye(RAD, -0.02), SARI, 0.03, 0.075],
        [L({ tr: 'Muskulokutan sinir', en: 'Musculocutaneous nerve', es: 'Nervio musculocutáneo' }), seviye(MC, -0.03), SARI],
        [L({ tr: 'Bazilik ven', en: 'Basilic vein', es: 'Vena basílica' }), seviye(BAZ, -0.02), MAVI],
        [L({ tr: 'Biseps', en: 'Biceps', es: 'Bíceps' }), seviye(BIC, -0.05), KAS],
        [L({ tr: 'Latissimus dorsi–teres majör\n(ortak tendon)', en: 'Latissimus dorsi–teres major\n(conjoint tendon)', es: 'Dorsal ancho–redondo mayor\n(tendón común)' }), a.merkez(KON, (v) => Math.abs(v.y - yL - 0.01) < 0.006), KAS, 0.075, 0.02],
      ], { olcek: 0.75, uzaklik: 0.06 }),
      etiketOlcek: 0.75,
      kamera: orta,
    },
    {
      baslik: L({ tr: 'Sono-anatomi', en: 'Sonoanatomy', es: 'Sonoanatomía' }),
      metin: L({
        tr: `Kısa eksende aksiller arter yuvarlak, pulsatil ve anekoiktir; çevresindeki venler (bazilik ven, brakiyal venler) prob basısıyla kollabe olur. Sinirler arterin çevresinde bal peteği görünümlü yuvarlak yapılardır; derinde humerus parlak bir kemik yüzeyi olarak görülür. Muskulokutan sinir biseps ile korakobrakiyalis arasındaki düzlemde oval-üçgen bir yapıdır; prob proksimal-distal kaydırılınca arterden uzaklaşması tanıtıcıdır. Bu modelde arter ≈ ${fmt(artCm)} cm derinde; median ve ulnar sinir arterin ≈ ${fmt(meUlFark ?? 0)} cm derininde ve lateralinde, radial sinir daha derinde ve arkada, muskulokutan sinir ≈ ${fmt(mcDerinCm ?? 0)} cm derinde.`,
        en: `In short axis the axillary artery is round, pulsatile and anechoic; the surrounding veins (basilic vein, brachial veins) collapse with probe pressure. The nerves are round structures with a honeycomb appearance around the artery; deep to them the humerus appears as a bright bony surface. The musculocutaneous nerve is an oval-triangular structure in the plane between biceps and coracobrachialis; its movement away from the artery as the probe is slid proximal-distal is characteristic. In this model the artery is ≈ ${fmt(artCm)} cm deep; the median and ulnar nerves are ≈ ${fmt(meUlFark ?? 0)} cm deeper than and lateral to the artery, the radial nerve deeper and posterior, the musculocutaneous nerve ≈ ${fmt(mcDerinCm ?? 0)} cm deep.`,
        es: `En eje corto la arteria axilar es redonda, pulsátil y anecoica; las venas que la rodean (vena basílica, venas braquiales) se colapsan con la presión de la sonda. Los nervios son estructuras redondeadas con aspecto en panal de abeja alrededor de la arteria; en profundidad, el húmero se ve como una superficie ósea brillante. El nervio musculocutáneo es una estructura ovalada-triangular en el plano entre el bíceps y el coracobraquial; es característico que se aleje de la arteria al deslizar la sonda en sentido proximal-distal. En este modelo la arteria está a ≈ ${fmt(artCm)} cm de profundidad; los nervios mediano y cubital, ≈ ${fmt(meUlFark ?? 0)} cm más profundos que la arteria y laterales a ella; el radial, más profundo y posterior; el musculocutáneo, a ≈ ${fmt(mcDerinCm ?? 0)} cm de profundidad.`,
      }),
      katman: katmanYakin,
      vurgu: [ART, ...SINIRLER],
      odak,
      goster: ['kesit'],
      etiket: etiketler(yakin, [
        [L({ tr: 'Aksiller arter', en: 'Axillary artery', es: 'Arteria axilar' }), Ak, KIRMIZI],
        [L({ tr: 'Median', en: 'Median', es: 'Mediano' }), Me, SARI],
        [L({ tr: 'Ulnar', en: 'Ulnar', es: 'Cubital' }), Ul, SARI],
        [L({ tr: 'Radial', en: 'Radial', es: 'Radial' }), Ra, SARI],
        [L({ tr: 'Muskulokutan', en: 'Musculocutaneous', es: 'Musculocutáneo' }), Mc, SARI],
        [L({ tr: 'Bazilik ven', en: 'Basilic vein', es: 'Vena basílica' }), Ba, MAVI],
        [L({ tr: 'Biseps', en: 'Biceps', es: 'Bíceps' }), Bi, KAS],
        [L({ tr: 'Korakobrakiyalis', en: 'Coracobrachialis', es: 'Coracobraquial' }), Cb, KAS],
        [L({ tr: 'Humerus', en: 'Humerus', es: 'Húmero' }), Hu, KEMIK],
      ], { olcek: 0.45, uzaklik: 0.032 }),
      etiketOlcek: 0.45,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Prob yerleşimi', en: 'Probe placement', es: 'Colocación de la sonda' }),
      metin: L({
        tr: 'Yüksek frekanslı lineer prob aksiller kıvrımda, kolun uzun eksenine dik (transvers) konur; ışın humerusa doğrudur, prob işareti anteriora (biseps tarafına) bakar. Arter ekranın ortasına alınır. Prob hafif basınçla tutulur: fazla bası venleri gizler ve fark edilmeyen damar içi enjeksiyon riskini artırır.',
        en: 'Place a high-frequency linear probe at the axillary crease, perpendicular (transverse) to the long axis of the arm; the beam is directed toward the humerus and the probe marker faces anterior (toward the biceps). Center the artery on the screen. Hold the probe with light pressure: excessive pressure hides the veins and increases the risk of unrecognized intravascular injection.',
        es: 'La sonda lineal de alta frecuencia se coloca en el pliegue axilar, perpendicular (transversal) al eje longitudinal del brazo; el haz se dirige hacia el húmero y la marca de la sonda mira hacia anterior (hacia el bíceps). La arteria se centra en la pantalla. La sonda se sujeta con presión suave: una presión excesiva oculta las venas y aumenta el riesgo de inyección intravascular inadvertida.',
      }),
      katman: katmanYakin,
      vurgu: [ART],
      odak,
      goster: ['prob', 'kesit'],
      etiket: etiketler(yakin, [
        [L({ tr: 'Lineer prob', en: 'Linear probe', es: 'Sonda lineal' }), probUst, BEYAZ],
        [L({ tr: 'Prob işareti → anterior', en: 'Probe marker → anterior', es: 'Marca de la sonda → anterior' }), isaretNokta, PROB],
        [L({ tr: 'USG kesit düzlemi', en: 'US scan plane', es: 'Plano de corte ecográfico' }), kesitNokta, KESIT],
        [L({ tr: 'Aksiller arter', en: 'Axillary artery', es: 'Arteria axilar' }), Ak, KIRMIZI],
      ], { olcek: 0.45, uzaklik: 0.032 }),
      etiketOlcek: 0.45,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'İğne giriş noktası ve yolu', en: 'Needle entry point and trajectory', es: 'Punto de entrada y trayectoria de la aguja' }),
      metin: L({
        tr: `In-plane, probun anterior (biseps) ucundan. İğne önce arterin derin (6 saat) tarafına, radial sinirin bulunduğu bölgeye ilerletilir; ardından geri çekilip arterin yüzeyel tarafına, median ve ulnar sinirlerin çevresine yönlendirilir. Aynı girişten ayrı bir yönlendirmeyle biseps–korakobrakiyalis arasındaki muskulokutan sinire ulaşılır (soluk iğne). Sıra uygulayıcıya göre değişir. Her enjeksiyondan önce aspirasyon yapılır. Bu modelde giriş–arter derini ≈ ${fmt(derinlikCm)} cm (${Math.round(aciDer)}°), giriş–muskulokutan ≈ ${fmt(mcYolCm)} cm (${Math.round(mcAciDer)}°).`,
        en: `In-plane, from the anterior (biceps) end of the probe. The needle is first advanced to the deep (6 o\'clock) side of the artery, where the radial nerve lies; it is then withdrawn and redirected to the superficial side of the artery, around the median and ulnar nerves. Through the same entry point, a separate redirection reaches the musculocutaneous nerve between biceps and coracobrachialis (faded needle). The order varies by operator. Aspirate before every injection. In this model, entry–deep to artery ≈ ${fmt(derinlikCm)} cm (${Math.round(aciDer)}°), entry–musculocutaneous ≈ ${fmt(mcYolCm)} cm (${Math.round(mcAciDer)}°).`,
        es: `En plano, desde el extremo anterior (bíceps) de la sonda. La aguja se avanza primero hacia el lado profundo de la arteria (las 6), donde se encuentra el nervio radial; después se retira y se redirige hacia el lado superficial de la arteria, alrededor de los nervios mediano y cubital. Desde la misma entrada, con una redirección distinta, se alcanza el nervio musculocutáneo entre el bíceps y el coracobraquial (aguja atenuada). El orden varía según el operador. Se aspira antes de cada inyección. En este modelo, entrada–plano profundo a la arteria ≈ ${fmt(derinlikCm)} cm (${Math.round(aciDer)}°), entrada–musculocutáneo ≈ ${fmt(mcYolCm)} cm (${Math.round(mcAciDer)}°).`,
      }),
      katman: katmanYakin,
      vurgu: [ART, MC],
      odak,
      goster: ['prob', 'kesit', 'igne', 'igne2', 'giris', 'hedef', 'hedef2'],
      probSaydam: true,
      etiket: etiketler(yakin, [
        [L({
          tr: `İğne giriş noktası\nprob kenarının ~${fmt(girisProbKenariCm)} cm anterioru`,
          en: `Needle entry point\n~${fmt(girisProbKenariCm)} cm anterior to probe edge`,
          es: `Punto de entrada de la aguja\n~${fmt(girisProbKenariCm)} cm anterior al borde de la sonda`,
        }), E, PEMBE],
        [L({ tr: 'Hedef 1: arterin derini (6 saat)', en: 'Target 1: deep to artery (6 o\'clock)', es: 'Diana 1: profunda a la arteria (las 6)' }), T, CAMGOBEGI],
        [L({ tr: 'Hedef 2: muskulokutan sinir', en: 'Target 2: musculocutaneous nerve', es: 'Diana 2: nervio musculocutáneo' }), T2, CAMGOBEGI],
        [L({ tr: 'Aksiller arter', en: 'Axillary artery', es: 'Arteria axilar' }), Ak, KIRMIZI],
      ], { olcek: 0.45, uzaklik: 0.034 }),
      etiketOlcek: 0.45,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Lokal anestezik yayılımı', en: 'Local anesthetic spread', es: 'Distribución del anestésico local' }),
      metin: L({
        tr: 'Doğru planda ilaç arterin çevresinde anekoik bir halka oluşturur ve sinirleri arterden ayırır; median, ulnar ve radial sinirler bu perivasküler yayılımla kaplanır. Muskulokutan sinirin çevresinde ayrı bir birikim gerekir. Kolun iç yüzündeki deri (interkostobrakiyal ve medial brakiyal kutanöz sinirler) kılıfın dışındadır; turnike için arterin üzerine deri altı infiltrasyon eklenebilir. Bölge damardan zengindir: damar içi enjeksiyon ve lokal anestezik sistemik toksisitesi açısından dikkat.',
        en: 'In the correct plane the LA forms an anechoic ring around the artery and separates the nerves from it; the median, ulnar and radial nerves are covered by this perivascular spread. A separate deposit is needed around the musculocutaneous nerve. The skin of the inner arm (intercostobrachial and medial brachial cutaneous nerves) lies outside the sheath; for a tourniquet, subcutaneous infiltration over the artery can be added. The region is highly vascular: beware of intravascular injection and local anesthetic systemic toxicity (LAST).',
        es: 'En el plano correcto el AL forma un anillo anecoico alrededor de la arteria y separa los nervios de ella; los nervios mediano, cubital y radial quedan cubiertos por esta distribución perivascular. Se necesita un depósito aparte alrededor del nervio musculocutáneo. La piel de la cara interna del brazo (nervios intercostobraquial y cutáneo braquial medial) queda fuera de la vaina; para el torniquete puede añadirse una infiltración subcutánea sobre la arteria. La región es muy vascularizada: precaución con la inyección intravascular y la toxicidad sistémica por anestésicos locales (LAST).',
      }),
      katman: katmanYakin,
      vurgu: [ART, ...SINIRLER],
      odak,
      goster: ['prob', 'kesit', 'igne', 'igne2', 'hedef', 'hedef2', 'la', 'la2'],
      probSaydam: true,
      etiket: etiketler(yakin, [
        [L({ tr: 'Lokal anestezik:\narter çevresinde halka', en: 'Local anesthetic:\nring around the artery', es: 'Anestésico local:\nanillo alrededor de la arteria' }), T.clone().addScaledVector(u, -0.009), CAMGOBEGI],
        [L({ tr: 'Muskulokutan sinir\nçevresinde ayrı birikim', en: 'Separate deposit around\nmusculocutaneous nerve', es: 'Depósito aparte alrededor\ndel musculocutáneo' }), T2, CAMGOBEGI],
        [L({ tr: 'Aksiller arter', en: 'Axillary artery', es: 'Arteria axilar' }), Ak, KIRMIZI],
      ], { olcek: 0.45, uzaklik: 0.034 }),
      etiketOlcek: 0.45,
      kamera: yakin,
    },
  ];

  const olcum = {
    derinlikCm, aciDer, artCm, mcDerinCm, mcYolCm, mcAciDer, girisProbKenariCm,
    metin: L({
      tr: `arter derinliği ≈ ${fmt(artCm)} cm, giriş–arter derini ≈ ${fmt(derinlikCm)} cm (${Math.round(aciDer)}°), muskulokutan sinir ≈ ${fmt(mcDerinCm ?? 0)} cm derinde (girişten ≈ ${fmt(mcYolCm)} cm)`,
      en: `artery depth ≈ ${fmt(artCm)} cm, entry–deep to artery ≈ ${fmt(derinlikCm)} cm (${Math.round(aciDer)}°), musculocutaneous nerve ≈ ${fmt(mcDerinCm ?? 0)} cm deep (≈ ${fmt(mcYolCm)} cm from entry)`,
      es: `profundidad de la arteria ≈ ${fmt(artCm)} cm, entrada–plano profundo a la arteria ≈ ${fmt(derinlikCm)} cm (${Math.round(aciDer)}°), nervio musculocutáneo a ≈ ${fmt(mcDerinCm ?? 0)} cm de profundidad (≈ ${fmt(mcYolCm)} cm desde la entrada)`,
    }),
    kesitBulundu: { arter: !!Ak, median: !!Me, ulnar: !!Ul, radial: !!Ra, muskulokutan: !!Mc, bazilik: !!Ba, humerus: !!Hu },
  };
  return { grup, objects, steps, etiketleriKur: etiketKurucu(steps), olcum, P, noktalar: { S, E, T, T2, Ak, Me, Ul, Ra, Mc, Bv, Ko } };
}
