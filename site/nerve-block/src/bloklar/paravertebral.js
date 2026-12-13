// Torasik paravertebral blok — T4 (T4 ile T5 transvers çıkıntıları arası), parasagital, in-plane kaudalden kraniyale
import * as THREE from 'three';
import { Arac, fmt, RENK, etiketKurucu, etiketler, kamera, centroid } from '../blok.js';
import { transversCikinti, dikenUcu } from './esp.js';
import { L } from '../dil.js';

export default {
  id: 'paravertebral',
  ad: L({ tr: 'Torasik paravertebral blok', en: 'Thoracic paravertebral block', es: 'Bloqueo paravertebral torácico' }),
  kisa: 'Paravertebral',
  grup: L({ tr: 'Gövde', en: 'Trunk', es: 'Tronco' }),
  bolge: 'sirt',
  yatis: 'yuzustu',
  katmanAdlari: { organ: L({ tr: 'Plevra', en: 'Pleura', es: 'Pleura' }) },
  kur,
};

const T4 = 'Vertebra_T4';
const T5 = 'Vertebra_T5';
const PL = 'Pleura';
const ICN = 'Intercostal_nervesr';
const SMP = ['Sympathetic_trunkr', 'Ganglia_of_sympathetic_trunkr'];
const KOK = ['Anterior_root_of_spinal_nerver', 'Posterior_root_of_spinal_nerver'];
const PIA = 'Posterior_intercostal_arteriesr';
const ES = ['Longissimus_thoracis_muscler', 'Iliocostalis_thoracis_muscler', 'Spinalis_thoracis_muscler'];
const TRAP = ['Descending_part_of_trapezius_muscler', 'Transverse_part_of_trapezius_muscler'];
const RH = ['Rhomboid_major_muscler', 'Rhomboid_minor_muscler'];
const IIC = ['Internal_intercostal_musclesr', 'Innermost_intercostal_musclesr', 'External_intercostal_musclesr'];

