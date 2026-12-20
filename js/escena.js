// Dibuja el mueble en 3D con CSS. 'sel' muestra hasta ese paso de armado y lo resalta.
const tono=(hex,k)=>'#'+[1,3,5].map(i=>Math.min(255,Math.round(parseInt(hex.substr(i,2),16)*k)).toString(16).padStart(2,'0')).join('');
export function pintar(el,R,{sel=null,D:fondoMueble,rot=[-18,-32],ancho=el.clientWidth,alto=el.clientHeight,girar=false}){const{M,mat}=R,w=document.createElement('div');w.className='world';const mx=Math.max(...M.B.map(b=>b.x+b.w)),my=Math.max(...M.B.map(b=>b.y+b.h)),mz=fondoMueble;
 const s=Math.min(ancho*.74/(mx*.9+mz*.5),alto*.74/(my+mz*.35));
 for(const b of M.B){if(sel!=null&&b.s>sel)continue;const now=sel!=null&&b.s===sel,W=b.w*s,H=b.h*s,D=b.d*s,cx=(b.x+b.w/2-mx/2)*s,cy=-(b.y+b.h/2-my/2)*s,cz=(b.z+b.d/2-mz/2)*s;
  const base=b.k==='tubo'?'#2c3438':now?'#5fc4a8':'FHIJKN'.includes(b.id)?tono(mat.c,.85):mat.c;
  const F=[[W,H,'',D/2,.94],[W,H,'rotateY(180deg)',D/2,.7],[D,H,'rotateY(90deg)',W/2,.8],[D,H,'rotateY(-90deg)',W/2,.74],[W,D,'rotateX(90deg)',H/2,1.06],[W,D,'rotateX(-90deg)',H/2,.6]],ma=Math.max(...F.map(f=>f[0]*f[1]));
  F.forEach((f,i)=>{const e=document.createElement('div');e.className='f'+(b.k==='led'?' led':'');const c=tono(now&&b.k==='tubo'?'#3d9c84':base,f[4]);e.style.cssText=`width:${f[0]}px;height:${f[1]}px;margin:${-f[1]/2}px 0 0 ${-f[0]/2}px;transform:translate3d(${cx}px,${cy}px,${cz}px) ${f[2]} translateZ(${f[3]}px);background:${c};color:${now||parseInt(mat.c.substr(3,2),16)>125?'#12262d':'#fff'}`;
   if(b.k==='mat'&&mat.v&&!now){const alto=['B','D','G'].includes(b.id);const eje=i>3?0:alto?90:0;e.style.backgroundImage=`repeating-linear-gradient(${eje}deg,rgba(80,45,15,.16) 0 1px,transparent 1px 5px,rgba(80,45,15,.08) 5px 6px,transparent 6px 11px)`}
   if(sel!=null&&b.k==='mat'&&f[0]*f[1]>ma*.99&&Math.min(f[0],f[1])>16)e.textContent=b.id;
   if(b.mi&&i===0){const g=(d,l)=>{const q=document.createElement('i');q.style.cssText=`position:absolute;top:0;${l}:0;width:${H}px;height:${H}px;background:linear-gradient(to ${d},transparent 44%,#0c1a1f 46% 54%,transparent 56%)`;e.append(q)};g('top right','left');if(b.mi==='id')g('bottom right','right')}
   w.append(e)})}
 el.querySelector('.world')?.remove();el.prepend(w);const t=()=>w.style.transform=`rotateX(${rot[0]}deg) rotateY(${rot[1]}deg)`;t();
 if(!girar)return;
 el.onpointerdown=e=>{let x=e.clientX,y=e.clientY;el.setPointerCapture(e.pointerId);el.onpointermove=v=>{rot[1]+=(v.clientX-x)*.4;rot[0]=Math.max(-85,Math.min(20,rot[0]-(v.clientY-y)*.3));x=v.clientX;y=v.clientY;t()}};el.onpointerup=el.onpointercancel=()=>el.onpointermove=null;
 el.onkeydown=e=>{const k={ArrowLeft:[0,-10],ArrowRight:[0,10],ArrowUp:[-8,0],ArrowDown:[8,0]}[e.key];if(!k)return;e.preventDefault();rot[0]=Math.max(-85,Math.min(20,rot[0]+k[0]));rot[1]+=k[1];t()}}
