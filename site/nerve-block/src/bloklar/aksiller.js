// Aksiller brakiyal pleksus bloğu: kol 90° abdüksiyon + dış rotasyonda; aksiller kıvrımda arter çevresindeki
// terminal sinirler (median, ulnar, radial) ve biseps–korakobrakiyalis arasındaki muskulokutan sinir.
import * as THREE from 'three';
import { Arac, fmt, RENK, etiketKurucu, etiketler, halkaGeometri, kamera, V } from '../blok.js';
import { L } from '../dil.js';

export default {
  id: 'aksiller',
  ad: L({ tr: 'Aksiller brakiyal pleksus bloğu', en: 'Axillary brachial plexus block', es: 'Bloqueo axilar del plexo braquial' }),
  kisa: L({ tr: 'Aksiller brakiyal pleksus', en: 'Axillary brachial plexus', es: 'Plexo braquial axilar' }),
  grup: L({ tr: 'Üst ekstremite', en: 'Upper limb', es: 'Miembro superior' }),
  bolge: 'kol',
  yatis: 'yatay', // geometri kur() içinde abdüksiyon + dış rotasyona döndürülür: kolun iç yüzü +y (yukarı)
  katmanAdlari: { fasya: L({ tr: 'Brakiyal fasya', en: 'Brachial fascia', es: 'Fascia braquial' }) },
  kur,
};

const ART = 'Brachial_arteryr'; // kaynak modelde aksiller kıvrım seviyesindeki arterin adı (bkz. adlar/kol.js)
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

// Kaynak koordinat: +y kraniyal (kolun uzun ekseni), +x medial (gövdeye doğru), +z anterior; kol addüksiyonda.
// Blok koordinatı: kol 90° abdüksiyon ve dış rotasyonda, masada: kolun iç (medial) yüzü → +y (yukarı, prob burada),
// distal → +x (sağ, aksilla solda), anterior (biseps) → +z (kameraya). yeni = (−eski.y, eski.x, eski.z)
// Distal taraftan bakınca kesit USG ekranıyla aynı yönde görünür: deri üstte, biseps (anterior) solda.
const DONUS = new THREE.Matrix4().set(
  0, -1, 0, 0,
  1, 0, 0, 0,
  0, 0, 1, 0,
  0, 0, 0, 1,
);

