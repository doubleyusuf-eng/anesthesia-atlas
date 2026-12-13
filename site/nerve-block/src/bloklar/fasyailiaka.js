// Suprainguinal fasya iliaka bloğu (Hebbard yaklaşımı): parasagital prob, iğne kaudalden, uç fasya iliaka altında
import * as THREE from 'three';
import { Arac, V, fmt, RENK, etiketKurucu, etiketler, kamera } from '../blok.js';
import { L } from '../dil.js';

export default {
  id: 'fasyailiaka',
  ad: L({ tr: 'Suprainguinal fasya iliaka bloğu', en: 'Suprainguinal fascia iliaca block', es: 'Bloqueo de la fascia ilíaca suprainguinal' }),
  kisa: L({ tr: 'Fasya iliaka (SI)', en: 'Fascia iliaca (SI)', es: 'Fascia ilíaca (SI)' }),
  grup: L({ tr: 'Alt ekstremite', en: 'Lower limb', es: 'Miembro inferior' }),
  bolge: 'femoral',
  yatis: 'sirtustu',
  katmanAdlari: { fasya: L({ tr: 'Fasya iliaka', en: 'Fascia iliaca', es: 'Fascia ilíaca' }) },
  kur,
};

const IL = 'Iliacus_muscler';
const PS = 'Psoas_majorr';
const SA = 'Sartorius_muscler';
const IO = 'Internal_abdominal_oblique_muscler';
const TA = 'Transversus_abdominis_muscler';
const EO = 'External_abdominal_oblique_muscler';
const FN = 'Femoral_nerver';
const LFCN = 'Lateral_femoral_cutaneous_nerver';
const OBT = 'Obturator_nerver';
const FAS = 'Fascia_iliaca_turetilmis';
const DCIA = 'Deep_circumflex_iliac_artery_turetilmis';
const LIG = 'Inguinal_ligament_turetilmis';
const KEMIK = 'Hip_boner';

