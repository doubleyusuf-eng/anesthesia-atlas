// Adduktor kanal bloğu (safen sinir; uyluk ortası, sartorius altında femoral arterin lateralı)
import * as THREE from 'three';
import { Arac, fmt, RENK, etiketKurucu, etiketler, kamera } from '../blok.js';
import { L } from '../dil.js';

export default {
  id: 'adduktor',
  ad: L({ tr: 'Adduktor kanal bloğu', en: 'Adductor canal block', es: 'Bloqueo del canal aductor' }),
  kisa: L({ tr: 'Adduktor kanal', en: 'Adductor canal', es: 'Canal aductor' }),
  grup: L({ tr: 'Alt ekstremite', en: 'Lower limb', es: 'Miembro inferior' }),
  bolge: 'uyluk',
  yatis: 'sirtustu',
  kur,
};

const ART = 'Femoral_arteryr';
const VEN = 'Femoral_veinr';
const SAF = 'Saphenous_nerver';
const SAR = 'Sartorius_muscler';
const VM = 'Vastus_medialis_muscler';
const AL = 'Adductor_longusr';
const AM = 'Adductor_magnusr';

function kur(anat) {
  const a = new Arac(anat);
  const { SARI, KIRMIZI, MAVI, BEYAZ, PEMBE, CAMGOBEGI, KAS, KEMIK, PROB, KESIT } = RENK;

  // Femoral üçgen apeksi: sartoriusun medial kenarının adduktor longusun medial kenarını çaprazladığı seviye
  const ys = a.verts(ART).map((v) => v.y);
  const yUst = Math.max(...ys), yAlt = Math.min(...ys);
  const medKenar = (name, y) => {
    let m = -Infinity;
    for (const v of a.verts(name)) if (Math.abs(v.y - y) < 0.004 && v.x > m) m = v.x;
    return m;
  };
  let apeks = null;
  for (let y = yUst - 0.01; y > yAlt; y -= 0.005) {
    const s = medKenar(SAR, y), l = medKenar(AL, y);
    if (s > -Infinity && l > -Infinity && s >= l) { apeks = y; break; }
  }
  const hiatus = Math.max(...a.verts('Popliteal_arteryr').map((v) => v.y));
  if (apeks === null) apeks = hiatus + 0.12;
  const yL = Math.min(apeks - 0.025, (apeks + hiatus) / 2);
  const A = a.merkez(ART, (v) => Math.abs(v.y - yL) < 0.005);

  // Prob: uyluğun anteromedial yüzünde transvers; iğne anterolateral uçtan
  const P = a.probYerlestir(A, new THREE.Vector3(0.55, 0, 0.85), new THREE.Vector3(-0.85, 0, 0.55), { bas: 0.12, enCokDer: 25 });
  const { S, n, b, u } = P;
  const kesit = a.kesitci(P, { derinlik: 0.06 });
  const Ak = kesit(ART) || A;
  const Vk = kesit(VEN);
  // Kaynak modelde safen sinir bu seviyede arterin medialinde (iğnenin karşı tarafında) kalıyor.
  // Ders kitabındaki yerine, arterin anterolateraline ve sartoriusun altına taşınır (türetilmiş konum).
  const Sf0 = kesit(SAF, 0.004, (v) => v.distanceTo(Ak) < 0.02);
  const eksen = a.dogrultu(ART, Ak, 0.02) || P.mz.clone();
  if (Sf0) a.konumKaydir(SAF, Sf0, Ak.clone().addScaledVector(u, 0.0082).addScaledVector(b, -0.0024), eksen, { tam: 0.025, son: 0.07, yaricap: 0.0013 });
  const Sf = kesit(SAF, 0.004, (v) => v.distanceTo(Ak) < 0.02) || Sf0;
  const Sr = kesit(SAR);
  const Vm = kesit(VM);
  const Al = kesit([AL, AM]);
  const Fm = kesit('Femurr', 0.004);

  // Hedef: safen sinirin hemen lateralı, sartoriusun altında (arterin anterolateralı)
  const T = Sf ? Sf.clone().addScaledVector(u, 0.0024).addScaledVector(b, -0.001) : Ak.clone().addScaledVector(u, 0.0075).addScaledVector(b, -0.002);
  T.addScaledVector(P.mz, -T.clone().sub(S).dot(P.mz)); // tam kesit düzleminde: uç USG'de görünsün
  const ig = a.igneYolu(P, T, { enCok: 0.03 });
  const { E, derinlikCm, aciDer, girisProbKenariCm } = ig;
  const arterDerinlikCm = Ak.clone().sub(S).dot(b) * 100;

  // Yüzey: patella tabanı, uyluk ortası
  const patUst = a.uc('Patellar', new THREE.Vector3(0, 1, 0), () => true, 0.1);
  const patDeri = patUst && a.deriVur(patUst.clone().add(new THREE.Vector3(0, 0, 0.1)), new THREE.Vector3(0, 0, -1))?.p;
  const apeksNokta = a.merkez(SAR, (v) => Math.abs(v.y - apeks) < 0.005);
  const apeksDeri = apeksNokta && a.deriVur(apeksNokta.clone().addScaledVector(n, 0.12), b)?.p;

  // Safen sinirden uca doğru yükselen planı izle; lateral uzantı vastus medialis üzerinde incelsin.
  const planYon = Sf ? T.clone().sub(Sf).projectOnPlane(P.mz).normalize() : u;
  const { grup, objects } = a.nesneler(P, {
    E, T,
    kesitDerinlik: 0.055,
    // Safen sinirden vastus medialis yüzeyine doğru incelen subsartoryal yayılım
    la: {
      tohum: [T], eksenler: [planYon, P.mz.clone().cross(planYon), P.mz],
      boyut: new THREE.Vector3(0.013, 0.0045, 0.024), kas: 1, plan: [SAF, VM],
    },
    isaretler: [[patDeri, 0xffe14d], [apeksDeri, 0xffe14d], [S, 0x35e07a]],
  });

  // ---- Kameralar: önden-medialden ----
  const genel = kamera(S.clone().add(new THREE.Vector3(-0.02, 0.0, 0)), new THREE.Vector3(0.25, 0.25, 1), 0.65);
  const orta = kamera(Ak.clone(), new THREE.Vector3(0.35, 0.3, 0.9), 0.32);
  const yakin = kamera(Ak.clone().lerp(S, 0.35), new THREE.Vector3(0.3, 0.45, 0.85), 0.26);

  const probUst = S.clone().addScaledVector(n, 0.1);
  const isaretNokta = S.clone().addScaledVector(u, 0.0215).addScaledVector(n, 0.011);
  const kesitNokta = S.clone().addScaledVector(b, 0.045).addScaledVector(u, -0.019);
  const odak = [ART, VEN, SAF, SAR, VM, AL, AM, 'Femoral_nerver'];
  const apeksUzaklikCm = (apeks - yL) * 100;
  const patUzaklikCm = patUst ? (yL - patUst.y) * 100 : null;

  const steps = [
    {
      baslik: L({ tr: 'Pozisyon ve yüzey işaretleri', en: 'Positioning and surface landmarks', es: 'Posición y referencias de superficie' }),
      metin: L({
        tr: `Hasta sırtüstü, bacak hafif dış rotasyon ve abduksiyonda, diz hafif fleksiyonda. Prob uyluğun orta üçte birinde, anteromedial yüze konur. Bu modelde blok seviyesi patella tabanının ≈ ${patUzaklikCm ? fmt(patUzaklikCm) : '—'} cm proksimalinde, femoral üçgen apeksinin ≈ ${fmt(apeksUzaklikCm)} cm distalindedir.`,
        en: `Patient supine, leg slightly externally rotated and abducted, knee slightly flexed. The probe is placed on the anteromedial aspect of the mid-third of the thigh. In this model the block level is ≈ ${patUzaklikCm ? fmt(patUzaklikCm) : '—'} cm proximal to the base of the patella and ≈ ${fmt(apeksUzaklikCm)} cm distal to the apex of the femoral triangle.`,
        es: `Paciente en decúbito supino, pierna en ligera rotación externa y abducción, rodilla ligeramente flexionada. La sonda se coloca en la cara anteromedial del tercio medio del muslo. En este modelo el nivel del bloqueo está ≈ ${patUzaklikCm ? fmt(patUzaklikCm) : '—'} cm proximal a la base de la rótula y ≈ ${fmt(apeksUzaklikCm)} cm distal al vértice del triángulo femoral.`,
      }),
      katman: { deri: 1, kemik: 0.8 },
      vurgu: ['Patellar'],
      goster: ['isaretler'],
      etiket: etiketler(genel, [
        [L({ tr: 'Patella tabanı', en: 'Base of patella', es: 'Base de la rótula' }), patDeri, SARI, 0.07, -0.03],
        [L({ tr: 'Femoral üçgen apeksi', en: 'Apex of femoral triangle', es: 'Vértice del triángulo femoral' }), apeksDeri, SARI, 0.08, 0.04],
        [L({ tr: 'Prob seviyesi', en: 'Probe level', es: 'Nivel de la sonda' }), S, PROB, 0.09, 0.0],
      ]),
      kamera: genel,
    },
    {
      baslik: L({ tr: 'Kanalın sınırları', en: 'Boundaries of the canal', es: 'Límites del canal' }),
      metin: L({
        tr: 'Adduktor (Hunter) kanalı femoral üçgen apeksinden adduktor hiatusa uzanır. Tavanı sartorius ve altındaki vastoadduktor membran (modelde yok), lateral duvarı vastus medialis, posteromedial duvarı adduktor longus ve magnustur. İçinde femoral arter, femoral ven ve safen sinir bulunur; vastus medialis sinirinin kanalla ilişkisi değişkendir (çoğu zaman ayrı bir fasyal bölmede seyreder).',
        en: 'The adductor (Hunter\'s) canal extends from the apex of the femoral triangle to the adductor hiatus. Its roof is the sartorius with the underlying vastoadductor membrane (not in the model), its lateral wall the vastus medialis, and its posteromedial wall the adductor longus and magnus. It contains the femoral artery, femoral vein and saphenous nerve; the relationship of the nerve to vastus medialis to the canal varies (it often runs in a separate fascial compartment).',
        es: 'El canal aductor (de Hunter) se extiende desde el vértice del triángulo femoral hasta el hiato aductor. Su techo es el sartorio con la membrana vastoaductora subyacente (no incluida en el modelo), su pared lateral el vasto medial y su pared posteromedial el aductor largo y el aductor mayor. Contiene la arteria femoral, la vena femoral y el nervio safeno; la relación del nervio del vasto medial con el canal es variable (a menudo discurre en un compartimento fascial separado).',
      }),
      katman: { deri: 0.35, kas: 1, sinir: 1, arter: 1, ven: 1, kemik: 0.8 },
      vurgu: [SAR],
      odak,
      goster: [],
      etiket: etiketler(orta, [
        [L({ tr: 'Sartorius (tavan)', en: 'Sartorius (roof)', es: 'Sartorio (techo)' }), a.merkez(SAR, (v) => Math.abs(v.y - yL) < 0.02), KAS],
        [L({ tr: 'Vastus medialis', en: 'Vastus medialis', es: 'Vasto medial' }), a.merkez(VM, (v) => Math.abs(v.y - yL) < 0.02), KAS],
        [L({ tr: 'Adduktor longus / magnus', en: 'Adductor longus / magnus', es: 'Aductor largo / mayor' }), a.merkez([AL, AM], (v) => Math.abs(v.y - yL) < 0.02), KAS],
        [L({ tr: 'Safen sinir', en: 'Saphenous nerve', es: 'Nervio safeno' }), a.merkez(SAF, (v) => Math.abs(v.y - yL) < 0.015), SARI],
        [L({ tr: 'Femoral arter', en: 'Femoral artery', es: 'Arteria femoral' }), a.merkez(ART, (v) => Math.abs(v.y - yL - 0.03) < 0.005), KIRMIZI],
      ], { olcek: 0.7, uzaklik: 0.05 }),
      etiketOlcek: 0.7,
      kamera: orta,
    },
    {
      baslik: L({ tr: 'Sono-anatomi', en: 'Sonoanatomy', es: 'Sonoanatomía' }),
      metin: L({
        tr: 'Sartoriusun altında femoral arter yuvarlak ve pulsatildir; femoral ven onun derinindedir (basıyla kollabe olur). Safen sinir arterin anterolateralinde küçük hiperekoik bir yapıdır, her zaman net görülmeyebilir. Hedef, sartorius ve vastoadduktor membranın derininde, arterin anterolateralindeki safen sinirin çevresidir.',
        en: 'Beneath the sartorius the femoral artery is round and pulsatile; the femoral vein lies deep to it (collapses with pressure). The saphenous nerve is a small hyperechoic structure anterolateral to the artery and may not always be clearly seen. The target is the tissue around the saphenous nerve, deep to the sartorius and vastoadductor membrane, anterolateral to the artery.',
        es: 'Bajo el sartorio, la arteria femoral es redonda y pulsátil; la vena femoral se sitúa en un plano más profundo que la arteria (se colapsa con la presión). El nervio safeno es una pequeña estructura hiperecoica anterolateral a la arteria y no siempre se ve con claridad. El objetivo es el tejido alrededor del nervio safeno, profundo al sartorio y a la membrana vastoaductora, anterolateral a la arteria.',
      }),
      katman: { deri: 0.25, kas: 0.4, sinir: 1, arter: 1, ven: 1, kemik: 0.7 },
      vurgu: [SAF],
      odak,
      goster: ['kesit'],
      etiket: etiketler(yakin, [
        [L({ tr: 'Femoral arter', en: 'Femoral artery', es: 'Arteria femoral' }), Ak, KIRMIZI],
        [L({ tr: 'Femoral ven', en: 'Femoral vein', es: 'Vena femoral' }), Vk, MAVI],
        [L({ tr: 'Safen sinir', en: 'Saphenous nerve', es: 'Nervio safeno' }), Sf, SARI],
        [L({ tr: 'Sartorius', en: 'Sartorius', es: 'Sartorio' }), Sr, KAS],
        [L({ tr: 'Vastus medialis', en: 'Vastus medialis', es: 'Vasto medial' }), Vm, KAS],
        [L({ tr: 'Adduktor kası', en: 'Adductor muscle', es: 'Músculo aductor' }), Al, KAS],
        [L({ tr: 'Femur', en: 'Femur', es: 'Fémur' }), Fm, KEMIK],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Prob yerleşimi', en: 'Probe placement', es: 'Colocación de la sonda' }),
      metin: L({
        tr: 'Lineer prob uyluğun anteromedial yüzünde transvers konur; prob işareti laterale (anterolaterale) bakar. Femoral arter femoral üçgende bulunur ve sartoriusun altında kalana kadar distale takip edilir. Sartoriusun medial kenarının adduktor longusun medial kenarını çaprazladığı nokta kanalın başlangıcıdır; blok bunun distalinde yapılır.',
        en: 'A linear probe is placed transversely on the anteromedial thigh; the probe marker faces lateral (anterolateral). The femoral artery is found in the femoral triangle and traced distally until it lies beneath the sartorius. The point where the medial border of the sartorius crosses the medial border of the adductor longus marks the start of the canal; the block is performed distal to this point.',
        es: 'Se coloca una sonda lineal en transversal sobre la cara anteromedial del muslo; la marca de la sonda mira hacia lateral (anterolateral). Se localiza la arteria femoral en el triángulo femoral y se sigue en sentido distal hasta que queda bajo el sartorio. El punto donde el borde medial del sartorio cruza el borde medial del aductor largo marca el inicio del canal; el bloqueo se realiza distal a este punto.',
      }),
      katman: { deri: 0.3, kas: 0.4, sinir: 1, arter: 1, ven: 1, kemik: 0.7 },
      vurgu: [],
      odak,
      goster: ['prob', 'kesit'],
      etiket: etiketler(yakin, [
        [L({ tr: 'Lineer prob', en: 'Linear probe', es: 'Sonda lineal' }), probUst, BEYAZ],
        [L({ tr: 'Prob işareti → lateral', en: 'Probe marker → lateral', es: 'Marca de la sonda → lateral' }), isaretNokta, PROB],
        [L({ tr: 'USG kesit düzlemi', en: 'US scan plane', es: 'Plano de corte ecográfico' }), kesitNokta, KESIT],
        [L({ tr: 'Femoral arter', en: 'Femoral artery', es: 'Arteria femoral' }), Ak, KIRMIZI],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'İğne giriş noktası ve yolu', en: 'Needle entry point and trajectory', es: 'Punto de entrada y trayectoria de la aguja' }),
      metin: L({
        tr: `In-plane, lateralden mediale: iğne probun anterolateral ucundan girer, sartoriusu geçer ve ucu arterin anterolateraline, sartorius ve vastoadduktor membranın derinine, safen sinirin yanına yerleştirilir. Bu modelde giriş–hedef ≈ ${fmt(derinlikCm)} cm, deriyle açı ≈ ${Math.round(aciDer)}°, arter derinliği ≈ ${fmt(arterDerinlikCm)} cm.`,
        en: `In-plane, lateral to medial: the needle enters at the anterolateral end of the probe, passes through the sartorius, and its tip is placed anterolateral to the artery, deep to the sartorius and vastoadductor membrane, next to the saphenous nerve. In this model entry-to-target ≈ ${fmt(derinlikCm)} cm, angle to skin ≈ ${Math.round(aciDer)}°, artery depth ≈ ${fmt(arterDerinlikCm)} cm.`,
        es: `En plano, de lateral a medial: la aguja entra por el extremo anterolateral de la sonda, atraviesa el sartorio y su punta se coloca anterolateral a la arteria, profunda al sartorio y a la membrana vastoaductora, junto al nervio safeno. En este modelo entrada–objetivo ≈ ${fmt(derinlikCm)} cm, ángulo con la piel ≈ ${Math.round(aciDer)}°, profundidad de la arteria ≈ ${fmt(arterDerinlikCm)} cm.`,
      }),
      katman: { deri: 0.3, kas: 0.4, sinir: 1, arter: 1, ven: 1, kemik: 0.7 },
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
        [L({ tr: 'Hedef: arterin lateralı,\nsartorius altı', en: 'Target: lateral to artery,\nbeneath sartorius', es: 'Objetivo: lateral a la arteria,\nbajo el sartorio' }), T, CAMGOBEGI],
        [L({ tr: 'Femoral arter', en: 'Femoral artery', es: 'Arteria femoral' }), Ak, KIRMIZI],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Lokal anestezik yayılımı', en: 'Local anesthetic spread', es: 'Distribución del anestésico local' }),
      metin: L({
        tr: 'Enjeksiyonla ilaç sartoriusun altında safen sinirin çevresinde toplanır ve arterin anterolateral kenarı boyunca kanal içinde yayılır. Blok esas olarak duyusaldır (başlıca safen sinir; vastus medialis siniri değişken biçimde etkilenir); kuadriseps gücü femoral bloğa göre büyük ölçüde korunur. Yüksek hacim ya da proksimal enjeksiyon femoral üçgene yayılıp motor bloğa yol açabilir. İlaç ve hacim kurum protokolüne göre belirlenir.',
        en: 'With injection the LA collects around the saphenous nerve beneath the sartorius and spreads along the canal at the anterolateral border of the artery. The block is mainly sensory (chiefly the saphenous nerve; the nerve to vastus medialis is variably affected); quadriceps strength is largely preserved compared with a femoral block. A high volume or a proximal injection may spread to the femoral triangle and cause motor block. Drug and volume follow institutional protocol.',
        es: 'Con la inyección, el AL se acumula alrededor del nervio safeno bajo el sartorio y se distribuye a lo largo del canal por el borde anterolateral de la arteria. El bloqueo es principalmente sensitivo (sobre todo el nervio safeno; el nervio del vasto medial se afecta de forma variable); la fuerza del cuádriceps se preserva en gran medida en comparación con el bloqueo femoral. Un volumen alto o una inyección proximal pueden extenderse al triángulo femoral y producir bloqueo motor. El fármaco y el volumen se ajustan al protocolo institucional.',
      }),
      katman: { deri: 0.25, kas: 0.4, sinir: 1, arter: 1, ven: 1, kemik: 0.7 },
      vurgu: [SAF],
      odak,
      goster: ['prob', 'kesit', 'igne', 'hedef', 'la'],
      probSaydam: true,
      etiket: etiketler(yakin, [
        [L({ tr: 'Lokal anestezik\nsafen sinirin çevresinde', en: 'Local anesthetic\naround the saphenous nerve', es: 'Anestésico local\nalrededor del nervio safeno' }), Sf || T, CAMGOBEGI],
        [L({ tr: 'Sartorius', en: 'Sartorius', es: 'Sartorio' }), Sr, KAS],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
  ];

  const olcum = {
    derinlikCm, aciDer, arterDerinlikCm, girisProbKenariCm,
    metin: L({
      tr: `arter derinliği ≈ ${fmt(arterDerinlikCm)} cm, giriş–hedef ≈ ${fmt(derinlikCm)} cm, iğne–deri açısı ≈ ${Math.round(aciDer)}°`,
      en: `artery depth ≈ ${fmt(arterDerinlikCm)} cm, entry-to-target ≈ ${fmt(derinlikCm)} cm, needle–skin angle ≈ ${Math.round(aciDer)}°`,
      es: `profundidad de la arteria ≈ ${fmt(arterDerinlikCm)} cm, entrada–objetivo ≈ ${fmt(derinlikCm)} cm, ángulo aguja–piel ≈ ${Math.round(aciDer)}°`,
    }),
    kesitBulundu: { arter: !!kesit(ART), ven: !!Vk, safen: !!Sf, sartorius: !!Sr, vastus: !!Vm },
  };
  const usgYapilar = new Map([[Ak, ART], [Vk, VEN], [Sf, SAF], [Sr, SAR], [Vm, VM], [Al, [AL, AM]], [Fm, 'Femurr']]);
  return { grup, objects, usgYapilar, steps, etiketleriKur: etiketKurucu(steps), olcum, P, noktalar: { S, E, T, Ak, Vk, Sf, Sr, apeks: new THREE.Vector3(0, apeks, 0), hiatus: new THREE.Vector3(0, hiatus, 0) } };
}