// Dibujo plano (SVG) para imprimir: al guardar PDF, el 3D de CSS muestra caras de atrás con letras al revés.
// Misma vista que pintar(). Las cajas se ordenan de atrás hacia adelante según el lado en que está la cámara.
export function dibujoPlano(R,{sel=null,D,rot=[-18,-32],ancho=340,alto=250}){
 const{M,mat}=R,P=1800,ej=['x','y','z'],tam={x:'w',y:'h',z:'d'},mx=Math.max(...M.B.map(b=>b.x+b.w)),my=Math.max(...M.B.map(b=>b.y+b.h)),s=Math.min(ancho*.74/(mx*.9+D*.5),alto*.74/(my+D*.35));
 const a=rot[0]*Math.PI/180,b=rot[1]*Math.PI/180,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
 const pr=(X,Y,Z)=>{const x=(X-mx/2)*s,y=-(Y-my/2)*s,z=(Z-D/2)*s,x1=x*cb+z*sb,z1=-x*sb+z*cb,y2=y*ca-z1*sa,z2=y*sa+z1*ca,k=P/(P-z2);return[ancho/2+x1*k,alto/2+y2*k]};
 const cy=P*sa,cz=P*ca,cam={x:-cz*sb/s+mx/2,y:-cy/s+my/2,z:cz*cb/s+D/2};// cámara en las medidas del mueble
 const C=M.B.filter(q=>sel==null||q.s<=sel),n=C.length,antes=(p,q)=>{let r=0;for(const e of ej){const t=tam[e];let v=0;if(p[e]+p[t]<=q[e]+1.01)v=cam[e]>q[e]?1:-1;else if(q[e]+q[t]<=p[e]+1.01)v=cam[e]>p[e]?-1:1;if(v){if(r&&r!==v)return 0;r=v}}return r};
 const tras=C.map((p,i)=>C.map((q,j)=>j).filter(j=>j!==i&&antes(C[j],p)===1)),hecho=new Set(),orden=[];
 while(orden.length<n){let i=C.findIndex((_,k)=>!hecho.has(k)&&tras[k].every(j=>hecho.has(j)));if(i<0)i=C.findIndex((_,k)=>!hecho.has(k));hecho.add(i);orden.push(i)}
 const et=[],polis=[];let g='',letras='';// et: etiquetas posibles; polis: caras en orden de dibujo
 for(const i of orden){const q=C[i],now=sel!=null&&q.s===sel,base=q.k==='led'?'#f2d600':q.k==='tubo'?(now?'#3d9c84':'#2c3438'):now?'#5fc4a8':mat.c,caras=[];
  for(const e of ej)for(const al of[0,1]){const t=tam[e],v=q[e]+(al?q[t]:0);if(al?cam[e]<=v:cam[e]>=v)continue;const[f,h]=ej.filter(o=>o!==e),pt=(u,w)=>{const c={};c[e]=v;c[f]=q[f]+u*q[tam[f]];c[h]=q[h]+w*q[tam[h]];return pr(c.x,c.y,c.z)};
   caras.push({area:q[tam[f]]*q[tam[h]],pts:[pt(0,0),pt(1,0),pt(1,1),pt(0,1)],c:pt(.5,.5),col:q.k==='led'?base:tono(base,e==='y'?(al?1.06:.6):e==='z'?(al?.94:.7):.8)})}
  for(const c of caras)g+=`<polygon points="${c.pts.map(p=>p.map(x=>x.toFixed(2)).join()).join(' ')}" fill="${c.col}" stroke="#12262d" stroke-width=".7" stroke-linejoin="round"/>`;
  const desde=polis.length+caras.length;for(const c of caras)polis.push(c.pts);
  const c=caras.sort((x,y)=>y.area-x.area)[0];if(sel!=null&&c)et.push({q,now,c:c.c,desde});
  if(now&&q.k==='led'){const m=q.w>=q.h?[pr(q.x,q.y+q.h/2,q.z+q.d),pr(q.x+q.w,q.y+q.h/2,q.z+q.d)]:[pr(q.x+q.w/2,q.y,q.z+q.d),pr(q.x+q.w/2,q.y+q.h,q.z+q.d)];et.at(-1).c=[(m[0][0]+m[1][0])/2,(m[0][1]+m[1][1])/2];letras+=m.map((p,k)=>`${k?'L':'<path d="M'}${p.map(x=>x.toFixed(1)).join()}`).join('')+'" fill="none" stroke="#f2d600" stroke-width="3.5" stroke-dasharray="7 4"/>'}}
 const dentro=(p,P)=>{let d=false;for(let i=0,j=P.length-1;i<P.length;j=i++)if(P[i][1]>p[1]!==P[j][1]>p[1]&&p[0]<(P[j][0]-P[i][0])*(p[1]-P[i][1])/(P[j][1]-P[i][1])+P[i][0])d=!d;return d};
 // Las piezas nuevas llevan letra siempre; las anteriores, solo si se ven. La herrería lleva una sola.
 const puesto=new Set(),cerca=c=>et.some(o=>o.ok&&Math.hypot(o.c[0]-c[0],o.c[1]-c[1])<17);
 for(const e of[...et].reverse().sort((x,y)=>y.now-x.now)){const{q,now,c}=e,una=!now||q.k!=='mat';if(una&&puesto.has(q.id))continue;if(!now&&(q.k==='led'||polis.slice(e.desde).some(P=>dentro(c,P))||cerca(c)))continue;e.ok=true;puesto.add(q.id);
  letras+=`<circle cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="8.5" fill="#fff" stroke="#12262d" stroke-width="${now?1.6:.7}"/><text x="${c[0].toFixed(1)}" y="${(c[1]+4).toFixed(1)}" font-size="11" font-weight="700" text-anchor="middle" fill="#12262d">${q.id}</text>`}
 return`<svg xmlns="http://www.w3.org/2000/svg" width="${ancho}" height="${alto}" viewBox="0 0 ${ancho} ${alto}">${g}${letras}</svg>`}