function kur(anat, isaretler) {
  const a = new Arac(anat);
  const { SARI, KIRMIZI, BEYAZ, PEMBE, CAMGOBEGI, KAS, YESIL, PROB, KESIT } = RENK;
  const sias = V(isaretler.sias);
  const pt = V(isaretler.tuberkulumPubikum);
  const aiis = V(isaretler.sais);
  const yLig = (x) => pt.y + ((x - pt.x) / (sias.x - pt.x)) * (sias.y - pt.y);
  const fasya = anat.parts.get(FAS);
  const kemik = anat.parts.get(KEMIK);
  const vur = (mesh, from, dir) => { a.ray.set(from, dir); return a.ray.intersectObject(mesh, false)[0]?.point.clone() || null; };

  // Prob sütunu: SİAS'ın ~1,2 cm medialı; prob ortası inguinal ligament hizasında, parasagital (kaudal yarıda sartorius,
  // kraniyal yarıda internal oblik ve iliak fossa)
  const x0 = sias.x + 0.012;
  const yHedef = yLig(x0) + 0.006; // kraniyale açılan planın başlangıcı
  const F0 = vur(fasya, new THREE.Vector3(x0, yHedef, 0.3), new THREE.Vector3(0, 0, -1));
  const P = a.probYerlestir(new THREE.Vector3(x0, yLig(x0) + 0.004, F0.z), new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, -1, 0), { enCokDer: 10, bas: 0.15 });
  const { S, n, b, u } = P;
  const kesit = a.kesitci(P, { derinlik: 0.07 });

  // Fasya iliaka: kesit düzleminde, ligamentin kraniyalindeki hedef hizasında
  let Fk = null;
  for (let s2 = -0.03; s2 <= 0.015; s2 += 0.001) {
    const h = vur(fasya, S.clone().addScaledVector(u, s2).addScaledVector(n, 0.02), b);
    if (h && (!Fk || Math.abs(h.y - yHedef) < Math.abs(Fk.y - yHedef))) Fk = h;
  }
  Fk = Fk || F0;
  // Aynı ışında fasyayla iliakusun yüzeyel sınırı arasını bul; sabit derinlik kas içine düşebiliyor.
  const uTk = Fk.clone().sub(S).dot(u);
  const fasyaD = Fk.clone().sub(S).dot(b);
  const ilD = a.isinDerinlik(P, IL, uTk).find((d) => d > fasyaD);
  const T = Fk.clone().addScaledVector(b, ilD ? (ilD - fasyaD) / 2 : 0.0015);
  const ig = a.igneYolu(P, T, { aci: 45, enCok: 0.03 });
  const { E, derinlikCm, aciDer, girisProbKenariCm } = ig;
  const fasyaDerinlikCm = fasyaD * 100;
  // İğne yolunun derin sirkumfleks iliak artere (kesitteki merkezi) en yakın uzaklığı ve arterin hangi tarafından geçtiği
  const DcK = kesit(DCIA, 0.004);
  let dciaMm = null, dciaDerininden = null;
  if (DcK) {
    const seg = T.clone().sub(E);
    const t = THREE.MathUtils.clamp(DcK.clone().sub(E).dot(seg) / seg.lengthSq(), 0, 1);
    const q = E.clone().addScaledVector(seg, t);
    dciaMm = DcK.distanceTo(q) * 1000;
    dciaDerininden = q.clone().sub(S).dot(b) > DcK.clone().sub(S).dot(b);
  }
  const ligUstuCm = (T.y - yLig(T.x)) * 100;

  // Kesitteki yapılar
  const Il = kesit(IL, 0.003, (v, d) => d.dot(b) > fasyaDerinlikCm / 100);
  const Sa = kesit(SA);
  const Io = a.kesitIci(P, IO, kesit(IO));
  const Ta = kesit(TA);
  const Dc = DcK;
  const Ke = kesit(KEMIK, 0.003);
  // Papyon (bow-tie) işareti: sartorius ve İO fasyalarının inguinal ligament hizasında birleştiği yer (kesitte)
  const ligKesit = (() => {
    const yl = yLig(S.x);
    const p = S.clone().addScaledVector(u, (S.y - yl)); // u ≈ kaudal: ligament hizasına kaydır
    const sk = a.deriVur(p.clone().addScaledVector(n, 0.1), b);
    return sk ? sk.p.addScaledVector(b, Math.max(0.008, fasyaDerinlikCm / 100 * 0.45)) : p;
  })();

  // ---- Nesneler; prob işareti kraniyale (sagital kesit geleneği): işaret −u ucunda ----
  // Yayılım fasyanın eğimini izler: kesitte fasya boyunca, fasyaya dik ve kesite dik eksenler
  // Uçtan kraniyale doğru fasyanın eğimini al; kaudaldeki kıvrım doğrultuyu değiştirmesin.
  const kraniyalD = a.isinDerinlik(P, FAS, uTk - 0.016)[0] ?? fasyaD;
  const eF = u.clone().multiplyScalar(0.016).addScaledVector(b, fasyaD - kraniyalD).normalize();
  const eksenler = [eF, P.mz.clone().cross(eF).normalize(), P.mz];
  const { grup, objects } = a.nesneler(P, {
    E, T,
    kesitDerinlik: 0.07,
    la: { tohum: [T], boyut: new THREE.Vector3(0.032, 0.0045, 0.022), kas: 0.6, plan: [FAS], eksenler },
    isaretler: [[sias, 0xffe14d], [pt, 0xffe14d], [S, 0x35e07a]],
  });
  // L7'nin işaret üçgenini −u (kraniyal) yanına çevir; sanal USG görüntüsü de buna göre aynalanır (sol = işaret)
  objects.prob.userData.isaretTers = true;
  objects.prob.children[0].rotation.y = 0;

  // ---- Etiket noktaları ----
  const ligOrta = sias.clone().lerp(pt, 0.35).add(new THREE.Vector3(0, -0.006, 0.004));
  const siasDeri = a.deriVur(sias.clone().add(new THREE.Vector3(0, 0, 0.1)), new THREE.Vector3(0, 0, -1))?.p || sias;
  const ilFossa = a.uc(IL, new THREE.Vector3(0, 0, 1), (v) => v.y > yLig(v.x) + 0.03 && v.y < yLig(v.x) + 0.06, 0.2);
  const psoasOn = a.uc(PS, new THREE.Vector3(0, 0, 1), (v) => v.y > yLig(v.x) + 0.03 && v.y < yLig(v.x) + 0.06, 0.2);
  const fnUst = a.merkez(FN, (v) => v.y > yLig(v.x) + 0.015 && v.y < yLig(v.x) + 0.04);
  const lfcnUst = a.merkez(LFCN, (v) => v.y > yLig(v.x) + 0.0 && v.y < yLig(v.x) + 0.03);
  const obtUst = a.merkez(OBT, (v) => v.y > yLig(v.x) + 0.02 && v.y < yLig(v.x) + 0.05);
  const fasyaUst = vur(fasya, new THREE.Vector3(x0 + 0.01, yLig(x0) + 0.045, 0.3), new THREE.Vector3(0, 0, -1));
  const dciaOrta = a.merkez(DCIA, (v) => Math.abs(v.x - (sias.x + 0.025)) < 0.006);
  const ioOn = a.uc(IO, new THREE.Vector3(0, 0, 1), (v) => v.y > yLig(v.x) + 0.02 && v.y < yLig(v.x) + 0.05 && v.x < S.x + 0.01, 0.3);
  const probUst = S.clone().addScaledVector(n, 0.1);
  const isaretNokta = S.clone().addScaledVector(u, -0.0215).addScaledVector(n, 0.011);
  const kesitNokta = S.clone().addScaledVector(b, 0.045).addScaledVector(u, 0.019);

  // ---- Kameralar: hastanın sağında, önden-yandan ----
  const genel = kamera(S.clone().add(new THREE.Vector3(0.005, -0.02, -0.01)), new THREE.Vector3(-0.35, 0.15, 0.92), 0.55);
  const orta = kamera(T.clone().add(new THREE.Vector3(0.012, 0.012, 0)), new THREE.Vector3(-0.3, 0.45, 0.84), 0.33);
  const yakinHedef = T.clone().lerp(S, 0.35).addScaledVector(u, 0.006);
  const yakin = kamera(yakinHedef, new THREE.Vector3(-0.93, 0.12, 0.34), 0.21);

  const odak = [IL, PS, SA, IO, TA, FN, LFCN, OBT, FAS, DCIA, 'External_iliac_arteryr', 'Femoral_arteryr', 'Femoral_veinr', 'External_iliac_veinr'];
  // 2. adımda karın duvarı ve sartorius soluk: iliak fossanın içi görünsün
  const odak2 = odak.filter((x) => ![SA, IO, TA].includes(x));
  const katmanYakin = { deri: 0.25, kas: 0.45, fasya: 0.75, arter: 1, ven: 0.8, sinir: 1, kemik: 0.45, bag: 0.8 };

  const steps = [
    {
      baslik: L({ tr: 'Pozisyon ve yüzey işaretleri', en: 'Positioning and surface landmarks', es: 'Posición y referencias de superficie' }),
      metin: L({
        tr: 'Hasta sırtüstü, bacak düz. SİAS ve tüberkülum pubikum palpe edilir; aralarındaki çizgi inguinal ligamenttir. Prob, SİAS\'ın 1–2 cm medialinde, inguinal ligamente dik (parasagital) konur; bu yaklaşımda iğne ligamentin üstündeki iliak fossaya, fasya iliakanın altına yönlendirilir.',
        en: 'Patient supine, leg straight. Palpate the ASIS and the pubic tubercle; the line between them is the inguinal ligament. The probe is placed 1–2 cm medial to the ASIS, perpendicular to the inguinal ligament (parasagittal); in this approach the needle is directed into the iliac fossa above the ligament, deep to the fascia iliaca.',
        es: 'Paciente en decúbito supino, pierna extendida. Se palpan la EIAS y el tubérculo púbico; la línea entre ambos es el ligamento inguinal. La sonda se coloca 1–2 cm medial a la EIAS, perpendicular al ligamento inguinal (parasagital); en este abordaje la aguja se dirige a la fosa ilíaca por encima del ligamento, por debajo de la fascia ilíaca.',
      }),
      katman: { deri: 1, kemik: 0.8, bag: 1 },
      vurgu: [LIG],
      goster: ['isaretler'],
      etiket: etiketler(genel, [
        [L({ tr: 'SİAS', en: 'ASIS', es: 'EIAS' }), siasDeri, SARI, -0.07, 0.04],
        [L({ tr: 'Tüberkülum pubikum', en: 'Pubic tubercle', es: 'Tubérculo púbico' }), pt, SARI, 0.07, -0.03],
        [L({ tr: 'İnguinal ligament', en: 'Inguinal ligament', es: 'Ligamento inguinal' }), ligOrta, BEYAZ, 0.05, 0.06],
        [L({ tr: 'Prob yeri: SİAS\'ın medialı,\nligamente dik', en: 'Probe site: medial to ASIS,\nperpendicular to ligament', es: 'Sitio de la sonda: medial a la EIAS,\nperpendicular al ligamento' }), S, PROB, -0.09, -0.05],
      ]),
      kamera: genel,
    },
    {
      baslik: L({ tr: 'İliak fossa ve fasya iliaka', en: 'Iliac fossa and fascia iliaca', es: 'Fosa ilíaca y fascia ilíaca' }),
      metin: L({
        tr: 'İliak kas iliak fossayı döşer; medialde psoas majör ile birleşir. İkisinin üzerini fasya iliaka örter. Femoral sinir psoas ile iliakusun arasındaki olukta, lateral femoral kutanöz sinir iliakusun üzerinde SİAS\'a doğru, ikisi de fasya iliakanın derininde ilerler. Obturator sinir psoasın medial kenarında, pelvis duvarında kalır; bu yüzden bu bloktan güvenilir biçimde etkilenmez. Derin sirkumfleks iliak arter ligamentin hemen kraniyalinde fasyanın yüzeyelinde laterale uzanır.',
        en: 'The iliacus lines the iliac fossa and merges medially with psoas major. The fascia iliaca covers both. The femoral nerve runs in the groove between psoas and iliacus, and the lateral femoral cutaneous nerve runs over the iliacus towards the ASIS, both deep to the fascia iliaca. The obturator nerve stays at the medial border of psoas, on the pelvic wall, so it is not reliably affected by this block. The deep circumflex iliac artery runs laterally just cranial to the ligament, superficial to the fascia.',
        es: 'El músculo ilíaco tapiza la fosa ilíaca y se une medialmente al psoas mayor. La fascia ilíaca cubre a ambos. El nervio femoral discurre en el surco entre el psoas y el ilíaco, y el nervio cutáneo femoral lateral sobre el ilíaco hacia la EIAS, ambos profundos a la fascia ilíaca. El nervio obturador permanece en el borde medial del psoas, en la pared pélvica, por lo que este bloqueo no lo alcanza de forma fiable. La arteria circunfleja ilíaca profunda se dirige hacia lateral justo craneal al ligamento, superficial a la fascia.',
      }),
      katman: { deri: 0.25, kas: 0.8, fasya: 0.45, arter: 1, ven: 0.6, sinir: 1, kemik: 0.7, bag: 1 },
      vurgu: [FN, LFCN],
      odak: odak2,
      goster: [],
      etiket: etiketler(orta, [
        [L({ tr: 'İliak kas', en: 'Iliacus muscle', es: 'Músculo ilíaco' }), ilFossa, KAS],
        [L({ tr: 'Psoas majör', en: 'Psoas major', es: 'Psoas mayor' }), psoasOn, KAS],
        [L({ tr: 'Fasya iliaka (türetilmiş)', en: 'Fascia iliaca (derived)', es: 'Fascia ilíaca (derivada)' }), fasyaUst, YESIL],
        [L({ tr: 'Femoral sinir', en: 'Femoral nerve', es: 'Nervio femoral' }), fnUst, SARI],
        [L({ tr: 'Lateral femoral\nkutanöz sinir', en: 'Lateral femoral\ncutaneous nerve', es: 'Nervio cutáneo\nfemoral lateral' }), lfcnUst, SARI],
        [L({ tr: 'Obturator sinir (medialde)', en: 'Obturator nerve (medial)', es: 'Nervio obturador (medial)' }), obtUst, SARI],
        [L({ tr: 'Derin sirkumfleks iliak a.\n(türetilmiş)', en: 'Deep circumflex iliac a.\n(derived)', es: 'A. circunfleja ilíaca profunda\n(derivada)' }), dciaOrta, KIRMIZI],
      ], { olcek: 0.75, uzaklik: 0.06 }),
      etiketOlcek: 0.75,
      kamera: orta,
    },
    {
      baslik: L({ tr: 'Sono-anatomi', en: 'Sonoanatomy', es: 'Sonoanatomía' }),
      metin: L({
        tr: 'Parasagital kesitte derinde iliak kemik, kaudalden (AİİS tarafı) kraniyale derinleşen parlak bir çizgi olarak görülür; üzerinde iliak kas ve onu örten parlak fasya iliaka uzanır. Yüzeyelde kaudalde sartorius, kraniyalde internal oblik kasın fasyaları inguinal ligament hizasında birleşerek "papyon" (bow-tie) görüntüsü verir. Derin sirkumfleks iliak arter fasya iliakanın hemen yüzeyelinde küçük bir pulsatil daire olarak seçilir; Doppler ile doğrulanır.',
        en: 'In the parasagittal view the iliac bone is seen deep as a bright line that deepens from caudal (AIIS side) to cranial; over it lie the iliacus muscle and the bright fascia iliaca covering it. Superficially, the fasciae of the sartorius caudally and the internal oblique cranially meet at the level of the inguinal ligament to form the "bow-tie" image. The deep circumflex iliac artery is seen as a small pulsatile circle just superficial to the fascia iliaca; confirm with Doppler.',
        es: 'En el corte parasagital se ve en profundidad el hueso ilíaco como una línea brillante que se profundiza de caudal (lado de la EIAI) a craneal; sobre él discurren el músculo ilíaco y la fascia ilíaca brillante que lo cubre. Superficialmente, las fascias del sartorio en caudal y del oblicuo interno en craneal se unen a la altura del ligamento inguinal formando la imagen en "pajarita" (bow-tie). La arteria circunfleja ilíaca profunda se identifica como un pequeño círculo pulsátil justo superficial a la fascia ilíaca; se confirma con Doppler.',
      }),
      katman: katmanYakin,
      vurgu: [FAS],
      odak,
      goster: ['kesit'],
      etiket: etiketler(yakin, [
        [L({ tr: 'İliak kas', en: 'Iliacus muscle', es: 'Músculo ilíaco' }), Il, KAS],
        [L({ tr: 'Fasya iliaka', en: 'Fascia iliaca', es: 'Fascia ilíaca' }), Fk, YESIL],
        [L({ tr: 'Sartorius', en: 'Sartorius', es: 'Sartorio' }), Sa, KAS, 0.03, -0.03],
        [L({ tr: 'İnternal oblik', en: 'Internal oblique', es: 'Oblicuo interno' }), Io, KAS],
        [L({ tr: 'Papyon işareti', en: 'Bow-tie sign', es: 'Signo de la pajarita' }), ligKesit, BEYAZ],
        [L({ tr: 'Derin sirkumfleks\niliak arter', en: 'Deep circumflex\niliac artery', es: 'Arteria circunfleja\nilíaca profunda' }), Dc, KIRMIZI],
        [L({ tr: 'İlium', en: 'Ilium', es: 'Ilion' }), Ke, BEYAZ],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Prob yerleşimi', en: 'Probe placement', es: 'Colocación de la sonda' }),
      metin: L({
        tr: 'Lineer prob SİAS\'ın medialinde, inguinal ligamente dik (parasagital) konur; prob işareti kraniyale bakar. İliak kemik, iliak kas, fasya iliaka ve papyon işareti aynı görüntüde görülene kadar prob medial-lateral kaydırılır ve hafifçe eğilir.',
        en: 'Place the linear probe medial to the ASIS, perpendicular to the inguinal ligament (parasagittal), probe marker pointing cranially. Slide the probe medially–laterally and tilt it slightly until the iliac bone, iliacus, fascia iliaca and bow-tie sign are all in the same image.',
        es: 'La sonda lineal se coloca medial a la EIAS, perpendicular al ligamento inguinal (parasagital), con la marca de la sonda hacia craneal. Se desliza la sonda en sentido medial-lateral y se inclina ligeramente hasta ver en la misma imagen el hueso ilíaco, el músculo ilíaco, la fascia ilíaca y el signo de la pajarita.',
      }),
      katman: katmanYakin,
      vurgu: [FAS],
      odak,
      goster: ['prob', 'kesit'],
      etiket: etiketler(yakin, [
        [L({ tr: 'Lineer prob', en: 'Linear probe', es: 'Sonda lineal' }), probUst, BEYAZ],
        [L({ tr: 'Prob işareti → kraniyal', en: 'Probe marker → cranial', es: 'Marca de la sonda → craneal' }), isaretNokta, PROB],
        [L({ tr: 'USG kesit düzlemi', en: 'US scan plane', es: 'Plano de corte ecográfico' }), kesitNokta, KESIT],
        [L({ tr: 'Fasya iliaka', en: 'Fascia iliaca', es: 'Fascia ilíaca' }), Fk, YESIL],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'İğne giriş noktası ve yolu', en: 'Needle entry point and trajectory', es: 'Punto de entrada y trayectoria de la aguja' }),
      metin: L({
        tr: `In-plane, kaudalden kraniyale: iğne probun kaudal ucundan girer, sartorius ve inguinal ligament hizası geçilir; uç fasya iliakayı delip iliak kasın üzerine, ligamentin kraniyalinde yerleştirilir. Derin sirkumfleks iliak arter iğne yolunun dışında tutulur${dciaMm ? ` (bu modelde iğne arterin ≈ ${Math.round(dciaMm)} mm ${dciaDerininden ? 'derininden' : 'yüzeyelinden'} geçiyor)` : ''}. Doğru plan, küçük bir test dozunun fasyayı iliakustan ayırmasıyla doğrulanır. Bu modelde giriş–hedef ≈ ${fmt(derinlikCm)} cm, deriyle açı ≈ ${Math.round(aciDer)}°, fasya iliaka derinliği ≈ ${fmt(fasyaDerinlikCm)} cm; hedef ligamentin ≈ ${fmt(ligUstuCm)} cm kraniyalinde.`,
        en: `In-plane, caudal to cranial: the needle enters at the caudal end of the probe and passes the level of the sartorius and the inguinal ligament; the tip pierces the fascia iliaca and is placed on the iliacus, cranial to the ligament. Keep the deep circumflex iliac artery out of the needle path${dciaMm ? ` (in this model the needle passes ≈ ${Math.round(dciaMm)} mm ${dciaDerininden ? 'deep to' : 'superficial to'} the artery)` : ''}. The correct plane is confirmed when a small test dose separates the fascia from the iliacus. In this model entry-to-target ≈ ${fmt(derinlikCm)} cm, angle to skin ≈ ${Math.round(aciDer)}°, fascia iliaca depth ≈ ${fmt(fasyaDerinlikCm)} cm; the target is ≈ ${fmt(ligUstuCm)} cm cranial to the ligament.`,
        es: `En plano, de caudal a craneal: la aguja entra por el extremo caudal de la sonda y pasa a la altura del sartorio y del ligamento inguinal; la punta perfora la fascia ilíaca y se sitúa sobre el músculo ilíaco, craneal al ligamento. La arteria circunfleja ilíaca profunda se mantiene fuera del trayecto de la aguja${dciaMm ? ` (en este modelo la aguja pasa ≈ ${Math.round(dciaMm)} mm ${dciaDerininden ? 'por debajo de' : 'por encima de'} la arteria)` : ''}. El plano correcto se confirma cuando una pequeña dosis de prueba separa la fascia del músculo ilíaco. En este modelo entrada–objetivo ≈ ${fmt(derinlikCm)} cm, ángulo con la piel ≈ ${Math.round(aciDer)}°, profundidad de la fascia ilíaca ≈ ${fmt(fasyaDerinlikCm)} cm; el objetivo está ≈ ${fmt(ligUstuCm)} cm craneal al ligamento.`,
      }),
      katman: katmanYakin,
      vurgu: [],
      odak,
      goster: ['prob', 'kesit', 'igne', 'giris', 'hedef'],
      probSaydam: true,
      etiket: etiketler(yakin, [
        [L({ tr: `İğne giriş noktası\nprob kenarının ~${fmt(girisProbKenariCm)} cm kaudali`, en: `Needle entry point\n~${fmt(girisProbKenariCm)} cm caudal to probe edge`, es: `Punto de entrada de la aguja\n~${fmt(girisProbKenariCm)} cm caudal al borde de la sonda` }), E, PEMBE],
        [`≈ ${fmt(derinlikCm)} cm · ${Math.round(aciDer)}°`, E.clone().lerp(T, 0.5), BEYAZ],
        [L({ tr: 'Hedef: fasya iliaka altı,\niliak kas üzeri', en: 'Target: deep to fascia iliaca,\non iliacus', es: 'Objetivo: bajo la fascia ilíaca,\nsobre el ilíaco' }), T, CAMGOBEGI],
        [L({ tr: 'Derin sirkumfleks\niliak arter', en: 'Deep circumflex\niliac artery', es: 'Arteria circunfleja\nilíaca profunda' }), Dc, KIRMIZI],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Lokal anestezik yayılımı', en: 'Local anesthetic spread', es: 'Distribución del anestésico local' }),
      metin: L({
        tr: 'Doğru planda ilaç fasya iliakayı iliak kastan ayırır ve iliak fossa boyunca kraniyale yayılır. Böylece fasyanın altındaki femoral ve lateral femoral kutanöz sinirlere ulaşır; obturator sinire ulaşması tutarsızdır. Hacme dayalı bir plan bloğu olduğundan toplam lokal anestezik dozu hesaplanmalıdır; ilaç ve hacim kurum protokolüne göre belirlenir.',
        en: 'In the correct plane the drug separates the fascia iliaca from the iliacus and spreads cranially along the iliac fossa, reaching the femoral and lateral femoral cutaneous nerves beneath the fascia; spread to the obturator nerve is inconsistent. As a volume-based plane block, calculate the total local anesthetic dose; drug and volume follow institutional protocol.',
        es: 'En el plano correcto el fármaco separa la fascia ilíaca del músculo ilíaco y se extiende hacia craneal a lo largo de la fosa ilíaca, alcanzando los nervios femoral y cutáneo femoral lateral bajo la fascia; la llegada al nervio obturador es inconstante. Al ser un bloqueo de plano basado en volumen, debe calcularse la dosis total de anestésico local; el fármaco y el volumen se definen según el protocolo del centro.',
      }),
      katman: { ...katmanYakin, kas: 0.4 },
      vurgu: [FN, LFCN],
      odak,
      goster: ['prob', 'kesit', 'igne', 'hedef', 'la'],
      probSaydam: true,
      etiket: etiketler(yakin, [
        [L({ tr: 'Lokal anestezik\nfasya iliaka altında, kraniyale', en: 'Local anesthetic\ndeep to fascia iliaca, cranially', es: 'Anestésico local\nbajo la fascia ilíaca, hacia craneal' }), T.clone().addScaledVector(eF, -0.012).addScaledVector(b, 0.002), CAMGOBEGI],
        [L({ tr: 'Fasya iliaka', en: 'Fascia iliaca', es: 'Fascia ilíaca' }), Fk, YESIL],
        [L({ tr: 'İliak kas', en: 'Iliacus muscle', es: 'Músculo ilíaco' }), Il, KAS],
      ], { olcek: 0.5, uzaklik: 0.035 }),
      etiketOlcek: 0.5,
      kamera: yakin,
    },
  ];

  const olcum = {
    derinlikCm, aciDer, fasyaDerinlikCm, girisProbKenariCm, ligUstuCm, dciaMm,
    siasMedialCm: (S.x - sias.x) * 100,
    metin: L({
      tr: `fasya iliaka derinliği ≈ ${fmt(fasyaDerinlikCm)} cm, giriş–hedef ≈ ${fmt(derinlikCm)} cm, iğne–deri açısı ≈ ${Math.round(aciDer)}°`,
      en: `fascia iliaca depth ≈ ${fmt(fasyaDerinlikCm)} cm, entry-to-target ≈ ${fmt(derinlikCm)} cm, needle–skin angle ≈ ${Math.round(aciDer)}°`,
      es: `profundidad de la fascia ilíaca ≈ ${fmt(fasyaDerinlikCm)} cm, entrada–objetivo ≈ ${fmt(derinlikCm)} cm, ángulo aguja–piel ≈ ${Math.round(aciDer)}°`,
    }),
    kesitBulundu: { iliakus: !!Il, fasya: !!Fk, sartorius: !!Sa, ioBlik: !!Io, dcia: !!Dc, kemik: !!Ke },
  };
  const usgYapilar = new Map([[Il, IL], [Fk, FAS], [Sa, SA], [Io, IO], [Ta, TA], [Dc, DCIA], [Ke, KEMIK]]);
  return { grup, objects, usgYapilar, steps, etiketleriKur: etiketKurucu(steps), olcum, P, noktalar: { S, E, T, Fk, Il, Sa, Io, Ta, Dc, Ke, sias, aiis } };
}
