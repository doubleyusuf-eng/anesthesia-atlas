// iPACK: popliteal arter ile diz kapsülü (femurun arka yüzü) arasına infiltrasyon — medial yaklaşım, kondillerin hemen üstü
import * as THREE from 'three';
import { Arac, fmt, RENK, etiketKurucu, etiketler, kamera, centroid } from '../blok.js';
import { L } from '../dil.js';

export default {
  id: 'ipack',
  ad: L({ tr: 'iPACK bloğu', en: 'iPACK block', es: 'Bloqueo iPACK' }),
  kisa: 'iPACK',
  grup: L({ tr: 'Alt ekstremite', en: 'Lower limb', es: 'Miembro inferior' }),
  bolge: 'uyluk',
  yatis: 'sirtustu',
  kur,
};

const ART = 'Popliteal_arteryr';
const VEN = 'Popliteal_veinr';
const TIB = 'Tibial_nerver';
const PER = 'Common_fibular_nerver';
const FEM = 'Femurr';
const SAR = 'Sartorius_muscler';
const VM = 'Vastus_medialis_muscler';
const SM = 'Semimembranosus_muscler';
const ST = 'Semitendinosus_muscler';
const GR = 'Gracilis_muscler';
const AM = 'Adductor_magnusr';
const SMG = 'Superior_medial_genicular_arteryr';

