// Cálculo del mueble: piezas, acomodo en plancha, costo y pasos de armado. Medidas en mm, dinero en quetzales.
// Precios y tamaños de ejemplo: "conf" pasa a true cuando el usuario los confirma.
const mk=(id,n,t,p,c,v,q,uso='cuerpo')=>({id,n,t,p,c,v,q,uso,largo:2440,ancho:1830,conf:false});
export const MATS0=[
mk('b15','Melamina blanca 15 mm',15,310,'#eef0ee',0,'Económica'),
mk('b18','Melamina blanca 18 mm',18,365,'#f3f4f1',0,'Uso diario'),
mk('g18','Melamina grafito 18 mm',18,430,'#59656b',0,'Uso diario'),
mk('r18','Melamina roble 18 mm',18,460,'#c69c6d',1,'Con veta'),
mk('h18','Melamina blanca RH 18 mm',18,540,'#e3eeea',0,'Zonas húmedas'),
mk('f6','Fondo MDF 6 mm',6,190,'#d9d4c8',0,'Para la parte de atrás','fondo')];
export const HERR={confirmat:['Tornillo confirmat 7×50 con tapón',1.5],escuadra:['Escuadra metálica interior',4],t16:['Tornillo 4×16 mm',.35],t30:['Tornillo 4×30 mm',.5],bisagra:['Bisagra de cazoleta para puerta interior',18],push:['Expulsor a presión (sin jaladera)',22],soporte:['Soporte de entrepaño',1.2],ancla:['Kit para fijar a la pared',15],oculto:['Soporte oculto de repisa',25]};
export const CFG0={kerf:4,orilla:10,corte:5,corte45:10,canto:6,tubo:55,ledKit:140,ledM:35,hora:35,empaque:60,margen:50,...Object.fromEntries(Object.entries(HERR).map(([k,v])=>['h_'+k,v[1]]))};
export const TIPOS={
escritorio:{n:'Escritorio',r:{W:[700,2200],H:[600,1200],D:[400,900]},d:{W:1200,H:750,D:600},h:1.5,acc:'Elevador de monitor'},
librero:{n:'Librero',r:{W:[400,2200],H:[600,2400],D:[200,600]},d:{W:900,H:1800,D:320},h:2,acc:'Par de sujetalibros'},
tv:{n:'Mueble TV',r:{W:[1000,2400],H:[350,900],D:[300,600]},d:{W:1600,H:520,D:400},h:2.5,acc:'Repisa flotante'}};
function modelo(p,T,TF,fondoL,fondoA){
 const {tipo,W,H,D}=p,m=p.inglete,me=p.metal,P=[],B=[],S=[];let tubo=0,led=0;
 const pz=(id,n,l,a,c,cl,ca,ig=0,mat='cuerpo')=>{if(c>0)P.push({id,n,largo:Math.floor(l),ancho:Math.floor(a),cant:c,cl,ca,ig,mat})};
 const bx=(id,x,y,z,w,h,d,k='mat',o={})=>B.push({id,x,y,z,w,h,d,k,s:S.length,...o});
 const paso=(t,x,h={})=>S.push({t,x,h});
 if(tipo==='escritorio'){
  const nl=me?1:2,hl=m?H:H-T,lf=me?W-100-T:W-2*T;
  pz('A','Tapa',W,D,1,2,m?(me?1:0):2,m?nl:0);pz('B','Lateral',hl,D,nl,2,1,m?nl/nl:0);pz('C','Faldón trasero',lf,300,1,1,0);
  bx('B',0,0,0,T,H-T,D);if(!me)bx('B',W-T,0,0,T,H-T,D);bx('C',T,H-T-300,40,lf,300,T);
  paso(me?'Une el faldón con el lateral':'Une el faldón con los dos laterales',me?'Pon el extremo izquierdo de C contra la cara interior de B, con el borde de arriba alineado. Atornilla desde afuera.':'Pon C entre los dos laterales B, con el borde de arriba alineado. Atornilla desde afuera.',{confirmat:3*nl});
  if(me){const x=W-100,h=H-T;bx('M',x,0,40,40,h,40,'tubo');bx('M',x,0,D-80,40,h,40,'tubo');bx('M',x,0,80,40,40,D-160,'tubo');bx('M',x,h-40,80,40,40,D-160,'tubo');tubo=(2*h+2*(D-160))/1000;
   paso('Atornilla el marco metálico','Lleva el marco M al extremo derecho de C. Atornilla por los agujeros del tubo.',{t30:4})}
  bx('A',0,H-T,0,W,T,D,'mat',{mi:m?(me?'i':'id'):''});
  paso('Coloca la tapa',(m?'Junta el borde a 45° de A con el borde a 45° de B hasta que cierren sin luz entre ellos. Fija las escuadras por dentro.':'Apoya A sobre B y fija las escuadras por dentro.')+(me?' Atornilla el marco M desde abajo.':''),{escuadra:4*nl,t16:16*nl,t30:me?4:0});
  if(p.led){const l=W-(me?130:40)-T;led=l/1000;bx('L',T+10,H-T-8,D-40,l,8,12,'led');paso('Pega la tira LED','Limpia la parte de abajo de A y pega la tira L cerca del frente. Usa una fuente de bajo voltaje certificada y conéctala al final.')}
  if(p.acc){const w=Math.min(600,W-200),x=(W-w)/2;pz('X','Tapa del elevador',w,220,1,2,2);pz('Y','Apoyo del elevador',220,90,2,2,0);bx('Y',x+20,H,60,T,90,220);bx('Y',x+w-20-T,H,60,T,90,220);bx('X',x,H+90,60,w,T,220);paso('Arma el elevador de monitor','Fija X sobre los dos apoyos Y con escuadras por dentro. Sale del sobrante de la plancha.',{escuadra:4,t16:16})}
 }else{
  const y=me?120:0,hb=H-y,d=D-TF,iw=W-2*T,hi=hb-2*T,lim=T<18?600:T<25?800:1000;
  let cols=Math.max(1,Math.ceil(iw/lim));if(tipo==='tv')cols=Math.max(3,cols);
  const bw=Math.floor((iw-(cols-1)*T)/cols),X=i=>T+i*(bw+T),nj=d>350?3:2,tv=tipo==='tv';
  pz('A','Techo',W,d,1,1,m?0:2,m?2:0);pz('B','Lateral',m?hb:hb-T,d,2,1,1,m?1:0);pz('C','Base',iw,d,1,1,0);pz('D','División',hi,d,cols-1,1,0);
  bx('B',0,y,TF,T,hb-T,d);bx('C',T,y,TF,iw,T,d);paso('Une la base con el primer lateral','Pon el extremo izquierdo de C contra la parte baja de B. Atornilla desde afuera.',{confirmat:nj});
  for(let i=1;i<cols;i++)bx('D',X(i)-T,y+T,TF,T,hi,d);bx('B',W-T,y,TF,T,hb-T,d);
  paso(cols>1?'Coloca las divisiones y el otro lateral':'Coloca el otro lateral',(cols>1?'Atornilla cada división D desde abajo de C. ':'')+'Une el extremo derecho de C con la parte baja del otro lateral B.',{confirmat:nj*cols});
  bx('A',0,H-T,TF,W,T,d,'mat',{mi:m?'id':''});paso('Cierra con el techo',m?'Junta los bordes a 45° de A con los de los dos laterales B. Fija las escuadras por dentro.':'Apoya A sobre los dos laterales B. Fija las escuadras por dentro.',{escuadra:4+2*(cols-1),t16:16+8*(cols-1)});
  // Un fondo que no cabe entero se parte, con cada junta centrada en una división.
  const fh=hb-4,cabe=(l,a)=>(l<=fondoL&&a<=fondoA)||(l<=fondoA&&a<=fondoL),cor=[2];
  if(!cabe(W-4,fh)){for(let i=1;i<=cols;i++){const fin=i===cols?W-2:X(i)-T/2,sig=i===cols?null:i===cols-1?W-2:X(i+1)-T/2;if(sig!==null&&!cabe(sig-cor.at(-1),fh))cor.push(fin)}}
  cor.push(W-2);
  for(let i=1;i<cor.length;i++){const id='FHIJKN'[i-1],w=Math.floor(cor[i]-cor[i-1]);pz(id,cor.length>2?`Fondo, parte ${i}`:'Fondo',cor.length>2?fh:W-4,cor.length>2?w:fh,1,0,0,0,'fondo');bx(id,cor[i-1],y+2,0,w,fh,TF)}
  paso('Pon el fondo','Mide las dos diagonales: deben ser iguales. Atornilla el fondo por detrás, cada 20 cm. El fondo mantiene recto el mueble.',{t16:Math.ceil(2*(W+hb)/200)});
  if(me){const k=30,w=W-80,dd=D-80;bx('M',40,90,40,w,k,k,'tubo');bx('M',40,90,D-70,w,k,k,'tubo');bx('M',40,90,70,k,k,dd-60,'tubo');bx('M',W-70,90,70,k,k,dd-60,'tubo');
   const xs=[40,W-70];if(W>1400)xs.push(W/2-15);for(const x of xs)for(const z of[40,D-70])bx('M',x,0,z,k,90,k,'tubo');tubo=(2*w+2*(dd-60)+xs.length*2*90)/1000;
   paso('Atornilla la base metálica','Entre dos personas, acuesta el mueble sobre una manta. Centra M bajo la base C y atornilla.',{t16:xs.length*4})}
  const dE=d-(tv?T+10:20),ne=tv?1:p.ent,bays=tv?cols-2:cols;
  pz('E','Entrepaño',bw-2,dE,ne*bays,1,0);
  for(let c=0;c<bays;c++)for(let i=1;i<=ne;i++)bx('E',X(c+(tv?1:0))+1,y+T+i*hi/(ne+1)-T/2,TF,bw-2,T,dE);
  if(ne*bays)paso('Coloca los entrepaños','Mete 4 soportes por entrepaño y apoya cada E encima, con el canto terminado al frente.',{soporte:4*ne*bays});
  if(tv){pz('G','Puerta',hi-4,bw-4,2,2,2);bx('G',X(0)+2,y+T+2,D-T,bw-4,hi-4,T);bx('G',X(cols-1)+2,y+T+2,D-T,bw-4,hi-4,T);paso('Monta las puertas','Atornilla las bisagras a G y luego al lateral B. Ajusta hasta dejar 2 mm alrededor.',{bisagra:4,push:2,t16:16})}
  if(p.led){if(tv){led=(W-160)/1000;me?bx('L',80,y-8,D-34,W-160,8,10,'led'):bx('L',80,H,14,W-160,8,10,'led')}else{led=2*hi/1000;bx('L',T,y+T,D-14,8,hi,10,'led');bx('L',W-T-8,y+T,D-14,8,hi,10,'led')}
   paso('Pega la tira LED',(tv?(me?'Pega L debajo del frente del mueble.':'Pega L sobre el techo A, junto al borde de atrás, para iluminar la pared.'):'Pega una tira L en cada lateral, junto al borde del frente.')+' Usa una fuente de bajo voltaje certificada y conéctala al final.')}
  if(p.acc){if(tv){const w=Math.min(900,W-200);pz('X','Repisa flotante',w,200,1,2,2);bx('X',(W-w)/2,H+420,0,w,T,200);paso('Instala la repisa flotante','Fija los soportes ocultos en la pared y mete X. Sale del sobrante de la plancha.',{oculto:2})}
   else{pz('X','Sujetalibros, alto',180,140,2,2,2);pz('Y','Sujetalibros, base',140,120,2,2,2);for(const x of[W*.3,W*.7]){bx('Y',x,H,60,120,T,140);bx('X',x-T,H,60,T,180,140)}paso('Arma los sujetalibros','Une cada X con una base Y, formando una L. Salen del sobrante de la plancha.',{confirmat:4})}}
  if(tv||H>700)paso('Fija el mueble a la pared','Asegura el techo A a la pared con el taco correcto para tu tipo de muro. Evita que el mueble se vuelque.',{ancla:1});
 }
 // Las cajas se agregan antes de su paso, así que b.s coincide con el índice del paso.
 return{P,B,S,tubo,led};
}
function rng(s){return()=>((s=Math.imul(s^s>>>15,1|s)+0x6D2B79F5|0)>>>0)/4294967296}
function intento(items,L,A,k,veta,r,modo){
 const hs=[];
 for(const it of items){let best=null;
  hs.forEach((h,hi)=>h.free.forEach((f,fi)=>{for(const rot of veta?[0]:[0,1]){const w=rot?it.ancho:it.largo,a=rot?it.largo:it.ancho;if(w>f.w||a>f.h)continue;
   const sc=modo.fit?Math.min(f.w-w,f.h-a):f.w*f.h-w*a;const s=sc+(modo.rnd?r()*modo.rnd:0)+hi*1e7;if(!best||s<best.s)best={s,hi,fi,w,a,rot}}}));
  if(!best){const h={free:[{x:0,y:0,w:L,h:A}],pz:[],cortes:[]};hs.push(h);for(const rot of veta?[0]:[0,1]){const w=rot?it.ancho:it.largo,a=rot?it.largo:it.ancho;if(w<=L&&a<=A&&(!best||r()<.3))best={hi:hs.length-1,fi:0,w,a,rot}}if(!best)return null}
  const h=hs[best.hi],f=h.free.splice(best.fi,1)[0],{w,a}=best,rw=f.w-w,rh=f.h-a;h.pz.push({id:it.id,x:f.x,y:f.y,w,h:a,rot:best.rot});
  const hor=modo.split===0?rw*a<w*rh:modo.split===1?true:modo.split===2?false:r()<.5;
  const cy=e=>rh>0&&h.cortes.push({x1:f.x,y1:f.y+a,x2:f.x+e,y2:f.y+a}),cx=e=>rw>0&&h.cortes.push({x1:f.x+w,y1:f.y,x2:f.x+w,y2:f.y+e});
  if(hor){cy(f.w);cx(a)}else{cx(f.h);cy(w)}
  const R={x:f.x+w+k,y:f.y,w:rw-k,h:hor?a:f.h},U={x:f.x,y:f.y+a+k,w:hor?f.w:w,h:rh-k};for(const q of[R,U])if(q.w>0&&q.h>0)h.free.push(q);
 }return hs}
