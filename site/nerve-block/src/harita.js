import * as THREE from 'three';
import { KOK } from './dil.js';
import { t } from './ipuclari.js';
import { kapsam } from './kapsam.js';

const el=/hand|Palm|wrist|Radial_foveola/, onkol=/forearm/, dirsek=/elbow|Cubital/, ayak=/foot|ankle|malleolus|malleolar|Heel|Hallucial|Sole|Metatarsal/;
function alan(id,n,x,y,z){
 if(!n.endsWith('r'))return false;
 const medial=x>-8.1 && z>-5.5;
 switch(id){
  case 'interskalen':return /Deltoid|Deltopectoral/.test(n)||(/_of_arm/.test(n)&&y>120&&x<-21);
  case 'supraklavikuler':return el.test(n)||onkol.test(n)||dirsek.test(n)||(/_of_arm|bicipital/.test(n)&&y<116);
  case 'infraklavikuler':return el.test(n)||onkol.test(n)||dirsek.test(n);
  case 'aksiller':return el.test(n)||onkol.test(n);
  case 'pecs':return /Pectoral|Mammary|Inframammary|Lateral_region_of_thorax/.test(n)&&x<-6&&z>-4;
  case 'serratus':return /thorax|Pectoral|Mammary|Inframammary|Infrascapular/.test(n)&&x<-11&&y<136&&y>112;
  case 'esp':return /scapular|Scapular|Vertebral|auscultation/.test(n)&&y>114&&y<139;
  case 'paravertebral':return /thorax|Pectoral|scapular|Scapular|Mammary|Vertebral|Inframammary|Presternal|auscultation/.test(n)&&y>121&&y<134;
  case 'tap':return /abdom|Umbilical|Hypogastric/.test(n)&&y<105&&z>-1;
  case 'rektus':return /Umbilic|Hypogastric|Epigastric/.test(n)&&x>-5.8&&y>94&&y<111;
  case 'ql':return /Lateral_region_of_abdomen|Hypogastric|Umbilical|Lumbar/.test(n)&&x<-3&&y<112&&z>-7;
  case 'fasyailiaka':return /Anterior_region_of_thigh|Femoral_triangle/.test(n);
  case 'femoral':return /Anterior_region_of_thigh|Femoral_triangle|Anterior_region_of_knee/.test(n)||(/_of_leg|Medial_malleolus/.test(n)&&medial);
  case 'adduktor':return /_of_leg|_of_knee|Medial_malleolus/.test(n)&&medial;
  case 'subgluteal':case 'popliteal':return (/region_of_leg/.test(n)&&!medial&&y<(id==='popliteal'?33:41))||(ayak.test(n)&&!/Medial_malleolus/.test(n)&&!(x>-7.2&&z<7));
  default:return false;
 }
}
let kaynak;
async function yukle(){
 const resp=await fetch(KOK+'models/yuzey.bin');
 if(!resp.ok)throw Error('yuzey');
 const veri=await resp.arrayBuffer(),n=new DataView(veri).getUint16(0,true);
 const isim=JSON.parse(new TextDecoder().decode(new Uint8Array(veri,2,n)));
 const xyz=Float32Array.from(new Int16Array(veri.slice(n+2)),x=>x/10);
 return {isim,xyz};
}

