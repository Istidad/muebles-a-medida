// Guarda muebles, catálogo y precios en este equipo. Todo lo que entra pasa por sanear().
import{MATS0,CFG0,TIPOS}from'./motor.js';
export const CLAVE='muebles.v1';
const txt=(v,d='',n=200)=>typeof v==='string'?v.slice(0,n):d;
export const num=(v,d,a,b)=>{const x=v===''||v===null||typeof v==='boolean'?NaN:Number(v);return Number.isFinite(x)?Math.max(a,Math.min(b,x)):d};
const LIM={margen:[50,90],kerf:[0,20],orilla:[0,100]};
export const limite=k=>LIM[k]||[0,100000];
export const id=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
export const nuevoMueble=(tipo,mat='g18')=>({id:id(),nombre:TIPOS[tipo].n,nota:'',venta:null,mod:Date.now(),p:{tipo,...TIPOS[tipo].d,mat,inglete:true,metal:true,led:true,acc:false,ent:4,cant:1}});
export const inicial=()=>({v:1,negocio:'',proveedor:'',muebles:[],mats:structuredClone(MATS0),cfg:{...CFG0},conf:{}});
const IDMAT=/^[\w-]{1,40}$/;
export function sanearMat(m){return{id:IDMAT.test(m?.id)?m.id:id(),n:txt(m?.n,'Material',80)||'Material',t:num(m?.t,18,3,40),p:num(m?.p,0,0,100000),c:/^#[0-9a-f]{6}$/i.test(m?.c)?m.c:'#d9d4c8',v:m?.v?1:0,q:txt(m?.q,'',80),uso:m?.uso==='fondo'?'fondo':'cuerpo',largo:num(m?.largo,2440,500,4000),ancho:num(m?.ancho,1830,300,4000),conf:!!m?.conf}}
function sanearMueble(m){if(!m||!m.p||!Object.hasOwn(TIPOS,m.p.tipo))return null;const b=nuevoMueble(m.p.tipo),p=m.p,d=b.p;
 return{id:IDMAT.test(m.id)?m.id:b.id,nombre:txt(m.nombre,b.nombre,80),nota:txt(m.nota,'',1000),venta:num(m.venta,null,0,1e6),mod:num(m.mod,b.mod,0,9e15),
  p:{tipo:d.tipo,W:num(p.W,d.W,0,9999),H:num(p.H,d.H,0,9999),D:num(p.D,d.D,0,9999),mat:IDMAT.test(p.mat)?p.mat:d.mat,inglete:!!p.inglete,metal:!!p.metal,led:!!p.led,acc:!!p.acc,ent:Math.round(num(p.ent,4,0,8)),cant:Math.round(num(p.cant,1,1,20))}}}
export function sanear(o){const e=inicial();if(!o||typeof o!=='object')return e;
 const unicos=l=>{const s=new Set();return l.map(x=>{if(s.has(x.id))x.id=id();s.add(x.id);return x})};
 e.negocio=txt(o.negocio,'',80);e.proveedor=txt(o.proveedor,'',80);
 if(Array.isArray(o.muebles))e.muebles=unicos(o.muebles.map(sanearMueble).filter(Boolean));
 if(Array.isArray(o.mats)&&o.mats.length){e.mats=unicos(o.mats.map(sanearMat));const f=e.mats.filter(m=>m.uso==='fondo');e.mats=e.mats.filter(m=>m.uso==='cuerpo');if(!e.mats.length)e.mats=structuredClone(MATS0).filter(m=>m.uso==='cuerpo');e.mats.push(f[0]||structuredClone(MATS0.find(m=>m.uso==='fondo')))}
 for(const k in CFG0){e.cfg[k]=num(o.cfg?.[k],CFG0[k],...limite(k));if(o.conf?.[k])e.conf[k]=true}return e}
export function cargar(ls){let t;try{t=ls.getItem(CLAVE)}catch{return{e:inicial(),aviso:'Este navegador no permite guardar. Usa otro navegador o sal del modo privado.'}}
 if(!t)return{e:inicial()};try{return{e:sanear(JSON.parse(t))}}catch{try{ls.setItem(CLAVE+'.danado',t)}catch{}return{e:inicial(),aviso:'Los datos guardados estaban dañados. Guardé una copia aparte y empecé de nuevo. Si tienes un respaldo, restáuralo.'}}}
export const guardar=(ls,e)=>{try{ls.setItem(CLAVE,JSON.stringify(e));return true}catch{return false}};
export const exportar=e=>JSON.stringify({app:'muebles',...e},null,1);
export function importar(t){let o;try{o=JSON.parse(t)}catch{throw Error('Ese archivo no es un respaldo de esta app.')}if(o?.app!=='muebles'||!Array.isArray(o.muebles))throw Error('Ese archivo no es un respaldo de esta app.');return sanear(o)}
