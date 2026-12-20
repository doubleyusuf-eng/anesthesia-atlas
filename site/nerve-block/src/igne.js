import * as THREE from 'three';
import {t} from './ipuclari.js';

// Kesit dışında kalan yapılar da dahil, üç boyutta ilk yüzey temasını bul.
function engeller(app){
 const kat=new Set(['arter','ven','sinir','kemik','organ']);
 const ters=app.anat.root.matrixWorld.clone().invert();
 const mat=new THREE.MeshBasicMaterial({side:THREE.DoubleSide}),liste=[];
 for(const m of app.anat.parts.values()){
   if(!kat.has(m.userData.layer)||app.blok.gizli?.has(m.name))continue;
   const o=new THREE.Mesh(m.geometry,mat);
   o.matrixWorld.multiplyMatrices(ters,m.matrixWorld);
   o.name=m.userData.layer;liste.push(o);
 }
 return {liste,mat};
}
export function igne(m,app,id,signal){
 const {E,T}=app.blok.noktalar, o=app.blok.objects, p=app.blok.P;
 const u=app.usg, yon=T.clone().sub(E).normalize(), uzun=E.distanceTo(T);
 const max=Math.round(uzun*1100);
 const bas=[-6,3,0];
 m.innerHTML=`<div class="lab-grid"><div class="tarama"><canvas></canvas></div><div class="lab-panel">
 <small>${t('Model alıştırması · İlk hedef','Model exercise · First target','Ejercicio virtual · Primer objetivo')}</small>
 <h3>${t('Halkayı bulun','Find the ring','Encuentre el anillo')}</h3>
 <p>${t('Turkuaz halka model hedefidir. Açıyı değiştirmek için başlangıca dönün. Ucu kesitte tutarak hedefe yaklaşın.','The teal ring marks the model target. Return to the start to change angles. Keep the tip in the slice as you approach.','El anillo turquesa marca el objetivo del modelo. Vuelva al inicio para cambiar los ángulos. Mantenga la punta en el corte.')}</p>
 ${[t('Eğim farkı','Angle offset','Desviación angular'),t('Düzlem dışı açı','Out-of-plane angle','Ángulo fuera del plano'),t('İlerleme','Travel','Avance')].map((ad,i)=>`<label>${ad}<output></output><input type="range" min="${[-15,-8,0][i]}" max="${[15,8,max][i]}" step="${i===2?0.5:1}" value="${bas[i]}"></label>`).join('')}
 <div class="lab-tools"><button>− 1 mm</button><button>+ 1 mm</button><button>${t('Başa dön','Return','Volver')}</button></div>
 <div role="status"></div><p class="istat"></p>
 <p>${t('Yalnız modeldeki iğne ekseni ile sinir, damar, kemik ve organ yüzeylerinin kesişimi sınanır. Puan klinik güvenliği göstermez.','Only the model centerline is checked against nerve, vessel, bone and organ surfaces. Scores cannot establish clinical safety.','Solo se comprueba el eje contra superficies de nervios, vasos, huesos y órganos del modelo. La puntuación no indica seguridad clínica.')}</p></div></div>`;
 const c=m.querySelector('canvas'),g=c.getContext('2d'),out=m.querySelector('[role=status]'),stat=m.querySelector('.istat');
 const sliders=[...m.querySelectorAll('input')],labels=m.querySelectorAll('output');
 app.merkez.updateMatrixWorld(true);
 const {liste,mat}=engeller(app),risk={
   sinir:t('sinir','nerve','nervio'),arter:t('arter','artery','arteria'),ven:t('ven','vein','vena'),kemik:t('kemik','bone','hueso'),organ:t('organ','organ','órgano')
 };
 const ref={...p,surum:'pratik-'+id};
 if(o.prob.userData.isaretTers)ref.u=p.u.clone().negate();
 const eski=[u.D,u.kazanc,u.akim,u.basi,u.mod];
 u.kazanc=0;u.akim=false;u.basi=0;u.mod='usg';
 u.derinlikAyarla(u.dersDerinligi);
 const x=v=>u.Nx*(0.5-v.clone().sub(p.S).dot(ref.u)/u.W),y=v=>u.Ny*v.clone().sub(p.S).dot(p.b)/u.D;
 const imX=x(T),imY=y(T);
 c.width=u.Nx*2;c.height=u.Ny*2;g.scale(2,2);
 let temas,sonAci,ceza=false,kare=0;
 signal.addEventListener('abort',()=>{
   cancelAnimationFrame(kare);mat.dispose();
   const [d,k,a,b,mod]=eski;
   u.mod=mod;u.kazanc=k;u.akim=a;u.basi=b;u.derinlikAyarla(d);u.son=0;
 },{once:true});
 function goster(){
   const [a,b,mm]=sliders.map(e=>+e.value);
   sliders[0].disabled=sliders[1].disabled=mm>0;
   labels.forEach((l,i)=>l.textContent=sliders[i].value+(i===2?' mm':'°'));
   if(!mm)ceza=false;
   const dir=yon.clone().applyAxisAngle(p.mz,THREE.MathUtils.degToRad(a));
   dir.applyAxisAngle(p.mz.clone().cross(dir).normalize(),THREE.MathUtils.degToRad(b));
   if(sonAci!==a+','+b){
     temas=new THREE.Raycaster(E,dir,0,max/1000).intersectObjects(liste,false)[0];
     sonAci=a+','+b;
   }
   const uc=E.clone().addScaledVector(dir,mm/1000), fark=uc.distanceTo(T)*1000;
   const ig=o.igne,rot=ig.quaternion.clone(),konum=ig.position.clone(),gor=ig.visible;
   const gorunen=app.blok.cepler.map(m=>m.visible);
   try{
     app.blok.cepler.forEach(m=>m.visible=false);
     ig.visible=true;ig.quaternion.setFromUnitVectors(yon,dir);ig.position.copy(uc).sub(T.clone().applyQuaternion(ig.quaternion));
     u.dilimle(ref,0);u.boya(ref,0);
   }finally{
     ig.visible=gor;ig.quaternion.copy(rot);ig.position.copy(konum);ig.updateMatrixWorld(true);
     app.blok.cepler.forEach((m,i)=>m.visible=gorunen[i]);
   }
   g.drawImage(u.bmod,0,0);
   const i=Math.floor(x(uc)),j=Math.floor(y(uc));
   const kesitte=Math.abs(uc.clone().sub(p.S).dot(p.mz))<=0.0003;
   const pencere=i>=0&&i<u.Nx&&j>=0&&j<=u.sonYanki[i];
   const carpti=temas&&temas.distance*1000<=mm;
   if(carpti)ceza=true;
   function daire(x,y,r,renk){g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.lineWidth=1.6;g.strokeStyle=renk;g.stroke()}
   daire(imX,imY,Math.max(6,u.Nx*0.0015/u.W),'#32e9d5');
   if(mm&&kesitte&&pencere)daire(x(uc),y(uc),3,carpti?'#ff745f':'#ffe389');
   const puan=ceza||!kesitte||!pencere?0:fark<=0.25 ? 100 : Math.floor(100*Math.max(0,1-fark/(uzun*1000)));
   out.dataset.ok=!mm||(!ceza&&kesitte&&pencere);
   out.textContent=carpti?t('Modelde temas · ','Contact · ','Contacto · ')+risk[temas.object.name]:
   ceza?t('Temas kaydedildi. Başa dönün.','Contact recorded. Return to start.','Contacto registrado. Vuelva al inicio.'):
   !mm?t('Başlangıç','Start','Inicio'):!kesitte?t('Uç kesit dışında','Tip out of plane','Punta fuera del plano'):
   !pencere?t('Uç görüntü dışında','Tip outside view','Punta fuera de vista'):fark<=1?t('Hedef bölgesinde','In target area','En el objetivo'):t('Uç kesitte · sarı halka','Tip in plane · yellow ring','Punta en plano · anillo amarillo');
   stat.textContent=t('Hedefe uzaklık','Distance to target','Distancia al objetivo')+' '+fark.toFixed(1)+' mm · '+puan+'/100';
 }
 function yenile(){cancelAnimationFrame(kare);kare=requestAnimationFrame(goster)}
 sliders.forEach(e=>e.oninput=yenile);
 m.querySelectorAll('button').forEach((el,i)=>el.onclick=()=>{sliders[2].value=i===2?0:+sliders[2].value+(i?1:-1);yenile()});
 goster();
}
