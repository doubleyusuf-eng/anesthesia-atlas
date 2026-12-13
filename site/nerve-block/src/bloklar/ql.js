// Kuadratus lumborum bloğu — transmüsküler (ön, "KL3") yaklaşım, "shamrock" (yonca) görüntüsü, L4 seviyesi
import * as THREE from 'three';
import { Arac, fmt, RENK, etiketKurucu, etiketler, kamera, centroid } from '../blok.js';
import { L } from '../dil.js';

export default {
  id: 'ql',
  ad: L({ tr: 'Kuadratus lumborum bloğu (transmüsküler)', en: 'Quadratus lumborum block (transmuscular)', es: 'Bloqueo del cuadrado lumbar (transmuscular)' }),
  kisa: L({ tr: 'KL (transmüsküler)', en: 'QL (transmuscular)', es: 'QL (transmuscular)' }),
  grup: L({ tr: 'Gövde', en: 'Trunk', es: 'Tronco' }),
  bolge: 'karin',
  yatis: 'solYan',
  katmanAdlari: { fasya: L({ tr: 'Transversalis fasya', en: 'Transversalis fascia', es: 'Fascia transversalis' }), kemik: L({ tr: 'Kemik ve torakolomber fasya', en: 'Bone and thoracolumbar fascia', es: 'Hueso y fascia toracolumbar' }) },
  kur,
};

const QL = 'Quadratus_lumborum_muscler';
const PS = 'Psoas_majorr';
const ICL = 'Iliocostalis_lumborum_muscler';
const LT = 'Longissimus_thoracis_muscler';
const MF = 'Multifidus_lumborum_muscler';
const LD = 'Latissimus_dorsi_muscler';
const TA = 'Transversus_abdominis_muscler';
const IO = 'Internal_abdominal_oblique_muscler';
const EO = 'External_abdominal_oblique_muscler';
const L4 = 'Vertebra_L4';
const TLF_ON = 'Anterior_layer_of_thoracolumbar_fasciar';
const TLF_ORTA = 'Middle_layer_of_thoracolumbar_fasciar';
const TLF_ARKA = 'Posterior_layer_of_thoracolumbar_fasciar';
const ES = [ICL, LT];

/** Probu kendi uzun ekseni (u) çevresinde hafifçe eğerek (tilt) hedefi tam kesit düzlemine al */
function duzlemeAl(P, T) {
  const d = T.clone().sub(P.S);
  const phi = Math.atan(d.dot(P.mz) / d.dot(P.n));
  const n = P.n.clone().multiplyScalar(Math.cos(phi)).addScaledVector(P.mz, Math.sin(phi)).normalize();
  const mz = P.u.clone().cross(n).normalize();
  return { ...P, n, b: n.clone().negate(), mz, tiltDer: THREE.MathUtils.radToDeg(phi) };
}

