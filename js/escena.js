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
