// PENG bloğu (PEricapsular Nerve Group): AİİS ile iliopubik eminens arasında, psoas tendonu ile pubik ramus arası plan
import * as THREE from 'three';
import { Arac, V, fmt, RENK, etiketKurucu, etiketler, kamera } from '../blok.js';
import { L } from '../dil.js';

export default {
  id: 'peng',
  ad: L({ tr: 'PENG bloğu (perikapsüler)', en: 'PENG block (pericapsular)', es: 'Bloqueo PENG (pericapsular)' }),
  kisa: 'PENG',
  grup: L({ tr: 'Alt ekstremite', en: 'Lower limb', es: 'Miembro inferior' }),
  bolge: 'femoral',
  yatis: 'sirtustu',
  katmanAdlari: { fasya: L({ tr: 'Fasya iliaka', en: 'Fascia iliaca', es: 'Fascia ilíaca' }) },
  kur,
};

const PS = 'Psoas_majorr';
const IL = 'Iliacus_muscler';
const FN = 'Femoral_nerver';
const FA = 'Femoral_arteryr';
const EIA = 'External_iliac_arteryr';
const FV = 'Femoral_veinr';
const EIV = 'External_iliac_veinr';
const KEMIK = 'Hip_boner';
const KAPSUL = 'Articular_capsule_of_hip_jointr';
const BAGLAR = ['Transverse_part_of_iliofemoral_ligamentr', 'Descending_part_of_iliofemoral_ligamentr', 'Pubofemoral_ligamentr'];
const OBT = 'Obturator_nerver';
const RF = 'Rectus_femoris_muscler';
const SA = 'Sartorius_muscler';