function kur(anat) {
  const a = new Arac(anat);
  const { SARI, KIRMIZI, MAVI, BEYAZ, PEMBE, CAMGOBEGI, KAS, KEMIK, PROB, KESIT } = RENK;

  // ---- Seviye: femur kondillerinin bittiği, gövdenin başladığı yer (patella tabanının hemen üstü) ----
  const fem = a.verts(FEM);
  const dilim = (vs, y, t = 0.003) => vs.filter((v) => Math.abs(v.y - y) < t);
  const zArka = (y) => { const d = dilim(fem, y); return d.length ? Math.min(...d.map((v) => v.z)) : null; };
  const patUst = Math.max(...a.verts('Patellar').map((v) => v.y));
  const femAlt = Math.min(...fem.map((v) => v.y));
  let yKon = femAlt + 0.01, zKon = Infinity;
  for (let y = femAlt + 0.005; y < patUst + 0.02; y += 0.002) { const z = zArka(y); if (z !== null && z < zKon) { zKon = z; yKon = y; } }
  const zSaft = zArka(patUst + 0.05);
  const esik = (zKon + zSaft) / 2;
  let yKonUst = patUst;
  for (let y = yKon; y < patUst + 0.05; y += 0.002) { const z = zArka(y); if (z !== null && z > esik) { yKonUst = y; break; } }
  const yL = yKonUst + 0.005;

  // ---- Hedef: arter ile femurun arka yüzü arası, arterin lateral kenarının biraz ötesi ----
  const art = dilim(a.verts(ART), yL, 0.004);
  const A = centroid(art);
  const artLatX = Math.min(...art.map((v) => v.x));
  const artOnZ = Math.max(...art.map((v) => v.z));
  const tx = artLatX - 0.006;
  const femArka = dilim(fem, yL, 0.004).filter((v) => Math.abs(v.x - tx) < 0.008);
  const femZ = femArka.length ? Math.min(...femArka.map((v) => v.z)) : artOnZ + 0.008;
  const T = new THREE.Vector3(tx, yL, (femZ + artOnZ) / 2);

  // ---- İğne yolu: hedeften mediale, femurun arka-medial köşesine ve damarlara çarpmayan en "anterior" doğrultu ----
  // (Modelde diz düz ve arter–femur aralığı dar; yol bu aralıktan geçmek zorunda.)
  const engel = [...a.verts(FEM), ...a.verts(ART), ...a.verts(VEN)].filter((v) => Math.abs(v.y - yL) < 0.008);
  const engelMesh = [FEM, ART, VEN].map((k) => anat.parts.get(k)).filter(Boolean);
  const ray = new THREE.Raycaster();
  const aciklik = (E) => {
    const d = T.clone().sub(E); const L = d.length(); d.normalize();
    ray.set(E, d);
    ray.far = L - 0.002;
    if (ray.intersectObjects(engelMesh, false).length) return 0; // yol kemiği ya da damarı kesiyor
    let m = Infinity;
    for (const v of engel) {
      const t = THREE.MathUtils.clamp(v.clone().sub(E).dot(d), 0, L - 0.003);
      m = Math.min(m, v.distanceTo(E.clone().addScaledVector(d, t)));
    }
    return m;
  };
  let E = null;
  for (let s = 0.8; s >= -0.3; s -= 0.02) {
    const h = a.deriVur(T, new THREE.Vector3(1, 0, s).normalize());
    if (h && aciklik(h.p) >= 0.003) { E = h.p; break; }
  }
  if (!E) E = a.deriVur(T, new THREE.Vector3(1, 0, 0))?.p || T.clone().add(new THREE.Vector3(0.06, 0, 0));

  // ---- Prob: uyluğun medial yüzünde transvers; anterior ucu iğne girişinin hemen arkasında ----
  const P0 = a.probYerlestir(E.clone().add(new THREE.Vector3(-0.02, 0, -0.025)), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 0, 1), { bas: 0.045, enCokDer: 20, alan: 0.012 });
  // Kesit düzlemi tam transvers kalsın (normal yatay düzlemde)
  const n = new THREE.Vector3(P0.n.x, 0, P0.n.z).normalize();
  const u = new THREE.Vector3(0, 0, 1).sub(n.clone().multiplyScalar(n.z)).normalize();
  const P = { S: P0.S.clone(), n, b: n.clone().negate(), u, mz: u.clone().cross(n).normalize() };
  // Prob merkezi: giriş noktası probun anterior ucunun ~4 mm önünde kalacak şekilde
  P.S.addScaledVector(u, E.clone().sub(P.S).dot(u) - 0.023);
  P.S = a.deriVur(P.S.clone().addScaledVector(n, 0.02), P.b)?.p || P.S;
  const { S, b, mz } = P;
  const kesit = a.kesitci(P, { yariGenislik: 0.03, derinlik: 0.09 });
  const Ak = kesit(ART, 0.004) || A;
  const Vk = kesit(VEN, 0.004);
  const Tb = kesit(TIB, 0.004);
  const Pr = kesit(PER, 0.004);
  const Fm = a.kesitIci(P, FEM, kesit(FEM, 0.004, (v) => v.z < femZ + 0.012), { levha: true });
  const Sm = kesit([SM, ST], 0.004);
  const Sr = kesit([SAR, GR], 0.004);
  const Vm = kesit(VM, 0.004);

  const igVek = T.clone().sub(E);
  const derinlikCm = igVek.length() * 100;
  const aciDer = THREE.MathUtils.radToDeg(Math.asin(THREE.MathUtils.clamp(igVek.clone().normalize().dot(b), -1, 1)));
  const girisProbKenariCm = (E.clone().sub(S).dot(u) - 0.019) * 100;
  const hedefDerinlikCm = T.clone().sub(S).dot(b) * 100;
  const arterDerinlikCm = Ak.clone().sub(S).dot(b) * 100;
  const tibUzakCm = Tb ? Tb.distanceTo(T) * 100 : null;
  const patUstKonCm = (yL - patUst) * 100;

  // Yüzey işaretleri: patella tabanı, medial femur kondili, prob
  const patTepe = a.uc('Patellar', new THREE.Vector3(0, 1, 0), () => true, 0.1);
  const patDeri = patTepe && a.deriVur(patTepe.clone().add(new THREE.Vector3(0, 0, 0.1)), new THREE.Vector3(0, 0, -1))?.p;
  const medKon = a.uc(FEM, new THREE.Vector3(1, 0, 0), (v) => Math.abs(v.y - (yKon + 0.01)) < 0.006, 0.05);
  const konDeri = medKon && a.deriVur(medKon.clone().add(new THREE.Vector3(0.03, 0, 0)), new THREE.Vector3(-1, 0, 0))?.p;

  // Medial probda aralık ışına eğik: uzun eksen iğnenin femur boyunca geri çekilme yönü.
  const geri = E.clone().sub(T).normalize();
  // Geri çekilirken bırakılan sıvıyı uçtan arterin iğne üzerindeki izdüşümüne kadar tek şerit olarak göster.
  const arterHizasi = new THREE.Line3(T, E).closestPointToPoint(Ak, true, new THREE.Vector3());
  const { grup, objects } = a.nesneler(P, {
    E, T,
    kesitDerinlik: 0.085,
    kesitGenislik: 0.06,
    la: {
      tohum: [T, T.clone().lerp(arterHizasi, 0.5), arterHizasi], eksenler: [geri, mz.clone().cross(geri), mz],
      boyut: new THREE.Vector3(0.012, 0.0055, 0.014), kas: 5,
    },
    isaretler: [[patDeri, 0xffe14d], [konDeri, 0xffe14d], [S, 0x35e07a]],
  });

  // ---- Kameralar: medialden (posteromedial-üst) ----
  const genel = kamera(S.clone().add(new THREE.Vector3(-0.035, 0.03, 0.02)), new THREE.Vector3(0.3, 0.3, 0.9), 0.55);
  const orta = kamera(A.clone().lerp(S, 0.3), new THREE.Vector3(0.7, 0.45, -0.55), 0.32);
  const yakin = kamera(T.clone().lerp(S, 0.5), new THREE.Vector3(0.6, 0.6, -0.5), 0.235);

  const probUst = S.clone().addScaledVector(n, 0.1);
  const isaretNokta = S.clone().addScaledVector(u, 0.0215).addScaledVector(n, 0.011);
  const kesitNokta = S.clone().addScaledVector(b, 0.07).addScaledVector(u, -0.026);
  const odak = [ART, VEN, TIB, PER, SAR, VM, SM, ST, GR, AM, SMG];
  const katmanYakin = { deri: 0.25, kas: 0.35, sinir: 1, arter: 1, ven: 1, kemik: 0.75 };

  const steps = [
    {
      baslik: L({ tr: 'Pozisyon ve yüzey işaretleri', en: 'Positioning and surface landmarks', es: 'Posición y referencias de superficie' }),
      metin: L({
        tr: `Hasta sırtüstü; uygulamada diz ~90° bükülür ya da kalça dışa döndürülüp diz hafif bükülür (modelde diz düz). Patella tabanı ve medial femur kondili bulunur. Prob uyluğun medial yüzüne, kondillerin femur gövdesine geçtiği seviyeye transvers konacak — bu modelde patella tabanının ≈ ${fmt(patUstKonCm)} cm üstü.`,
        en: `Patient supine; in practice the knee is flexed to ~90°, or the hip is externally rotated with the knee slightly flexed (the knee is straight in the model). Locate the base of the patella and the medial femoral condyle. The probe will be placed transversely on the medial thigh at the level where the condyles merge into the femoral shaft — in this model ≈ ${fmt(patUstKonCm)} cm above the base of the patella.`,
        es: `Paciente en decúbito supino; en la práctica la rodilla se flexiona a ~90°, o la cadera se rota externamente con la rodilla ligeramente flexionada (en el modelo la rodilla está extendida). Localice la base de la rótula y el cóndilo femoral medial. La sonda se colocará en transversal en la cara medial del muslo, al nivel donde los cóndilos se continúan con la diáfisis femoral — en este modelo ≈ ${fmt(patUstKonCm)} cm por encima de la base de la rótula.`,
      }),
      katman: { deri: 1, kemik: 0.8 },
      vurgu: [FEM, 'Patellar'],
      goster: ['isaretler'],
      etiket: etiketler(genel, [
        [L({ tr: 'Patella tabanı', en: 'Base of patella', es: 'Base de la rótula' }), patDeri, SARI, -0.08, 0.05],
        [L({ tr: 'Medial femur kondili', en: 'Medial femoral condyle', es: 'Cóndilo femoral medial' }), konDeri, SARI, 0.08, -0.05],
        [L({ tr: 'Prob seviyesi\n(uyluk medial yüzü)', en: 'Probe level\n(medial thigh)', es: 'Nivel de la sonda\n(cara medial del muslo)' }), S, PROB, 0.09, 0.05],
      ]),
      kamera: genel,
    },
    {
      baslik: L({ tr: 'Diz arka kapsülü ve popliteal damarlar', en: 'Posterior knee capsule and popliteal vessels', es: 'Cápsula posterior de la rodilla y vasos poplíteos' }),
      metin: L({
        tr: 'Diz eklem kapsülünün arka yüzü, başta tibial sinirin eklem dalları ve obturator sinirin arka dalı olmak üzere popliteal pleksustan duyu alır. Bu ince dallar ve kapsül kaynak modelde yok; yerleri femurun arka yüzü ile popliteal arter arasındaki aralıktır. iPACK bu aralığa lokal anestezik bırakır; tibial ve ortak peroneal sinir gövdelerine ulaşmamak hedeflenir (motor koruyucu).',
        en: 'The posterior aspect of the knee joint capsule receives sensory supply from the popliteal plexus, chiefly the articular branches of the tibial nerve and the posterior branch of the obturator nerve. These fine branches and the capsule are not in the source model; they lie in the interval between the posterior surface of the femur and the popliteal artery. iPACK deposits local anesthetic in this interval, aiming not to reach the tibial and common peroneal nerve trunks (motor-sparing).',
        es: 'La cara posterior de la cápsula articular de la rodilla recibe inervación sensitiva del plexo poplíteo, principalmente de las ramas articulares del nervio tibial y de la rama posterior del nervio obturador. Estas ramas finas y la cápsula no están en el modelo de origen; se sitúan en el espacio entre la cara posterior del fémur y la arteria poplítea. El iPACK deposita anestésico local en este espacio, procurando no alcanzar los troncos de los nervios tibial y peroneo común (preservación motora).',
      }),
      katman: { deri: 0.3, kas: 0.5, sinir: 1, arter: 1, ven: 1, kemik: 0.85 },
      vurgu: [ART, FEM],
      odak,
      goster: [],
      etiket: etiketler(orta, [
        [L({ tr: 'Popliteal arter', en: 'Popliteal artery', es: 'Arteria poplítea' }), a.merkez(ART, (v) => Math.abs(v.y - yL - 0.01) < 0.004), KIRMIZI],
        [L({ tr: 'Popliteal ven', en: 'Popliteal vein', es: 'Vena poplítea' }), a.merkez(VEN, (v) => Math.abs(v.y - yL - 0.02) < 0.004), MAVI],
        [L({ tr: 'Tibial sinir', en: 'Tibial nerve', es: 'Nervio tibial' }), a.merkez(TIB, (v) => Math.abs(v.y - yL + 0.01) < 0.004), SARI],
        [L({ tr: 'Ortak peroneal sinir', en: 'Common peroneal nerve', es: 'Nervio peroneo común' }), a.merkez(PER, (v) => Math.abs(v.y - yL - 0.01) < 0.004), SARI],
        [L({ tr: 'Femur (arka yüz)', en: 'Femur (posterior surface)', es: 'Fémur (cara posterior)' }), a.merkez(FEM, (v) => Math.abs(v.y - yL - 0.02) < 0.004 && v.z < femZ + 0.006), KEMIK],
        [L({ tr: 'Semimembranozus', en: 'Semimembranosus', es: 'Semimembranoso' }), a.merkez(SM, (v) => Math.abs(v.y - yL - 0.03) < 0.006), KAS],
      ], { olcek: 0.7, uzaklik: 0.05 }),
      etiketOlcek: 0.7,
      kamera: orta,
    },
    {
      baslik: L({ tr: 'Sono-anatomi', en: 'Sonoanatomy', es: 'Sonoanatomía' }),
      metin: L({
        tr: 'Medialden transvers kesitte önce femur kondilleri parlak bir kemik yayı olarak görülür; prob proksimale kaydırılınca kondiller femur gövdesine dönüşür. Bu seviyede popliteal arter (Doppler ile pulsatil) femurun arkasında, derindedir; ven ve tibial sinir arterin daha arkasındadır. Hedef, arter ile femurun arka yüzü arasındaki yağlı aralıktır.',
        en: 'In a transverse view from the medial side, the femoral condyles are first seen as a bright bony arc; as the probe is slid proximally, the condyles give way to the femoral shaft. At this level the popliteal artery (pulsatile on Doppler) lies deep, behind the femur; the vein and tibial nerve lie further posterior to the artery. The target is the fatty interval between the artery and the posterior surface of the femur.',
        es: 'En un corte transversal desde medial, primero se ven los cóndilos femorales como un arco óseo brillante; al deslizar la sonda en sentido proximal, los cóndilos dan paso a la diáfisis femoral. A este nivel, la arteria poplítea (pulsátil con Doppler) está profunda, detrás del fémur; la vena y el nervio tibial están aún más posteriores a la arteria. El objetivo es el espacio graso entre la arteria y la cara posterior del fémur.',
      }),
      katman: katmanYakin,
      vurgu: [ART],
      odak,
      goster: ['kesit'],
      etiket: etiketler(yakin, [
        [L({ tr: 'Femur', en: 'Femur', es: 'Fémur' }), Fm, KEMIK],
        [L({ tr: 'Popliteal arter', en: 'Popliteal artery', es: 'Arteria poplítea' }), Ak, KIRMIZI],
        [L({ tr: 'Popliteal ven', en: 'Popliteal vein', es: 'Vena poplítea' }), Vk, MAVI],
        [L({ tr: 'Tibial sinir', en: 'Tibial nerve', es: 'Nervio tibial' }), Tb, SARI],
        [L({ tr: 'Semimembranozus /\nsemitendinozus', en: 'Semimembranosus /\nsemitendinosus', es: 'Semimembranoso /\nsemitendinoso' }), Sm, KAS],
        [L({ tr: 'Sartorius / grasilis', en: 'Sartorius / gracilis', es: 'Sartorio / grácil' }), Sr, KAS],
        [L({ tr: 'Vastus medialis', en: 'Vastus medialis', es: 'Vasto medial' }), Vm, KAS],
        [L({ tr: 'Hedef aralık', en: 'Target interval', es: 'Espacio objetivo' }), T, CAMGOBEGI],
      ], { olcek: 0.5, uzaklik: 0.04 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Prob yerleşimi', en: 'Probe placement', es: 'Colocación de la sonda' }),
      metin: L({
        tr: 'Lineer prob (iri hastada konveks) uyluğun medial yüzünde, kondillerin hemen proksimalinde transvers konur; prob işareti anteriora bakar. Femur gövdesi ve popliteal arter aynı görüntüde, arter femurun arkasında olacak biçimde ayarlanır.',
        en: 'A linear probe (curvilinear in a large patient) is placed transversely on the medial thigh, just proximal to the condyles; the probe marker faces anterior. Adjust so that the femoral shaft and the popliteal artery are in the same image, with the artery behind the femur.',
        es: 'Se coloca una sonda lineal (convexa en el paciente corpulento) en transversal en la cara medial del muslo, justo proximal a los cóndilos; la marca de la sonda mira hacia anterior. Ajuste para que la diáfisis femoral y la arteria poplítea aparezcan en la misma imagen, con la arteria detrás del fémur.',
      }),
      katman: katmanYakin,
      vurgu: [],
      odak,
      goster: ['prob', 'kesit'],
      etiket: etiketler(yakin, [
        [L({ tr: 'Lineer prob', en: 'Linear probe', es: 'Sonda lineal' }), probUst, BEYAZ],
        [L({ tr: 'Prob işareti → anterior', en: 'Probe marker → anterior', es: 'Marca de la sonda → anterior' }), isaretNokta, PROB],
        [L({ tr: 'USG kesit düzlemi', en: 'US scan plane', es: 'Plano de corte ecográfico' }), kesitNokta, KESIT],
        [L({ tr: 'Popliteal arter', en: 'Popliteal artery', es: 'Arteria poplítea' }), Ak, KIRMIZI],
      ], { olcek: 0.5, uzaklik: 0.04 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'İğne giriş noktası ve yolu', en: 'Needle entry point and trajectory', es: 'Punto de entrada y trayectoria de la aguja' }),
      metin: L({
        tr: `In-plane, anteromedialden posterolaterale: iğne probun anterior ucundan girer, femurun arka yüzüne paralel ilerletilir ve uç arter ile femur arasından arterin lateral kenarının biraz ötesine yerleştirilir. Damarlar Doppler ve aspirasyonla korunur; uç tibial ve peroneal sinirlere yaklaştırılmaz. Bu modelde giriş–hedef ≈ ${fmt(derinlikCm)} cm, deriyle açı ≈ ${Math.round(aciDer)}° ${tibUzakCm ? `; tibial sinir hedeften ≈ ${fmt(tibUzakCm)} cm uzakta` : ''}. Modelde diz düz ve arter–femur aralığı dar olduğundan, femurun arka-iç köşesine çarpmayan en yatık yol bile oldukça diktir.`,
        en: `In-plane, anteromedial to posterolateral: the needle enters at the anterior end of the probe, is advanced parallel to the posterior surface of the femur, and the tip is placed between the artery and the femur, slightly beyond the lateral edge of the artery. Vessels are protected with Doppler and aspiration; the tip is kept away from the tibial and peroneal nerves. In this model entry-to-target ≈ ${fmt(derinlikCm)} cm, angle to skin ≈ ${Math.round(aciDer)}° ${tibUzakCm ? `; tibial nerve ≈ ${fmt(tibUzakCm)} cm from the target` : ''}. Because the knee is straight in the model and the artery–femur interval is narrow, even the flattest path that clears the posteromedial corner of the femur is fairly steep.`,
        es: `En plano, de anteromedial a posterolateral: la aguja entra por el extremo anterior de la sonda, avanza paralela a la cara posterior del fémur y la punta se coloca entre la arteria y el fémur, un poco más allá del borde lateral de la arteria. Los vasos se protegen con Doppler y aspiración; la punta no se acerca a los nervios tibial y peroneo. En este modelo entrada–objetivo ≈ ${fmt(derinlikCm)} cm, ángulo con la piel ≈ ${Math.round(aciDer)}° ${tibUzakCm ? `; nervio tibial a ≈ ${fmt(tibUzakCm)} cm del objetivo` : ''}. Como en el modelo la rodilla está extendida y el espacio arteria–fémur es estrecho, incluso la trayectoria más plana que evita la esquina posteromedial del fémur es bastante pronunciada.`,
      }),
      katman: katmanYakin,
      vurgu: [],
      odak,
      goster: ['prob', 'kesit', 'igne', 'giris', 'hedef'],
      probSaydam: true,
      etiket: etiketler(yakin, [
        [L({
          tr: `İğne giriş noktası\nprob kenarının ~${fmt(girisProbKenariCm)} cm anterioru`,
          en: `Needle entry point\n~${fmt(girisProbKenariCm)} cm anterior to probe edge`,
          es: `Punto de entrada de la aguja\n~${fmt(girisProbKenariCm)} cm anterior al borde de la sonda`,
        }), E, PEMBE],
        [`≈ ${fmt(derinlikCm)} cm · ${Math.round(aciDer)}°`, E.clone().lerp(T, 0.5), BEYAZ],
        [L({ tr: 'Hedef: arter ile femur arası', en: 'Target: between artery and femur', es: 'Objetivo: entre arteria y fémur' }), T, CAMGOBEGI],
        [L({ tr: 'Popliteal arter', en: 'Popliteal artery', es: 'Arteria poplítea' }), Ak, KIRMIZI],
        [L({ tr: 'Tibial sinir', en: 'Tibial nerve', es: 'Nervio tibial' }), Tb, SARI],
      ], { olcek: 0.5, uzaklik: 0.04 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Lokal anestezik yayılımı', en: 'Local anesthetic spread', es: 'Distribución del anestésico local' }),
      metin: L({
        tr: 'İlaç, iğne lateralden mediale geri çekilirken parça parça verilir ve arter ile femur arasındaki aralığı doldurur. Diz arka ağrısını azaltırken motor gücü büyük ölçüde korur; diz artroplastisinde çoğunlukla adduktor kanal bloğu ile birlikte kullanılır. İlacın ortak peroneal sinire yayılması ayak düşüklüğüne, tibial sinire yayılması plantar fleksiyon güçsüzlüğüne yol açabilir. İlaç ve hacim kurum protokolüne göre belirlenir.',
        en: 'The LA is injected in aliquots as the needle is withdrawn from lateral to medial, filling the interval between the artery and the femur. It reduces posterior knee pain while largely preserving motor strength; in knee arthroplasty it is usually combined with an adductor canal block. Spread of LA to the common peroneal nerve can cause foot drop, and to the tibial nerve, weakness of plantar flexion. Drug and volume follow institutional protocol.',
        es: 'El AL se administra de forma fraccionada mientras la aguja se retira de lateral a medial, llenando el espacio entre la arteria y el fémur. Reduce el dolor posterior de la rodilla preservando en gran medida la fuerza motora; en la artroplastia de rodilla suele combinarse con un bloqueo del canal aductor. La difusión del AL al nervio peroneo común puede causar pie caído, y al nervio tibial, debilidad de la flexión plantar. El fármaco y el volumen se ajustan al protocolo institucional.',
      }),
      katman: katmanYakin,
      vurgu: [ART],
      odak,
      goster: ['prob', 'kesit', 'igne', 'hedef', 'la'],
      probSaydam: true,
      etiket: etiketler(yakin, [
        [L({ tr: 'Lokal anestezik\narter ile femur arasında', en: 'Local anesthetic\nbetween artery and femur', es: 'Anestésico local\nentre arteria y fémur' }), T, CAMGOBEGI],
        [L({ tr: 'Popliteal arter', en: 'Popliteal artery', es: 'Arteria poplítea' }), Ak, KIRMIZI],
        [L({ tr: 'Tibial sinir', en: 'Tibial nerve', es: 'Nervio tibial' }), Tb, SARI],
      ], { olcek: 0.5, uzaklik: 0.04 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
  ];

  const olcum = {
    derinlikCm, aciDer, hedefDerinlikCm, arterDerinlikCm, girisProbKenariCm, tibUzakCm, patUstKonCm,
    metin: L({
      tr: `hedef derinliği ≈ ${fmt(hedefDerinlikCm)} cm, giriş–hedef ≈ ${fmt(derinlikCm)} cm, iğne–deri açısı ≈ ${Math.round(aciDer)}°; seviye patella tabanının ≈ ${fmt(patUstKonCm)} cm üstü`,
      en: `target depth ≈ ${fmt(hedefDerinlikCm)} cm, entry-to-target ≈ ${fmt(derinlikCm)} cm, needle–skin angle ≈ ${Math.round(aciDer)}°; level ≈ ${fmt(patUstKonCm)} cm above the base of the patella`,
      es: `profundidad del objetivo ≈ ${fmt(hedefDerinlikCm)} cm, entrada–objetivo ≈ ${fmt(derinlikCm)} cm, ángulo aguja–piel ≈ ${Math.round(aciDer)}°; nivel ≈ ${fmt(patUstKonCm)} cm por encima de la base de la rótula`,
    }),
    kesitBulundu: { arter: !!kesit(ART, 0.004), ven: !!Vk, femur: !!Fm, tibial: !!Tb },
  };
  const usgYapilar = new Map([[Fm, FEM], [Ak, ART], [Vk, VEN], [Tb, TIB], [Pr, PER], [Sm, [SM, ST]], [Sr, [SAR, GR]], [Vm, VM]]);
  return { grup, objects, usgYapilar, geriCek: arterHizasi, steps, etiketleriKur: etiketKurucu(steps), olcum, P, noktalar: { S, E, T, A, Ak, Tb, Fm } };
}