function kur(anat) {
  const a = new Arac(anat);
  const { SARI, KIRMIZI, MAVI, BEYAZ, PEMBE, CAMGOBEGI, KAS, KEMIK, PROB, KESIT, ORGAN } = RENK;

  const tp4 = transversCikinti(a, T4);
  const tp5 = transversCikinti(a, T5);
  const xMid = (tp4.xMid + tp5.xMid) / 2;
  const diken4 = dikenUcu(a, T4);
  const yAra = (tp4.merkez.y + tp5.merkez.y) / 2;

  // Prob: orta hattın ~2,5 cm lateralinde, T4 ve T5 transvers çıkıntılarının arasına ortalanmış, parasagital
  const xProb = xMid - 0.025;
  const tpZ = Math.min(tp4.arka.z, tp5.arka.z);
  const hedef0 = new THREE.Vector3(xProb, yAra, tpZ);
  // Her iki transvers çıkıntı da kesitte kalsın; fazla lateral eğim aralığı kaburgaya kaydırır.
  const P = a.probYerlestir(hedef0, new THREE.Vector3(0, 0, -1), new THREE.Vector3(0, -1, 0), { bas: 0.12, enCokDer: 9 });
  const { S, n, b, u, mz } = P;
  const kesit = a.kesitci(P, { derinlik: 0.08, yariGenislik: 0.035 });
  const nokta = (d) => S.clone().addScaledVector(b, d);

  // Kesit düzlemindeki (|mz| < 4 mm) köşeler, prob koordinatında: [köşe, u, derinlik]
  const duzlemde = (name) => a.verts(name).map((v) => { const d = v.clone().sub(S); return [v, d.dot(u), d.dot(b), d.dot(mz)]; })
    .filter(([, , dd, m]) => Math.abs(m) < 0.004 && dd > 0);
  const t4D = duzlemde(T4).filter(([, uu]) => uu < 0 && uu > -0.035);
  const t5D = duzlemde(T5).filter(([, uu]) => uu > 0 && uu < 0.035);
  const r5D = duzlemde('Fifth_ribr').filter(([, uu]) => uu > -0.01 && uu < 0.035);
  const ust = (arr) => (arr.length ? arr.reduce((m, x) => (x[2] < m[2] ? x : m)) : null);
  const tp4K = ust(t4D), tp5K = ust(t5D);
  // T4 transvers çıkıntısının kaudal kenarı (A) ve T5'in kraniyal kenarı (C); 5. kaburga boynunun kraniyal kenarı (B)
  const A = t4D.length ? t4D.reduce((m, x) => (x[1] > m[1] ? x : m)) : null;
  const C = t5D.length ? t5D.reduce((m, x) => (x[1] < m[1] ? x : m)) : null;
  const B = r5D.length ? r5D.reduce((m, x) => (x[1] < m[1] ? x : m)) : null;
  const tpD = Math.min(tp4K?.[2] ?? 1, tp5K?.[2] ?? 1);
  const uG = A && C ? (A[1] + C[1]) / 2 : 0;

  // Plevra derinliği: deriden ışın (plevra katmanı çift yüzlü)
  const isin = new THREE.Raycaster();
  const plevraDerin = (uu) => {
    isin.set(S.clone().addScaledVector(u, uu).addScaledVector(n, 0.02), b);
    const h = isin.intersectObject(anat.parts.get(PL), false)[0];
    return h ? h.distance - 0.02 : null;
  };
  const plD = anat.parts.has(PL) ? plevraDerin(uG) : null;

  // Süperior kostotransvers bağ: kaynak veride yok → T4 transvers çıkıntısının kaudal kenarından 5. kaburga boynunun
  // kraniyal kenarına uzanan şematik bant (türetilmiş). Bağın hedef sütunundaki derinliği:
  const Ap = A ? nokta(A[2]).addScaledVector(u, A[1]) : null;
  const Bp = B ? nokta(B[2]).addScaledVector(u, B[1]) : null;
  let ktbD = tpD + 0.008;
  if (Ap && Bp && Math.abs(B[1] - A[1]) > 1e-4) {
    const t = THREE.MathUtils.clamp((uG - A[1]) / (B[1] - A[1]), 0, 1);
    ktbD = A[2] + t * (B[2] - A[2]);
  }
  // Hedef: bağın 2–3 mm derini, plevranın en az 3 mm yüzeyeli
  const hedefD = plD ? Math.min(Math.max(ktbD + 0.003, (ktbD + plD) / 2), plD - 0.003) : ktbD + 0.004;
  const T = nokta(hedefD).addScaledVector(u, uG);

  const Tp4 = tp4K ? centroid(t4D.map((x) => x[0])) : tp4.merkez;
  const Tp5 = tp5K ? centroid(t5D.map((x) => x[0])) : tp5.merkez;
  const Ktb = Ap && Bp ? Ap.clone().lerp(Bp, 0.5) : null;
  const Pl = plD ? nokta(plD + 0.001).addScaledVector(u, uG) : null;
  const Es = a.kesitIci(P, ES, kesit(ES));
  const Smp = a.merkez(SMP, (v) => Math.abs(v.y - yAra) < 0.008);
  const kok = a.merkez(KOK, (v) => Math.abs(v.y - yAra) < 0.01);
  const icnPv = a.merkez(ICN, (v) => Math.abs(v.y - yAra) < 0.012 && v.x < xMid - 0.015 && v.x > xMid - 0.035);

  // İğne açısı: kaudaldeki T5 transvers çıkıntısına ve 5. kaburgaya değmeden hedefe ulaşan en sığ açı (45–70°)
  const engel = [...t5D, ...r5D, ...t4D].map((x) => x[0]);
  const temizlik = (E0) => {
    const seg = new THREE.Line3(E0, T);
    const q = new THREE.Vector3();
    let m = Infinity;
    for (const v of engel) { seg.closestPointToPoint(v, true, q); if (q.distanceTo(T) > 0.003) m = Math.min(m, q.distanceTo(v)); }
    return m;
  };
  let ig = null;
  for (let aci = 45; aci <= 70; aci += 2.5) {
    ig = a.igneYolu(P, T, { aci, enCok: 0.035 });
    if (temizlik(ig.E) > 0.0025) break;
  }
  const { E, derinlikCm, aciDer, girisProbKenariCm } = ig;
  const hedefDerinlikCm = hedefD * 100;
  const tpDerinlikCm = tpD * 100;
  const plevraCm = plD ? plD * 100 : null;
  const lateralCm = (xMid - S.x) * 100;

  // Yüzey işaretleri: C7 ve T4 dikenleri, prob yeri
  const arkadan = (p) => (p ? a.deriVur(p.clone().add(new THREE.Vector3(0, 0, -0.12)), new THREE.Vector3(0, 0, 1))?.p : null);
  const c7Deri = arkadan(dikenUcu(a, 'Vertebra_C7'));
  const t4Deri = arkadan(diken4);

  // A→B bandı aynı zamanda cebin arka sınırı. Yayılım motoru köşeleri bölge koordinatında okur.
  // Bağı yalnız bu bloğun parça listesine ekle; ortak sırt modeli değişmesin.
  const parts = new Map(anat.parts);
  let bant = null;
  if (Ap && Bp) {
    const eks = Bp.clone().sub(Ap);
    eks.addScaledVector(mz, -eks.dot(mz)).normalize();
    const dik = mz.clone().cross(eks).normalize();
    bant = new THREE.Mesh(
      new THREE.BoxGeometry(Ap.distanceTo(Bp), 0.0018, 0.016),
      new THREE.MeshBasicMaterial({ color: 0xf4f1e6, transparent: true, opacity: 0.85, depthTest: false }),
    );
    bant.geometry.applyMatrix4(new THREE.Matrix4().makeBasis(eks, dik, mz).setPosition(Ktb));
    bant.name = 'Superior_costotransverse_ligament_turetilmis';
    bant.userData.layer = 'bag';
    parts.set(bant.name, bant);
    bant.renderOrder = 16; // şematik: her zaman görünür
  }
  const { grup, objects } = new Arac({ ...anat, parts }).nesneler(P, {
    E, T,
    kesitDerinlik: 0.07,
    kesitGenislik: 0.038,
    la: { tohum: [T], boyut: new THREE.Vector3(0.014, 0.006, 0.016), kas: 4, engel: bant ? [bant.name] : [] },
    isaretler: [[c7Deri, 0xffe14d], [t4Deri, 0xffe14d], [S, 0x35e07a]],
  });
  if (bant) {
    objects.ktb = bant;
    grup.add(bant);
  }

  // ---- Kameralar ----
  const genel = kamera(S.clone().add(new THREE.Vector3(0.03, 0.02, 0)), new THREE.Vector3(-0.3, 0.25, -1), 0.62);
  const orta = kamera(T.clone().add(new THREE.Vector3(0.005, 0, 0)), new THREE.Vector3(-0.55, 0.35, -0.75), 0.3);
  const yakin = kamera(T.clone().lerp(S, 0.45).addScaledVector(u, -0.005), new THREE.Vector3(-0.85, 0.25, -0.45), 0.18);

  const probUst = S.clone().addScaledVector(n, 0.1);
  const isaretNokta = S.clone().addScaledVector(u, 0.0215).addScaledVector(n, 0.011);
  const kesitNokta = S.clone().addScaledVector(b, 0.06).addScaledVector(u, -0.019);
  const odak = [ICN, ...SMP, ...KOK, PIA, ...ES];
  const katmanYakin = { deri: 0.25, kas: 0.35, sinir: 1, arter: 0.8, ven: 0.5, kemik: 0.6, bag: 0.9, organ: 0.4 };
  const vurguK = [T4, T5];

  const steps = [
    {
      baslik: L({ tr: 'Pozisyon ve yüzey işaretleri', en: 'Positioning and surface landmarks', es: 'Posición y referencias de superficie' }),
      metin: L({
        tr: `Hasta oturur (öne eğik) ya da yüzüstü/yan yatar. Bu örnekte T4 seviyesi seçildi (meme cerrahisinde sık kullanılır; tek enjeksiyon genellikle birkaç dermatoma yayılır). C7 dikeninden aşağı sayılarak T4 dikeni bulunur; torakal dikenler aşağı eğimli olduğundan T4 transvers çıkıntıları dikenin ucundan daha kraniyaldedir. Prob orta hattın ≈ ${fmt(lateralCm)} cm lateraline, parasagital konacak.`,
        en: `Patient sitting (leaning forward), or prone/lateral. The T4 level was chosen in this example (common in breast surgery; a single injection usually spreads over several dermatomes). Count down from the C7 spinous process to find the T4 spinous process; because thoracic spinous processes slope downward, the T4 transverse processes lie more cranial than the tip of the spinous process. The probe will be placed parasagittally, ≈ ${fmt(lateralCm)} cm lateral to the midline.`,
        es: `Paciente sentado (inclinado hacia delante) o en decúbito prono/lateral. En este ejemplo se eligió el nivel T4 (frecuente en cirugía de mama; una sola inyección suele extenderse a varios dermatomas). Contando hacia abajo desde la espinosa de C7 se localiza la espinosa de T4; como las espinosas torácicas se inclinan hacia abajo, las apófisis transversas de T4 están más craneales que la punta de la espinosa. La sonda se colocará en parasagital, ≈ ${fmt(lateralCm)} cm lateral a la línea media.`,
      }),
      katman: { deri: 1, kemik: 0.8, bag: 0.6 },
      vurgu: ['Vertebra_C7', T4],
      goster: ['isaretler'],
      etiket: etiketler(genel, [
        [L({ tr: 'C7 dikeni', en: 'C7 spinous process', es: 'Espinosa de C7' }), c7Deri, SARI, 0.09, 0.04],
        [L({ tr: 'T4 dikeni', en: 'T4 spinous process', es: 'Espinosa de T4' }), t4Deri, SARI, 0.1, -0.02],
        [L({ tr: `Prob yeri: orta hattın\n≈ ${fmt(lateralCm)} cm lateralinde`, en: `Probe site:\n≈ ${fmt(lateralCm)} cm lateral to midline`, es: `Sitio de la sonda:\n≈ ${fmt(lateralCm)} cm lateral a la línea media` }), S, PROB, -0.1, 0.03],
      ]),
      kamera: genel,
    },
    {
      baslik: L({ tr: 'Paravertebral alanın sınırları ve içeriği', en: 'Boundaries and contents of the paravertebral space', es: 'Límites y contenido del espacio paravertebral' }),
      metin: L({
        tr: 'Paravertebral alan kama biçimlidir: arkada süperior kostotransvers bağ (ve transvers çıkıntılar), önde-yanda parietal plevra, medialde omur gövdesi, intervertebral disk ve foramen. İçinde spinal sinir (ventral dalı interkostal sinir olarak devam eder), dorsal dalın çıkışı, sempatik zincir ile bağlantı dalları ve interkostal damarlar bulunur. Alan kraniyal ve kaudal komşu seviyelerle, medialde foramen yoluyla epidural alanla bağlantılıdır. Süperior kostotransvers bağ kaynak modelde olmadığından üstteki transvers çıkıntı ile alttaki kaburga boynu arasında şematik olarak çizildi.',
        en: 'The paravertebral space is wedge-shaped: posteriorly the superior costotransverse ligament (and the transverse processes), anterolaterally the parietal pleura, medially the vertebral body, intervertebral disc and foramen. It contains the spinal nerve (whose ventral ramus continues as the intercostal nerve), the origin of the dorsal ramus, the sympathetic chain with its communicating rami, and the intercostal vessels. The space communicates with the adjacent cranial and caudal levels and, medially through the foramen, with the epidural space. Because the superior costotransverse ligament is absent from the source model, it is drawn schematically between the transverse process above and the rib neck below.',
        es: 'El espacio paravertebral tiene forma de cuña: posteriormente el ligamento costotransverso superior (y las apófisis transversas), anterolateralmente la pleura parietal, medialmente el cuerpo vertebral, el disco intervertebral y el foramen. Contiene el nervio espinal (cuyo ramo ventral continúa como nervio intercostal), el origen del ramo dorsal, la cadena simpática con sus ramos comunicantes y los vasos intercostales. El espacio comunica con los niveles adyacentes craneal y caudal y, medialmente a través del foramen, con el espacio epidural. Como el ligamento costotransverso superior no existe en el modelo de origen, se dibujó de forma esquemática entre la apófisis transversa superior y el cuello de la costilla inferior.',
      }),
      katman: { deri: 0.25, kas: 0.15, sinir: 1, arter: 1, ven: 0.6, kemik: 0.7, bag: 1, organ: 0.35 },
      vurgu: [ICN, ...SMP],
      odak: [ICN, ...SMP, ...KOK, PIA],
      goster: ['ktb'],
      etiket: etiketler(orta, [
        [L({ tr: 'Süperior kostotransvers bağ\n(şematik)', en: 'Superior costotransverse\nligament (schematic)', es: 'Ligamento costotransverso\nsuperior (esquemático)' }), Ktb, BEYAZ],
        [L({ tr: 'İnterkostal sinir (T4)', en: 'Intercostal nerve (T4)', es: 'Nervio intercostal (T4)' }), icnPv, SARI],
        [L({ tr: 'Sempatik zincir', en: 'Sympathetic chain', es: 'Cadena simpática' }), Smp, SARI],
        [L({ tr: 'Spinal sinir kökleri', en: 'Spinal nerve roots', es: 'Raíces de nervios espinales' }), kok, SARI],
        [L({ tr: 'Posterior interkostal arter', en: 'Posterior intercostal artery', es: 'Arteria intercostal posterior' }),a.merkez(PIA, (v) => Math.abs(v.y - yAra + 0.005) < 0.008 && v.x < xMid - 0.02 && v.x > xMid - 0.05), KIRMIZI],
        [L({ tr: 'Parietal plevra', en: 'Parietal pleura', es: 'Pleura parietal' }),a.merkez(PL, (v) => Math.abs(v.y - yAra) < 0.01 && v.x < xMid - 0.03 && v.x > xMid - 0.05 && v.z < S.z + 0.08), ORGAN],
      ], { olcek: 0.7, uzaklik: 0.05 }),
      etiketOlcek: 0.7,
      kamera: orta,
    },
    {
      baslik: L({ tr: 'Sono-anatomi', en: 'Sonoanatomy', es: 'Sonoanatomía' }),
      metin: L({
        tr: 'Parasagital görüntüde transvers çıkıntılar yuvarlak-köşeli hiperekoik yapılar ve arkalarında akustik gölge olarak görülür. İki transvers çıkıntı arasında, yüzeyelde hiperekoik süperior kostotransvers bağ, derinde ise solunumla kayan parlak plevra çizgisi seçilir. Bağ ile plevra arasındaki dar hipoekoik aralık paravertebral alandır. Prob laterale kayınca kaburgalar ve aralarında plevra, mediale kayınca laminalar görülür.',
        en: 'In the parasagittal view the transverse processes appear as hyperechoic structures with rounded corners with acoustic shadowing behind them. Between two transverse processes, the hyperechoic superior costotransverse ligament is seen superficially and the bright pleural line, sliding with respiration, deeper. The narrow hypoechoic gap between the ligament and the pleura is the paravertebral space. Sliding the probe laterally shows the ribs with pleura between them; sliding medially shows the laminae.',
        es: 'En la imagen parasagital las apófisis transversas se ven como estructuras hiperecoicas de ángulos redondeados con sombra acústica posterior. Entre dos apófisis transversas se identifica superficialmente el ligamento costotransverso superior hiperecoico y, en profundidad, la línea pleural brillante que se desliza con la respiración. El estrecho espacio hipoecoico entre el ligamento y la pleura es el espacio paravertebral. Al deslizar la sonda hacia lateral se ven las costillas con la pleura entre ellas; hacia medial, las láminas.',
      }),
      katman: katmanYakin,
      vurgu: vurguK,
      odak,
      goster: ['kesit', 'ktb'],
      etiket: etiketler(yakin, [
        [L({ tr: 'T4 transvers çıkıntısı', en: 'T4 transverse process', es: 'Apófisis transversa de T4' }), Tp4, KEMIK],
        [L({ tr: 'T5 transvers çıkıntısı', en: 'T5 transverse process', es: 'Apófisis transversa de T5' }), Tp5, KEMIK],
        [L({ tr: 'Süp. kostotransvers bağ\n(şematik)', en: 'Sup. costotransverse lig.\n(schematic)', es: 'Lig. costotransverso sup.\n(esquemático)' }), Ktb, BEYAZ],
        [L({ tr: 'Paravertebral alan', en: 'Paravertebral space', es: 'Espacio paravertebral' }), T, CAMGOBEGI],
        [L({ tr: 'Plevra', en: 'Pleura', es: 'Pleura' }), Pl, ORGAN],
        [L({ tr: 'Erektör spina', en: 'Erector spinae', es: 'Erector de la columna' }), Es, KAS],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Prob yerleşimi', en: 'Probe placement', es: 'Colocación de la sonda' }),
      metin: L({
        tr: `Lineer (ince yapılı hastada) ya da konveks prob parasagital, orta hattın ≈ ${fmt(lateralCm)} cm lateraline konur; prob işareti kaudale bakar. T4 ve T5 transvers çıkıntıları görüntünün iki yanında olacak, aralarındaki bağ ve plevra ortada kalacak biçimde prob kaydırılır. Bu modelde transvers çıkıntılar ≈ ${fmt(tpDerinlikCm)} cm${plevraCm ? `, plevra ≈ ${fmt(plevraCm)} cm` : ''} derinliktedir.`,
        en: `A linear (in slim patients) or curvilinear probe is placed parasagittally, ≈ ${fmt(lateralCm)} cm lateral to the midline, probe marker pointing caudally. Slide the probe so that the T4 and T5 transverse processes lie on either side of the image, with the ligament and pleura between them in the centre. In this model the transverse processes are ≈ ${fmt(tpDerinlikCm)} cm${plevraCm ? ` and the pleura ≈ ${fmt(plevraCm)} cm` : ''} deep.`,
        es: `Se coloca una sonda lineal (en pacientes delgados) o convexa en parasagital, ≈ ${fmt(lateralCm)} cm lateral a la línea media, con la marca de la sonda hacia caudal. Se desliza la sonda de modo que las apófisis transversas de T4 y T5 queden a ambos lados de la imagen, con el ligamento y la pleura entre ellas en el centro. En este modelo las apófisis transversas están a ≈ ${fmt(tpDerinlikCm)} cm${plevraCm ? ` y la pleura a ≈ ${fmt(plevraCm)} cm` : ''} de profundidad.`,
      }),
      katman: katmanYakin,
      vurgu: vurguK,
      odak,
      goster: ['prob', 'kesit', 'ktb'],
      etiket: etiketler(yakin, [
        [L({ tr: 'Prob (parasagital)', en: 'Probe (parasagittal)', es: 'Sonda (parasagital)' }), probUst, BEYAZ],
        [L({ tr: 'Prob işareti → kaudal', en: 'Probe marker → caudal', es: 'Marca de la sonda → caudal' }), isaretNokta, PROB],
        [L({ tr: 'USG kesit düzlemi', en: 'US scan plane', es: 'Plano de corte ecográfico' }), kesitNokta, KESIT],
        [L({ tr: 'Plevra', en: 'Pleura', es: 'Pleura' }), Pl, ORGAN],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'İğne giriş noktası ve yolu', en: 'Needle entry point and trajectory', es: 'Punto de entrada y trayectoria de la aguja' }),
      metin: L({
        tr: `In-plane, kaudalden kraniyale: iğne probun kaudal ucundan girer, iki transvers çıkıntı arasından süperior kostotransvers bağı deler (çoğu kez hafif bir "pop" hissedilir) ve uç bağın hemen derininde, plevranın üzerinde durur. İğne ucu ve plevra sürekli görülmelidir; pnömotoraks başlıca risktir. İğneyi mediale (foramene) yöneltmek epidural/intratekal yayılım riskini artırır. Bu modelde giriş–hedef ≈ ${fmt(derinlikCm)} cm, iğne–deri açısı ≈ ${Math.round(aciDer)}°, hedef derinliği ≈ ${fmt(hedefDerinlikCm)} cm.`,
        en: `In-plane, caudal to cranial: the needle enters at the caudal end of the probe, passes between the two transverse processes and pierces the superior costotransverse ligament (often a subtle "pop" is felt); the tip rests just deep to the ligament, above the pleura. The needle tip and pleura must be visible at all times; pneumothorax is the main risk. Directing the needle medially (towards the foramen) increases the risk of epidural/intrathecal spread. In this model entry-to-target ≈ ${fmt(derinlikCm)} cm, needle–skin angle ≈ ${Math.round(aciDer)}°, target depth ≈ ${fmt(hedefDerinlikCm)} cm.`,
        es: `En plano, de caudal a craneal: la aguja entra por el extremo caudal de la sonda, pasa entre las dos apófisis transversas y perfora el ligamento costotransverso superior (a menudo se percibe un leve "pop"); la punta queda justo profunda al ligamento, por encima de la pleura. La punta de la aguja y la pleura deben verse en todo momento; el neumotórax es el riesgo principal. Dirigir la aguja hacia medial (hacia el foramen) aumenta el riesgo de difusión epidural/intratecal. En este modelo entrada–objetivo ≈ ${fmt(derinlikCm)} cm, ángulo aguja–piel ≈ ${Math.round(aciDer)}°, profundidad del objetivo ≈ ${fmt(hedefDerinlikCm)} cm.`,
      }),
      katman: katmanYakin,
      vurgu: vurguK,
      odak,
      goster: ['prob', 'kesit', 'ktb', 'igne', 'giris', 'hedef'],
      probSaydam: true,
      etiket: etiketler(yakin, [
        [L({ tr: `İğne giriş noktası\nprob kenarının ~${fmt(girisProbKenariCm)} cm kaudali`, en: `Needle entry point\n~${fmt(girisProbKenariCm)} cm caudal to probe edge`, es: `Punto de entrada de la aguja\n~${fmt(girisProbKenariCm)} cm caudal al borde de la sonda` }), E, PEMBE],
        [`≈ ${fmt(derinlikCm)} cm · ${Math.round(aciDer)}°`, E.clone().lerp(T, 0.5), BEYAZ],
        [L({ tr: 'Hedef: bağın derini,\nplevranın üstü', en: 'Target: deep to ligament,\nabove pleura', es: 'Objetivo: profunda al ligamento,\nsobre la pleura' }), T, CAMGOBEGI],
        [L({ tr: 'Plevra', en: 'Pleura', es: 'Pleura' }), Pl, ORGAN],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Lokal anestezik yayılımı', en: 'Local anesthetic spread', es: 'Distribución del anestésico local' }),
      metin: L({
        tr: 'Doğru yerde enjeksiyonda plevra öne doğru itilir (plevral çöküntü) ve bu, en güvenilir yayılım işaretidir. İlaç paravertebral alanda kraniyal ve kaudal komşu seviyelere, laterale interkostal aralığa ve medialde foramen yoluyla epidural alana yayılabilir. Sonuç tek taraflı somatik ve sempatik blokajdır; hipotansiyon iki taraflı uygulamada daha olasıdır. Tek enjeksiyonla yayılım değişkendir; geniş alan için birden çok seviyeye enjeksiyon yapılabilir.',
        en: 'With a correctly placed injection the pleura is pushed anteriorly (pleural depression), which is the most reliable sign of spread. The drug may spread within the paravertebral space to the adjacent cranial and caudal levels, laterally into the intercostal space, and medially through the foramen into the epidural space. The result is unilateral somatic and sympathetic blockade; hypotension is more likely with bilateral use. Spread after a single injection is variable; for a wide area, injections can be made at several levels.',
        es: 'Con una inyección bien situada la pleura se desplaza hacia anterior (depresión pleural), que es el signo más fiable de difusión. El fármaco puede extenderse dentro del espacio paravertebral a los niveles adyacentes craneal y caudal, hacia lateral al espacio intercostal y hacia medial, a través del foramen, al espacio epidural. El resultado es un bloqueo somático y simpático unilateral; la hipotensión es más probable con la técnica bilateral. La difusión tras una sola inyección es variable; para un área amplia pueden realizarse inyecciones en varios niveles.',
      }),
      katman: katmanYakin,
      vurgu: [ICN],
      odak,
      goster: ['prob', 'kesit', 'ktb', 'igne', 'hedef', 'la'],
      probSaydam: true,
      etiket: etiketler(yakin, [
        [L({ tr: 'Lokal anestezik:\nparavertebral alanda', en: 'Local anesthetic:\nin paravertebral space', es: 'Anestésico local:\nen el espacio paravertebral' }), T.clone().addScaledVector(u, -0.003), CAMGOBEGI],
        [L({ tr: 'Plevra öne itilir', en: 'Pleura pushed anteriorly', es: 'Pleura desplazada hacia delante' }), Pl, ORGAN],
        [L({ tr: 'Süp. kostotransvers bağ', en: 'Sup. costotransverse lig.', es: 'Lig. costotransverso sup.' }), Ktb, BEYAZ],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
  ];

  const olcum = {
    derinlikCm, aciDer, hedefDerinlikCm, tpDerinlikCm, plevraCm, lateralCm, girisProbKenariCm,
    ktbDerinlikCm: ktbD * 100, uGCm: uG * 100,
    metin: L({
      tr: `paravertebral alan (hedef) ≈ ${fmt(hedefDerinlikCm)} cm${plevraCm ? `, plevra ≈ ${fmt(plevraCm)} cm` : ''} derinlikte; giriş–hedef ≈ ${fmt(derinlikCm)} cm, iğne–deri açısı ≈ ${Math.round(aciDer)}°`,
      en: `paravertebral space (target) ≈ ${fmt(hedefDerinlikCm)} cm${plevraCm ? `, pleura ≈ ${fmt(plevraCm)} cm` : ''} deep; entry-to-target ≈ ${fmt(derinlikCm)} cm, needle–skin angle ≈ ${Math.round(aciDer)}°`,
      es: `espacio paravertebral (objetivo) a ≈ ${fmt(hedefDerinlikCm)} cm${plevraCm ? `, pleura a ≈ ${fmt(plevraCm)} cm` : ''} de profundidad; entrada–objetivo ≈ ${fmt(derinlikCm)} cm, ángulo aguja–piel ≈ ${Math.round(aciDer)}°`,
    }),
    kesitBulundu: { tp4: !!tp4K, tp5: !!tp5K, kostotransversBag: !!Ktb, plevra: !!plD },
  };
  const usgYapilar = new Map([[Tp4, T4], [Tp5, T5], [Ktb, 'ktb'], [Pl, PL], [Es, ES]]);
  return { grup, objects, usgYapilar, steps, etiketleriKur: etiketKurucu(steps), olcum, P, noktalar: { S, E, T, Tp4, Tp5, Ktb, Pl } };
}