export function acomodar(piezas,cfg,mat){const c={...cfg,largo:mat.largo,ancho:mat.ancho},veta=mat.v,precio=mat.p;
 const it=[];piezas.forEach(p=>{for(let i=0;i<p.cant;i++)it.push(p)});if(!it.length)return{hojas:[],cortes:0,uso:0};
 const L=c.largo-2*c.orilla,A=c.ancho-2*c.orilla,r=rng(7),ord=[(a,b)=>b.largo*b.ancho-a.largo*a.ancho,(a,b)=>b.largo-a.largo||b.ancho-a.ancho,(a,b)=>b.ancho-a.ancho||b.largo-a.largo];
 let best=null;const N=Math.max(24,Math.min(400,Math.round(6000/it.length)));
 for(let n=0;n<N;n++){const l=[...it].sort(ord[n%3]);if(n>=24)for(let s=0;s<2;s++){const i=r()*l.length|0,j=r()*l.length|0;[l[i],l[j]]=[l[j],l[i]]}
  const hs=intento(l,L,A,c.kerf,veta,r,{fit:n>>1&1,split:(n/3|0)%4,rnd:n<24?0:200});if(!hs)return null;
  const co=hs.reduce((s,h)=>s+h.cortes.length,0),mx=Math.max(...hs.flatMap(h=>h.free.map(f=>f.w*f.h)),0),sc=hs.length*precio+co*c.corte-mx*1e-7;if(!best||sc<best.sc)best={sc,hojas:hs,cortes:co}}
 best.uso=it.reduce((s,p)=>s+p.largo*p.ancho,0)/(best.hojas.length*c.largo*c.ancho);return best}