function kur(anat, isaretler) {
  const a = new Arac(anat);
  const { SARI, KIRMIZI, BEYAZ, PEMBE, CAMGOBEGI, KAS, KEMIK, ORGAN, PROB, KESIT } = RENK;
  const xOrta = isaretler?.gobek ? isaretler.gobek[0] : Math.max(...a.verts(L4).map((v) => v.x)) - 0.044;

  // L4 transvers çıkıntısının sağ ucu (yoncanın "sapı")
  const l4 = a.verts(L4).filter((v) => v.x < xOrta);
  const tpUcu = l4.reduce((m, v) => (v.x < m.x ? v : m));
  const yL = tpUcu.y;

  const enYakin = (A, B) => {
    let best = null, bd = Infinity;
    for (const p of A) for (const q of B) { const d = p.distanceToSquared(q); if (d < bd) { bd = d; best = [p, q]; } }
    return best;
  };
  // Hedef: TP ucunun lateralinde, KL'nin ön yüzü ile psoas majör arasındaki plan (kemiğe değil, fasyal plana)
  const dilim = (nm) => a.verts(nm).filter((v) => Math.abs(v.y - yL) < 0.004 && v.x < tpUcu.x - 0.006 && v.distanceTo(tpUcu) < 0.04);
  const cift = enYakin(dilim(QL), dilim(PS));
  // Kaynakta aralık geniş. KL'nin ön yüzünden
  // psoasa doğru en çok 3 mm ilerle, dar bir aralıkta orta noktayı geçme.
  const T = cift
    ? cift[0].clone().lerp(cift[1], Math.min(0.5, 0.003 / cift[0].distanceTo(cift[1])))
    : tpUcu.clone().add(new THREE.Vector3(-0.008, 0, -0.004));

  // İğne yolunun geçtiği yapılar: yol boyunca örneklerin 3 mm yakınında köşe sayısı
  const yakinda = (names) => [].concat(...[].concat(names).map((nm) => a.verts(nm))).filter((v) => v.distanceTo(T) < 0.12);
  const YV = { kl: yakinda(QL), es: yakinda([...ES, MF]), ps: yakinda(PS), kemik: yakinda([L4, 'Vertebra_L3', 'Vertebra_L5', 'Hip_boner']) };
  const yoldan = (E, vs, tSon = 0.96) => {
    let k = 0;
    for (let t = 0.05; t < tSon; t += 0.05) {
      const p = E.clone().lerp(T, t);
      if (vs.some((v) => v.distanceToSquared(p) < 9e-6)) k++;
    }
    return k;
  };

  // Prob eğimi (laterale göre arkaya doğru) ve iğne açısı: iğne KL'yi geçsin; erektör spinaya olabildiğince az,
  // psoas ve kemiğe hiç değmesin. Her adayda prob hedef tam kesit düzleminde olacak şekilde hafifçe eğilir.
  let en = null;
  for (let th = 0; th <= 55; th += 5) {
    const r = THREE.MathUtils.degToRad(th);
    const yerlestir = (h) => duzlemeAl(a.probYerlestir(h, new THREE.Vector3(-Math.cos(r), 0, -Math.sin(r)), new THREE.Vector3(0, 0, -1), { bas: 0.2, enCokDer: 12, alan: 0.012 }), T);
    const P0 = yerlestir(T);
    const Pd = yerlestir(T.clone().addScaledVector(P0.u, T.clone().sub(P0.S).dot(P0.u))); // hedef görüntünün ortasına yakın olsun
    // Ucun hizasında KL yüzeyelde, psoas derinde ve USG'nin ilk 9 cm'sinde seçilebilsin.
    const d = T.clone().sub(Pd.S);
    const uT = d.dot(Pd.u), der = d.dot(Pd.b);
    const kl = a.isinDerinlik(Pd, QL, uT);
    const klAlt = kl[kl.length - 1];
    const psUst = a.isinDerinlik(Pd, PS, uT)[0];
    const birlikte = klAlt < der && psUst > der && psUst < 0.09;
    for (let ia = 45; ia <= 75; ia += 5) {
      const igd = a.igneYolu(Pd, T, { aci: ia, enCok: 0.03 });
      const y = { kl: yoldan(igd.E, YV.kl), es: yoldan(igd.E, YV.es, 0.9), ps: yoldan(igd.E, YV.ps, 0.85), kemik: yoldan(igd.E, YV.kemik, 0.9) };
      const puan = (birlikte ? 5 : 0) + y.kl - 1.5 * y.es - 3 * (y.ps + y.kemik) - igd.derinlikCm * 0.05 - Math.abs(th - 30) * 0.02;
      if (!en || puan > en.puan) en = { puan, P: Pd, ig: igd, y, th, ia };
    }
  }
  const P = en.P;
  const { S, n, b, u, mz } = P;
  // L4 düzeyinde psoasın posterolateral yüzü kaynak ağda çok önde.
  // Transvers çıkıntıdaki tutunmayı koruyarak yalnız dış kenarını KL'ye yaklaştır.
  const yumusak = THREE.MathUtils.smoothstep;
  a.kesitUyarla(P, PS, (x, y, z) => {
    const w = yumusak(x,-15,-3) * (1 - yumusak(x,0.5,3))
      * (1 - yumusak(Math.abs(z),2,12)) * (1 - yumusak(y,75,101));
    return [0, -17.2*w];
  }, 0.0025);
  // L4 transvers çıkıntısına komşu kas yüzünde ağın küçük taşmasını gider.
  a.kesitUyarla(P, PS, (x,y,z) => {
    const w = (1-yumusak(Math.abs(x-5),1,4)) * (1-yumusak(Math.abs(z+6),1,4))
      * (1-yumusak(Math.abs(y-70),2,6));
    const govde = yumusak(x,-3,5) * yumusak(y,86,98) * (1-yumusak(Math.abs(z+5),8,15));
    return [-1.3*govde, 0.8*w];
  });

  // Boyunca seyrettiği kas yüzeyiyle birlikte fasyayı da uyumla.
  a.kesitUyarla(P, 'Transversalis_fascia', (x,y,z) => {
    const w = yumusak(x,-9,-3) * (1 - yumusak(x,1,5.5)) * (1 - yumusak(Math.abs(z),4,20));
    return [0, -Math.max(0,y-54.1) * w];
  }, 0.002);
  const kesit = a.kesitci(P, { yariGenislik: 0.05, derinlik: 0.12 });
  const { E, derinlikCm, aciDer, girisProbKenariCm } = en.ig;
  const hedefDerinlikCm = T.clone().sub(S).dot(b) * 100;
  const yol = { ...en.y, probEgimDer: en.th, tiltDer: +P.tiltDer.toFixed(1) };

  // Kesitteki yonca yaprakları ve diğer yapılar
  const qlK = kesit(QL);
  const psX = -0.004;
  const psK = S.clone().addScaledVector(u,psX).addScaledVector(b,a.isinDerinlik(P,PS,psX)[0]+0.006);
  const esD = a.isinDerinlik(P, ICL, 0.010);
  const esK = esD.length >= 2
    ? S.clone().addScaledVector(u, 0.010).addScaledVector(b, (esD[0] + esD[1]) / 2)
    : kesit(ES);
  const tpK = kesit(L4, 0.004, (v) => v.distanceTo(tpUcu) < 0.015);
  const tlfK = kesit(TLF_ON, 0.006);
  const karinK = kesit([TA, IO, EO], 0.003, (v, d) => d.dot(u) < -0.01);
  const kolonK = kesit('Ascending_colon', 0.004);

  // Yüzey işaretleri: iliak krestin tepesi, 12. kaburganın ucu
  const kalca = a.verts('Hip_boner');
  const krest = kalca.reduce((m, v) => (v.y > m.y ? v : m));
  const k12 = a.verts('Twelfth_ribr');
  const kaburgaUcu = k12.reduce((m, v) => (v.x < m.x ? v : m));
  const deriyeDogru = (p) => p && a.deriVur(p.clone().addScaledVector(n, 0.2), n.clone().negate())?.p;
  const krestDeri = deriyeDogru(krest);
  const kaburgaDeri = deriyeDogru(kaburgaUcu);
  const bobrek = a.merkez('Kidneyr', (v) => v.y < a.merkez('Kidneyr').y);

  // Yayılım KL'nin ön yüzüne paralel: plan normali, KL ile psoasın en yakın noktaları arasındaki doğrultu
  const nrm = cift ? cift[1].clone().sub(cift[0]) : b.clone();
  nrm.addScaledVector(mz, -nrm.dot(mz)).normalize();
  const eksenler = [mz.clone().cross(nrm).normalize(), nrm, mz];
  const { grup, objects } = a.nesneler(P, {
    E, T,
    kesitDerinlik: 0.1,
    kesitGenislik: 0.06,
    // KL'nin önünde açılan cep; kasların içine ve TP arkasına uzanmasın.
    la: { tohum: [T], boyut: new THREE.Vector3(0.011, 0.0055, 0.026), pay: 0.00058, kas: 4, engel: [QL, PS], eksenler },
    isaretler: [[krestDeri, 0xffe14d], [kaburgaDeri, 0xffe14d], [S, 0x35e07a]],
  });

  // ---- Kameralar: hastanın sağ-arka yanından ----
  const genel = kamera(S.clone().lerp(T, 0.4).add(new THREE.Vector3(0, 0.01, 0)), new THREE.Vector3(-0.75, 0.25, -0.62), 0.6);
  const orta = kamera(T.clone().lerp(S, 0.3), new THREE.Vector3(-0.55, 0.45, -0.7), 0.32);
  const yakin = kamera(T.clone().lerp(S, 0.45), new THREE.Vector3(-0.3, 0.8, -0.52), 0.22);

  const probUst = S.clone().addScaledVector(n, 0.06);
  const isaretNokta = S.clone().addScaledVector(u, 0.0215).addScaledVector(n, 0.011);
  const kesitNokta = S.clone().addScaledVector(b, 0.09).addScaledVector(u, -0.028);
  const odak = [QL, PS, ICL, LT, MF, TA, LD, 'Iliohypogastric_nerver', 'Lumbar_arteriesr', 'Lumbar_veinsr'];
  const odakYakin = [QL, PS, ICL, LT, MF, 'Iliohypogastric_nerver', 'Lumbar_arteriesr', 'Lumbar_veinsr'];
  const katmanYakin = { deri: 0.2, kas: 0.65, fasya: 0.2, sinir: 1, arter: 0.8, ven: 0.6, kemik: 0.75, bag: 0.7, organ: 0.18 };
  const katmanIgne = { ...katmanYakin, kas: 0.42, bag: 0.25, kemik: 0.6 }; // iğne kas ve fasyaların içinden de seçilsin

  const steps = [
    {
      baslik: L({ tr: 'Pozisyon ve yüzey işaretleri', en: 'Positioning and surface landmarks', es: 'Posición y referencias de superficie' }),
      metin: L({
        tr: 'Hasta blok tarafı üstte yan yatar. İliak krest ve 12. kaburganın ucu bulunur. Prob iliak krestin hemen üstünde, arka aksiller çizgide transvers konacak ve mediale (L4 transvers çıkıntısına) yöneltilecek. Bu bölümde transmüsküler (ön, "KL3") yaklaşım gösterilir.',
        en: 'Patient in the lateral position with the block side up. Identify the iliac crest and the tip of the 12th rib. The probe will be placed transversely just above the iliac crest in the posterior axillary line and aimed medially (towards the L4 transverse process). This section shows the transmuscular (anterior, "QL3") approach.',
        es: 'Paciente en decúbito lateral con el lado del bloqueo hacia arriba. Se localizan la cresta ilíaca y la punta de la 12.ª costilla. La sonda se colocará en transversal justo por encima de la cresta ilíaca, en la línea axilar posterior, y se dirigirá hacia medial (hacia la apófisis transversa de L4). En esta sección se muestra el abordaje transmuscular (anterior, "QL3").',
      }),
      katman: { deri: 1, kemik: 0.6 },
      vurgu: ['Hip_boner', 'Twelfth_ribr', L4],
      goster: ['isaretler'],
      etiket: etiketler(genel, [
        [L({ tr: '12. kaburga ucu', en: 'Tip of 12th rib', es: 'Punta de la 12.ª costilla' }), kaburgaDeri, SARI, -0.07, 0.05],
        [L({ tr: 'İliak krest', en: 'Iliac crest', es: 'Cresta ilíaca' }), krestDeri, SARI, -0.07, -0.05],
        [L({ tr: 'Prob: krestin üstünde,\narka aksiller çizgi', en: 'Probe: above the crest,\nposterior axillary line', es: 'Sonda: sobre la cresta,\nlínea axilar posterior' }), S, PROB, -0.11, 0.0],
      ]),
      kamera: genel,
    },
    {
      baslik: L({ tr: 'Kuadratus lumborum ve komşulukları', en: 'Quadratus lumborum and its relations', es: 'Cuadrado lumbar y sus relaciones' }),
      metin: L({
        tr: 'Kuadratus lumborum (KL) 12. kaburga, L1–L4 transvers çıkıntıları ve iliak krest arasındadır. Önünde (ve medialinde) psoas majör, arkasında erektör spina vardır; torakolomber fasyanın ön yaprağı KL ile psoası, orta yaprağı KL ile erektör spinayı ayırır. Yaklaşımlar hedef plana göre adlanır: lateral (KL1, KL\'nin anterolateral kenarı), posterior (KL2, KL ile erektör spina arası) ve transmüsküler (KL3, KL ile psoas arası). Böbrek daha yukarıda, L1–L3 düzeyinde KL\'nin önündedir.',
        en: 'The quadratus lumborum (QL) lies between the 12th rib, the L1–L4 transverse processes and the iliac crest. Psoas major lies anterior (and medial) to it and the erector spinae posterior; the anterior layer of the thoracolumbar fascia separates the QL from the psoas, and the middle layer separates the QL from the erector spinae. Approaches are named after the target plane: lateral (QL1, anterolateral border of the QL), posterior (QL2, between the QL and erector spinae) and transmuscular (QL3, between the QL and psoas). The kidney lies higher, anterior to the QL at the L1–L3 level.',
        es: 'El cuadrado lumbar (QL) se extiende entre la 12.ª costilla, las apófisis transversas de L1–L4 y la cresta ilíaca. Anterior y medial al QL se encuentra el psoas mayor y por detrás el erector de la columna; la hoja anterior de la fascia toracolumbar separa el QL del psoas, y la hoja media separa el QL del erector de la columna. Los abordajes se denominan según el plano objetivo: lateral (QL1, borde anterolateral del QL), posterior (QL2, entre el QL y el erector de la columna) y transmuscular (QL3, entre el QL y el psoas). El riñón está más arriba, por delante del QL a nivel de L1–L3.',
      }),
      katman: { deri: 0.2, kas: 0.85, fasya: 0.2, sinir: 1, arter: 0.8, ven: 0.6, kemik: 0.9, bag: 0.8, organ: 0.45 },
      vurgu: [QL],
      odak,
      goster: [],
      etiket: etiketler(orta, [
        [L({ tr: 'Kuadratus lumborum', en: 'Quadratus lumborum', es: 'Cuadrado lumbar' }), a.merkez(QL, (v) => Math.abs(v.y - yL - 0.03) < 0.01), KAS],
        [L({ tr: 'Psoas majör', en: 'Psoas major', es: 'Psoas mayor' }), a.merkez(PS, (v) => Math.abs(v.y - yL - 0.02) < 0.01), KAS],
        [L({ tr: 'Erektör spina', en: 'Erector spinae', es: 'Erector de la columna' }), a.merkez(ES, (v) => Math.abs(v.y - yL - 0.02) < 0.01), KAS],
        [L({ tr: 'L4 transvers çıkıntı', en: 'L4 transverse process', es: 'Apófisis transversa de L4' }), tpUcu, KEMIK],
        [L({ tr: 'Böbrek (alt kutup)', en: 'Kidney (lower pole)', es: 'Riñón (polo inferior)' }), bobrek, ORGAN],
        [L({ tr: '12. kaburga', en: '12th rib', es: '12.ª costilla' }), a.merkez('Twelfth_ribr', (v) => v.x < kaburgaUcu.x + 0.03), KEMIK],
      ], { olcek: 0.7, uzaklik: 0.06 }),
      etiketOlcek: 0.7,
      kamera: orta,
    },
    {
      baslik: L({ tr: 'Sono-anatomi: yonca (shamrock) görüntüsü', en: 'Sonoanatomy: the shamrock sign', es: 'Sonoanatomía: imagen en trébol (shamrock)' }),
      metin: L({
        tr: 'Prob mediale yöneltilince L4 transvers çıkıntısı akustik gölgeli parlak bir "sap" olarak görülür; yoncanın üç yaprağı: önde psoas majör, arkada erektör spina, transvers çıkıntının ucunda (lateralde) kuadratus lumborum. Lateralde transversus abdominis posteriora doğru aponevrozuyla devam eder ve torakolomber fasyaya katılır. Hedef, KL ile psoas arasındaki fasyal plandır (torakolomber fasyanın ön yaprağı çevresi).',
        en: 'When the probe is aimed medially, the L4 transverse process appears as a bright "stem" with acoustic shadowing; the three leaves of the shamrock are psoas major anteriorly, erector spinae posteriorly and quadratus lumborum at the tip of the transverse process (laterally). Laterally, the transversus abdominis continues posteriorly as its aponeurosis, which joins the thoracolumbar fascia. The target is the fascial plane between the QL and psoas (around the anterior layer of the thoracolumbar fascia).',
        es: 'Al dirigir la sonda hacia medial, la apófisis transversa de L4 aparece como un "tallo" brillante con sombra acústica; las tres hojas del trébol son el psoas mayor por delante, el erector de la columna por detrás y el cuadrado lumbar en la punta de la apófisis transversa (lateral). En lateral, el transverso del abdomen continúa hacia posterior como su aponeurosis, que se une a la fascia toracolumbar. El objetivo es el plano fascial entre el QL y el psoas (en torno a la hoja anterior de la fascia toracolumbar).',
      }),
      katman: katmanYakin,
      vurgu: [QL, PS, ICL, LT],
      odak: odakYakin,
      goster: ['kesit'],
      etiket: etiketler(yakin, [
        [L({ tr: 'Kuadratus lumborum', en: 'Quadratus lumborum', es: 'Cuadrado lumbar' }), qlK, KAS],
        [L({ tr: 'Psoas majör', en: 'Psoas major', es: 'Psoas mayor' }), psK, KAS],
        [L({ tr: 'Erektör spina', en: 'Erector spinae', es: 'Erector de la columna' }), esK, KAS],
        [L({ tr: 'L4 transvers çıkıntı ("sap")', en: 'L4 transverse process ("stem")', es: 'Apófisis transversa de L4 ("tallo")' }), tpK || tpUcu, KEMIK],
        [L({ tr: 'Karın duvarı kasları', en: 'Abdominal wall muscles', es: 'Músculos de la pared abdominal' }), karinK, KAS],
        [L({ tr: 'Hedef: KL–psoas arası', en: 'Target: QL–psoas plane', es: 'Objetivo: entre QL y psoas' }), T, CAMGOBEGI],
      ], { olcek: 0.55, uzaklik: 0.045 }),
      etiketOlcek: 0.55,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Prob yerleşimi', en: 'Probe placement', es: 'Colocación de la sonda' }),
      metin: L({
        tr: 'Derin bir hedef olduğundan genellikle konveks (düşük frekanslı) prob kullanılır. Prob iliak krestin üstünde, arka aksiller çizgide transvers konur, prob işareti posteriora (iğnenin gireceği uca) bakar; prob hafifçe mediale ve kaudale eğilerek yonca görüntüsü aranır. Modelde prob şematik çizilmiştir.',
        en: 'Because the target is deep, a curvilinear (low-frequency) probe is usually used. Place the probe transversely above the iliac crest in the posterior axillary line, probe marker pointing posteriorly (towards the needle entry end); tilt the probe slightly medially and caudally to find the shamrock image. The probe is drawn schematically in the model.',
        es: 'Al ser un objetivo profundo, se suele usar una sonda convexa (de baja frecuencia). La sonda se coloca en transversal por encima de la cresta ilíaca, en la línea axilar posterior, con la marca de la sonda hacia posterior (hacia el extremo por donde entrará la aguja); se inclina ligeramente hacia medial y caudal para buscar la imagen en trébol. En el modelo la sonda está dibujada de forma esquemática.',
      }),
      katman: katmanYakin,
      vurgu: [],
      odak: odakYakin,
      goster: ['prob', 'kesit'],
      etiket: etiketler(yakin, [
        [L({ tr: 'Prob', en: 'Probe', es: 'Sonda' }), probUst, BEYAZ],
        [L({ tr: 'Prob işareti → posterior', en: 'Probe marker → posterior', es: 'Marca de la sonda → posterior' }), isaretNokta, PROB],
        [L({ tr: 'USG kesit düzlemi', en: 'US scan plane', es: 'Plano de corte ecográfico' }), kesitNokta, KESIT],
        [L({ tr: 'Hedef: KL–psoas arası', en: 'Target: QL–psoas plane', es: 'Objetivo: entre QL y psoas' }), T, CAMGOBEGI],
      ], { olcek: 0.55, uzaklik: 0.045 }),
      etiketOlcek: 0.55,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'İğne giriş noktası ve yolu', en: 'Needle entry point and trajectory', es: 'Punto de entrada y trayectoria de la aguja' }),
      metin: L({
        tr: `In-plane, posteriordan anteriora: iğne probun posterior ucundan girer, kuadratus lumborumu geçer (transmüsküler) ve ucu KL ile psoas majör arasındaki plana yerleştirilir. Küçük test dozuyla ilacın psoası KL'den ayırdığı görülür; psoas içine ya da daha öne (böbrek, periton) ilerlenmemelidir. Bu modelde giriş–hedef ≈ ${fmt(derinlikCm)} cm, deriyle açı ≈ ${Math.round(aciDer)}°, hedef derinliği ≈ ${fmt(hedefDerinlikCm)} cm.`,
        en: `In-plane, posterior to anterior: the needle enters at the posterior end of the probe, passes through the quadratus lumborum (transmuscular) and the tip is placed in the plane between the QL and psoas major. A small test dose shows the drug separating the psoas from the QL; do not advance into the psoas or further anteriorly (kidney, peritoneum). In this model entry-to-target ≈ ${fmt(derinlikCm)} cm, angle to skin ≈ ${Math.round(aciDer)}°, target depth ≈ ${fmt(hedefDerinlikCm)} cm.`,
        es: `En plano, de posterior a anterior: la aguja entra por el extremo posterior de la sonda, atraviesa el cuadrado lumbar (transmuscular) y la punta se sitúa en el plano entre el QL y el psoas mayor. Con una pequeña dosis de prueba se ve que el fármaco separa el psoas del QL; no se debe avanzar dentro del psoas ni más hacia anterior (riñón, peritoneo). En este modelo entrada–objetivo ≈ ${fmt(derinlikCm)} cm, ángulo con la piel ≈ ${Math.round(aciDer)}°, profundidad del objetivo ≈ ${fmt(hedefDerinlikCm)} cm.`,
      }),
      katman: katmanIgne,
      vurgu: [],
      odak: odakYakin,
      goster: ['prob', 'kesit', 'igne', 'giris', 'hedef'],
      probSaydam: true,
      etiket: etiketler(yakin, [
        [L({ tr: `İğne giriş noktası\nprob kenarının ~${fmt(girisProbKenariCm)} cm posteriorunda`, en: `Needle entry point\n~${fmt(girisProbKenariCm)} cm posterior to probe edge`, es: `Punto de entrada de la aguja\n~${fmt(girisProbKenariCm)} cm posterior al borde de la sonda` }), E, PEMBE],
        [`≈ ${fmt(derinlikCm)} cm · ${Math.round(aciDer)}°`, E.clone().lerp(T, 0.5), BEYAZ],
        [L({ tr: 'Hedef: KL–psoas arası', en: 'Target: QL–psoas plane', es: 'Objetivo: entre QL y psoas' }), T, CAMGOBEGI],
      ], { olcek: 0.55, uzaklik: 0.045 }),
      etiketOlcek: 0.55,
      kamera: yakin,
    },
    {
      baslik: L({ tr: 'Lokal anestezik yayılımı', en: 'Local anesthetic spread', es: 'Distribución del anestésico local' }),
      metin: L({
        tr: 'Psoas ve fasya yüzeyleri L4 kesitinde şematik olarak uyarlanmıştır. Sıvı KL ile psoas arasındaki planda gösterilir. Kasların yer değiştirmesi simüle edilmez. Klinik olarak ilaç KL ile psoas arasında yayılır ve kraniyokaudal ilerler. Torasik paravertebral alana ve lomber pleksusa ulaşması değişkendir; analjezi alanı (T10–L1 çevresi) hastadan hastaya farklıdır. Lomber pleksusa yayılımla kuadriseps güçsüzlüğü olabilir: düşme riskine dikkat. Hacim gerektiren bir plan bloğu olduğundan toplam lokal anestezik dozu hesaplanmalıdır.',
        en: 'The psoas and fascial surfaces are adapted schematically at L4. Fluid is shown in the plane between QL and psoas. Muscle displacement is not simulated. Clinically, the drug spreads between the QL and psoas and travels cranio-caudally. Its reach to the thoracic paravertebral space and the lumbar plexus is variable; the area of analgesia (around T10–L1) differs from patient to patient. Spread to the lumbar plexus may cause quadriceps weakness: beware of fall risk. As a volume-dependent plane block, calculate the total local anesthetic dose.',
        es: 'Las superficies del psoas y de la fascia se adaptaron de forma esquemática en L4. El líquido se muestra entre el QL y el psoas. No se simula el desplazamiento muscular. En la práctica clínica, el fármaco se distribuye entre el QL y el psoas y avanza en sentido craneocaudal. Su llegada al espacio paravertebral torácico y al plexo lumbar es variable; el área de analgesia (alrededor de T10–L1) difiere de un paciente a otro. La difusión al plexo lumbar puede causar debilidad del cuádriceps: atención al riesgo de caídas. Al ser un bloqueo de plano dependiente de volumen, debe calcularse la dosis total de anestésico local.',
      }),
      katman: katmanIgne,
      vurgu: [QL, PS],
      odak: odakYakin,
      goster: ['prob', 'kesit', 'igne', 'hedef', 'la'],
      usgYalniz: true,
      probSaydam: true,
      etiket: etiketler(yakin, [
        [L({ tr: 'Lokal anestezik\nKL ile psoas arasında', en: 'Local anesthetic\nbetween QL and psoas', es: 'Anestésico local\nentre QL y psoas' }), T, CAMGOBEGI],
        [L({ tr: 'Kuadratus lumborum', en: 'Quadratus lumborum', es: 'Cuadrado lumbar' }), qlK, KAS],
        [L({ tr: 'Psoas majör', en: 'Psoas major', es: 'Psoas mayor' }), psK, KAS],
      ], { olcek: 0.55, uzaklik: 0.045 }),
      etiketOlcek: 0.55,
      kamera: yakin,
    },
  ];

  const olcum = {
    derinlikCm, aciDer, girisProbKenariCm, hedefDerinlikCm, yol,
    metin: L({
      tr: `KL–psoas arası (hedef) derinliği ≈ ${fmt(hedefDerinlikCm)} cm, giriş–hedef ≈ ${fmt(derinlikCm)} cm, iğne–deri açısı ≈ ${Math.round(aciDer)}° (L4 düzeyi)`,
      en: `QL–psoas plane (target) depth ≈ ${fmt(hedefDerinlikCm)} cm, entry-to-target ≈ ${fmt(derinlikCm)} cm, needle–skin angle ≈ ${Math.round(aciDer)}° (L4 level)`,
      es: `profundidad del plano QL–psoas (objetivo) ≈ ${fmt(hedefDerinlikCm)} cm, entrada–objetivo ≈ ${fmt(derinlikCm)} cm, ángulo aguja–piel ≈ ${Math.round(aciDer)}° (nivel L4)`,
    }),
    kesitBulundu: { kl: !!qlK, psoas: !!psK, erektor: !!esK, tp: !!tpK, tlf: !!tlfK, kolon: !!kolonK },
  };
  const usgSol = new Map([[qlK,true], [psK,false], [esK,false], [T,false]]);
  const usgYapilar = new Map([[qlK, QL], [psK, PS], [esK, ES], [tpK, L4]]);
  return { grup, objects, steps, usgYapilar, usgSol, etiketleriKur: etiketKurucu(steps), olcum, P, noktalar: { S, E, T, tpUcu, qlK, psK, esK } };
}