export async function harita(m,app,id,signal){
 const [his,motor,sinir,url,aci]=kapsam[id];
 const eklem=['peng','ipack'].includes(id);
 m.innerHTML=`<div class="lab-grid"><div class="beden"><div class="lab-tools"></div></div>
 <div class="lab-panel"><small>${t('Sağ taraf · Şematik','Right side · Schematic','Lado derecho · Esquema')}</small>
 <h3>${t('Olası dağılım','Possible distribution','Distribución posible')}</h3>
 <p class="acik">${his}</p>
 <h4>${t('Motor etki','Motor effect','Efecto motor')}</h4><p>${motor}</p>
 <h4>${t('Kapsamın sınırı','Limit of coverage','Límite de cobertura')}</h4><p>${sinir}</p>
 <details><summary>${t('Dermatom referansları','Dermatome landmarks','Referencias dermatómicas')}</summary>
 <p>${t('Sarı noktalar yalnız seçili köklerin yaklaşık yüzey referanslarıdır. Periferik sinir alanları dermatomlarla birebir örtüşmez.','Yellow dots are approximate landmarks for selected roots. Peripheral nerve territories differ from dermatomes.','Los puntos amarillos indican referencias aproximadas de raíces seleccionadas. Los territorios nerviosos y los dermatomas difieren.')}</p>
 <p>${t('T4 · Meme başı / T10 · Göbek / L4 · İç malleol / S1 · Ayağın dış kenarı','T4 · Nipple / T10 · Umbilicus / L4 · Medial malleolus / S1 · Lateral foot','T4 · Pezón / T10 · Ombligo / L4 · Maléolo medial / S1 · Borde lateral del pie')}</p></details>
 <p>${t('Turkuaz, örnek duyu alanını veya eklem hedefini gösterir. Gri bölgeler hakkında çıkarım yapılamaz. Kişisel yayılımı öngörmez.','Teal indicates an example sensory area or joint target. Gray regions are unspecified. Individual spread cannot be predicted.','El turquesa indica un área sensitiva de ejemplo o el objetivo articular. El gris no permite inferencias. No predice la extensión individual.')}</p>
 <a href="${url}" target="_blank" rel="noopener">${t('Blok kaynağı','Block reference','Referencia del bloqueo')} ↗</a> · <a href="https://www.ncbi.nlm.nih.gov/books/NBK535401/" target="_blank" rel="noopener">${t('Dermatomlar','Dermatomes','Dermatomas')} ↗</a>
 </div></div>`;
 const {isim,xyz}=await (kaynak??=yukle().catch(e=>{kaynak=null;throw e}));
 if(signal.aborted)return;
 const geom=new THREE.BufferGeometry(),col=new Float32Array(xyz.length);
 const aktif=new THREE.Color(0x19d8b9),bos=new THREE.Color(0x7a91aa);
 let k=0,sayi=0;
 for(const [n,adet] of isim)for(let a=0;a<adet;a+=3,k+=9){
   const ort=i=>(xyz[k+i]+xyz[k+i+3]+xyz[k+i+6])/3;
   const varmi=alan(id,n,ort(0),ort(1),ort(2));
   if(varmi)sayi++;
   for(let j=0;j<3;j++)(varmi?aktif:bos).toArray(col,k+j*3);
 }
 if(!eklem&&!sayi)throw Error(id);
 geom.setAttribute('position',new THREE.BufferAttribute(xyz,3));
 geom.setAttribute('color',new THREE.BufferAttribute(col,3));geom.computeVertexNormals();
 const scene=new THREE.Scene(),cam=new THREE.OrthographicCamera(-60,60,94,-94,1,800);
 const mesh=new THREE.Mesh(geom,new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:0.88}));
 mesh.position.y=-86;scene.add(mesh);
 // Nötr örtü yalnızca kasık bölgesini kapatır.
 const kumas=new THREE.PlaneGeometry(1,1,96,24), pos=kumas.attributes.position;
 for(let i=0;i<pos.count;i++){
   const aci=(i%97)*Math.PI/48, u=Math.sin(aci), v=Math.cos(aci);
   const f=Math.floor(i/97)/24;
   const alt=71+16*Math.abs(u)**1.6;
   const r=18.8-0.85*f*f;
   pos.setXYZ(i,r*u,alt+(93-alt)*f-86,-2+Math.sign(v)*14.6*Math.abs(v)**0.72);
 }
 kumas.computeVertexNormals();
 const ortu=new THREE.Mesh(kumas,new THREE.MeshStandardMaterial({color:0x304863,side:THREE.DoubleSide}));
 scene.add(ortu);
 const l=new THREE.DirectionalLight(0xffffff,2);l.position.set(-80,150,200);
 scene.add(l,new THREE.HemisphereLight(0xffffff,0xb6cbdf,1.85));
 const panel=m.querySelector('.beden'),tools=m.querySelector('.lab-tools'),ren=new THREE.WebGLRenderer({alpha:true,antialias:true});
 ren.setPixelRatio(Math.min(2,devicePixelRatio));panel.prepend(ren.domElement);
 const noktalar=[];
 function isaret(x,y,z,ad,sabit=false){
   const el=document.createElement('span');el.className=sabit?'eklem':'dermatom';el.textContent=ad;panel.append(el);
   noktalar.push({v:new THREE.Vector3(x,y-86,z),el,sabit});
 }
 if(eklem) isaret(...(id==='ipack'?[-8,45,-9]:[-9,87,6]),id==='ipack'?'iPACK':'PENG',true);
 isaret(-9,128,12,'T4');isaret(0,102,12,'T10');isaret(-5,8,0,'L4');isaret(-15,3,6,'S1');
 const detay=m.querySelector('details');
 let don=aci,zoom=1;
 function ciz(){
   const w=panel.clientWidth,h=panel.clientHeight;
   if(!w||!h||signal.aborted)return;
   const rad=don*Math.PI/180;
   const cy=zoom===1?0:(['interskalen','supraklavikuler','aksiller','infraklavikuler','esp','serratus','paravertebral','pecs'].includes(id)?26:['tap','rektus','ql','peng','fasyailiaka'].includes(id)?7:-43);
   const a=Math.max(94,39*h/w)/zoom;
   cam.top=a;cam.bottom=-a;cam.right=a*w/h;cam.left=-cam.right;
   cam.position.set(-300*Math.sin(rad),cy,300*Math.cos(rad));cam.lookAt(0,cy,0);cam.updateProjectionMatrix();
   ren.setSize(w,h,false);ren.render(scene,cam);
   for(const {v,el,sabit} of noktalar){
     const p=v.clone().project(cam);
     const arka=Math.cos(rad)<-0.15;
     el.hidden=(!sabit&&(!detay.open||arka))||Math.abs(p.y)>.95||Math.abs(p.x)>.94;
     el.style.left=(1+p.x)*50+'%';el.style.top=(1-p.y)*50+'%';
   }
 }
 const tuval=ren.domElement;tuval.style.touchAction='none';
 tuval.onpointerdown=e=>{tuval.setPointerCapture(e.pointerId)};
 tuval.onpointermove=e=>{if(tuval.hasPointerCapture(e.pointerId)){don+=e.movementX*.65;ciz()}};
 for(const [ad,fn] of [[t('Ön','Front','Frente'),()=>don=0],[t('Yan','Side','Lado'),()=>don=90],[t('Arka','Back','Dorso'),()=>don=180],['↻',()=>don+=30],['±',()=>zoom=zoom===1?1.58:1]]){
   const b=document.createElement('button');b.textContent=ad;b.onclick=()=>{fn();ciz()};tools.append(b)
 }
 detay.ontoggle=ciz;
 const obs=new ResizeObserver(ciz);obs.observe(panel);ciz();
 signal.addEventListener('abort',()=>{obs.disconnect();geom.dispose();mesh.material.dispose();ortu.geometry.dispose();ortu.material.dispose();ren.dispose();ren.forceContextLoss()},{once:true});
}