export function calcular(p,c,mats){
 const mat=mats.find(m=>m.id===p.mat&&m.uso==='cuerpo'),fon=mats.find(m=>m.uso==='fondo'),r=TIPOS[p.tipo].r,q=p.cant;
 if(!mat)return{error:'El material de este mueble ya no está en tu catálogo. Elige otro.'};
 for(const[k,n]of[['W','Ancho'],['H','Alto'],['D','Fondo']])if(!(p[k]>=r[k][0]&&p[k]<=r[k][1]))return{error:`${n}: usa un valor entre ${r[k][0]} y ${r[k][1]} mm.`};
 const M=modelo(p,mat.t,fon.t,fon.largo-2*c.orilla,fon.ancho-2*c.orilla),lote=M.P.map(x=>({...x,cant:x.cant*q}));
 const a=acomodar(lote.filter(x=>x.mat==='cuerpo'),c,mat),b=acomodar(lote.filter(x=>x.mat==='fondo'),c,fon);
 for(const[ac,m]of[[a,mat],[b,fon]])if(!ac){const L=m.largo-2*c.orilla,A=m.ancho-2*c.orilla,g=M.P.find(x=>(x.mat==='fondo')===(m===fon)&&!(x.largo<=L&&x.ancho<=A)&&(m.v||!(x.largo<=A&&x.ancho<=L)));
  return{error:`La pieza ${g.id}, ${g.n.toLowerCase()} (${g.largo} × ${g.ancho} mm), no cabe en la plancha de ${m.largo} × ${m.ancho} mm. Reduce el mueble o usa una plancha más grande.`}}
 const ml=M.P.reduce((s,x)=>s+x.cant*(x.cl*x.largo+x.ca*x.ancho),0)/1000,ig=M.P.reduce((s,x)=>s+x.cant*x.ig,0),h={};M.S.forEach(s=>Object.entries(s.h).forEach(([k,v])=>{if(v)h[k]=(h[k]||0)+v}));
 const ren=[['Planchas del cuerpo',`${a.hojas.length} en el lote`,a.hojas.length*mat.p/q],['Planchas del fondo',`${b.hojas.length} en el lote`,b.hojas.length*fon.p/q],['Cortes rectos',`${a.cortes+b.cortes} en el lote`,(a.cortes+b.cortes)*c.corte/q],['Cortes a 45°',`${ig} por mueble`,ig*c.corte45],['Tapacanto',`${ml.toFixed(1)} m`,ml*c.canto],['Herrajes','según el armado',Object.entries(h).reduce((s,[k,v])=>s+v*c['h_'+k],0)],['Herrería con pintura',`${M.tubo.toFixed(1)} m de tubo`,M.tubo*c.tubo],['Luz LED',M.led?`${M.led.toFixed(1)} m`:'',M.led?c.ledKit+M.led*c.ledM:0],['Mano de obra',`${TIPOS[p.tipo].h} h`,TIPOS[p.tipo].h*c.hora],['Empaque','',c.empaque]].filter(x=>x[2]>0);
 const costo=ren.reduce((s,x)=>s+x[2],0),precio=Math.ceil(costo/(1-c.margen/100)/5-1e-9)*5;
 return{M,mat,fon,a,b,ren,costo,precio,margen:1-costo/precio,herr:h,ml,ig}}