function kur(anat, isaretler) {
  const a = new Arac(anat);
  const { SARI, KIRMIZI, MAVI, BEYAZ, PEMBE, CAMGOBEGI, KAS, KEMIK: KEMIKR, PROB, KESIT } = RENK;
  const sias = V(isaretler.sias);
  const pt = V(isaretler.tuberkulumPubikum);
  const aiis = V(isaretler.sais);
  const ipe = V(isaretler.ipe);
  const kemik = anat.parts.get(KEMIK);
  const kemikVur = (from, dir) => { a.ray.set(from, dir); return a.ray.intersectObject(kemik, false)[0]?.point.clone() || null; };

  // Prob: AİİS ile İPE arasının üzerinde; uzun ekseni AİİS–İPE hattında (pubik ramusla hizalı), işaret laterale (iğne tarafı)
  const orta = aiis.clone().lerp(ipe, 0.5);
  const P0 = a.probYerlestir(orta, new THREE.Vector3(0, 0, 1), aiis.clone().sub(ipe), { enCokDer: 15, bas: 0.15 });
  // Kesit düzlemi AİİS ve İPE'nin ikisini de içersin: u = İPE→AİİS, n = deri normalinin u'ya dik bileşeni
  const u = aiis.clone().sub(ipe).normalize();
  const n = P0.n.clone().addScaledVector(u, -P0.n.dot(u)).normalize();
  const S = a.deriVur(orta.clone().addScaledVector(n, 0.15), n.clone().negate())?.p || P0.S;
  const P = { S, n, b: n.clone().negate(), u, mz: u.clone().cross(n).normalize() };
  const { b, mz } = P;
  const kesit = a.kesitci(P, { derinlik: 0.07 });
  const transversAciDer = THREE.MathUtils.radToDeg(Math.asin(Math.min(1, Math.abs(u.y))));

  // Kesitteki yapılar
  const duzlemde = (p) => p.clone().addScaledVector(mz, -p.clone().sub(S).dot(mz));
  const aiisK = duzlemde(aiis);
  const ipeK = duzlemde(ipe);
  const ipeYuzey = kemikVur(ipeK.clone().addScaledVector(n, 0.06), b) || ipeK;
  const Il = kesit(IL, 0.003, (v) => v.distanceTo(aiis) < 0.025);
  const Fa = kesit([FA, EIA]);
  const Fv = kesit([FV, EIV]);
  const Fn = kesit(FN);
  const Ke = kesit(KEMIK, 0.003);

  // AİİS–İPE oluğunun ortasından biraz mediale; uç ramus korteksinin hemen önünde
  const tabanNokta = aiisK.clone().lerp(ipeK, 0.6);
  const kemikT = kemikVur(tabanNokta.clone().addScaledVector(n, 0.06), b) || ipeK;
  const T = kemikT.clone().addScaledVector(n, 0.0015);
  // Kaynak GLB ayrı bir tendon içermiyor. Yalnız bu derste, İPE'nin
  // lateralindeki olukta kısa bir tendon segmentini şematik olarak göster.
  const Ps = T.clone().addScaledVector(u, -0.0035).addScaledVector(n, 0.0068);
  const tendon = new THREE.SphereGeometry(1, 32, 20);
  tendon.scale(0.005, 0.0024, 0.011);
  tendon.applyMatrix4(new THREE.Matrix4().makeBasis(u, n, mz).setPosition(Ps));
  const parca = new THREE.Mesh(tendon, new THREE.MeshStandardMaterial({ color: 0xf1d9ae }));
  parca.name = 'Psoas_tendon_schematic';
  parca.userData = {
    layer: 'bag', baseColor: 0xf1d9ae, baseOpacity: 1, konumTuretilmis: true,
    ad: L({ tr: 'Psoas tendonu (şematik)', en: 'Psoas tendon (schematic)', es: 'Tendón del psoas (esquemático)' }),
  };
  anat.parts.set(parca.name, parca);
  anat.byLayer.bag.push(parca);
  anat.root.add(parca);
  const ig = a.igneYolu(P, T, { aci: 40, enCok: 0.03 });
  const { E, derinlikCm, aciDer, girisProbKenariCm } = ig;
  const hedefDerinlikCm = T.clone().sub(S).dot(b) * 100;
  const arterDerinlikCm = Fa ? Fa.clone().sub(S).dot(b) * 100 : null;
  const sinirDerinlikCm = Fn ? Fn.clone().sub(S).dot(b) * 100 : null;
  // Hedefin AİİS–İPE hattındaki yeri (0 = AİİS, 1 = İPE)
  const hat = ipeK.clone().sub(aiisK);
  const hatOran = T.clone().sub(aiisK).dot(hat) / hat.lengthSq();

  const nabizSk = Fa ? a.deriVur(Fa.clone().add(new THREE.Vector3(0, 0, 0.15)), new THREE.Vector3(0, 0, -1)) : null;
  const siasDeri = a.deriVur(sias.clone().add(new THREE.Vector3(0, 0, 0.1)), new THREE.Vector3(0, 0, -1))?.p || sias;
  const { grup, objects } = a.nesneler(P, {
    E, T,
    kesitDerinlik: 0.065,
    la: { tohum: [T], boyut: new THREE.Vector3(0.018, 0.006, 0.013), kas: 7, pay: 0.00036, plan: [KEMIK], engel: [parca.name] },
    isaretler: [[siasDeri, 0xffe14d], [pt, 0xffe14d], [nabizSk?.p, 0xff5a4d], [S, 0x35e07a]],
  });

  // ---- Etiket noktaları ----
  const kapsulOn = a.uc(KAPSUL, new THREE.Vector3(0, 0, 1), () => true, 0.15);
  const psoasTendon = Ps;
  const ilOn = a.uc(IL, new THREE.Vector3(0, 0, 1), (v) => v.distanceTo(aiis) < 0.03, 0.2);
  const fnYer = a.merkez(FN, (v) => Math.abs(v.y - ipe.y) < 0.006);
  const faYer = a.merkez([FA, EIA], (v) => Math.abs(v.y - ipe.y) < 0.006);
  const obtYer = a.merkez(OBT, (v) => Math.abs(v.y - ipe.y - 0.01) < 0.008);
  const probUst = S.clone().addScaledVector(n, 0.1);
  const isaretNokta = S.clone().addScaledVector(u, 0.0215).addScaledVector(n, 0.011);
  const kesitNokta = S.clone().addScaledVector(b, 0.04).addScaledVector(u, -0.019);

  // ---- Kameralar: hastanın sağında; kesit transvers-oblik olduğundan önden-kaudalden ----
  const genel = kamera(S.clone().add(new THREE.Vector3(0.02, 0.0, -0.01)), new THREE.Vector3(-0.3, -0.05, 0.95), 0.5);
  const ortaK = kamera(T.clone().add(new THREE.Vector3(0.005, 0.0, 0.0)), new THREE.Vector3(-0.35, -0.45, 0.82), 0.28);
  // yakın: kesit düzlemine kaudal taraftan, önden (düzlem normali −mz kaudale bakar)
  const kaudal = mz.y < 0 ? mz.clone() : mz.clone().negate();
  const yakinHedef = T.clone().lerp(S, 0.45).lerp(E, 0.15);
  const yakin = kamera(yakinHedef, kaudal.multiplyScalar(0.7).add(n.clone().multiplyScalar(0.7)).add(new THREE.Vector3(-0.15, 0, 0)), 0.24);

  const odak = [PS, IL, FN, FA, EIA, FV, EIV, OBT, KAPSUL, ...BAGLAR];
  const katmanYakin = { deri: 0.25, kas: 0.4, fasya: 0, arter: 1, ven: 0.8, sinir: 1, kemik: 0.85, bag: 0.8 };

  const steps = [
    {
      baslik: L({ tr: 'Pozisyon ve yüzey işaretleri', en: 'Positioning and surface landmarks', es: 'Posición y referencias de superficie' }),
      metin: L({
        tr: 'Hasta sırtüstü, bacak düz. SİAS, tüberkülum pubikum ve femoral nabız işaretlenir. AİİS, SİAS\'ın inferomedialinde ve derindedir; palpe edilemez, ultrasonla bulunur. Prob önce inguinal ligamentin hemen distalinde, AİİS üzerinde transvers konur.',
        en: 'Patient supine, leg straight. Mark the ASIS, pubic tubercle and femoral pulse. The AIIS lies inferomedial and deep to the ASIS; it cannot be palpated and is located with ultrasound. The probe is first placed transversely over the AIIS, just distal to the inguinal ligament.',
        es: 'Paciente en decúbito supino, pierna extendida. Se marcan la EIAS, el tubérculo púbico y el pulso femoral. La EIAI está inferomedial y profunda respecto a la EIAS; no es palpable y se localiza con ecografía. La sonda se coloca primero en transversal sobre la EIAI, justo distal al ligamento inguinal.',
      }),
      katman: { deri: 1, kemik: 0.85, bag: 1 },
      vurgu: [],
      goster: ['isaretler'],
      etiket: etiketler(genel, [
        [L({ tr: 'SİAS', en: 'ASIS', es: 'EIAS' }), siasDeri, SARI, -0.07, 0.05],
        [L({ tr: 'Tüberkülum pubikum', en: 'Pubic tubercle', es: 'Tubérculo púbico' }), pt, SARI, 0.07, -0.03],
        [L({ tr: 'Femoral nabız', en: 'Femoral pulse', es: 'Pulso femoral' }), nabizSk?.p, KIRMIZI, 0.07, 0.04],
        [L({ tr: 'AİİS (derinde)', en: 'AIIS (deep)', es: 'EIAI (profunda)' }), aiis, BEYAZ, -0.08, -0.03],
        [L({ tr: 'Prob yeri', en: 'Probe position', es: 'Posición de la sonda' }), S, PROB, -0.02, -0.08],
      ]),
      kamera: genel,
    },
    {
      baslik: L({ tr: 'Kalça ön kapsülü ve komşuları', en: 'Anterior hip capsule and neighbours', es: 'Cápsula anterior de la cadera y estructuras vecinas' }),
      metin: L({
        tr: 'Kalça ekleminin ön kapsülü femoral, obturator ve aksesuar obturator sinirlerin eklem dallarıyla innerve edilir. Femoral ve aksesuar obturator sinirlerin yüksek eklem dalları AİİS ile iliopubik eminens (İPE) arasındaki olukta, psoas tendonunun derininde kapsüle ulaşır; obturator sinirin dalları daha inferomedialden gelir (eklem dalları kaynak veride ayrı model olarak yok). Psoas tendonu İPE’nin hemen lateralinden geçer; lateralinde iliak kas bulunur. Yüzeyelde femoral sinir iliopsoasın üzerindedir; femoral arter ve ven onun medialindedir.',
        en: 'The anterior hip capsule is innervated by articular branches of the femoral, obturator and accessory obturator nerves. The high articular branches of the femoral and accessory obturator nerves reach the capsule in the groove between the AIIS and the iliopubic eminence (IPE), deep to the psoas tendon; the obturator branches arrive more inferomedially (the articular branches are not modelled separately in the source data). The psoas tendon passes just lateral to the IPE; lateral to it lies the iliacus muscle. Superficially, the femoral nerve lies on the iliopsoas, with the femoral artery and vein medial to it.',
        es: 'La cápsula anterior de la cadera está inervada por ramas articulares de los nervios femoral, obturador y obturador accesorio. Las ramas articulares altas de los nervios femoral y obturador accesorio llegan a la cápsula en el surco entre la EIAI y la eminencia iliopúbica (EIP), profundas al tendón del psoas; las ramas del obturador llegan desde una posición más inferomedial (las ramas articulares no están modeladas por separado en los datos de origen). El tendón del psoas pasa justo lateral a la EIP; lateral a él está el músculo ilíaco. En superficie, el nervio femoral descansa sobre el iliopsoas, y la arteria y la vena femorales están mediales a él.',
      }),
      katman: { deri: 0.2, kas: 0.55, fasya: 0, arter: 1, ven: 0.8, sinir: 1, kemik: 1, bag: 0.4 },
      vurgu: [KAPSUL, ...BAGLAR],
      odak,
      goster: [],
      etiket: etiketler(ortaK, [
        [L({ tr: 'Kalça ön kapsülü', en: 'Anterior hip capsule', es: 'Cápsula anterior de la cadera' }), kapsulOn, BEYAZ],
        [L({ tr: 'AİİS', en: 'AIIS', es: 'EIAI' }), aiis, BEYAZ],
        [L({ tr: 'İliopubik eminens', en: 'Iliopubic eminence', es: 'Eminencia iliopúbica' }), ipe, BEYAZ],
        [L({ tr: 'Psoas tendonu', en: 'Psoas tendon', es: 'Tendón del psoas' }), psoasTendon, KAS],
        [L({ tr: 'İliak kas', en: 'Iliacus muscle', es: 'Músculo ilíaco' }), ilOn, KAS],
        [L({ tr: 'Femoral sinir', en: 'Femoral nerve', es: 'Nervio femoral' }), fnYer, SARI],
        [L({ tr: 'Femoral arter', en: 'Femoral artery', es: 'Arteria femoral' }), faYer, KIRMIZI],
        [L({ tr: 'Obturator sinir\n(pelvis içinde)', en: 'Obturator nerve\n(within pelvis)', es: 'Nervio obturador\n(intrapélvico)' }), obtYer, SARI],
      ], { olcek: 0.65, uzaklik: 0.055 }),
      etiketOlcek: 0.65,
      kamera: ortaK,
    },
    {
      baslik: L({ tr: 'Sono-anatomi', en: 'Sonoanatomy', es: 'Sonoanatomía' }),
      metin: L({
        tr: 'Kesitte derinde parlak kemik çizgisi: lateralde AİİS, medialde iliopubik eminens. Psoas tendonu İPE’nin hemen lateralinde hiperekoik ve oval görünür. Modelde tendonun bu bölümü şematiktir. İliak kas AİİS üzerindedir. Femoral arter daha yüzeyelde ve medialdedir, Doppler ile doğrulanır; femoral sinir arterin lateralinde, iliopsoasın üzerindedir.',
        en: 'Deep in the image lies the bright bony line: AIIS laterally, iliopubic eminence medially. Just lateral to the IPE, the psoas tendon appears as a hyperechoic oval. This segment is schematic in the model. Iliacus lies over the AIIS. The femoral artery is more superficial and medial and is confirmed with Doppler; the femoral nerve lies lateral to the artery, on the iliopsoas.',
        es: 'En profundidad se ve la línea ósea brillante: EIAI lateral y eminencia iliopúbica medial. El tendón del psoas se ve como un óvalo hiperecoico justo lateral a la EIP. Este segmento es esquemático en el modelo. Lateralmente, sobre la EIAI, se ve el músculo ilíaco. La arteria femoral está más superficial y medial y se confirma con Doppler; el nervio femoral está lateral a la arteria, sobre el iliopsoas.',
      }),
      katman: katmanYakin,
      vurgu: [parca.name],
      odak,
      goster: ['kesit'],
      etiket: etiketler(yakin, [
        [L({ tr: 'AİİS', en: 'AIIS', es: 'EIAI' }), aiisK, BEYAZ],
        [L({ tr: 'İliopubik eminens', en: 'Iliopubic eminence', es: 'Eminencia iliopúbica' }), ipeYuzey, BEYAZ],
        [L({ tr: 'Psoas tendonu', en: 'Psoas tendon', es: 'Tendón del psoas' }), Ps, KAS],
        [L({ tr: 'İliak kas', en: 'Iliacus muscle', es: 'Músculo ilíaco' }), Il, KAS],
        [L({ tr: 'Femoral arter', en: 'Femoral artery', es: 'Arteria femoral' }), Fa, KIRMIZI],
        [L({ tr: 'Femoral sinir', en: 'Femoral nerve', es: 'Nervio femoral' }), Fn, SARI],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Prob yerleşimi', en: 'Probe placement', es: 'Colocación de la sonda' }),
      metin: L({
        tr: `Lineer (ya da derin hastada konveks) prob AİİS üzerinde transvers konur, sonra medial ucu kaudale gelecek şekilde döndürülerek pubik ramusla hizalanır (kaynaklarda ~45°). Bu modelde AİİS–İPE hattı transvers düzlemle ≈ ${Math.round(transversAciDer)}° açı yapıyor. Prob işareti laterale bakar.`,
        en: `A linear probe (or a curvilinear probe when the target is deep) is placed transversely over the AIIS, then rotated so that its medial end moves caudally, aligning it with the pubic ramus (~45° in the literature). In this model the AIIS–IPE line makes an angle of ≈ ${Math.round(transversAciDer)}° with the transverse plane. The probe marker faces lateral.`,
        es: `Se coloca una sonda lineal (o una sonda convexa cuando el objetivo es profundo) en transversal sobre la EIAI y luego se rota de modo que su extremo medial se dirija caudalmente, alineándola con la rama púbica (~45° en la literatura). En este modelo la línea EIAI–EIP forma un ángulo de ≈ ${Math.round(transversAciDer)}° con el plano transversal. La marca de la sonda mira hacia lateral.`,
      }),
      katman: katmanYakin,
      vurgu: [],
      odak,
      goster: ['prob', 'kesit'],
      probSaydam: true,
      etiket: etiketler(yakin, [
        [L({ tr: 'Lineer prob', en: 'Linear probe', es: 'Sonda lineal' }), probUst, BEYAZ],
        [L({ tr: 'Prob işareti → lateral', en: 'Probe marker → lateral', es: 'Marca de la sonda → lateral' }), isaretNokta, PROB],
        [L({ tr: 'USG kesit düzlemi', en: 'US scan plane', es: 'Plano de corte ecográfico' }), kesitNokta, KESIT],
        [L({ tr: 'Psoas tendonu', en: 'Psoas tendon', es: 'Tendón del psoas' }), Ps, KAS],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'İğne giriş noktası ve yolu', en: 'Needle entry point and trajectory', es: 'Punto de entrada y trayectoria de la aguja' }),
      metin: L({
        tr: `In-plane, lateralden mediale: iğne probun lateral ucundan girer, AİİS'in üzerinden geçerek ucu psoas tendonu ile pubik ramus arasındaki musküloskeletal plana, kemiğe temas edecek şekilde yerleştirilir. Femoral sinir ve arter yüzeyelde kalır${sinirDerinlikCm ? ` (bu modelde sinir hedefin ≈ ${fmt(hedefDerinlikCm - sinirDerinlikCm)} cm yüzeyelinde)` : ''}. Bu modelde giriş–hedef ≈ ${fmt(derinlikCm)} cm, deriyle açı ≈ ${Math.round(aciDer)}°, hedef derinliği ≈ ${fmt(hedefDerinlikCm)} cm.`,
        en: `In-plane, lateral to medial: the needle enters at the lateral end of the probe, passes over the AIIS, and its tip is placed in the musculoskeletal plane between the psoas tendon and the pubic ramus, in contact with bone. The femoral nerve and artery remain superficial${sinirDerinlikCm ? ` (in this model the nerve is ≈ ${fmt(hedefDerinlikCm - sinirDerinlikCm)} cm superficial to the target)` : ''}. In this model entry-to-target ≈ ${fmt(derinlikCm)} cm, angle to skin ≈ ${Math.round(aciDer)}°, target depth ≈ ${fmt(hedefDerinlikCm)} cm.`,
        es: `En plano, de lateral a medial: la aguja entra por el extremo lateral de la sonda, pasa sobre la EIAI y su punta se coloca en el plano musculoesquelético entre el tendón del psoas y la rama púbica, en contacto con el hueso. El nervio y la arteria femorales quedan superficiales${sinirDerinlikCm ? ` (en este modelo el nervio está ≈ ${fmt(hedefDerinlikCm - sinirDerinlikCm)} cm superficial al objetivo)` : ''}. En este modelo entrada–objetivo ≈ ${fmt(derinlikCm)} cm, ángulo con la piel ≈ ${Math.round(aciDer)}°, profundidad del objetivo ≈ ${fmt(hedefDerinlikCm)} cm.`,
      }),
      katman: katmanYakin,
      vurgu: [],
      odak,
      goster: ['prob', 'kesit', 'igne', 'giris', 'hedef'],
      probSaydam: true,
      etiket: etiketler(yakin, [
        [L({
          tr: `İğne giriş noktası\nprob kenarının ~${fmt(girisProbKenariCm)} cm lateralı`,
          en: `Needle entry point\n~${fmt(girisProbKenariCm)} cm lateral to probe edge`,
          es: `Punto de entrada de la aguja\n~${fmt(girisProbKenariCm)} cm lateral al borde de la sonda`,
        }), E, PEMBE],
        [`≈ ${fmt(derinlikCm)} cm · ${Math.round(aciDer)}°`, E.clone().lerp(T, 0.5), BEYAZ],
        [L({ tr: 'Hedef: psoas tendonu ile\npubik ramus arası', en: 'Target: between psoas\ntendon and pubic ramus', es: 'Objetivo: entre el tendón\ndel psoas y la rama púbica' }), T, CAMGOBEGI],
        [L({ tr: 'Femoral arter', en: 'Femoral artery', es: 'Arteria femoral' }), Fa, KIRMIZI],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Lokal anestezik yayılımı', en: 'Local anesthetic spread', es: 'Distribución del anestésico local' }),
      metin: L({
        tr: 'Negatif aspirasyondan sonra enjeksiyon psoas tendonunu kemikten kaldırır; ilaç tendonun altında kapsülün önünde yayılarak eklem dallarını hedefler. Amaç motor koruyucu analjezidir; ancak yüksek hacimlerde ilacın femoral sinire ulaşıp kuadriseps güçsüzlüğü yapabildiği bildirilmiştir. İlaç ve hacim kurum protokolüne göre belirlenir.',
        en: 'After negative aspiration, the injection lifts the psoas tendon off the bone; the LA spreads beneath the tendon, anterior to the capsule, targeting the articular branches. The aim is motor-sparing analgesia; however, with high volumes the LA has been reported to reach the femoral nerve and cause quadriceps weakness. Drug and volume follow institutional protocol.',
        es: 'Tras aspiración negativa, la inyección separa el tendón del psoas del hueso; el AL se distribuye bajo el tendón, por delante de la cápsula, con el objetivo de alcanzar las ramas articulares. El objetivo es una analgesia con preservación motora; sin embargo, con volúmenes altos se ha descrito que el AL alcanza el nervio femoral y produce debilidad del cuádriceps. El fármaco y el volumen se ajustan al protocolo institucional.',
      }),
      katman: katmanYakin,
      vurgu: [parca.name],
      odak,
      goster: ['prob', 'kesit', 'igne', 'hedef', 'la'],
      probSaydam: true,
      etiket: etiketler(yakin, [
        [L({ tr: 'Lokal anestezik\npsoas tendonu altında', en: 'Local anesthetic\nbeneath psoas tendon', es: 'Anestésico local\nbajo el tendón del psoas' }), T, CAMGOBEGI],
        [L({ tr: 'Psoas tendonu', en: 'Psoas tendon', es: 'Tendón del psoas' }), Ps, KAS],
        [L({ tr: 'İliopubik eminens', en: 'Iliopubic eminence', es: 'Eminencia iliopúbica' }), ipeYuzey, BEYAZ],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
  ];

  const olcum = {
    derinlikCm, aciDer, hedefDerinlikCm, arterDerinlikCm, sinirDerinlikCm, girisProbKenariCm, transversAciDer, hatOran,
    aiisIpeCm: aiis.distanceTo(ipe) * 100,
    metin: L({
      tr: `hedef (psoas tendonu altı) derinliği ≈ ${fmt(hedefDerinlikCm)} cm, giriş–hedef ≈ ${fmt(derinlikCm)} cm, iğne–deri açısı ≈ ${Math.round(aciDer)}°`,
      en: `target (beneath psoas tendon) depth ≈ ${fmt(hedefDerinlikCm)} cm, entry-to-target ≈ ${fmt(derinlikCm)} cm, needle–skin angle ≈ ${Math.round(aciDer)}°`,
      es: `profundidad del objetivo (bajo el tendón del psoas) ≈ ${fmt(hedefDerinlikCm)} cm, entrada–objetivo ≈ ${fmt(derinlikCm)} cm, ángulo aguja–piel ≈ ${Math.round(aciDer)}°`,
    }),
    kesitBulundu: { psoas: !!Ps, iliakus: !!Il, arter: !!Fa, sinir: !!Fn, kemik: !!Ke },
  };
  const usgYapilar = new Map([[aiisK, KEMIK], [ipeYuzey, KEMIK], [Ps, 'Psoas_tendon_schematic'], [Il, IL], [Fa, [FA, EIA]], [Fv, [FV, EIV]], [Fn, FN]]);
  return { grup, objects, usgYapilar, steps, etiketleriKur: etiketKurucu(steps), olcum, P, noktalar: { S, E, T, Ps, Il, Fa, Fv, Fn, Ke, aiis, ipe, aiisK, ipeK } };
}