function kur(anat, isaretler) {
  const a = new Arac(anat);
  a.bolgeyiDondur(DONUS);
  const { SARI, KIRMIZI, MAVI, BEYAZ, PEMBE, CAMGOBEGI, KAS, KEMIK, PROB, KESIT } = RENK;
  const don = (p) => V(p).applyMatrix4(DONUS);

  // Seviye: pektoralis majörün humerusa yapışmasının ~2,5 cm distali (aksiller kıvrım)
  const pek = don(isaretler.pektoralisYapisma);
  const epi = don(isaretler.medialEpikondil);
  const xL = pek.x + 0.025; // distal = +x
  let A = a.merkez(ART, (v) => Math.abs(v.x - xL) < 0.004);

  // Kaynak modelde latissimus dorsi bu seviyede demetin yüzeyelini örtüyor ve biseps–korakobrakiyalis planı arterin
  // tam altında kalıyor. Latissimus arka-derine (arka aksiller kıvrım), arter birkaç mm arkaya alınır; böylece
  // muskulokutan sinirin planı arterin anterior-derininde kalır (türetilmiş konum).
  const eksX = a.dogrultu(ART, A, 0.02) || new THREE.Vector3(1, 0, 0);
  const pencere = { tam: 0.03, son: 0.09 };
  const ldM = a.merkez(KON, (v) => Math.abs(v.x - xL) < 0.004);
  if (ldM) for (const k of KON) a.konumKaydir(k, ldM, ldM.clone().add(new THREE.Vector3(0, -0.004, -0.009)), eksX, pencere);
  a.konumKaydir(ART, A, A.clone().add(new THREE.Vector3(0, 0, -0.005)), eksX, pencere);
  // Korakobrakiyalis bisepsin derinine doğru öne alınır: muskulokutan sinirin planı arterin anterior-derininde oluşur
  const cbM = a.merkez(CB, (v) => Math.abs(v.x - xL) < 0.004);
  if (cbM) a.konumKaydir(CB, cbM, cbM.clone().add(new THREE.Vector3(0, -0.002, 0.007)), eksX, pencere);
  for (const k of BIC) {
    const m = a.merkez(k, (v) => Math.abs(v.x - xL) < 0.004);
    if (m) a.konumKaydir(k, m, m.clone().add(new THREE.Vector3(0, 0, 0.0045)), eksX, pencere);
  }
  A = a.merkez(ART, (v) => Math.abs(v.x - xL) < 0.004);

  // Prob: kolun iç yüzünde (+y), arter eksenine dik; görüntünün solu (u) anterior = biseps tarafı, iğne bu uçtan
  // Prob iç yüzde, hafifçe öne (biseps tarafına) yatık: arka aksiller kıvrımın (latissimus) üzerine kaymasın
  let P = a.probYerlestir(A, new THREE.Vector3(0, 1, 0.35).normalize(), new THREE.Vector3(0, 0, 1), { bas: 0.1, enCokDer: 40 });
  const d = a.dogrultu(ART, A, 0.02);
  if (d) {
    if (d.x < 0) d.negate();
    const uh = P.n.clone().cross(d).normalize();
    if (uh.z < 0) uh.negate();
    P = a.eksenAyarla(P, uh);
    // Arteri ekranın ortasına al: ilk yerleşimde deri eğimi yüzünden oluşan yanal kaymayı gider
    const yan = A.clone().sub(P.S).dot(P.u);
    P = a.eksenAyarla(a.probYerlestir(A.clone().addScaledVector(P.u, yan), new THREE.Vector3(0, 1, 0.35).normalize(), new THREE.Vector3(0, 0, 1), { bas: 0.1, enCokDer: 40 }), uh);
  }
  const { S, n, b, u, mz } = P;
  const eksen = d || mz.clone();
  const kesit = a.kesitci(P, { derinlik: 0.035, yariGenislik: 0.025 });
  const Ak = kesit(ART, 0.004, (v) => v.distanceTo(A) < 0.012) || A;

  // Arter yarıçapı (kesitte): arterin düzleme yakın köşelerinin merkeze uzaklığı
  const yaricap = (name, merkez) => {
    const vs = a.verts(name).filter((v) => Math.abs(v.clone().sub(merkez).dot(mz)) < 0.002 && v.distanceTo(merkez) < 0.012);
    if (!vs.length) return 0.003;
    return vs.reduce((t, v) => { const r = v.clone().sub(merkez); return t + Math.hypot(r.dot(u), r.dot(b)); }, 0) / vs.length;
  };
  const rA = yaricap(ART, Ak);

  // ---- Nörovasküler demet (türetilmiş konum) ----
  // Kaynak modelde bu seviyede median ve ulnar sinir arterden ~1,5 cm uzakta, humerusa yakın; radial sinir çok arkada.
  // Ders kitabı ve ultrason düzenine göre arterin çevresine taşınır (görüntüde saat yönü; sol = anterior, üst = yüzeyel):
  // median ~11, ulnar ~1–2, radial ~5–6 (ortak tendonun üzerinde), aksiller ven ~4 (posteromedial).
  const saat = (s, uzak) => {
    const t = ((s % 12) / 12) * Math.PI * 2; // 12 = yüzeyel (−b), 9 = anterior (+u)
    return Ak.clone().addScaledVector(b, -Math.cos(t) * uzak).addScaledVector(u, -Math.sin(t) * uzak);
  };
  const tasi = (name, hedef, yaricap = null) => {
    const mev = kesit(name, 0.004);
    if (mev) a.konumKaydir(name, mev, hedef, eksen, { tam: 0.022, son: 0.075, yaricap });
  };
  const rN = 0.0019; // bu seviyede hedef sinir yarıçapı (≈ 3,8 mm çap; kaynak modelde daha ince, kalınlaştırılır)
  tasi(MED, saat(10.8, rA + rN + 0.0009), rN);
  tasi(ULN, saat(1.6, rA + rN + 0.0011), rN);
  tasi(RAD, saat(5.6, rA + rN + 0.0010), rN);
  tasi(BAZ, saat(3.9, rA + 0.0052));
  tasi(BRV, saat(3.9, rA + 0.0052)); // bazilik ile aynı yerde: aksiller ven tek lümen görünür
  // Muskulokutan sinir: kaynakta ~3,4 cm derinde; biseps ile korakobrakiyalis arasındaki plana, arterin
  // anterior-derinine (≈ 1 cm önde, ≈ 1 cm derinde) taşınır.
  tasi(MC, Ak.clone().addScaledVector(u, 0.0105).addScaledVector(b, 0.0095), 0.0019);

  const Me = kesit(MED, 0.004);
  const Ul = kesit(ULN, 0.004);
  const Ra = kesit(RAD, 0.004);
  const Ve = kesit(BAZ, 0.004) || kesit(BRV, 0.004);
  const Bi = kesit(BIC, 0.004);
  const Cb = kesit(CB, 0.004);
  const Ko = kesit(KON, 0.004);
  const Tr = kesit(TRI, 0.004);
  const Hu = kesit('Humerusr', 0.004);
  const Mc = kesit(MC, 0.004);
  const derin = (p) => (p ? p.clone().sub(S).dot(b) * 100 : null);
  const artCm = derin(Ak);
  const mcDerinCm = derin(Mc);

  // Hedef 1: arterin derin (6 saat) yüzü, radial sinirin anteriorunda; hedef 2: muskulokutan sinirin yanı
  const T = saat(6.4, rA + 0.0012);
  const T2 = Mc ? Mc.clone().addScaledVector(u, 0.0006).addScaledVector(b, -0.0028) : Ak.clone().addScaledVector(u, 0.012).addScaledVector(b, 0.008);
  // Hedef 2 (yüzeyel yönlendirme): arterin anterior-yüzeyel kenarı, median sinirin derininde (sinire ve artere değmez)
  const T3 = saat(9.8, rA + 0.0008);
  const { E, derinlikCm, aciDer, girisProbKenariCm } = a.igneYolu(P, T, { aci: 30, enCok: 0.03 });
  const mcYolCm = T2.distanceTo(E) * 100;
  const mcAciDer = THREE.MathUtils.radToDeg(Math.asin(THREE.MathUtils.clamp(T2.clone().sub(E).normalize().dot(b), -1, 1)));

  const { grup, objects } = a.nesneler(P, {
    E, T,
    kesitDerinlik: 0.035,
    // Ana LA cebi: arterin derininde, radial sinirin çevresinde
    la: { merkez: Ra ? Ra.clone().addScaledVector(u, 0.0004) : T.clone(), boyut: new THREE.Vector3(0.0032, 0.003, 0.02) },
    isaretler: [[S, 0x35e07a]],
  });

  // ---- LA halkaları (içi boş kabuk): sinir ortada görünür kalır. Ana cep radial sinirin çevresinde ----
  const IC = 0.6; // iç/dış oran: sinir (≈ 1,9 mm) halkanın içinde kalır
  objects.la.geometry = halkaGeometri(IC);
  const cep = (anahtar, merkez, boyut) => {
    if (!merkez) return;
    const m = new THREE.Mesh(halkaGeometri(IC), objects.la.material);
    m.applyMatrix4(new THREE.Matrix4().makeBasis(u, b, mz));
    m.position.copy(merkez);
    m.userData.tam = boyut;
    m.scale.copy(boyut);
    m.renderOrder = 4;
    m.onBeforeRender = () => {
      const k = objects.la.scale.x / objects.la.userData.tam.x;
      m.scale.copy(m.userData.tam).multiplyScalar(k);
    };
    objects[anahtar] = m;
    grup.add(m);
  };
  const disa = (p, uzak) => (p ? p.clone().add(p.clone().sub(Ak).setLength(uzak)) : null); // arterden dışa doğru biraz
  cep('la2', disa(Me, 0.0003), new THREE.Vector3(0.0031, 0.0029, 0.018));
  cep('la3', disa(Ul, 0.0003), new THREE.Vector3(0.0031, 0.0029, 0.018));
  cep('la4', Mc, new THREE.Vector3(0.0031, 0.0029, 0.016));
  const LA = ['la', 'la2', 'la3', 'la4'];

  // ---- İkinci iğne yönü: aynı girişten muskulokutan sinire (soluk) ----
  const dir2 = T2.clone().sub(E).normalize();
  const bas2 = E.clone().addScaledVector(dir2, -0.03);
  const L2 = T2.distanceTo(bas2);
  const igne2 = new THREE.Mesh(new THREE.CylinderGeometry(0.0007, 0.0007, L2, 10),
    new THREE.MeshStandardMaterial({ color: 0xc8ccd2, metalness: 0.6, roughness: 0.3, transparent: true, opacity: 0.3, depthWrite: false }));
  igne2.position.copy(bas2.clone().add(T2).multiplyScalar(0.5));
  igne2.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir2);
  objects.yol2 = igne2; // 'igne' ile başlamayan ad: sanal USG yalnız etkin iğneyi çizer, bunlar 3B kılavuzdur
  const hayalet = (hedef) => {
    const dir = hedef.clone().sub(E).normalize();
    const bas = E.clone().addScaledVector(dir, -0.03);
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.0006, 0.0006, hedef.distanceTo(bas), 10), igne2.material);
    m.position.copy(bas.clone().add(hedef).multiplyScalar(0.5));
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    return m;
  };
  objects.yol3 = hayalet(T3);
  const hedef3 = new THREE.Mesh(new THREE.SphereGeometry(0.0018, 16, 12), new THREE.MeshBasicMaterial({ color: 0x3ff0ff, depthTest: false, transparent: true }));
  hedef3.position.copy(T3);
  hedef3.renderOrder = 18;
  objects.hedef3 = hedef3;
  grup.add(objects.yol3, hedef3);
  const hedef2 = new THREE.Mesh(new THREE.SphereGeometry(0.0022, 16, 12), new THREE.MeshBasicMaterial({ color: 0x3ff0ff, depthTest: false, transparent: true }));
  hedef2.position.copy(T2);
  hedef2.renderOrder = 18;
  hedef2.onBeforeRender = () => hedef2.scale.copy(objects.hedef.scale);
  objects.hedef2 = hedef2;
  grup.add(igne2, hedef2);

  // ---- Şematik ortak tendon (latissimus dorsi–teres majör; türetilmiş): radial sinirin derininde parlak bant ----
  // Kaynak modelde ayrı bir tendon yapısı yok; ultrasonda radial sinirin altında eğik parlak çizgi olarak görülür.
  const kA = (Ra || T).clone().addScaledVector(b, 0.0032).addScaledVector(u, 0.004);
  const kB = kA.clone().addScaledVector(u, -0.016).addScaledVector(b, 0.0045);
  const kEks = kB.clone().sub(kA).normalize();
  const kDik = mz.clone().cross(kEks).normalize();
  const tendon = new THREE.Mesh(
    new THREE.BoxGeometry(kA.distanceTo(kB), 0.0009, 0.03),
    new THREE.MeshStandardMaterial({ color: 0xf4f1e6, roughness: 0.6, transparent: true, opacity: 0.9 }),
  );
  tendon.applyMatrix4(new THREE.Matrix4().makeBasis(kEks, kDik, mz));
  tendon.position.copy(kA.clone().lerp(kB, 0.5));
  objects.ktb = tendon;
  grup.add(tendon);
  const Ko2 = kA.clone().lerp(kB, 0.75);
  const biNokta = Ak.clone().addScaledVector(u, 0.0155).addScaledVector(b, 0.0045);
  const cbNokta = Ak.clone().addScaledVector(u, 0.004).addScaledVector(b, 0.0135);

  // ---- Kameralar: kolun iç yüzüne önden-yukarıdan; aksilla solda, dirsek sağda ----
  const kolOrta = S.clone().lerp(epi, 0.42);
  const genel = kamera(kolOrta.clone().addScaledVector(b, 0.01), new THREE.Vector3(0.05, 0.85, 0.75), 0.44);
  const orta = kamera(Ak.clone().add(new THREE.Vector3(0.012, 0, 0)), new THREE.Vector3(0.3, 0.85, 0.7), 0.25);
  // Yakın: distal taraftan, kesit düzlemine eğik bakış (kesit, iğne ve LA cepleri birlikte görünsün)
  // Hedef sola kaydırılır ki sahne, sol alttaki USG panelinin sağında kalsın
  const yonY = new THREE.Vector3(0.6, 0.85, 0.5).normalize();
  const sagY = yonY.clone().negate().cross(new THREE.Vector3(0, 1, 0)).normalize();
  const yakin = kamera(Ak.clone().addScaledVector(u, 0.004).addScaledVector(b, 0.004).addScaledVector(sagY, -0.02), yonY, 0.18);

  const probUst = S.clone().addScaledVector(n, 0.1);
  const isaretNokta = S.clone().addScaledVector(u, 0.0215).addScaledVector(n, 0.011);
  const kesitNokta = S.clone().addScaledVector(b, 0.03).addScaledVector(u, -0.016);
  const asagi = new THREE.Vector3(0, -1, 0);
  const pekDeri = a.deriVur(pek.clone().add(new THREE.Vector3(0, 0.1, 0)), asagi)?.p || pek;
  const epiDeri = a.deriVur(epi.clone().add(new THREE.Vector3(0, 0.1, 0)), asagi)?.p || epi;
  const nabizDeri = a.deriVur(Ak.clone().add(new THREE.Vector3(-0.006, 0.1, 0)), asagi)?.p;
  const seviye = (names, dx) => a.merkez(names, (v) => Math.abs(v.x - (xL + dx)) < 0.004);
  const odak = [ART, BAZ, BRV, ...SINIRLER, ...BIC, CB, ...KON];
  const katmanYakin = { deri: 0.22, kas: 0.32, fasya: 0, arter: 1, ven: 0.9, sinir: 1, kemik: 0.7 };
  const katmanUsg = { deri: 0.25, kas: 0.35, fasya: 0, arter: 1, ven: 0.9, sinir: 1, kemik: 0.7 };

  const steps = [
    {
      baslik: L({ tr: 'Pozisyon ve yüzey işaretleri', en: 'Positioning and surface landmarks', es: 'Posición y referencias de superficie' }),
      metin: L({
        tr: 'Hasta sırtüstü; kol 90° abdüksiyonda ve dış rotasyonda, dirsek fleksiyonda (model bu pozisyonda gösterilir; kolun iç yüzü yukarı bakar, aksilla solda). Aksiller arterin nabzı aksiller kıvrımda, pektoralis majörün humerusa yapıştığı yerin hemen distalinde ele gelir. Prob buraya, kolun uzun eksenine dik konacak. Bu bölge modeli yalnız kolu içerir; kaynak veride göğüs duvarına bakan iç yüzün derisi olmadığından bu yüz yeniden oluşturuldu.',
        en: 'Patient supine; arm abducted 90° and externally rotated, elbow flexed (the model is shown in this position: the inner surface of the arm faces up, the axilla is on the left). The axillary artery pulse is felt at the axillary crease, just distal to the insertion of pectoralis major on the humerus. The probe will be placed here, perpendicular to the long axis of the arm. This regional model contains only the arm; the source data lacked skin on the inner surface facing the chest wall, so this surface was reconstructed.',
        es: 'Paciente en decúbito supino; brazo en abducción de 90° y rotación externa, codo en flexión (el modelo se muestra en esta posición: la cara interna del brazo mira hacia arriba y la axila queda a la izquierda). El pulso de la arteria axilar se palpa en el pliegue axilar, justo distal a la inserción del pectoral mayor en el húmero. La sonda se colocará aquí, perpendicular al eje longitudinal del brazo. Este modelo regional contiene solo el brazo; los datos de origen no tenían piel en la cara interna que mira a la pared torácica, por lo que esta cara se reconstruyó.',
      }),
      katman: { deri: 1, kemik: 0.8 },
      vurgu: ['Humerusr'],
      goster: ['isaretler'],
      etiket: etiketler(genel, [
        [L({ tr: 'Prob seviyesi:\naksiller kıvrım', en: 'Probe level:\naxillary crease', es: 'Nivel de la sonda:\npliegue axilar' }), S, PROB, 0.02, 0.08],
        [L({ tr: 'Aksiller nabız', en: 'Axillary pulse', es: 'Pulso axilar' }), nabizDeri || S, KIRMIZI, 0.09, -0.04],
        [L({ tr: 'Pektoralis majör yapışma\nyeri (humerus)', en: 'Pectoralis major\ninsertion (humerus)', es: 'Inserción del pectoral\nmayor (húmero)' }), pekDeri, SARI, 0.08, 0.06],
        [L({ tr: 'Medial epikondil', en: 'Medial epicondyle', es: 'Epicóndilo medial' }), epiDeri, SARI, -0.04, 0.07],
      ], { olcek: 0.8 }),
      etiketOlcek: 0.8,
      kamera: genel,
    },
    {
      baslik: L({ tr: 'Aksillada sinirler ve damarlar', en: 'Nerves and vessels in the axilla', es: 'Nervios y vasos en la axila' }),
      metin: L({
        tr: 'Bu seviyede brakiyal pleksusun terminal dalları aksiller arterin çevresindedir: median sinir arterin anterolateral-yüzeyel tarafında, ulnar sinir medial-yüzeyel tarafında, radial sinir derin-arka tarafta, latissimus dorsi–teres majör ortak tendonunun üzerindedir. Aksiller ven arterin posteromedialindedir. Muskulokutan sinir çoğunlukla kılıftan ayrılmış olarak biseps ile korakobrakiyalis arasındadır. Dizilim kişiden kişiye değişir. Kaynak modelde bu seviyedeki dizilim tipik düzenden saptığı için dört sinir ve venler prob seviyesinde temsilî, ders kitabındaki konumlarına taşındı (türetilmiş konum).',
        en: 'At this level the terminal branches of the brachial plexus surround the axillary artery: the median nerve lies anterolateral and superficial to the artery, the ulnar nerve medial and superficial, and the radial nerve deep and posterior, on the conjoint tendon of latissimus dorsi and teres major. The axillary vein lies posteromedial to the artery. The musculocutaneous nerve has usually left the sheath and lies between the biceps and coracobrachialis. The arrangement varies between individuals. Because the source model departs from the typical arrangement at this level, all four nerves and the veins were moved to representative textbook positions at the probe level (derived position).',
        es: 'A este nivel, las ramas terminales del plexo braquial rodean la arteria axilar: el nervio mediano está anterolateral y superficial a la arteria, el nervio cubital medial y superficial, y el nervio radial profundo y posterior, sobre el tendón conjunto del dorsal ancho y el redondo mayor. La vena axilar está posteromedial a la arteria. El nervio musculocutáneo suele haber salido de la vaina y se sitúa entre el bíceps y el coracobraquial. La disposición varía entre individuos. Como el modelo de origen se aparta de la disposición típica a este nivel, los cuatro nervios y las venas se desplazaron a posiciones anatómicas de referencia a la altura de la sonda (posición derivada).',
      }),
      katman: { deri: 0.15, kas: 0.3, fasya: 0, arter: 1, ven: 1, sinir: 1, kemik: 0.8 },
      vurgu: SINIRLER,
      odak,
      goster: ['ktb'],
      etiket: etiketler(orta, [
        [L({ tr: 'Aksiller arter', en: 'Axillary artery', es: 'Arteria axilar' }), Ak, KIRMIZI],
        [L({ tr: 'Median sinir', en: 'Median nerve', es: 'Nervio mediano' }), seviye(MED, 0.0), SARI],
        [L({ tr: 'Ulnar sinir', en: 'Ulnar nerve', es: 'Nervio cubital' }), seviye(ULN, 0.0), SARI],
        [L({ tr: 'Radial sinir', en: 'Radial nerve', es: 'Nervio radial' }), seviye(RAD, 0.01), SARI],
        [L({ tr: 'Muskulokutan sinir', en: 'Musculocutaneous nerve', es: 'Nervio musculocutáneo' }), seviye(MC, 0.012), SARI],
        [L({ tr: 'Aksiller ven', en: 'Axillary vein', es: 'Vena axilar' }), Ve, MAVI],
        [L({ tr: 'Biseps', en: 'Biceps', es: 'Bíceps' }), seviye(BIC, 0.03), KAS],
        [L({ tr: 'Korakobrakiyalis', en: 'Coracobrachialis', es: 'Coracobraquial' }), seviye(CB, 0.0), KAS],
      ], { olcek: 0.6, uzaklik: 0.05 }),
      etiketOlcek: 0.6,
      kamera: orta,
    },
    {
      baslik: L({ tr: 'Sono-anatomi', en: 'Sonoanatomy', es: 'Sonoanatomía' }),
      metin: L({
        tr: `Kısa eksende aksiller arter yuvarlak, pulsatil ve anekoiktir; aksiller ven bu modelde arterin posteromedialindedir ve prob basısıyla kollabe olur (venlerin sayısı ve yeri değişkendir; iğneyi ilerletmeden önce hepsini tanıyın). Sinirler arterin çevresinde bal peteği görünümlü yuvarlak yapılardır; bu yönelimde ve bu örnekte median ~11, ulnar ~1–2, radial ~5–6 saat yönündedir (dizilim değişkendir; radial sinir arterin arkasındaki akustik güçlenmeden ayırt edilmesi zor olabilir). Radial sinirin derininde latissimus dorsi–teres majör ortak tendonu parlak, eğik bir çizgi olarak görülür. Muskulokutan sinir biseps ile korakobrakiyalis arasındaki düzlemde oval-üçgen bir yapıdır; prob distale kaydırıldığında arterden uzaklaşması, proksimale kaydırıldığında artere yaklaşmasıyla tanınır. Bu modelde arter ≈ ${fmt(artCm)} cm, muskulokutan sinir ≈ ${fmt(mcDerinCm ?? 0)} cm derinde.`,
        en: `In short axis the axillary artery is round, pulsatile and anechoic; in this model the axillary vein lies posteromedial to the artery and collapses with probe pressure (veins vary in number and position; identify them all before advancing the needle). The nerves are round, honeycomb-like structures around the artery; in this orientation and example the median is at about 11, the ulnar at about 1–2 and the radial at about 5–6 o'clock (the arrangement varies; the radial nerve can be hard to tell from the acoustic enhancement deep to the artery). Deep to the radial nerve the conjoint tendon of latissimus dorsi and teres major appears as a bright oblique line. The musculocutaneous nerve is an oval to triangular structure in the plane between the biceps and coracobrachialis; on distal scanning it moves away from the artery, and on proximal scanning towards it, which helps to identify it. In this model the artery is ≈ ${fmt(artCm)} cm and the musculocutaneous nerve ≈ ${fmt(mcDerinCm ?? 0)} cm deep.`,
        es: `En eje corto, la arteria axilar es redonda, pulsátil y anecoica; en este modelo la vena axilar está posteromedial a la arteria y se colapsa con la presión de la sonda (el número y la posición de las venas varían; identifíquelas todas antes de avanzar la aguja). Los nervios son estructuras redondas, en panal, alrededor de la arteria; en esta orientación y en este ejemplo, el mediano está hacia las 11, el cubital entre la 1 y las 2 y el radial entre las 5 y las 6 (la disposición es variable; el nervio radial puede ser difícil de distinguir del refuerzo acústico profundo a la arteria). En un plano profundo al nervio radial, el tendón conjunto del dorsal ancho y el redondo mayor se ve como una línea oblicua brillante. El nervio musculocutáneo es una estructura oval o triangular en el plano entre el bíceps y el coracobraquial; se reconoce porque se aleja de la arteria al deslizar la sonda distalmente y se acerca a ella al deslizarla proximalmente. En este modelo la arteria está a ≈ ${fmt(artCm)} cm y el nervio musculocutáneo a ≈ ${fmt(mcDerinCm ?? 0)} cm de profundidad.`,
      }),
      katman: katmanUsg,
      vurgu: [],
      odak,
      goster: ['prob', 'kesit', 'ktb'],
      probSaydam: true,
      etiket: etiketler(yakin, [
        [L({ tr: 'Aksiller arter', en: 'Axillary artery', es: 'Arteria axilar' }), Ak, KIRMIZI],
        [L({ tr: 'Aksiller ven', en: 'Axillary vein', es: 'Vena axilar' }), Ve, MAVI],
        [L({ tr: 'Median', en: 'Median', es: 'Mediano' }), Me, SARI],
        [L({ tr: 'Ulnar', en: 'Ulnar', es: 'Cubital' }), Ul, SARI],
        [L({ tr: 'Radial', en: 'Radial', es: 'Radial' }), Ra, SARI],
        [L({ tr: 'Muskulokutan', en: 'Musculocutaneous', es: 'Musculocutáneo' }), Mc, SARI],
        [L({ tr: 'Biseps', en: 'Biceps', es: 'Bíceps' }), biNokta, KAS],
        [L({ tr: 'Korakobrakiyalis', en: 'Coracobrachialis', es: 'Coracobraquial' }), cbNokta, KAS],
        [L({ tr: 'Ortak tendon (şematik)', en: 'Conjoint tendon (schematic)', es: 'Tendón conjunto (esquemático)' }), Ko2, BEYAZ],
      ], { olcek: 0.45, uzaklik: 0.032 }),
      etiketOlcek: 0.45,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Prob yerleşimi', en: 'Probe placement', es: 'Colocación de la sonda' }),
      metin: L({
        tr: 'Yüksek frekanslı lineer prob aksiller kıvrıma, kolun uzun eksenine dik (transvers) konur; prob işareti anteriora (biseps tarafına) bakar, böylece ekranın solu biseps ve korakobrakiyalis tarafıdır. Arter ekranın ortasına alınır, derinlik yaklaşık 3–4 cm olarak ayarlanır. Prob hafif basınçla tutulur: fazla bası venleri gizler ve fark edilmeyen damar içi enjeksiyon riskini artırır.',
        en: 'Place a high-frequency linear probe at the axillary crease, perpendicular (transverse) to the long axis of the arm, probe marker pointing anteriorly (towards the biceps), so the left of the screen is the biceps and coracobrachialis side. Centre the artery on the screen and set the depth to about 3–4 cm. Hold the probe with light pressure: excessive pressure hides the veins and increases the risk of unrecognised intravascular injection.',
        es: 'Se coloca una sonda lineal de alta frecuencia en el pliegue axilar, perpendicular (transversal) al eje longitudinal del brazo, con la marca de la sonda hacia anterior (hacia el bíceps), de modo que la izquierda de la pantalla corresponde al bíceps y al coracobraquial. La arteria se centra en la pantalla y la profundidad se ajusta a unos 3–4 cm. La sonda se sujeta con presión suave: una presión excesiva oculta las venas y aumenta el riesgo de inyección intravascular inadvertida.',
      }),
      katman: katmanUsg,
      vurgu: [],
      odak,
      goster: ['prob', 'kesit', 'ktb'],
      etiket: etiketler(orta, [
        [L({ tr: 'Lineer prob', en: 'Linear probe', es: 'Sonda lineal' }), probUst, BEYAZ],
        [L({ tr: 'Prob işareti → anterior\n(biseps)', en: 'Probe marker → anterior\n(biceps)', es: 'Marca de la sonda → anterior\n(bíceps)' }), isaretNokta, PROB],
        [L({ tr: 'USG kesit düzlemi', en: 'US scan plane', es: 'Plano de corte ecográfico' }), kesitNokta, KESIT],
        [L({ tr: 'Aksiller arter', en: 'Axillary artery', es: 'Arteria axilar' }), seviye(ART, 0.02), KIRMIZI],
      ], { olcek: 0.6, uzaklik: 0.05 }),
      etiketOlcek: 0.6,
      kamera: orta,
    },
    {
      baslik: L({ tr: 'İğne giriş noktası ve yolu', en: 'Needle entry point and trajectory', es: 'Punto de entrada y trayectoria de la aguja' }),
      metin: L({
        tr: `In-plane, probun anterior (biseps) ucundan. İğne önce arterin derin (6 saat) tarafına, radial sinirin yanına ilerletilir; ardından geri çekilip arterin yüzeyel tarafına, median ve ulnar sinirlerin çevresine yönlendirilir (hedef 2; yayılım ulnar sinire ulaşmazsa ek yönlendirme gerekir). Aynı girişten ayrı bir yönlendirmeyle biseps–korakobrakiyalis arasındaki muskulokutan sinire ulaşılır (hedef 3). Soluk çizgiler sonraki yönlendirmelerdir; sıra uygulayıcıya göre değişir. İğne ucu sürekli görülmeli, görüntüden çıkarsa ilerleme durdurulmalı, sinirin içine girilmemeli; her enjeksiyondan önce aspirasyon yapılmalıdır. Bu modelde girişten arterin derinindeki hedefe uzaklık ≈ ${fmt(derinlikCm)} cm (${Math.round(aciDer)}°), giriş–muskulokutan ≈ ${fmt(mcYolCm)} cm (${Math.round(mcAciDer)}°).`,
        en: `In-plane, from the anterior (biceps) end of the probe. The needle is first advanced to the deep (6 o'clock) side of the artery, next to the radial nerve; it is then withdrawn and redirected to the superficial side of the artery, around the median and ulnar nerves (target 2; redirect further if the spread does not reach the ulnar nerve). Through the same entry point, a separate redirection reaches the musculocutaneous nerve between the biceps and coracobrachialis (target 3). The faded lines show the later redirections; the order varies with the operator. Keep the needle tip in view at all times and outside the nerves, and stop advancing if it is lost from view; aspirate before every injection. In this model the distance from skin entry to the target deep to the artery is ≈ ${fmt(derinlikCm)} cm (${Math.round(aciDer)}°), entry–musculocutaneous ≈ ${fmt(mcYolCm)} cm (${Math.round(mcAciDer)}°).`,
        es: `En plano, desde el extremo anterior (bíceps) de la sonda. La aguja se avanza primero hacia el lado profundo (las 6) de la arteria, junto al nervio radial; después se retira y se redirige hacia el lado superficial de la arteria, alrededor de los nervios mediano y cubital (objetivo 2; si la difusión no alcanza el nervio cubital, se requiere otra redirección). Por el mismo punto de entrada, una redirección distinta alcanza el nervio musculocutáneo entre el bíceps y el coracobraquial (objetivo 3). Las líneas semitransparentes muestran las redirecciones posteriores; el orden varía según el operador. La punta de la aguja debe verse en todo momento y quedar fuera de los nervios; si deja de verse, se detiene el avance; se aspira antes de cada inyección. En este modelo, la distancia desde la entrada en la piel hasta el objetivo profundo a la arteria es ≈ ${fmt(derinlikCm)} cm (${Math.round(aciDer)}°), entrada–musculocutáneo ≈ ${fmt(mcYolCm)} cm (${Math.round(mcAciDer)}°).`,
      }),
      katman: katmanYakin,
      vurgu: [],
      odak,
      goster: ['prob', 'kesit', 'ktb', 'igne', 'yol2', 'yol3', 'giris', 'hedef', 'hedef2', 'hedef3'],
      usgYalniz: true,
      probSaydam: true,
      etiket: etiketler(yakin, [
        [L({ tr: 'Hedef 1: arterin derini\n(6 saat, radial sinir)', en: 'Target 1: deep to the artery\n(6 o\'clock, radial nerve)', es: 'Objetivo 1: profundo a la arteria\n(las 6, nervio radial)' }), T, CAMGOBEGI],
        [L({ tr: 'Hedef 2: median ve ulnar\n(arterin yüzeyeli)', en: 'Target 2: median and ulnar\n(superficial to the artery)', es: 'Objetivo 2: mediano y cubital\n(superficial a la arteria)' }), T3, CAMGOBEGI],
        [L({ tr: 'Hedef 3: muskulokutan sinir', en: 'Target 3: musculocutaneous nerve', es: 'Objetivo 3: nervio musculocutáneo' }), T2, CAMGOBEGI],
        [L({ tr: 'İğne girişi', en: 'Needle entry', es: 'Entrada de la aguja' }), E, PEMBE],
      ], { olcek: 0.45, uzaklik: 0.032 }),
      etiketOlcek: 0.45,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Lokal anestezik yayılımı', en: 'Local anesthetic spread', es: 'Distribución del anestésico local' }),
      metin: L({
        tr: 'Amaç, her sinirin çevresinde yeterli, görünür perinöral yayılımdır: önce arterin derininde radial sinir, sonra median ve ulnar sinir, en son muskulokutan sinir (buradaki halkalar idealize edilmiştir; kusursuz halka için iğneyi gereksiz yere oynatmayın). Perivasküler enjeksiyon alternatiftir; ancak median, ulnar ve radial siniri hedefler, kılıfın dışındaki muskulokutan sinire genellikle ayrı enjeksiyon gerekir. Küçük fraksiyonlarla, tekrarlanan aspirasyonla verin; kan aspirasyonu, enjeksiyon ağrısı, parestezi, beklenmeyen direnç, sinirde şişme ya da yayılımın görülmemesi hâlinde durun ve yeniden değerlendirin. Toplam LA dozu sınırını aşmayın; monitörizasyon ve LAST (lokal anestezik sistemik toksisitesi) hazırlığı şarttır. Blok ağırlıkla ön kol, el bileği ve el cerrahisi içindir; kolun üst-iç yüzünün derisi (interkostobrakiyal ve medial brakiyal kutanöz sinirler) güvenilir biçimde kapsanmaz. İlaç ve hacim kurum protokolüne göre belirlenir.',
        en: 'The aim is adequate, visible perineural spread around each nerve: first the radial nerve deep to the artery, then the median and ulnar nerves, and finally the musculocutaneous nerve (the rings shown here are idealised; do not manipulate the needle needlessly to obtain a perfect ring). Perivascular injection is an alternative, but it targets the median, ulnar and radial nerves; the musculocutaneous nerve, lying outside the sheath, usually needs a separate injection. Inject in small aliquots with repeated aspiration; stop and reassess if there is blood on aspiration, pain on injection, paresthesia, unexpected resistance, nerve swelling or no visible spread. Stay within the total LA dose limit; monitoring and preparedness for LAST (local anesthetic systemic toxicity) are mandatory. The block is mainly suited to forearm, wrist and hand surgery; the skin of the upper inner arm (intercostobrachial and medial brachial cutaneous nerves) is not reliably covered. Drug and volume follow institutional protocol.',
        es: 'El objetivo es una difusión perineural suficiente y visible alrededor de cada nervio: primero el nervio radial, profundo a la arteria; después los nervios mediano y cubital; y por último el nervio musculocutáneo (los anillos mostrados aquí están idealizados; no movilice la aguja innecesariamente para lograr un anillo perfecto). La inyección perivascular es una alternativa, pero se dirige a los nervios mediano, cubital y radial; el nervio musculocutáneo, situado fuera de la vaina, suele requerir una inyección aparte. Inyecte en pequeñas alícuotas con aspiración repetida; deténgase y reevalúe ante aspiración de sangre, dolor a la inyección, parestesias, resistencia inesperada, aumento de tamaño del nervio o ausencia de difusión visible. No supere la dosis total máxima de AL; la monitorización y la preparación para la LAST (toxicidad sistémica por anestésicos locales) son imprescindibles. El bloqueo está indicado sobre todo para la cirugía de antebrazo, muñeca y mano; la piel de la cara interna proximal del brazo (nervios intercostobraquial y cutáneo medial del brazo) no queda cubierta de forma fiable. El fármaco y el volumen se ajustan al protocolo institucional.',
      }),
      katman: katmanYakin,
      vurgu: SINIRLER,
      odak,
      goster: ['prob', 'kesit', 'ktb', ...LA],
      usgYalniz: true,
      probSaydam: true,
      etiket: etiketler(yakin, [
        [L({ tr: 'Lokal anestezik:\nher sinirin çevresinde (idealize)', en: 'Local anesthetic:\naround each nerve (idealised)', es: 'Anestésico local:\nalrededor de cada nervio (idealizado)' }), objects.la2?.position || Me, CAMGOBEGI],
        [L({ tr: 'Radial', en: 'Radial', es: 'Radial' }), Ra, SARI],
        [L({ tr: 'Median', en: 'Median', es: 'Mediano' }), Me, SARI],
        [L({ tr: 'Ulnar', en: 'Ulnar', es: 'Cubital' }), Ul, SARI],
        [L({ tr: 'Muskulokutan', en: 'Musculocutaneous', es: 'Musculocutáneo' }), Mc, SARI],
      ], { olcek: 0.45, uzaklik: 0.032 }),
      etiketOlcek: 0.45,
      kamera: yakin,
    },
  ];

  const olcum = {
    derinlikCm, aciDer, artCm, mcDerinCm, mcYolCm, mcAciDer, girisProbKenariCm, rAmm: rA * 1000,
    metin: L({
      tr: `arter derinliği ≈ ${fmt(artCm)} cm, giriş–arter derini ≈ ${fmt(derinlikCm)} cm (${Math.round(aciDer)}°), muskulokutan sinir ≈ ${fmt(mcDerinCm ?? 0)} cm derinde (girişten ≈ ${fmt(mcYolCm)} cm)`,
      en: `artery depth ≈ ${fmt(artCm)} cm, skin entry to deep-to-artery target ≈ ${fmt(derinlikCm)} cm (${Math.round(aciDer)}°), musculocutaneous nerve ≈ ${fmt(mcDerinCm ?? 0)} cm deep (≈ ${fmt(mcYolCm)} cm from entry)`,
      es: `profundidad de la arteria ≈ ${fmt(artCm)} cm, entrada–objetivo profundo a la arteria ≈ ${fmt(derinlikCm)} cm (${Math.round(aciDer)}°), nervio musculocutáneo a ≈ ${fmt(mcDerinCm ?? 0)} cm de profundidad (≈ ${fmt(mcYolCm)} cm desde la entrada)`,
    }),
    kesitBulundu: { arter: !!Ak, median: !!Me, ulnar: !!Ul, radial: !!Ra, muskulokutan: !!Mc, ven: !!Ve, biseps: !!Bi, korakobrakiyalis: !!Cb, ortakTendon: !!Ko, humerus: !!Hu },
  };
  return { grup, objects, steps, etiketleriKur: etiketKurucu(steps), olcum, P, noktalar: { S, E, T, T2, Ak, Me, Ul, Ra, Mc, Ve, Bi, Cb, Ko, Tr, Hu } };
}
