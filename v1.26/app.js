/* Material egokitua 1.26 · app.js (generado desde material-egokitua-1.26.html).
   Carga el estilo y el marcado de la página, y después la lógica original sin cambios. */
const EGOKI_CSS=`:root{color-scheme:light;--bg:#fff;--ink:#111;--mut:#555;--line:#cfcfcf;--acc:#0b6e4f;--soft:#eef7f3;--warn:#8a3b00;--warnbg:#fff5ea}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 "Atkinson Hyperlegible",Arial,sans-serif;overflow-x:clip}
h1,h2,h3{line-height:1.1;margin:0}
h1{font-size:clamp(28px,4vw,40px)}
header{background:var(--acc);color:#fff;padding:24px 20px}
header p{margin:8px 0 0;max-width:70ch;opacity:.92}
.wrap{max-width:1240px;margin:0 auto}
main{display:grid;grid-template-columns:minmax(0,440px) minmax(0,1fr);gap:28px;padding:24px 20px 60px}
@media(max-width:920px){main{grid-template-columns:minmax(0,1fr)}}
form{display:grid;gap:16px;align-content:start}
fieldset{border:1px solid var(--line);border-radius:8px;padding:14px;margin:0;display:grid;gap:12px}
legend{font-weight:700;padding:0 6px;font-size:17px}
label{display:grid;gap:4px;font-weight:700;font-size:15px}
small{font-weight:400;color:var(--mut);font-size:14px}
select,input[type=text],textarea{font:inherit;font-size:16px;padding:10px;border:1px solid #999;border-radius:6px;background:#fff;color:var(--ink);width:100%;min-height:44px}
.opts{display:grid;gap:6px}
.opts label{display:flex;gap:10px;align-items:flex-start;font-weight:400;border:1px solid var(--line);border-radius:6px;padding:10px;cursor:pointer}
.opts label:has(input:checked){border-color:var(--acc);background:var(--soft)}
.opts label.off{opacity:.55;cursor:not-allowed}
input[type=radio],input[type=checkbox]{width:20px;height:20px;margin-top:2px;flex:none;accent-color:var(--acc)}
.row2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px}
@media(max-width:600px){.row2{grid-template-columns:minmax(0,1fr)}}
.prop{border-left:5px solid var(--acc);background:var(--soft);padding:10px 12px;border-radius:6px}
.msg{padding:10px 12px;border-radius:6px;font-size:15px}
.warn{background:var(--warnbg);color:var(--warn);border:1px solid #f0b37a}
.hidden{display:none!important}
.drop{border:2px dashed #999;border-radius:8px;padding:14px;text-align:center;color:var(--mut)}
.drop.over{border-color:var(--acc);background:var(--soft)}
button{font:inherit;font-weight:700;min-height:44px;padding:10px 18px;border-radius:6px;border:2px solid var(--acc);background:var(--acc);color:#fff;cursor:pointer}
button.sec{background:#fff;color:var(--acc)}
button:disabled{opacity:.5;cursor:not-allowed}
:focus-visible{outline:3px solid #f59e0b;outline-offset:2px}
#out{border:1px solid var(--line);border-radius:8px;min-height:480px;display:flex;flex-direction:column}
.bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:12px;border-bottom:1px solid var(--line)}
.bar .sp{flex:1}
#doc{padding:24px clamp(16px,4vw,40px) 40px}
.empty{color:var(--mut);max-width:62ch}
.empty h2{color:var(--ink);font-size:24px;margin-bottom:10px}
.types{display:grid;gap:8px;margin:14px 0}
.types div{border:1px solid var(--line);border-radius:6px;padding:10px 12px}
.types b{color:var(--acc)}
.spin{width:18px;height:18px;border:3px solid var(--line);border-top-color:var(--acc);border-radius:50%;animation:s 1s linear infinite;flex:none}
@keyframes s{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){.spin{animation:none}}
.prog{display:flex;gap:10px;align-items:center;color:var(--mut)}
.doc h2{font-size:26px}
.doc h3{font-size:19px;margin:22px 0 8px}
.doc p,.doc li{max-width:70ch}
.doc .datos{color:var(--mut);margin:6px 0 14px}
.doc .aviso{border:1px solid #999;padding:6px 10px;font-size:14px}
.doc .act{border:1px solid var(--line);border-left:5px solid var(--ink);border-radius:4px;padding:10px 14px;margin:12px 0}
.doc .pic{border:1px dashed #666;padding:1px 6px;font-size:14px;white-space:nowrap}
.doc .banco,.doc .ejemplo{border:1px solid var(--line);border-radius:4px;padding:10px 14px;margin:12px 0;background:#fafafa}
.doc .ejemplo{border-left:5px solid var(--acc)}
.doc ul.it{list-style:none;padding-left:4px}
.doc img.dib{display:block;width:100%;max-width:520px;margin:8px 0;border:1px dashed #999}
.doc h3.atal{border:1.5px solid #111;background:#f2f2f2;padding:6px 12px;text-align:center;font-size:17px}
.doc .tab th{background:#f8c9a0}.doc .fase{color:#fff;padding:1px 6px}
.doc img.orig{display:inline-block;vertical-align:top;max-width:100%;max-height:260px;object-fit:contain;margin:6px 8px 6px 0}
.doc h4.sub{margin:14px 0 4px;font-size:16px}
.doc .linea{border-bottom:1px solid #999;height:30px}
.doc table{border-collapse:collapse;width:100%;margin:8px 0}
.doc th,.doc td{border:1px solid var(--line);padding:6px 8px;text-align:left;vertical-align:top}
.doc th{background:#f4f4f4}
.doc .profe{margin-top:30px;border-top:2px solid var(--ink);padding-top:12px}
footer{border-top:1px solid var(--line);padding:16px 20px;color:var(--mut);font-size:14px}`;
const EGOKI_BODY=`<header><div class="wrap">
<h1>Material egokitua 1.26 <small style="font-size:.45em;font-weight:400;color:#fff;opacity:.85">H1 · H2 · H3</small></h1>
<p>Adapta tu propio material al tipo de adaptación por idioma que necesita tu alumnado. El objetivo y el criterio de evaluación no cambian: cambia el acceso. Tú revisas siempre el resultado.</p>
</div></header>

<main class="wrap">
<form id="f" novalidate>
  <p class="msg warn"><b>Sin datos del alumnado.</b> No escribas nombres, informes ni nada que identifique a nadie. Adaptas para un tipo de adaptación, no para una persona.</p>

  <fieldset>
    <legend>1. ¿Qué adaptación necesita?</legend>
    <label>La clase se da en
      <select id="clase"><option value="">Elige…</option><option value="eu">Euskera</option><option value="es">Castellano</option></select>
    </label>
    <label id="lmL" class="hidden">Lengua materna del alumno
      <select id="lm"></select>
    </label>
    <label id="lmOtraL" class="hidden">¿Cuál?<input type="text" id="lmOtra" autocomplete="off"></label>
    <label id="nivL" class="hidden">Su castellano
      <select id="niv"><option value="">Elige…</option><option value="dif">Lo conoce, pero tiene dificultades</option><option value="nada">Sabe poco o nada</option></select>
    </label>
    <div id="prop" class="prop hidden" aria-live="polite"></div>
    <div class="opts" id="tipos"></div>
    <small>La propuesta sigue la regla del equipo. La decisión es tuya, con el equipo docente.</small>
  </fieldset>

  <fieldset>
    <legend>2. Tu material</legend>
    <div class="row2">
      <label>Curso<select id="curso"><option>1.º ESO</option><option>2.º ESO</option><option>3.º ESO</option><option>4.º ESO</option></select></label>
      <label>Asignatura<select id="asig"></select></label>
    </div>
    <label id="asigOtraL" class="hidden">Nombre de la asignatura<input type="text" id="asigOtra"></label>
    <label>Objetivo de aprendizaje <small>Opcional. Si lo dejas vacío, se deduce del material.</small><input type="text" id="obj"></label>
    <div class="drop" id="drop">
      <p style="margin:0 0 8px">Arrastra aquí un <b>Word (.docx)</b>, un PDF con texto o un .txt</p>
      <p style="margin:0 0 8px;font-size:14px"><b>Para conservar la maquetación del original, sube el material en Word (.docx).</b> Desde Google Docs: Archivo → Descargar → Microsoft Word (.docx). Recibirás el mismo documento adaptado, también en Word. Con PDF, la maquetación se imita pero no queda igual.</p>
      <input type="file" id="file" accept=".docx,.pdf,.txt,.md,image/png,image/jpeg,image/webp">
    </div>
    <p id="finfo" class="msg hidden" style="background:var(--soft)"></p>
    <label>O pega el texto<textarea id="src" rows="8" placeholder="Pega la ficha, la actividad o el Lan Metodoa tal como lo usas en clase"></textarea></label>
  </fieldset>

  <label style="display:flex;gap:10px;font-weight:400"><input type="checkbox" id="ejem" checked> Añadir un ejemplo resuelto en cada apartado con actividades <small style="color:var(--mut)">(ocupa espacio: desmárcalo si el material ya trae ejemplos o quieres menos páginas)</small></label>
  <label style="display:flex;gap:10px;font-weight:400"><input type="checkbox" id="lf" checked> Formato de lectura fácil (solo Word): frases separadas en líneas (en H1, de dos en dos: dos frases seguidas y salto de línea), interlineado 1,5 y texto alineado a la izquierda <small style="color:var(--mut)">(más fácil de leer, pero ocupa más páginas y cambia la alineación del original)</small></label>
  <label style="display:flex;gap:10px;font-weight:400"><input type="checkbox" id="pagina" checked> Mantener las páginas del original (solo Word): cada página empieza donde empezaba en el original <small style="color:var(--mut)">(el banco de palabras y el ejemplo van siempre al principio del apartado; si no caben, ese apartado ocupa una página más)</small></label>
  <label style="display:flex;gap:10px;font-weight:400"><input type="checkbox" id="quitar"> Quitar información secundaria <small style="color:var(--mut)">(detalles que no están ligados al objetivo de aprendizaje: anécdotas, datos de contexto, repeticiones. Nunca conceptos, datos para las actividades ni actividades. Verás la lista de lo quitado debajo del resultado)</small></label>
  <label style="display:flex;gap:10px;font-weight:400"><input type="checkbox" id="ok"> Confirmo que el material no contiene datos personales del alumnado.</label>
  <p id="err" class="msg warn hidden" role="alert"></p>
  <div style="display:flex;gap:8px;flex-wrap:wrap"><button id="go" type="submit">Adaptar el material</button><button id="stop" class="sec hidden" type="button">Detener</button></div>
</form>

<section id="out" aria-live="polite">
  <div class="bar"><b>Resultado</b><span class="sp"></span>
    <button class="sec" id="copy" type="button" disabled>Copiar con formato</button>
    <button id="dldocx" class="hidden" type="button" disabled>Descargar Word (.docx)</button>
    <button id="dlpdf" class="hidden" type="button" disabled>Descargar PDF</button>
    <button id="dl" class="sec hidden" type="button" disabled>Descargar HTML</button>
  </div>
  <div id="doc">
    <div class="empty">
      <h2>Tres tipos de adaptación por idioma</h2>
      <div class="types">
        <div><b>H1 · Euskera más fácil.</b> Clase en euskera. Todo sigue en euskera: frases de 8 palabras como máximo, banco de palabras y ejemplo resuelto en cada apartado.</div>
        <div><b>H2 · Castellano más sencillo.</b> Clase en castellano; conoce el castellano pero tiene dificultades. Frases de 8 palabras como máximo, banco de palabras, ejemplo resuelto en cada apartado y respuesta oral o con esquema.</div>
        <div><b>H3 · Material más básico.</b> Clase en castellano; sabe poco o nada. Una acción por línea, huecos para pictogramas, banco de palabras en su lengua materna, ejemplo resuelto, respuesta con imágenes o esquema.</div>
      </div>
      <p>Si tu archivo trae varias versiones (por ejemplo, por curso o modelo), sube o pega solo la que necesitas.</p>
      <p>Responde las preguntas, sube tu material y pulsa <b>Adaptar</b>. Tarda entre medio minuto y dos minutos. La primera vez, Claude te pedirá permiso. El uso cuenta en tu propia cuenta de Claude.</p>
      <p id="noAI" class="msg warn hidden">Esta página no puede usar Claude en esta vista. Debe ser tu propia copia, abierta en claude.ai con tu sesión iniciada.</p>
    </div>
  </div>
</section>
</main>

<footer><div class="wrap">Versión 1.26 · Proyecto JPP egokitzapenak · Borrador generado con IA: no diagnostica ni asigna tipos a personas. Pictogramas y traducciones a otras lenguas, por revisar. H1: pendiente de revisión por una persona que domine el euskera.</div></footer>
`;
document.head.insertAdjacentHTML('beforeend','<style>'+EGOKI_CSS+'</style>');
document.body.innerHTML=EGOKI_BODY;
{
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=s=>esc(String(s??'').replace(/\[PAG \d+\]\s*/g,'')).replace(/\{\{([\s\S]*?)\}\}\s*/g,(m,x)=>'<i style="font-size:.85em;color:#404040">'+x.replace(/\*\*/g,'')+'</i><br>').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\[(pictograma|imagen|irudia)([^\]]*)\]/g,'<span class="pic">[$1$2]</span>').replace(/\[IMG(\d+)\]/g,(m,k)=>IMGS[k]?`<img class="orig" src="${IMGS[k]}" alt=""${res&&IMGP[k]&&IMGP[k].includes(parseInt(res.portada,10))?' data-portada="1"':''}${IMGW[k]?` style="width:${Math.round(Math.min(IMGW[k]*1.3,340))}px"`:''}>`:'<span class="pic">[imagen]</span>');

const LM=['Elige…','Castellano','Euskera','Árabe','Amazigh (bereber)','Rumano','Urdu','Chino','Wolof','Francés','Inglés','Portugués','Ucraniano','Ruso','Georgiano','Otra'];
$('lm').innerHTML=LM.map((l,i)=>`<option value="${i?esc(l):''}">${esc(l)}</option>`).join('');
const ASIG=['Matemáticas','Geografía e Historia','Biología y Geología','Física y Química','Tecnología y Digitalización','Educación Física','Música','Educación Plástica, Visual y Audiovisual','Valores Cívicos y Éticos','Otra'];
$('asig').innerHTML=ASIG.map(a=>`<option>${esc(a)}</option>`).join('');

const TIPOS=[
 ['H1','Euskera más fácil','Clase en euskera, dificultades con el euskera.',true],
 ['H2','Castellano más sencillo','Clase en castellano; conoce el castellano con dificultades.',true],
 ['H3','Material más básico','Clase en castellano; sabe poco o nada de castellano.',true],
 ['B','Behar bereziak','Necesidades especiales. Criterios pendientes.',false],
 ['K','Konpetentzietan arazoa','Competencia inferior a la etapa. Criterios pendientes.',false]
];
$('tipos').innerHTML=TIPOS.map(t=>`<label class="${t[3]?'':'off'}"><input type="radio" name="tipo" value="${t[0]}" ${t[3]?'':'disabled'}><span><b>${t[0]} · ${t[1]}</b><br><small>${t[2]}</small></span></label>`).join('');

const tipo=()=>{const r=document.querySelector('input[name=tipo]:checked');return r?r.value:''};
const lengua=()=>$('lm').value==='Otra'?($('lmOtra').value.trim()||'otra lengua'):$('lm').value;
function propose(){
  const c=$('clase').value,l=$('lm').value,n=$('niv').value;
  $('lmL').classList.toggle('hidden',c!=='es');
  $('lmOtraL').classList.toggle('hidden',!(c==='es'&&l==='Otra'));
  $('nivL').classList.toggle('hidden',!(c==='es'&&l&&l!=='Castellano'));
  let p='',t='';
  if(c==='eu'){t='H1';p='Propuesta: <b>H1</b>, euskera más fácil. Todo el material sigue en euskera.'}
  else if(c==='es'&&l==='Castellano'){p='Con el castellano como lengua materna no se adapta por idioma. Si necesita otra adaptación, corresponde a B o K, cuyos criterios están pendientes.'}
  else if(c==='es'&&l&&n==='dif'){t='H2';p='Propuesta: <b>H2</b>, castellano más sencillo.'}
  else if(c==='es'&&l&&n==='nada'){t='H3';p='Propuesta: <b>H3</b>, material más básico, con banco de palabras en '+esc(lengua().toLowerCase())+'.'}
  $('prop').innerHTML=p;$('prop').classList.toggle('hidden',!p);
  if(t){const r=document.querySelector(`input[name=tipo][value=${t}]`);if(r)r.checked=true}
  else if(c==='es'&&l==='Castellano')document.querySelectorAll('input[name=tipo]').forEach(r=>r.checked=false);
}
['clase','lm','niv'].forEach(id=>$(id).addEventListener('change',propose));
$('lmOtra').addEventListener('input',propose);
$('asig').addEventListener('change',()=>$('asigOtraL').classList.toggle('hidden',$('asig').value!=='Otra'));

/* lectura de archivos */
let sample=null,image=null;
const loadScript=src=>new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=()=>rej(new Error('no se pudo cargar el lector'));document.head.appendChild(s)});
const finfo=t=>{$('finfo').textContent=t;$('finfo').classList.remove('hidden')};
/* imágenes del original: se extraen en el navegador y se recolocan con marcadores [IMGn] */
let IMGW={},IMGS={},IMGP={},PDFDOC=null,DECO=null;
const MAXIMG=80;
function rawToURL(o){
  const w=o.width,h=o.height;if(!w||!h)return null;
  const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');
  if(o.bitmap){x.drawImage(o.bitmap,0,0)}
  else if(o.data){
    const id=x.createImageData(w,h),D=id.data,S=o.data;
    if(o.kind===3){D.set(S.subarray(0,D.length))}
    else if(o.kind===2){for(let i=0,j=0;j<D.length;i+=3,j+=4){D[j]=S[i];D[j+1]=S[i+1];D[j+2]=S[i+2];D[j+3]=255}}
    else if(o.kind===1){const rb=(w+7)>>3;for(let yy=0;yy<h;yy++)for(let xx=0;xx<w;xx++){const v=(S[yy*rb+(xx>>3)]>>(7-(xx&7)))&1?255:0,j=(yy*w+xx)*4;D[j]=D[j+1]=D[j+2]=v;D[j+3]=255}}
    else return null;
    x.putImageData(id,0,0);
  }else return null;
  const k=Math.min(1,700/Math.max(w,h));
  if(k<1){const c2=document.createElement('canvas');c2.width=Math.round(w*k);c2.height=Math.round(h*k);const x2=c2.getContext('2d');x2.fillStyle='#fff';x2.fillRect(0,0,c2.width,c2.height);x2.drawImage(c,0,0,c2.width,c2.height);return c2.toDataURL('image/jpeg',.82)}
  const c3=document.createElement('canvas');c3.width=w;c3.height=h;const x3=c3.getContext('2d');x3.fillStyle='#fff';x3.fillRect(0,0,w,h);x3.drawImage(c,0,0);return c3.toDataURL('image/jpeg',.82);
}
function imgKey(o){const S=o.data,n=S?S.length:0;let s=o.width+'x'+o.height+':'+n;if(S){const st=Math.max(1,Math.floor(n/97));let a=0;for(let i=0;i<n;i+=st)a=(a*31+S[i])>>>0;s+=':'+a}return s}
const objGet=(store,id)=>new Promise(res=>{try{store.get(id,res)}catch(e){res(null)}});
async function readPdf(file){
  if(!window.pdfjsLib)await loadScript('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js');
  const P=window.pdfjsLib;P.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  const pdf=await P.getDocument({data:new Uint8Array(await file.arrayBuffer()),isOffscreenCanvasSupported:false}).promise;
  const pages=[],reg=new Map();
  for(let i=1;i<=pdf.numPages;i++){
    finfo('Leyendo la página '+i+' de '+pdf.numPages+'…');
    const page=await pdf.getPage(i);
    const tc=await page.getTextContent();
    const ent=[];let cur='',cy=null;
    for(const it of tc.items){if(cy===null&&it.str.trim())cy=it.transform[5];cur+=it.str+(it.hasEOL?'\n':' ');if(it.hasEOL){if(cur.trim())ent.push({y:cy??0,t:cur.trimEnd()});cur='';cy=null}}
    if(cur.trim())ent.push({y:cy??0,t:cur.trimEnd()});
    const imgs=[];
    try{
      const ol=await page.getOperatorList(),O=P.OPS;let m=[1,0,0,1,0,0];const st=[];
      for(let k=0;k<ol.fnArray.length;k++){
        const f=ol.fnArray[k],a=ol.argsArray[k];
        if(f===O.save)st.push(m.slice());
        else if(f===O.restore)m=st.pop()||[1,0,0,1,0,0];
        else if(f===O.transform)m=P.Util.transform(m,a);
        else if(f===O.paintImageXObject||f===O.paintInlineImageXObject){
          const wpt=Math.hypot(m[0],m[1]),hpt=Math.hypot(m[2],m[3]);
          if(wpt<45||hpt<45)continue;
          const o=f===O.paintInlineImageXObject?a[0]:await objGet(String(a[0]).startsWith('g_')?page.commonObjs:page.objs,a[0]);
          if(!o)continue;
          const key=imgKey(o);
          let r=reg.get(key);if(!r){r={o,pages:new Set(),n:0,w:wpt};reg.set(key,r)}
          r.pages.add(i);imgs.push({y:Math.max(m[5],m[5]+m[3]),yb:Math.min(m[5],m[5]+m[3]),key});
        }
      }
    }catch(e){}
    pages.push({ent,imgs,H:page.view[3]-page.view[1]});
  }
  const lim=Math.max(4,pdf.numPages*.4);let n=0;
  for(const r of reg.values())if(r.pages.size<lim&&n<MAXIMG){const u=rawToURL(r.o);if(u){r.n=++n;IMGS[n]=u;IMGW[n]=r.w;IMGP[n]=[...r.pages]}}
  PDFDOC=pdf;DECO=null;
  try{
    let hb=null,fb=null,pg=0;
    pages.forEach((p,ix)=>{for(const x of p.imgs){const r=reg.get(x.key);if(r.n||r.pages.size<lim)continue;
      if(x.yb>p.H*.7){hb=Math.min(hb??1e9,x.yb);if(!pg&&ix>0)pg=ix+1}
      else if(x.y<p.H*.3){fb=Math.max(fb??0,x.y);if(!pg&&ix>0)pg=ix+1}}});
    if(pg&&(hb!==null||fb!==null)){
      const page=await pdf.getPage(pg),vp=page.getViewport({scale:2}),c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;
      const cx=c.getContext('2d');cx.fillStyle='#fff';cx.fillRect(0,0,c.width,c.height);
      await page.render({canvasContext:cx,viewport:vp}).promise;
      const H=page.view[3]-page.view[1],crop=(y0,h)=>{const d=document.createElement('canvas');d.width=c.width;d.height=Math.round(h*2);d.getContext('2d').drawImage(c,0,Math.round(y0*2),c.width,d.height,0,0,c.width,d.height);return d.toDataURL('image/jpeg',.9)};
      DECO={};
      if(hb!==null){const h=Math.min(H*.2,H-hb+6);DECO.head=crop(0,h);DECO.hh=h}
      if(fb!==null){const h=Math.min(H*.2,fb+6);DECO.foot=crop(H-h,h);DECO.fh=h}
    }
  }catch(e){DECO=null}
  /* 1.19: cabeceras y pies de texto que se repiten en muchas páginas (nombre del centro, título del libro, número de página) no se envían como contenido */
  {const cnt=new Map(),key=x=>x.t.replace(/\d+/g,'#').replace(/\s+/g,' ').trim().toLowerCase();
   pages.forEach(p=>{const seen=new Set();p.ent.forEach(e=>{if(e.y>p.H*.88||e.y<p.H*.1){const k=key(e);if(!seen.has(k)){seen.add(k);cnt.set(k,(cnt.get(k)||0)+1)}}})});
   pages.forEach(p=>{p.ent=p.ent.filter(e=>!((e.y>p.H*.88||e.y<p.H*.1)&&((cnt.get(key(e))||0)>=lim||/^\s*\d{1,3}\s*$/.test(e.t))))})}
  let t='';
  pages.forEach((p,ix)=>{
    const all=p.ent.concat(p.imgs.filter(x=>reg.get(x.key).n).map(x=>({y:x.y,t:'[IMG'+reg.get(x.key).n+']'})));
    all.sort((a,b)=>b.y-a.y);
    t+='[PAG '+(ix+1)+']\n'+all.map(e=>e.t).join('\n')+'\n\n';
  });
  return t;
}
async function readDocx(file){
  if(!window.mammoth)await loadScript('https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.8.0/mammoth.browser.min.js');
  let n=0;
  const r=await window.mammoth.convertToHtml({arrayBuffer:await file.arrayBuffer()},{convertImage:window.mammoth.images.imgElement(async im=>{
    if(!/^image\/(png|jpe?g|gif|webp|bmp)$/i.test(im.contentType)||n>=MAXIMG)return {src:''};
    const b=await im.read('base64');IMGS[++n]='data:'+im.contentType+';base64,'+b;return {src:'#IMG'+n};
  })});
  const html=r.value.replace(/<img[^>]*src="#IMG(\d+)"[^>]*>/g,' [IMG$1] ').replace(/<img[^>]*>/g,'').replace(/<\/(p|h[1-6]|li|tr|table)>/g,'$&\n');
  return new DOMParser().parseFromString(html,'text/html').body.textContent;
}
async function readFile(file){
  if(!file)return;image=null;IMGS={};IMGW={};IMGP={};PDFDOC=null;DECO=null;DOCX=null;$('src').readOnly=false;modoBotones(false);
  /* 1.18: con un archivo nuevo, el resultado anterior se borra para no descargarlo por error */
  if(res){res=null;OUTDOCX=null;['copy','dl','dlpdf','dldocx'].forEach(id=>$(id).disabled=true);$('doc').innerHTML='<p class="msg" style="background:var(--soft)">Archivo nuevo cargado. Pulsa «Adaptar el material» para adaptarlo.</p>'}const n=file.name.toLowerCase();finfo('Leyendo «'+file.name+'»…');
  try{
    let t='';
    if(file.type.startsWith('image/')){
      const lim=sample&&sample.limits?await sample.limits().catch(()=>null):null;
      if(!lim||!lim.images){finfo('Las fotos no se pueden enviar desde aquí. Sube un Word o PDF, o pega el texto.');return}
      if(file.size>lim.images.maxInputBytes){finfo('La foto es demasiado grande.');return}
      image=file;finfo('Foto preparada: Claude leerá la imagen.');return;
    }
    if(/\.(doc|odt|rtf|pages|ppt|pptx|odp|xls|xlsx|ods|zip)$/.test(n)){finfo('Este formato no se puede leer aquí. Guarda el material como Word (.docx) o PDF y súbelo de nuevo (Word: Archivo → Guardar como → .docx; Google Docs: Archivo → Descargar → .docx).');return}
    if(n.endsWith('.docx'))t=await readDocxLayout(file);
    else if(n.endsWith('.pdf'))t=await readPdf(file);
    else t=await file.text();
    t=t.replace(/[ \t]+\n/g,'\n').replace(/\n{3,}/g,'\n\n').trim();
    if(t.replace(/\[IMG\d+\]/g,'').trim().length<30){finfo('No hay texto que leer. Si es un PDF escaneado, súbelo como foto o pega el texto.');return}
    const ni=Object.keys(IMGS).length;
    if(DOCX){$('src').value=t;$('src').readOnly=true;modoBotones(true);finfo('Word cargado: '+DOCX.paras.length+' párrafos con texto. Se conservará la maquetación del original y recibirás el material adaptado en Word (.docx). Abajo ves los párrafos que se adaptarán.');return}
    $('src').value=t;finfo('Texto cargado ('+t.length.toLocaleString('es')+' caracteres)'+(ni?' y '+ni+' imágenes. Las marcas [IMG1], [IMG2]… indican dónde van; no las borres':'')+'. Revísalo abajo.');
  }catch(e){finfo(/zip|central directory|corrupt/i.test(String(e&&e.message))?'El archivo no parece un Word válido (.docx). Ábrelo en Word o Google Docs y guárdalo de nuevo como .docx, o pega el texto.':'No he podido leer el archivo ('+(e&&e.message||'error')+'). Pega el texto.')}
}
$('file').addEventListener('change',e=>readFile(e.target.files[0]));
const drop=$('drop');
drop.addEventListener('dragover',e=>{e.preventDefault();drop.classList.add('over')});
drop.addEventListener('dragleave',()=>drop.classList.remove('over'));
drop.addEventListener('drop',e=>{e.preventDefault();drop.classList.remove('over');readFile(e.dataTransfer.files[0])});

function personal(t){
  const h=[];
  if(/\b\d{8}[A-HJ-NP-TV-Z]\b/i.test(t)||/\b[XYZ]\d{7}[A-Z]\b/i.test(t))h.push('un DNI o NIE');
  if(/[\w.+-]+@[\w-]+\.[\w.]+/.test(t))h.push('un correo');
  if(/\b[679]\d{2}[\s.-]?\d{3}[\s.-]?\d{3}\b/.test(t))h.push('un teléfono');
  if(/\b(alumno|alumna|ikaslea|nombre|izena)\s*:\s*[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+/.test(t))h.push('un posible nombre');
  return h;
}

/* criterios (hoja v1.0 del proyecto) */
const MAXC=120000;
const CRIT={
 comun:`LO QUE NUNCA CAMBIA: el objetivo de aprendizaje y el criterio de evaluación son los del original. Se conserva la estructura del Lan Metodoa: mismos apartados y en el mismo orden; adapta cada apartado y no elimines ninguno. Las tareas se mantienen: se adapta el acceso (lengua, complejidad del texto, apoyos visuales, forma de responder), no el nivel de la tarea.
APOYOS OBLIGATORIOS EN CADA APARTADO:
1) "banco" (banco de palabras): al inicio de cada apartado, las palabras clave de ese apartado (de 3 a 6), cada una con una explicación sencilla y corta, en la lengua del material adaptado.
2) "ejemplo" (ejemplo resuelto): en cada apartado que tenga actividades, un ejemplo resuelto del tipo de actividad principal, con la resolución en pasos cortos. Debe ser parecido a las actividades, pero no idéntico (no resuelvas la tarea del alumno). Si el original trae soluciones (por ejemplo "E: ..."), puedes convertir una en el ejemplo. Si el apartado no tiene actividades, deja "ejemplo" en null. Cada ejemplo que inventes va a "revisar" para que el profesor compruebe que es correcto.
IDEAS CLAVE Y COHESIÓN: lo más importante es que el alumno lea con menos esfuerzo y entienda las ideas clave del original. Adapta TODOS los párrafos con frases largas o palabras difíciles, también las citas. Mantén los conectores que unen las ideas (causa, consecuencia, contraste, tiempo: -lako, horregatik, beraz, baina, gero / porque, por eso, pero, después) aunque la frase llegue al límite de palabras: no partas una frase si así se pierde la relación entre las ideas. No repitas la misma información en dos frases seguidas.
SUBTÍTULOS: los subtítulos del original dentro de un apartado (por ejemplo "ZER LANDUKO DUT?", "TESTUINGURUA", "1.1. ...") van cada uno en un bloque de tipo "subtitulo", no mezclados con el texto.
MATERIAL BILINGÜE: si el original trae texto en otra lengua junto al de la lengua del material (por ejemplo, castellano en cursiva junto al euskera), conserva ese texto tal cual y adapta solo la lengua del material. No lo borres.
NUMERACIÓN: conserva dentro del texto la numeración y las letras del original ("1. ariketa", "a)", "Actividad 3"). No añadas números ni letras nuevos.
PÁGINAS: las marcas [PAG n] indican el inicio de cada página del original. No las copies en el material. En "portada" pon el número de la página que es la portada de la versión que adaptas (la que tiene el título o el nombre del curso y casi nada más), o null si no hay portada.
TABLAS: si el original tiene una tabla (por ejemplo, la de fases y sesiones), usa un bloque de tipo "tabla" con "filas": [[...],[...]] (la primera fila es el encabezado). Conserva las mismas columnas.
IMÁGENES DEL ORIGINAL: las marcas [IMG1], [IMG2]… son las imágenes del original. Copia cada marca, exactamente igual, en el mismo lugar del material adaptado (dentro de "texto" o de "items"). No las quites, no las cambies y no inventes marcas nuevas. Si el original trae varias versiones y adaptas solo una, usa las marcas de esa versión.
DIBUJOS NUEVOS: si un apartado necesita más apoyo visual del que trae el original (un esquema, una línea del tiempo, pasos con flechas, un objeto sencillo), añade en ese bloque el campo "dibujo" con un SVG sencillo y completo: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220">…</svg>, trazos negros y como mucho dos colores, etiquetas de 1 a 3 palabras en la lengua del material, sin scripts, sin enlaces y sin imágenes externas. Como mucho un dibujo por apartado. Cada dibujo nuevo va a "revisar". Si no hace falta, deja "dibujo" vacío.
IMÁGENES QUE FALTAN: donde el original se refiera a imágenes, fotos, tablas, mapas o gráficos que no aparecen en el texto, pon un hueco [IMGTAG: qué muestra] en ese lugar.
REGLAS: no reproduzcas datos personales de alumnado (si los hay, avisa en "revisar"). Si el original tiene errores (numeración repetida, soluciones que no coinciden con las actividades, erratas en nombres), no los corrijas en silencio: avisa en "revisar". No inventes normativa ni contenido curricular; lo que añadas que no esté en el original va a "revisar". No diagnostiques ni etiquetes a nadie.`,
 H1:`TIPO H1 · Euskera más fácil (indicaciones H1 del centro, 17-12-2026). Tres ejes: explicar las palabras clave, reducir la complejidad del texto y añadir pictogramas solo si ayudan.
PALABRAS CLAVE: el banco de palabras ("Hitz-bankua") de cada apartado tiene de 3 a 6 palabras clave con una explicación sencilla EN EUSKERA (nunca en castellano). Los términos técnicos van en **negrita** en el texto y se explican en el banco. CONCEPTOS DEL CURRÍCULO: nunca cambies un concepto de la materia por una palabra general (por ejemplo, no cambies «heziketa ilustratua» por «ikasketa onak»): mantenlo en **negrita** y explícalo en el banco o el glosario. FORMA DE LOS TÉRMINOS: en el banco y el glosario escribe todos los términos igual: en minúscula (salvo nombres propios) y en forma de diccionario, sin artículo («eskubide», «dekretu», «konbentzio»).
COMPLEJIDAD DEL TEXTO: todo el material del alumno en euskera batua correcto y sencillo; no lo sustituyas por castellano ni añadas traducción al castellano. Una idea por frase. LÍMITE: como máximo 8 palabras por frase; parte las frases más largas. Palabras de uso frecuente: cambia las palabras cultas o poco frecuentes por otras comunes (por ejemplo, no uses «besterezin», «dohain», «esleitu» si hay una palabra más común); si una palabra técnica es necesaria, ponla en **negrita** y explícala en el banco. CITAS Y FUENTES PRIMARIAS (textos históricos, artículos de leyes o declaraciones, fragmentos literarios o de prensa): conserva el texto original EXACTO entre dobles llaves {{…}} y, a continuación, en el mismo párrafo, la versión fácil precedida de «Errazago: » con las mismas reglas (frases cortas, palabras frecuentes). Ejemplo: {{texto original}} Errazago: frase corta. Otra frase corta. Cambia la forma del texto, no el contenido ni el nivel exigido. Ofrece respuesta oral o con esquema como alternativa a la respuesta escrita larga.
PICTOGRAMAS: añádelos solo si ayudan a entender un paso o una palabra clave, como hueco [pictograma: descripción breve en euskera] junto a la frase (no la sustituyen; no generes imágenes: el profesor los inserta). Como mucho uno por paso.`,
 H2:`TIPO H2 · Castellano más sencillo. Material en castellano. LÍMITE ESTRICTO: como máximo 8 palabras por frase, una idea por frase; parte las frases más largas. Vocabulario frecuente. Términos clave en **negrita**. Ofrece siempre respuesta oral o con esquema.`,
 H3:`TIPO H3 · Material más básico. Castellano muy básico. LÍMITE ESTRICTO: como máximo 6 palabras por frase; instrucciones de una sola acción, una por línea. En cada paso añade un hueco de pictograma con el formato [pictograma: descripción breve] (no generes imágenes). En el banco de palabras, palabras básicas con traducción a LENGUA en "traduccion", con "[revisar]" detrás de cada traducción; si no estás seguro, escribe "[traducción · revisar]". Respuesta por imagen (ordenar, unir, señalar) o con esquema.`
};

function prompt(d){
  return `Adaptas material didáctico de ESO del País Vasco. El profesor te da SU material y tú generas la versión adaptada al tipo indicado. El profesor revisa y decide.

${CRIT.comun.replace('IMGTAG',d.tipo==='H1'?'irudia':'imagen del original')}
${CRIT[d.tipo].replace('LENGUA',d.lengua||'la lengua materna del alumno')}${d.ejemplo?'':'\nEL PROFESOR NO QUIERE EJEMPLOS RESUELTOS: deja "ejemplo" en null en todos los apartados (esto anula el punto 2 de los apoyos obligatorios).'}

${d.quitar?'INFORMACIÓN SECUNDARIA (el profesor lo ha pedido): puedes quitar detalles que NO estén ligados al objetivo de aprendizaje (anécdotas, datos de contexto, repeticiones) y simplificar el resto. Nunca quites conceptos de la materia, datos para las actividades, actividades ni preguntas. Anota todo lo quitado en "quitado", en castellano: [{"p":"","que":"resumen breve"}].\n\n':''}CONTEXTO: ${d.curso}. Asignatura: ${d.asig}. Objetivo de aprendizaje: ${d.obj||'no indicado: dedúcelo del material y escríbelo en "objetivo"'}.

DEVUELVE SOLO un objeto JSON válido, sin texto fuera, con esta forma:
{"titulo":"...","curso_material":"curso y asignatura que indica el propio material (p. ej. DBH3 · Fisika eta Kimika), o null","portada":null,"objetivo":"objetivo de aprendizaje (igual que el original)","apartados":[{"titulo":"título del apartado tal como está en el original (en H1, en euskera)","banco":[{"termino":"...","explicacion":"...","traduccion":""}],"ejemplo":{"enunciado":"...","pasos":["..."],"solucion":"..."},"bloques":[{"tipo":"subtitulo|texto|lista|actividad|tabla","texto":"...","items":["..."],"filas":[],"lineas":0,"dibujo":""}]}],"glosario":[{"termino":"...","explicacion":"..."}],"ideas_clave":["de 3 a 5 frases cortas con las ideas clave"],"respuesta":"cómo puede responder el alumno","nota_cambios":"máximo 3 frases en castellano","revisar":["puntos concretos en castellano"]}
- "apartados": TODOS los apartados del original, en el mismo orden. Si el original no tiene apartados, usa uno solo con su título. Una cita o un artículo no es un apartado.
- "banco": de 3 a 6 palabras como máximo; una palabra va en un solo banco.
- "glosario": SOLO en H1; hasta 6 palabras difíciles que NO estén en ningún banco y que no se entiendan por el contexto, explicadas en euskera; si no hay, [].
- En "actividad": "texto" es el enunciado (con su número original), "items" los pasos u opciones (con sus letras originales) y "lineas" las líneas para escribir (0 si no hacen falta).
- "traduccion": vacío salvo en H3.
- "nota_cambios" y "revisar" en castellano. ${d.tipo==='H1'?'Incluye en "revisar": "Texto en euskera pendiente de revisión por una persona que domine el euskera".':''}${d.tipo==='H3'?'Incluye en "revisar" la revisión de traducciones y pictogramas.':''}${d.cut?' El material se ha recortado por su longitud: dilo en "revisar".':''}

MATERIAL ORIGINAL
"""
${d.src?d.src.slice(0,MAXC):'(el material está en la imagen adjunta)'}
"""`;
}

/* ===== Modo Word: se edita el propio .docx para conservar la maquetación ===== */
let DOCX=null,OUTDOCX=null;
const WNS='http://schemas.openxmlformats.org/wordprocessingml/2006/main';
const isW=(e,n)=>e&&e.nodeType===1&&e.namespaceURI===WNS&&e.localName===n;
const upTo=(e,n)=>{for(let x=e.parentNode;x&&x.nodeType===1;x=x.parentNode)if(isW(x,n))return x;return null};
async function parseDocx(buf){
  if(!window.JSZip)await loadScript('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js');
  const zip=await window.JSZip.loadAsync(buf);
  const f=zip.file('word/document.xml');if(!f)throw new Error('no es un Word válido');
  const doc=new DOMParser().parseFromString(await f.async('string'),'application/xml');
  const paras=[];
  for(const p of [...doc.getElementsByTagNameNS(WNS,'p')]){
    const ts=[...p.getElementsByTagNameNS(WNS,'t')].filter(t=>upTo(t,'p')===p);
    const text=ts.map(t=>t.textContent).join('');
    if(!text.trim())continue;
    const st=p.getElementsByTagNameNS(WNS,'pStyle')[0];
    paras.push({id:'P'+(paras.length+1),p,ts,text,tbl:!!upTo(p,'tc'),list:p.getElementsByTagNameNS(WNS,'numPr').length>0,style:st?st.getAttributeNS(WNS,'val')||'':''});
  }
  return {zip,xml:doc,paras};
}
async function readDocxLayout(file){
  const buf=await file.arrayBuffer(),X=await parseDocx(buf);
  DOCX={buf,name:file.name,...X};
  return X.paras.map(x=>x.id+(x.tbl?' [tabla]':'')+(x.list?' [lista]':'')+(/^(Heading|Title|Titulo|Ttulo)/i.test(x.style)?' [título]':'')+': '+x.text).join('\n');
}
const PPR=['pStyle','keepNext','keepLines','pageBreakBefore','framePr','widowControl','numPr','suppressLineNumbers','pBdr','shd','tabs','suppressAutoHyphens','kinsoku','wordWrap','overflowPunct','topLinePunct','autoSpaceDE','autoSpaceDN','bidi','adjustRightInd','snapToGrid','spacing','ind','contextualSpacing','mirrorIndents','suppressOverlap','jc','textDirection','textAlignment','textboxTightWrap','outlineLvl','divId','cnfStyle','rPr','sectPr','pPrChange'];
const RPR=['rStyle','rFonts','b','bCs','i','iCs','caps','smallCaps','strike','dstrike','outline','shadow','emboss','imprint','noProof','snapToGrid','vanish','webHidden','color','spacing','w','kern','position','sz','szCs','highlight','u','effect','bdr','shd','fitText','vertAlign','rtl','cs','em','lang','eastAsianLayout','specVanish','oMath'];
function setChild(par,name,order,attrs){
  const doc=par.ownerDocument;let el=[...par.childNodes].find(c=>isW(c,name));
  if(!el){el=doc.createElementNS(WNS,'w:'+name);const k=order.indexOf(name);const after=[...par.childNodes].find(c=>c.nodeType===1&&order.indexOf(c.localName)>k);par.insertBefore(el,after||null)}
  for(const [a,v] of Object.entries(attrs||{})){if(v===null)el.removeAttributeNS(WNS,a);else el.setAttributeNS(WNS,'w:'+a,v)}
  return el;
}
function pPrOf(p){let pr=[...p.childNodes].find(c=>isW(c,'pPr'));if(!pr){pr=p.ownerDocument.createElementNS(WNS,'w:pPr');p.insertBefore(pr,p.firstChild)}return pr}
function mkRuns(doc,base,txt,keep){
  const out=[],rPrOf=r=>r?[...r.childNodes].find(c=>isW(c,'rPr')):null,baseP=rPrOf(base);
  const push=(seg,rPr,bold,it)=>{
    const r=doc.createElementNS(WNS,'w:r');
    if(rPr||bold||it!==undefined){const pr=rPr?rPr.cloneNode(true):doc.createElementNS(WNS,'w:rPr');if(bold)setChild(pr,'b',RPR,{val:null});if(it===true){setChild(pr,'i',RPR,{val:null});setChild(pr,'color',RPR,{val:'404040'});setChild(pr,'sz',RPR,{val:'18'});setChild(pr,'szCs',RPR,{val:'18'})}else if(it===false){setChild(pr,'i',RPR,{val:'0'});setChild(pr,'iCs',RPR,{val:'0'})}r.appendChild(pr)}
    seg.replace(/\s*\n+\s*/g,' ').split('\u2028').forEach((line,i)=>{if(i)r.appendChild(doc.createElementNS(WNS,'w:br'));const t=doc.createElementNS(WNS,'w:t');t.setAttribute('xml:space','preserve');t.textContent=line;r.appendChild(t)});
    out.push(r);
  };
  const plain=(str,rPr)=>String(str).split(/(\*\*[^*]+?\*\*)/).forEach(seg=>{if(!seg)return;const b=/^\*\*[^*]+\*\*$/.test(seg);push(b?seg.slice(2,-2):seg,rPr,b)});
  /* los trozos que se conservan tal cual (p. ej. el castellano en cursiva) mantienen su formato original */
  const ks=(keep||[]).filter(k=>k.text.trim().length>=6&&rPrOf(k.run)!==baseP);
  const conKeep=(str,it)=>{let rest=str;
    while(rest){
      let best=null;for(const k of ks){const t=k.text.trim(),i=rest.indexOf(t);if(i>=0&&(!best||i<best.i))best={i,t,k}}
      if(!best){push(rest,baseP,false,it);break}
      if(best.i)push(rest.slice(0,best.i),baseP,false,it);
      push(best.t,rPrOf(best.k.run),false,it);rest=rest.slice(best.i+best.t.length);
    }};
  /* {{cita original}}: se conserva tal cual, en cursiva; la versión fácil va en la línea siguiente, en letra normal */
  const hayCita=/\{\{[\s\S]*?\}\}/.test(String(txt))?false:undefined;
  String(txt).split(/(\{\{[\s\S]*?\}\})/).forEach(cs=>{if(!cs)return;if(/^\{\{[\s\S]*\}\}$/.test(cs)){const c=cs.slice(2,-2).replace(/\*\*/g,'');if(c.trim())conKeep(c,true);return}
  cs.replace(/\*{3,}/g,'**').split(/(\*\*[^*]+?\*\*)/).forEach(seg=>{if(!seg)return;if(/^\*\*[^*]+\*\*$/.test(seg))push(seg.slice(2,-2),baseP,true,hayCita);else{seg=seg.replace(/\*\*/g,'');if(seg)conKeep(seg,hayCita)}})});
  return out;
}
function setPara(P,txt,lf){
  /* 1.18: llaves sueltas (cita mal cerrada): se quitan */
  {const t0=String(txt),ab=(t0.match(/\{\{/g)||[]).length,ce=(t0.match(/\}\}/g)||[]).length;if(ab!==ce||!/\{\{[\s\S]+?\}\}/.test(t0))txt=t0.replace(/\{\{|\}\}/g,'')}
  txt=String(txt).replace(/\}\}\s*(?:\*\*)?Errazago:(?:\*\*)?\s*/g,'}} **Errazago:** ').replace(/\}\}\s*(?=\S)/g,'}}\u2028');
  if(lf&&!P.tbl){{txt=txt.split(/(\{\{[\s\S]*?\}\})/).map(seg=>{if(/^\{\{/.test(seg))return seg;const m=seg.match(/^\s*(\*\*Errazago:\*\*)\s*/),et=m?m[1]+' ':'';const g=agrupa(frases(seg.slice(m?m[0].length:0).replace(/\u2028/g,' ')),lf);if(g.length)g[0]=et+g[0];return g.join('\u2028')}).filter(x=>x.trim()).join('\u2028').replace(/(Errazago:\*\*)\u2028/g,'$1 ');const pr=pPrOf(P.p);setChild(pr,'jc',PPR,{val:'left'});
    /* 1.17: el interlineado 1,5 solo en párrafos de texto (2 frases o más, o citas): los enunciados cortos y los elementos de lista no crecen */
    if(frases(sinCita(txt.replace(/\u2028/g,' '))).length<2&&!/\{\{/.test(txt))return setParaRuns(P,txt);const sp=setChild(pr,'spacing',PPR,{line:'360',lineRule:'auto'});const af=parseInt(sp.getAttributeNS(WNS,'after')||sp.getAttribute('w:after')||'0',10);if(!(af>=160))sp.setAttributeNS(WNS,'w:after','160')}}
  setParaRuns(P,txt);
}
function setParaRuns(P,txt){
  const doc=DOCX.xml,runs=[];
  for(const t of P.ts){const r=t.parentNode;let e=runs.find(x=>x.run===r);if(!e){e={run:r,text:''};runs.push(e)}e.text+=t.textContent}
  const cand=runs.filter(x=>!(x.text.trim().length>=6&&String(txt).includes(x.text.trim()))),pool0=cand.length?cand:runs,esN=x=>{const pr=[...x.run.childNodes].find(c=>isW(c,'rPr'));const bb=pr&&[...pr.childNodes].find(c=>isW(c,'b'));return !bb||/^(0|false)$/.test(bb.getAttributeNS(WNS,'val')||bb.getAttribute('w:val')||'')},nb=pool0.filter(esN),pool=nb.length?nb:pool0,base=pool.reduce((a,b)=>b.text.trim().length>a.text.trim().length?b:a,pool[0]).run,r0=P.ts[0].parentNode;
  /* se conserva la sangría hecha con tabuladores o espacios al principio del párrafo */
  let tabs=0;const rs=new Set(runs.map(x=>x.run));
  for(const e of [...P.p.getElementsByTagNameNS(WNS,'*')]){if(upTo(e,'p')!==P.p||!rs.has(e.parentNode))continue;if(isW(e,'tab'))tabs++;else if(isW(e,'t')&&e.textContent.trim())break}
  const lead=(P.text.match(/^[ \u00a0]+/)||[''])[0];
  const nuevos=mkRuns(doc,base,lead+String(txt).replace(/^\s+/,''),runs);
  if(tabs&&nuevos[0]){const r=nuevos[0],pr=[...r.childNodes].find(c=>isW(c,'rPr')),at=pr?pr.nextSibling:r.firstChild;for(let i=0;i<tabs;i++)r.insertBefore(doc.createElementNS(WNS,'w:tab'),at)}
  for(const r of nuevos)r0.parentNode.insertBefore(r,r0);
  for(const {run:r} of runs){
    for(const c of [...r.childNodes])if(isW(c,'t')||isW(c,'tab')||isW(c,'br')||isW(c,'cr'))r.removeChild(c);
    if(![...r.childNodes].some(c=>c.nodeType===1&&!isW(c,'rPr')))r.parentNode.removeChild(r);
  }
}
const xe=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const xRuns=(s,b)=>String(s??'').replace(/\[revisar\]/gi,'[berrikusi/revisar]').split(/(\*\*[^*]+?\*\*)/).filter(Boolean).map(x=>{const bb=b||/^\*\*.*\*\*$/.test(x);x=x.replace(/^\*\*|\*\*$/g,'');return `<w:r><w:rPr>${bb?'<w:b/>':''}<w:sz w:val="20"/><w:szCs w:val="20"/></w:rPr><w:t xml:space="preserve">${xe(x)}</w:t></w:r>`}).join('');
const xP=(s,b)=>`<w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="240" w:lineRule="auto"/><w:jc w:val="left"/></w:pPr>${xRuns(s,b)}</w:p>`;
const BRD=c=>`<w:tblBorders>${['top','left','bottom','right','insideH','insideV'].map(k=>`<w:${k} w:val="single" w:sz="4" w:space="0" w:color="${c}"/>`).join('')}</w:tblBorders>`;
const SEP='<w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="100" w:lineRule="exact"/></w:pPr></w:p>';
/* 1.26: un título en párrafo seguido de su tabla (p. ej. «Zer landuko dut? Nola?» + tabla) no se separa: los apoyos van después de la tabla */
function trasTabla(t){if(!isW(t,'p'))return t;let y=t.nextSibling;while(y&&y.nodeType!==1)y=y.nextSibling;return y&&isW(y,'tbl')?y:t}
function xBanco(a,d,L){
  const h3=d.tipo==='H3',sh='<w:shd w:val="clear" w:color="auto" w:fill="F2F2F2"/>';
  const cell=(s,w,b,extra='')=>`<w:tc><w:tcPr><w:tcW w:w="${w}" w:type="dxa"/>${extra}</w:tcPr>${xP(s,b)}</w:tc>`;
  const tbl=(w,rows)=>`<w:tbl><w:tblPr><w:tblW w:w="5000" w:type="pct"/>${BRD('999999')}<w:tblLayout w:type="fixed"/><w:tblCellMar><w:top w:w="20" w:type="dxa"/><w:left w:w="80" w:type="dxa"/><w:bottom w:w="20" w:type="dxa"/><w:right w:w="80" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>${w.map(x=>`<w:gridCol w:w="${x}"/>`).join('')}</w:tblGrid>${rows}</w:tbl>`+SEP;
  const term=g=>String(g.termino??'').replace(/\*\*/g,'');
  const titulo=`<w:tr><w:trPr><w:cantSplit/></w:trPr><w:tc><w:tcPr><w:tcW w:w="9600" w:type="dxa"/><w:gridSpan w:val="4"/>${sh}</w:tcPr>${xP(L.b,true)}</w:tc></w:tr>`;
  if(h3){
    const w=[2200,1400,3800,2200],cols=[L.t,'Imagen',L.x,d.lengua||'Lengua materna'];
    return tbl(w,titulo+`<w:tr><w:trPr><w:tblHeader/></w:trPr>${cols.map((c,i)=>cell(c,w[i],true,sh)).join('')}</w:tr>`+
      a.banco.map(g=>`<w:tr><w:trPr><w:cantSplit/></w:trPr>${[term(g),'[irudia / imagen]',g.explicacion,g.traduccion||'[traducción · revisar]'].map((c,i)=>cell(c,w[i],i===0)).join('')}</w:tr>`).join(''));
  }
  if(a.banco.some(g=>term(g).length>16)){const w=[3000,6600,0,0];return tbl([3000,6600],titulo.replace('<w:gridSpan w:val="4"/>','<w:gridSpan w:val="2"/>')+a.banco.map(g=>`<w:tr><w:trPr><w:cantSplit/></w:trPr>${cell(term(g),3000,true)}${cell(g.explicacion,6600,false)}</w:tr>`).join(''))}
  /* H1 y H2: dos palabras por fila (palabra | explicación | palabra | explicación): la mitad de alto */
  const w=[1500,3300,1500,3300],rows=[];
  for(let i=0;i<a.banco.length;i+=2){const g1=a.banco[i],g2=a.banco[i+1];rows.push(`<w:tr><w:trPr><w:cantSplit/></w:trPr>${cell(term(g1),w[0],true)}${cell(g1.explicacion,w[1],false)}${g2?cell(term(g2),w[2],true)+cell(g2.explicacion,w[3],false):''}</w:tr>`.replace(g2?'@@':`${cell(g1.explicacion,w[1],false)}`,g2?'@@':cell(g1.explicacion,w[1]+w[2]+w[3],false,'<w:gridSpan w:val="3"/>')))}
  return tbl(w,titulo+rows.join(''));
}
const pasoLimpio=x=>String(x??'').replace(/^\s*(\d+|[a-z])[.)]\s+/i,'');
function xEjemplo(ej,L){
  const ps=[xP(L.e,true)];if(ej.enunciado)ps.push(xP(ej.enunciado));
  (ej.pasos||[]).forEach((x,i)=>ps.push(xP((i+1)+'. '+pasoLimpio(x))));
  if(ej.solucion)ps.push(`<w:p>${xRuns(L.s+': ',true)}${xRuns(ej.solucion)}</w:p>`);
  return `<w:tbl><w:tblPr><w:tblW w:w="5000" w:type="pct"/><w:tblBorders><w:top w:val="single" w:sz="4" w:color="999999"/><w:left w:val="single" w:sz="24" w:color="0B6E4F"/><w:bottom w:val="single" w:sz="4" w:color="999999"/><w:right w:val="single" w:sz="4" w:color="999999"/></w:tblBorders></w:tblPr><w:tblGrid><w:gridCol w:w="9600"/></w:tblGrid><w:tr><w:trPr><w:cantSplit/></w:trPr><w:tc><w:tcPr><w:tcW w:w="5000" w:type="pct"/></w:tcPr>${ps.join('')}</w:tc></w:tr></w:tbl>`+SEP;
}
function xNodes(s){
  const d=new DOMParser().parseFromString(`<w:root xmlns:w="${WNS}">${s}</w:root>`,'application/xml');
  return [...d.documentElement.childNodes].map(n=>DOCX.xml.importNode(n,true));
}
function profeXml(r,d){
  const out=['<w:p><w:r><w:br w:type="page"/></w:r></w:p>',xP('PARA EL PROFESOR · IRAKASLEARENTZAT (borra esta página antes de entregar)',true),xP(`${d.curso} · ${d.asig} · Adaptación ${NOM[d.tipo]}`)];
  if(d.tipo==='H1')out.push(xP('Texto en euskera pendiente de revisión por una persona que domine el euskera.'));
  if(r.curso_material)out.push(`<w:p>${xRuns('Curso y asignatura según el material: ',true)}${xRuns(r.curso_material+'. En el formulario: '+d.curso+' · '+d.asig+'. Si no coinciden, corrige el formulario y vuelve a adaptar.')}</w:p>`);
  if(FLOT)out.push(`<w:p>${xRuns('Imágenes flotantes: ',true)}${xRuns('el documento tiene '+FLOT+' imágenes colocadas junto al texto. Si el texto ha crecido, alguna puede haberse movido o quedar cortada al pie de una página: revísalas en Word.')}</w:p>`);
  if(r.objetivo)out.push(`<w:p>${xRuns('Objetivo (no cambia): ',true)}${xRuns(r.objetivo)}</w:p>`);
  if(r.nota_cambios)out.push(`<w:p>${xRuns('Qué ha cambiado: ',true)}${xRuns(r.nota_cambios)}</w:p>`);
  if(LARGAS)out.push(`<w:p>${xRuns('Frases largas: ',true)}${xRuns('la revisión automática ha acortado las frases de más de '+LARGAS.max+' palabras (de '+LARGAS.antes+' a '+LARGAS.despues+').'+(LARGAS.despues?' Revisa las que quedan.':''))}</w:p>`);
  if(VACIAS)out.push(`<w:p>${xRuns('Maquetación: ',true)}${xRuns('se han quitado '+VACIAS+' líneas vacías de relleno para que no queden páginas casi en blanco. Se han conservado las líneas para responder. Comprueba que el alumnado tiene espacio suficiente para escribir.')}</w:p>`);
  if(r.revisar&&r.revisar.length){out.push(xP('Revisa antes de usar:',true));r.revisar.forEach(x=>out.push(xP('• '+x)))}
  out.push(xP('Lista de revisión:',true));CHECK.forEach((x,i)=>out.push(xP((i+1)+'. '+x)));
  out.push(xP('Borrador generado con IA. No diagnostica. El profesor revisa siempre el resultado.'));
  return out.join('');
}
let VACIAS=0,FLOT=0,LARGAS=null,QUITADOS=0,SALTOS=0;
const frases=t=>String(t).replace(/\s*\n+\s*/g,' ').split(/(?<=[.!?:;]\**)\s+(?=\**[A-ZÁÉÍÓÚÑÜ0-9¿¡"«(\[])/).map(x=>x.trim()).filter(Boolean);
const nPal=f=>String(f).replace(/\[(pictograma|irudia|imagen)[^\]]*\]/gi,'').replace(/\*\*/g,'').split(/\s+/).filter(w=>/[\p{L}\d]/u.test(w)).length;
/* 1.16: en H1, dos frases seguidas y después el salto de línea */
const agrupa=(fr,lf)=>{if(lf!==2)return fr;const o=[];for(let i=0;i<fr.length;){const a=fr[i],b=fr[i+1];if(b&&!/:\**$/.test(a.trim())){o.push(a+' '+b);i+=2}else{o.push(a);i++}}return o};  /* una frase que acaba en «:» cierra la línea */
const sinCita=t=>String(t).replace(/\{\{[\s\S]*?\}\}/g,' ');
const largas=(t,max)=>frases(sinCita(t)).filter(f=>nPal(f)>max);
const pText=e=>[...e.getElementsByTagNameNS(WNS,'t')].map(t=>t.textContent).join('');
const esVacio=e=>isW(e,'p')&&!pText(e).trim()&&!e.getElementsByTagNameNS(WNS,'drawing').length&&!e.getElementsByTagNameNS(WNS,'pict').length&&!e.getElementsByTagNameNS(WNS,'object').length&&!e.getElementsByTagNameNS(WNS,'sectPr').length&&!esSalto(e);
const esSalto=e=>isW(e,'p')&&([...e.getElementsByTagNameNS(WNS,'br')].some(b=>b.getAttributeNS(WNS,'type')==='page'||b.getAttribute('w:type')==='page')||[...e.getElementsByTagNameNS(WNS,'pageBreakBefore')].some(b=>!/^(0|false|off)$/.test(b.getAttributeNS(WNS,'val')||b.getAttribute('w:val')||'')));
const esPregunta=e=>{if(!e||!isW(e,'p'))return false;const t=pText(e).trim();return /[:?¿]$/.test(t)||/^([a-zA-Z]|\d{1,2})[.)]\s/.test(t)||/(ariketa|arketa|ejercicio|actividad|galdera|jarduera)/i.test(t)||e.getElementsByTagNameNS(WNS,'numPr').length>0};
/* === 1.20: estimación de la paginación (dónde empieza cada página) === */
const WPD='http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing';
const kidW=(el,n)=>el?[...el.childNodes].find(c=>isW(c,n)):null;
const attW=(el,a)=>{if(!el)return null;const v=el.getAttributeNS(WNS,a);return v!==null&&v!==''?v:el.getAttribute('w:'+a)};
const onW=el=>!!el&&!/^(0|false|off)$/.test(attW(el,'val')||'');
function estilos(sx){
  const S={def:{p:null,r:null},st:{},defP:null};if(!sx)return S;
  const dd=sx.getElementsByTagNameNS(WNS,'docDefaults')[0];
  if(dd){const pd=dd.getElementsByTagNameNS(WNS,'pPrDefault')[0],rd=dd.getElementsByTagNameNS(WNS,'rPrDefault')[0];S.def.p=pd?kidW(pd,'pPr'):null;S.def.r=rd?kidW(rd,'rPr'):null}
  for(const s of sx.getElementsByTagNameNS(WNS,'style')){const id=attW(s,'styleId');const b=kidW(s,'basedOn');S.st[id]={p:kidW(s,'pPr'),r:kidW(s,'rPr'),base:b?attW(b,'val'):null,type:attW(s,'type')};if(attW(s,'type')==='paragraph'&&/^(1|true)$/.test(attW(s,'default')||''))S.defP=id}
  return S;
}
function cadena(S,id){const o=[];let g=0;while(id&&S.st[id]&&g++<20){o.unshift(S.st[id]);id=S.st[id].base}return o}
function propsP(p,S){
  const pPr=kidW(p,'pPr'),ps=pPr&&kidW(pPr,'pStyle'),ch=cadena(S,ps?attW(ps,'val'):S.defP);
  const lp=[S.def.p,...ch.map(c=>c.p),pPr].filter(Boolean),lr=[S.def.r,...ch.map(c=>c.r)].filter(Boolean);
  const o={sz:11,line:276,rule:'auto',before:0,after:0,indL:0,indR:0,first:0,jc:'left',pbb:false,keep:false,b:false};
  for(const pr of lp){const sp=kidW(pr,'spacing');if(sp){for(const k of ['before','after','line']){const v=attW(sp,k);if(v!==null&&v!=='')o[k]=parseFloat(v)}const r=attW(sp,'lineRule');if(r)o.rule=r;if(pr!==S.def.p&&attW(sp,'line')===null&&r){o.line=240}}
    const ind=kidW(pr,'ind');if(ind){const l=attW(ind,'left')||attW(ind,'start'),r=attW(ind,'right')||attW(ind,'end'),f=attW(ind,'firstLine'),h=attW(ind,'hanging');if(l)o.indL=+l;if(r)o.indR=+r;if(f)o.first=+f;if(h)o.first=-h}
    const jc=kidW(pr,'jc');if(jc)o.jc=attW(jc,'val');const pb=kidW(pr,'pageBreakBefore');if(pb)o.pbb=onW(pb);const kn=kidW(pr,'keepNext');if(kn)o.keep=onW(kn)}
  for(const r of lr){const sz=kidW(r,'sz');if(sz)o.sz=attW(sz,'val')/2;const b=kidW(r,'b');if(b)o.b=onW(b)}
  const mk=pPr&&kidW(pPr,'rPr');o.mark=o.sz;if(mk){const sz=kidW(mk,'sz');if(sz)o.mark=attW(sz,'val')/2}
  return o;
}
const PX=1/15; /* twip -> px */
function htmlPara(p,S,dims){
  const o=propsP(p,S),doc=document,d=doc.createElement('div');
  const lh=o.rule==='auto'?`${(o.line/240)*1.15}`:`${Math.max(o.line/20,1)}pt`;
  d.style.cssText=`padding:${o.before/20}pt ${Math.max(0,o.indR)*PX}px ${o.after/20}pt ${Math.max(0,o.indL)*PX}px;text-indent:${o.first*PX}px;font-size:${o.sz}pt;line-height:${lh};text-align:${/both|distribute/.test(o.jc)?'justify':(/center/.test(o.jc)?'center':(/right|end/.test(o.jc)?'right':'left'))};font-weight:${o.b?'bold':'normal'};white-space:pre-wrap;overflow-wrap:break-word`;
  let any=false,brPage=false,brFirst=null,sect=null,ancMax=0,hayAnc=false;
  const walk=n=>{for(const c of n.childNodes){if(c.nodeType!==1)continue;
    if(isW(c,'pPr')){sect=kidW(c,'sectPr');continue}
    if(isW(c,'r')){const rp=kidW(c,'rPr');const sp=doc.createElement('span');if(rp){const sz=kidW(rp,'sz');if(sz)sp.style.fontSize=attW(sz,'val')/2+'pt';const b=kidW(rp,'b');if(b)sp.style.fontWeight=onW(b)?'bold':'normal';if(onW(kidW(rp,'vanish'))&&kidW(rp,'vanish'))continue}
      for(const e of c.childNodes){if(e.nodeType!==1)continue;
        if(isW(e,'t')){sp.appendChild(doc.createTextNode(e.textContent));if(e.textContent.length){any=true;if(brFirst===null)brFirst=false}}
        else if(isW(e,'tab'))sp.appendChild(doc.createTextNode('\u2003\u2003'));
        else if(isW(e,'br')){const t=attW(e,'type');if(t==='page'){brPage=true;if(brFirst===null)brFirst=true}else if(t!=='column')sp.appendChild(doc.createElement('br'))}
        else if(isW(e,'drawing')||isW(e,'pict')||isW(e,'object')){
          const inl=e.getElementsByTagNameNS(WPD,'inline')[0],anc=e.getElementsByTagNameNS(WPD,'anchor')[0],ex=(inl||anc)&&(inl||anc).getElementsByTagNameNS(WPD,'extent')[0];
          if(anc)hayAnc=true;
          if(inl&&ex){const b=doc.createElement('span');b.style.cssText=`display:inline-block;width:${ex.getAttribute('cx')/9525}px;height:${ex.getAttribute('cy')/9525}px;vertical-align:bottom`;sp.appendChild(b);any=true;if(brFirst===null)brFirst=false}
          if(anc&&ex&&anc.getAttribute('behindDoc')!=='1'&&!anc.getElementsByTagNameNS(WPD,'wrapNone').length){const pv=anc.getElementsByTagNameNS(WPD,'positionV')[0],po=pv&&pv.getElementsByTagNameNS(WPD,'posOffset')[0];if(pv&&/paragraph|line/.test(pv.getAttribute('relativeFrom')||'')){const b=((po?+po.textContent:0)+ +ex.getAttribute('cy'))/9525;ancMax=Math.max(ancMax,b)}}
          if(anc&&ex&&anc.getElementsByTagNameNS(WPD,'wrapTopAndBottom').length){const b=doc.createElement('span');b.style.cssText=`display:block;height:${ex.getAttribute('cy')/9525+ (+(anc.getAttribute('distT')||0)+ +(anc.getAttribute('distB')||0))/9525}px`;sp.appendChild(b);any=true}
          else if(isW(e,'pict')||isW(e,'object')){const sh=e.getElementsByTagName('v:shape')[0]||e.getElementsByTagName('*')[0];const m=sh&&/height:([\d.]+)pt/.exec(sh.getAttribute('style')||'');if(m&&!/position:absolute/.test(sh.getAttribute('style')||'')){const b=doc.createElement('span');b.style.cssText=`display:inline-block;width:10px;height:${m[1]}pt`;sp.appendChild(b);any=true}}
        }}
      d.appendChild(sp);continue}
    if(c.getElementsByTagNameNS(WNS,'r').length)walk(c)}};
  walk(p);
  if(!d.textContent.length&&!d.querySelector('span[style]')){d.appendChild(doc.createTextNode('\u200b'));d.style.fontSize=o.mark+'pt'}
  /* una imagen flotante va con el principio del párrafo: si el salto está dentro del párrafo, la imagen se queda en la página anterior */
  if(hayAnc&&brFirst===true)brFirst=false;
  return {el:d,o,brPage,brFirst:brFirst===true,sect,txt:any,anc:ancMax};
}
function htmlTbl(t,S){
  const doc=document,tb=doc.createElement('table');tb.style.cssText='border-collapse:collapse;table-layout:fixed';
  const grid=[...(kidW(t,'tblGrid')||{childNodes:[]}).childNodes].filter(c=>c.nodeType===1).map(g=>+attW(g,'w')||0);
  const tot=grid.reduce((a,b)=>a+b,0);if(tot)tb.style.width=tot*PX+'px';else tb.style.width='100%';
  const cg=doc.createElement('colgroup');grid.forEach(w=>{const c=doc.createElement('col');c.style.width=w*PX+'px';cg.appendChild(c)});tb.appendChild(cg);
  const tp=kidW(t,'tblPr'),mar=tp&&kidW(tp,'tblCellMar');const mv=k=>{const e=mar&&(kidW(mar,k)||kidW(mar,k==='left'?'start':k==='right'?'end':k));return e?parseFloat(attW(e,'w'))*PX:(k==='left'||k==='right'?108*PX:0)};
  const rows=[];
  for(const tr of [...t.childNodes].filter(c=>isW(c,'tr'))){const r=doc.createElement('tr');const trp=kidW(tr,'trPr'),th=trp&&kidW(trp,'trHeight');if(th){r.style.height=attW(th,'val')*PX+'px'}
    for(const tc of [...tr.childNodes].filter(c=>isW(c,'tc'))){const tcp=kidW(tc,'tcPr'),gs=tcp&&kidW(tcp,'gridSpan'),vm=tcp&&kidW(tcp,'vMerge');const td=doc.createElement('td');if(gs)td.colSpan=+attW(gs,'val');const tm=tcp&&kidW(tcp,'tcMar'),cm=k=>{const e=tm&&(kidW(tm,k)||kidW(tm,k==='left'?'start':k==='right'?'end':k));return e?parseFloat(attW(e,'w'))*PX:mv(k)};td.style.cssText=`border:1px solid #000;padding:${cm('top')}px ${cm('right')}px ${cm('bottom')}px ${cm('left')}px;vertical-align:top;overflow:hidden`;
      if(!(vm&&attW(vm,'val')!=='restart'))for(const c of tc.childNodes){if(isW(c,'p'))td.appendChild(htmlPara(c,S).el);else if(isW(c,'tbl'))td.appendChild(htmlTbl(c,S).el);else if(isW(c,'sdt')){for(const p of c.getElementsByTagNameNS(WNS,'p'))td.appendChild(htmlPara(p,S).el)}}
      r.appendChild(td)}
    tb.appendChild(r);rows.push(r)}
  return {el:tb,rows};
}
/* devuelve, para cada elemento del cuerpo, la página donde empieza, y los «inicios fuertes» de página */
function estimaPaginas(xml,S,fact){fact=fact||1;
  const body=xml.getElementsByTagNameNS(WNS,'body')[0];
  const kids=[...body.childNodes].filter(n=>n.nodeType===1);
  const secs=[];for(const k of kids){const sp=isW(k,'sectPr')?k:(isW(k,'p')&&kidW(kidW(k,'pPr'),'sectPr'));if(sp)secs.push(sp)}
  const secInfo=sp=>{const sz=kidW(sp,'pgSz'),mg=kidW(sp,'pgMar'),co=kidW(sp,'cols'),ty=kidW(sp,'type');const w=+attW(sz,'w')||11906,h=+attW(sz,'h')||16838,l=+attW(mg,'left')||1440,r=+attW(mg,'right')||1440,t=+attW(mg,'top')||1440,b=+attW(mg,'bottom')||1440;const n=co?(+attW(co,'num')||1):1,spc=co?(+attW(co,'space')||720):0;return{tw:(w-l-r)*PX,cw:((w-l-r)-(n-1)*spc)/n*PX,ch:(h-Math.abs(t)-Math.abs(b))*PX*fact,n,type:ty?attW(ty,'val'):'nextPage'}};
  /* se dibuja dentro de una «sombra» para que los estilos de esta página no cambien las medidas */
  const outer=document.createElement('div');outer.style.cssText='position:absolute;left:-30000px;top:0;width:2000px';document.body.appendChild(outer);
  const root=outer.attachShadow?outer.attachShadow({mode:'open'}):outer;const box=document.createElement('div');box.style.cssText='font-family:Arial,"Liberation Sans",Helvetica,sans-serif;color:#000;font-size:11pt;line-height:normal;letter-spacing:normal;word-spacing:normal;text-transform:none';root.appendChild(box);
  let si=0,info=secInfo(secs[0]||body);const items=[];
  for(const k of kids){
    if(isW(k,'sectPr'))continue;
    const host=document.createElement('div');host.style.cssText=`width:${info.cw}px;display:flow-root`;box.appendChild(host);
    let it={node:k,sec:si,info};
    if(isW(k,'p')){const r=htmlPara(k,S);host.appendChild(r.el);Object.assign(it,{kind:'p',anc:r.anc,o:r.o,brPage:r.brPage,brFirst:r.brFirst,txt:r.txt,empty:esVacio(k)||(esSalto(k)&&!pText(k).trim()&&!k.getElementsByTagNameNS(WNS,'drawing').length&&!kidW(kidW(k,'pPr'),'sectPr'))});if(r.sect){it.endSec=true;si++;info=secInfo(secs[si]||secs[secs.length-1])}}
    else if(isW(k,'tbl')){const r=htmlTbl(k,S);host.appendChild(r.el);it.kind='t';it.rowsEl=r.rows;it.txt=true}
    else{it.kind='x'}
    it.host=host;items.push(it);
  }
  for(const it of items){it.h=it.host.getBoundingClientRect().height;if(it.kind==='p'){const o=it.o,pad=(o.before+o.after)/20*4/3;const cs=getComputedStyle(it.host.firstChild);let lh=parseFloat(cs.lineHeight);if(!lh)lh=o.sz*1.15*4/3;it.lh=lh;it.pad=pad;it.nl=Math.max(1,Math.round((it.h-pad)/lh));it.img=!!it.host.querySelector('span[style*="inline-block"],span[style*="block"]')}
    else if(it.kind==='t'){it.rh=it.rowsEl.map(r=>r.getBoundingClientRect().height)}}
  outer.remove();
  /* paginación */
  let page=0,col=0,y=0,cur=items[0]&&items[0].info;const pages=[{start:0,last:-1,used:0}];
  let fb=0;const nueva=(why)=>{col++;if(col>=cur.n||why){col=0;page++;pages.push({start:null,last:-1,used:0,why})}y=0;fb=0};
  const marca=(i,yy)=>{const it=items[i];it.page=page;it.y=yy;const pg=pages[page];if(pg.start===null)pg.start=i};
  let prevSec=0;
  let vac=0;
  for(let i=0;i<items.length;i++){const it=items[i];cur=it.info;const cap=cur.ch;
    /* relleno: muchas líneas vacías y el contenido llega al pie de la página: el autor quería empezar página nueva */
    if(it.kind!=='x'&&!it.empty&&vac>=4&&y>0.85*cap&&(y>0||col>0))nueva('relleno');vac=it.empty?vac+1:0;
    if(it.sec!==prevSec){prevSec=it.sec;if(it.info.type!=='continuous'&&(y>0||col>0))nueva('sec')}
    if(it.kind==='p'&&(it.o.pbb||it.brFirst)&&(y>0||col>0))nueva('br');
    if(it.kind==='p'&&y>0&&i>0&&items[i-1].kind==='p'){const c=Math.min(items[i-1].o.after,it.o.before)/20*4/3;y=Math.max(0,y-c)}
    if(it.kind==='p'){
      if(it.brPage&&!it.brFirst){marca(i,y);y+=it.lh;nueva('br');y=it.txt?0:it.lh;continue}
            if(y+it.h<=cap+0.5||y===0){marca(i,y);if(it.anc)fb=Math.min(cap,Math.max(fb,y+it.anc));y+=it.h;if(it.h>cap)y=it.h%cap}
      else if(!it.img&&it.nl>=4){const k=Math.floor((cap-y-it.pad/2)/it.lh);if(k>=2&&it.nl-k>=2){marca(i,y);nueva();y=(it.nl-k)*it.lh+it.pad/2;it.split=true}else{nueva();marca(i,0);y=it.h}}
      else{nueva();marca(i,0);y=it.h}
      if(!it.empty&&it.page===page)pages[page].last=i;else if(!it.empty){pages[page].last=i}
      if(it.brPage&&!it.brFirst){}
    }else if(it.kind==='t'){
      /* una tabla no se pone al lado de una imagen flotante: va debajo */
      if(fb>y){if(fb>=cap)nueva();else y=fb}
      let first=true;for(const rh of it.rh){if(y+rh>cap+0.5&&y>0){nueva();if(first){marca(i,0);first=false}}if(first){marca(i,y);first=false}y+=rh}
      pages[page].last=i;
    }else marca(i,y);
    pages[page].used=y;
  }
  /* inicio fuerte: salto explícito, sección nueva, o la página anterior acaba con un hueco grande (relleno, imagen que no cabe) */
  const fuertes=new Set();
  for(let p=1;p<pages.length;p++){const pg=pages[p];if(pg.start===null)continue;
    let j=pg.start;while(j<items.length&&items[j].page===p&&items[j].empty)j++;if(j>=items.length||items[j].page!==p||items[j].split)continue;
    const prev=pages[p-1];let lastEnd=0;if(prev.last>=0){const it=items[prev.last];lastEnd=it.page===p-1?it.y+(it.kind==='p'?it.h:it.rh.reduce((a,b)=>a+b,0)):0}
    const libre=(items[j].info.ch-lastEnd)/items[j].info.ch;
    if(pg.why||libre>=0.25)fuertes.add(items[j].node);
  }
  for(let i=0,run=0,r0=-1;i<items.length;i++){const it=items[i];if(it.empty){if(!run)r0=i;run++;continue}
    if(run>=4&&it.page!==undefined&&it.page>items[r0].page)fuertes.add(it.node);run=0}
  return {items,pages,fuertes,n:pages.length};
}
/* 1.20: el adaptado empieza página donde la empezaba el original; si un tramo ya no cabe, se compacta solo ese tramo */
let PAGI=null;
function quitaSaltos(body){
  for(const p of [...body.childNodes].filter(n=>isW(n,'p'))){
    let tuvo=false;
    for(const br of [...p.getElementsByTagNameNS(WNS,'br')].filter(b=>attW(b,'type')==='page')){tuvo=true;const r=br.parentNode;r.removeChild(br);if(isW(r,'r')&&![...r.childNodes].some(c=>c.nodeType===1&&!isW(c,'rPr')))r.parentNode.removeChild(r)}
    const ppr=kidW(p,'pPr'),pbb=ppr&&kidW(ppr,'pageBreakBefore');if(pbb){ppr.removeChild(pbb);tuvo=true}
    if(tuvo&&esVacio(p)&&!(ppr&&kidW(ppr,'sectPr')))body.removeChild(p);
  }
}
function ponSalto(body,X){
  /* 1.23: si justo antes hay un salto de sección (página nueva), no se añade otro salto: saldría una página en blanco */
  {let pv=X.previousSibling;while(pv&&pv.nodeType!==1)pv=pv.previousSibling;const sp=pv&&isW(pv,'p')&&kidW(kidW(pv,'pPr'),'sectPr');if(sp){const ty=kidW(sp,'type');if(!ty||!/continuous/.test(attW(ty,'val')||''))return X}}
  if(isW(X,'p')){setChild(pPrOf(X),'pageBreakBefore',PPR,{});return X}
  const p=xNodes('<w:p><w:pPr><w:pageBreakBefore/><w:spacing w:before="0" w:after="0" w:line="20" w:lineRule="exact"/></w:pPr></w:p>')[0];body.insertBefore(p,X);return p;
}
const cercaFlot=(ns,i)=>ns.slice(Math.max(0,i-3),i).some(e=>e.getElementsByTagNameNS(WPD,'anchor').length);
function forRuns(ns,fn){
  for(let i=0;i<ns.length;){if(!esVacio(ns[i])){i++;continue}let j=i;while(j<ns.length&&esVacio(ns[j]))j++;fn(ns.slice(i,j),ns[i-1],cercaFlot(ns,i));i=j}
}
/* 1.22: si justo después del banco vienen imágenes flotantes (antes de cualquier texto), el banco va debajo de ellas:
   sigue antes de todo el texto del apartado, pero ya no descoloca las imágenes */
function apoyosBajoFlotantes(body,APOYOS){
  const orden=[...APOYOS].sort((a,b)=>a[0].compareDocumentPosition(b[0])&Node.DOCUMENT_POSITION_FOLLOWING?-1:1);
  for(const g of orden){const gg=g.filter(x=>x.parentNode===body);if(!gg.length)continue;let x=gg[gg.length-1].nextSibling,flot=false,dest=null;
    while(x){if(x.nodeType!==1){x=x.nextSibling;continue}if(isW(x,'sectPr'))break;const an=x.getElementsByTagNameNS(WPD,'anchor').length>0;
      if(isW(x,'p')&&(esVacio(x)||(an&&!pText(x).trim()))){if(an)flot=true;x=x.nextSibling;continue}dest=x;break}
    if(flot&&dest)for(const nd of gg)body.insertBefore(nd,dest)}
}
let BLANCAS=0;
/* 1.24 (dirección 23-12-2026): nunca una página entera en blanco.
   a) dos saltos de página seguidos (solo líneas vacías entre ellos): sobra uno
   b) páginas que solo tienen líneas vacías: esas líneas se quitan */
function sinBlancas(body,S){
  let n=0;const FOL=Node.DOCUMENT_POSITION_FOLLOWING;
  const contenido=k=>isW(k,'tbl')||(isW(k,'p')&&(!!pText(k).trim()||k.getElementsByTagNameNS(WNS,'drawing').length>0||k.getElementsByTagNameNS(WNS,'pict').length>0||k.getElementsByTagNameNS(WNS,'object').length>0));
  const brs=k=>[...k.getElementsByTagNameNS(WNS,'br')].filter(b=>attW(b,'type')==='page');
  const quitaBr=b=>{const r=b.parentNode;r.removeChild(b)};
  let pend=null;
  for(const k of [...body.childNodes]){
    if(k.nodeType!==1||isW(k,'sectPr'))continue;
    const pr=isW(k,'p')?kidW(k,'pPr'):null,pbb=pr&&kidW(pr,'pageBreakBefore');
    if(pbb){if(pend){pr.removeChild(pbb);n++}else pend={t:'pbb',k}}
    if(isW(k,'p')){const bs=brs(k);
      for(const b of bs){const antes=[...k.getElementsByTagNameNS(WNS,'t')].some(t=>t.textContent.trim()&&(t.compareDocumentPosition(b)&FOL));
        if(antes)pend=null;
        if(pend){quitaBr(b);n++}else pend={t:'br',k,b}}
      const ultimo=bs.length&&bs[bs.length-1].parentNode?bs[bs.length-1]:null;
      const despues=ultimo?[...k.getElementsByTagNameNS(WNS,'t')].some(t=>t.textContent.trim()&&(ultimo.compareDocumentPosition(t)&FOL)):false;
      if((!bs.length&&contenido(k))||despues||(bs.length&&!ultimo&&contenido(k)))pend=null;
    }else if(contenido(k))pend=null;
    const sp=pr&&kidW(pr,'sectPr');
    if(sp&&!/continuous/.test(attW(kidW(sp,'type'),'val')||'')){
      if(pend&&pend.k!==k){if(pend.t==='pbb'){const q=kidW(kidW(pend.k,'pPr'),'pageBreakBefore');if(q){q.parentNode.removeChild(q);n++}}else if(pend.b&&pend.b.parentNode){quitaBr(pend.b);n++}}
      pend={t:'sect',k}}
  }
  if(S){for(let v=0;v<3;v++){const E=estimaPaginas(body.ownerDocument,S);const por=new Map();
      for(const it of E.items){if(it.page===undefined)continue;if(!por.has(it.page))por.set(it.page,[]);por.get(it.page).push(it)}
      const fuera=[];for(const [pg,its] of por){if(pg===0)continue;if(its.every(i=>i.empty||i.kind==='x'))for(const i of its)if(i.empty&&isW(i.node,'p')&&esVacio(i.node))fuera.push(i.node)}
      if(!fuera.length)break;for(const x of fuera)if(x.parentNode){x.parentNode.removeChild(x);n++}}}
  return n;
}
/* 1.25: el título, las imágenes que le siguen y el banco van juntos con la primera línea de lo que sigue (Word y Docs no los separan) */
function encadena(body,APOYOS){
  const kn=el=>{for(const p of (isW(el,'p')?[el]:[...el.getElementsByTagNameNS(WNS,'p')]))setChild(pPrOf(p),'keepNext',PPR,{});
    for(const tr of el.getElementsByTagNameNS(WNS,'tr')){let tp=kidW(tr,'trPr');if(!tp){tp=tr.ownerDocument.createElementNS(WNS,'w:trPr');tr.insertBefore(tp,tr.firstChild)}if(!kidW(tp,'cantSplit'))tp.appendChild(tr.ownerDocument.createElementNS(WNS,'w:cantSplit'))}};
  for(const g of APOYOS){const gg=g.filter(x=>x.parentNode===body&&x.nodeType===1);if(!gg.length)continue;const T=g.tit&&g.tit.parentNode===body?g.tit:null;
    const fin=gg[gg.length-1];let ini=gg[0];if(T&&(isW(T,'p')||T.getElementsByTagNameNS(WNS,'tr').length<=1)){let y=T.nextSibling;while(y&&y.nodeType!==1)y=y.nextSibling;if(y===gg[0])ini=T}
    let x=ini;while(x){if(x.nodeType===1)kn(x);if(x===fin)break;x=x.nextSibling}}
}
function paginaComoOriginal(body,S,E0,MOD,APOYOS,titulos,eu){
  /* los títulos de apartado que en el original estaban arriba de la página también empiezan página */
  for(let i=0;i<E0.items.length;i++){const it=E0.items[i];if(!titulos.has(it.node)||!(it.page>0))continue;let j=i-1;while(j>=0&&E0.items[j].page===it.page&&(E0.items[j].empty||E0.items[j].kind==='x'))j--;if(j<0||E0.items[j].page<it.page){/* solo si la página anterior tenía sitio libre (si iba llena, el cálculo no es seguro) */let fondo=0;for(const x of E0.items)if(x.page===it.page-1&&!x.empty&&x.kind!=='x')fondo=Math.max(fondo,x.y+(x.kind==='t'?x.rh.reduce((a,c)=>a+c,0):x.h));let jj=j;while(jj>=0&&(E0.items[jj].empty||E0.items[jj].kind==='x'))jj--;const pv=jj>=0?E0.items[jj]:null,corto=pv&&((pv.kind==='t'&&pv.rh.length<=1)||(pv.kind==='p'&&pText(pv.node).trim().length<=60));if(fondo<0.92*it.info.ch||!corto)E0.fuertes.add(it.node)}}  /* si justo antes hay otro título corto, el cálculo no es seguro: no se fuerza */
  /* un título que queda solo al pie de la página (lo siguiente pasa a la otra) empieza página */
  for(let i=0;i<E0.items.length;i++){const it=E0.items[i];if(!titulos.has(it.node)||it.page===undefined||it.y<0.75*it.info.ch)continue;let j=i+1;while(j<E0.items.length&&(E0.items[j].empty||E0.items[j].kind==='x'||(E0.items[j].kind==='p'&&!pText(E0.items[j].node).trim())))j++;if(E0.items[j]&&E0.items[j].page>it.page)E0.fuertes.add(it.node)}
  const H=E0.items.map(i=>i.node).filter(n=>E0.fuertes.has(n)&&n.parentNode===body);
  const pag0=new Map(E0.items.filter(i=>!i.empty&&i.kind!=='x').map(i=>[i.node,i.page]));
  quitaSaltos(body);
  const marcas=[];
  for(const X of H){
    let e=X.previousSibling;const run=[];while(e&&(e.nodeType!==1||esVacio(e))){if(e.nodeType===1)run.push(e);e=e.previousSibling}
    const flot=[e,e&&e.previousSibling,e&&e.previousSibling&&e.previousSibling.previousSibling].some(x=>x&&x.nodeType===1&&x.getElementsByTagNameNS(WPD,'anchor').length);
    /* el relleno antes del salto ya no hace falta (salvo el espacio para responder) */
    if(!esPregunta(e))run.forEach(x=>body.removeChild(x));  /* también las que guardaban sitio a una imagen flotante: después viene un salto */
    marcas.push({X,m:ponSalto(body,X),p0:pag0.get(X)});
  }
  const ini=[{X:null,m:null,p0:0},...marcas];
  const tramos=ini.map((m,k)=>({...m,fin:ini[k+1]?ini[k+1].m:null,orig:(ini[k+1]?ini[k+1].p0:E0.n)-m.p0}));
  const est=()=>estimaPaginas(body.ownerDocument,S,0.93);  /* margen de seguridad: Word y Docs no maquetan igual que el navegador */
  let E=est();
  const pagDe=(E,n)=>{const it=E.items.find(i=>i.node===n);return it?it.page:null};
  const info={tramos:0,mas:0,quitadas:0,movidos:0},anexo=[];
  const dest=t=>{let d=t.fin||[...body.childNodes].reverse().find(c=>isW(c,'sectPr'))||null;if(!t.fin)return d;
    /* antes de las líneas vacías finales, salvo si guardan sitio a una imagen flotante (entonces, después) */
    let e=d;while(e&&e.previousSibling&&(e.previousSibling.nodeType!==1||esVacio(e.previousSibling)))e=e.previousSibling;const pv=e&&e.previousSibling;
    const fl=[pv,pv&&pv.previousSibling,pv&&pv.previousSibling&&pv.previousSibling.previousSibling].some(x=>x&&x.nodeType===1&&x.getElementsByTagNameNS(WPD,'anchor').length);
    return (fl||esPregunta(pv))?d:e};
  const nodos=t=>{const o=[];let x=t.m?t.m:body.firstChild;while(x&&x!==t.fin){if(x.nodeType===1&&!isW(x,'sectPr'))o.push(x);x=x.nextSibling}return o};
  const usado=(E,t)=>{const a=t.m?pagDe(E,t.m):0,b=t.fin?pagDe(E,t.fin):E.n;return (b===null||a===null)?0:b-a};
  /* ningún elemento del original puede subir a una página anterior a la suya */
  const sube=(E,t)=>{const base=t.m?pagDe(E,t.m)-t.p0:0;for(const it of E.items){const p0=pag0.get(it.node);if(p0===undefined||it.empty)continue;if(it.page-base<p0)return true}return false};
  const APO=new Set([...APOYOS.flat(),...marcas.map(x=>x.m)]);
  const quita=xs=>xs.filter(x=>!APO.has(x)&&x.parentNode).map(x=>{const r={x,par:x.parentNode,nx:x.nextSibling};x.parentNode.removeChild(x);return r});
  const deshaz=rs=>{for(const r of rs.reverse())r.par.insertBefore(r.x,r.nx&&r.nx.parentNode===r.par?r.nx:null)};
  /* mover grupos de apoyos y poder devolverlos a su sitio */
  const saca=gs=>gs.map(g=>{const gg=g.filter(x=>x.parentNode===body);const c=body.ownerDocument.createComment('apoyo');if(gg.length)body.insertBefore(c,gg[0]);gg.forEach(x=>body.removeChild(x));return{gg,c}});
  const devuelve=ms=>{for(const m of ms){for(const x of m.gg){if(x.parentNode)x.parentNode.removeChild(x);body.insertBefore(x,m.c)}if(m.c.parentNode)body.removeChild(m.c)}};
  const suelta=ms=>{for(const m of ms)if(m.c.parentNode)body.removeChild(m.c)};
  const fases=[
    ns=>{const o=[];forRuns(ns,(run,prev,flot)=>{if(flot||esPregunta(prev))return;o.push(...run.slice(1))});return quita(o)},
    ns=>{const o=[];forRuns(ns,(run,prev,flot)=>{if(flot||esPregunta(prev))return;o.push(...run)});return quita(o)},
    ns=>{const o=[];for(const p of ns){if(!isW(p,'p')||!MOD.has(p))continue;const sp=kidW(kidW(p,'pPr'),'spacing');if(sp&&+(attW(sp,'after')||0)>60){o.push({sp,v:attW(sp,'after')});sp.setAttributeNS(WNS,'w:after','60')}}return o.map(z=>({x:null,undo:()=>z.sp.setAttributeNS(WNS,'w:after',z.v)}))},
    ns=>{const o=[];forRuns(ns,(run,prev,flot)=>{if(flot||!esPregunta(prev)||run.length<3)return;o.push(...run.slice(2))});return quita(o)}
  ];
  info.tramos=tramos.length;
  /* 1.21 (dirección 23-12-2026): el banco de palabras, el ejemplo y las ideas clave van SIEMPRE al principio del apartado; no se mueven al final ni a un anexo */
  const MUEVE=false;
  for(const t of tramos){
    if(!(t.orig>0))continue;
    /* las imágenes flotantes se colocan respecto a su párrafo: si un apoyo las empuja, se descolocan. En ese caso el apoyo va al final del tramo */
    if(MUEVE){const ns=nodos(t);let mov=0;for(const g of APOYOS.filter(g=>g[0].parentNode===body&&ns.includes(g[0]))){const k=ns.indexOf(g[g.length-1]);if(ns.slice(k+1).some(x=>x.getElementsByTagNameNS(WPD,'anchor').length)){const m=saca([g]);const d=dest(t);for(const x of m[0].gg)body.insertBefore(x,d);suelta(m);mov++}}if(mov){info.movidos+=mov;E=est()}}
    /* líneas vacías que han quedado solas en una página al final del tramo: fuera */
    {const ns=nodos(t),its=E.items.filter(i=>ns.includes(i.node)),last=its.length?Math.max(...its.map(i=>i.page)):-1,enLast=its.filter(i=>i.page===last);
      if(enLast.length&&enLast.every(i=>i.empty)&&its.some(i=>!i.empty&&i.page<last)){const rs=quita(enLast.map(i=>i.node));if(rs.length){info.quitadas+=rs.length;E=est()}}}
    for(const f of fases){if(usado(E,t)<=t.orig)break;const rs=f(nodos(t));if(!rs.length)continue;E=est();
      if(sube(E,t)){rs.forEach(r=>r.undo&&r.undo());deshaz(rs.filter(r=>r.x));E=est()}else info.quitadas+=rs.filter(r=>r.x).length}
    /* si aún no cabe: los apoyos (banco, ejemplo, ideas) pasan al final del tramo, donde el original tenía sitio libre */
    if(MUEVE&&usado(E,t)>t.orig){const gs=APOYOS.filter(g=>g[0].parentNode===body&&nodos(t).includes(g[0]));const mov=[];
      const dest_=()=>{let d=t.fin||[...body.childNodes].reverse().find(c=>isW(c,'sectPr'))||null;if(t.fin)while(d&&d.previousSibling&&(d.previousSibling.nodeType!==1||esVacio(d.previousSibling))&&!esPregunta(d.previousSibling.previousSibling))d=d.previousSibling;return d};
      for(const g of gs){const m=saca([g]);const d=dest(t);for(const x of m[0].gg)body.insertBefore(x,d);mov.push(...m);E=est();if(usado(E,t)<=t.orig)break}
      if(usado(E,t)>t.orig){devuelve(mov);E=est()}else{suelta(mov);info.movidos+=mov.length}}
    /* último recurso: los apoyos de este tramo van a un anexo al final; así no se descuadran las páginas del original */
    if(MUEVE&&usado(E,t)>t.orig){const u0=usado(E,t),gs=APOYOS.filter(g=>g[0].parentNode===body&&nodos(t).includes(g[0]));if(gs.length){const ms=saca(gs);E=est();
      if(usado(E,t)<u0){suelta(ms);anexo.push(...gs.map((g,i)=>Object.assign(ms[i].gg,{titulo:g.titulo,ideas:g.ideas})))}else{devuelve(ms);E=est()}}}
    /* si aún sobra un poco: las imágenes del tramo (no flotantes) se reducen como mucho un 20 % */
    if(usado(E,t)>t.orig){const ims=[];for(const n of nodos(t))for(const il of n.getElementsByTagNameNS(WPD,'inline'))ims.push(il);
      if(ims.length){const ext=il=>[il.getElementsByTagNameNS(WPD,'extent')[0],...[...il.getElementsByTagNameNS('http://schemas.openxmlformats.org/drawingml/2006/main','ext')].filter(e=>e.hasAttribute('cx'))].filter(Boolean);
        const orig=ims.map(il=>ext(il).map(e=>[e,e.getAttribute('cx'),e.getAttribute('cy')]));let ok=false;
        for(const f of [0.9,0.8]){orig.forEach(l=>l.forEach(([e,cx,cy])=>{e.setAttribute('cx',String(Math.round(cx*f)));e.setAttribute('cy',String(Math.round(cy*f)))}));E=est();if(usado(E,t)<=t.orig){ok=true;info.imagenes=(info.imagenes||0)+ims.length;break}}
        if(!ok){orig.forEach(l=>l.forEach(([e,cx,cy])=>{e.setAttribute('cx',cx);e.setAttribute('cy',cy)}));E=est()}}}
    /* si solo sobran unas líneas, no se deja una página casi vacía: el apartado siguiente empieza a continuación */
    if(usado(E,t)===t.orig+1&&t.fin&&!titulos.has(t.fin.nextSibling===null?t.fin:(isW(t.fin,'p')&&!pText(t.fin).trim()?t.fin.nextSibling:t.fin))){  /* un apartado nuevo siempre empieza arriba, como en el original */const b=pagDe(E,t.fin);let fondo=0;for(const it of E.items){if(it.page===b-1&&!it.empty&&it.kind!=='x'&&nodos(t).includes(it.node))fondo=Math.max(fondo,it.y+(it.kind==='t'?it.rh.reduce((a,c)=>a+c,0):it.h))}
      const cap=E.items[0]?E.items[0].info.ch:1;const flotan=E.items.some(it=>it.page===b-1&&nodos(t).includes(it.node)&&it.node.getElementsByTagNameNS(WPD,'anchor').length);if(fondo<0.25*cap&&!flotan){const pr=kidW(t.fin,'pPr'),pbb=pr&&kidW(pr,'pageBreakBefore');if(pbb){pr.removeChild(pbb);E=est();info.unidos=(info.unidos||0)+1}}}
    const u=usado(E,t);if(u>t.orig)info.mas+=u-t.orig;
  }
  /* 1.25: una página que solo tendría título, imágenes y banco no va sola: lo que sigue continúa en la misma página */
  {const esBr=x=>isW(x,'p')&&kidW(kidW(x,'pPr'),'pageBreakBefore');let seg=[];
    for(const k of [...body.childNodes]){if(k.nodeType!==1||isW(k,'sectPr'))continue;
      if(esBr(k)&&seg.length){const tiny=!pText(k).trim()&&!k.getElementsByTagNameNS(WNS,'drawing').length;let obj=k;if(tiny){obj=k.nextSibling;while(obj&&obj.nodeType!==1)obj=obj.nextSibling}
        /* el final del tramo: desde el último título, solo título, imágenes, líneas vacías y apoyos */
        let solo=false,hayA=false;for(let q=seg.length-1;q>=0;q--){const x=seg[q];if(APO.has(x)){hayA=true;continue}if(titulos.has(x)){solo=hayA;break}if(esVacio(x)||(isW(x,'p')&&!pText(x).trim()))continue;break}
        if(solo&&obj&&!titulos.has(obj)){if(tiny)body.removeChild(k);else{const pr=kidW(k,'pPr');pr.removeChild(kidW(pr,'pageBreakBefore'))}info.unidos=(info.unidos||0)+1;if(!tiny)seg.push(k);continue}
        seg=[]}
      if(isW(k,'p')&&kidW(kidW(k,'pPr'),'sectPr')){seg=[];continue}
      seg.push(k)}
    E=est()}
  /* 1.22: un título con su banco no se queda al pie de la página separado de lo que sigue: empieza página */
  for(const g of APOYOS){const T=g.tit;if(!T||T.parentNode!==body)continue;const it=E.items.find(i=>i.node===T);if(!it||!(it.y>0))continue;
    let x=g[g.length-1].nextSibling;while(x&&(x.nodeType!==1||esVacio(x)))x=x.nextSibling;const nx=x&&E.items.find(i=>i.node===x);
    if(nx&&nx.page>it.page){ponSalto(body,T);E=est();info.titulos=(info.titulos||0)+1}}
  if(anexo.length){const sect=[...body.childNodes].reverse().find(c=>isW(c,'sectPr'))||null;
    for(const nd of xNodes(`<w:p><w:pPr><w:pageBreakBefore/><w:spacing w:before="0" w:after="120"/></w:pPr><w:r><w:rPr><w:b/><w:sz w:val="26"/><w:szCs w:val="26"/></w:rPr><w:t xml:space="preserve">${eu?'Hitz-bankuak eta laguntzak':'Bancos de palabras y apoyos'}</w:t></w:r></w:p>`))body.insertBefore(nd,sect);
    for(const g of anexo){if(g.titulo){const t=g.map(x=>x.getElementsByTagNameNS(WNS,'t')[0]).find(Boolean);if(t)t.textContent+=' · '+g.titulo}for(const x of g)body.insertBefore(x,sect)}
    info.anexo=anexo.length;E=est()}
  info.n=E.n;info.n0=E0.n;return info;
}
function limpiarVacios(body,titulos){
  /* las líneas vacías de relleno se quitan; las de responder (después de una pregunta) se conservan; el resto, 2 como máximo */
  let quit=0;const nuevos=new Set();const kids=[...body.childNodes].filter(n=>n.nodeType===1);
  for(let i=0;i<kids.length;){
    if(!esVacio(kids[i])){i++;continue}
    let j=i;while(j<kids.length&&esVacio(kids[j]))j++;
    const grupo=kids.slice(i,j),prev=kids[i-1],next=kids[j];
    let quitar=[],salto=false;
    const flot=kids.slice(Math.max(0,i-3),i).some(e=>e.getElementsByTagNameNS('http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing','anchor').length);
    if(flot)quitar=[];                                   /* hueco junto a una imagen flotante: se deja */
    else if(!next||isW(next,'sectPr')||esSalto(next))quitar=grupo;   /* relleno antes de un salto de página */
    else if(esPregunta(prev))quitar=[];                 /* espacio para responder */
    else if(grupo.length>=4&&(titulos.has(next)||grupo.length>=10)){quitar=grupo;salto=true}   /* relleno para empezar apartado o página nueva: se cambia por un salto */
    else if(titulos.has(next))quitar=grupo;
    else quitar=grupo.slice(2);
    if(salto&&next){const pb=body.ownerDocument.createElementNS(WNS,'w:p'),r=body.ownerDocument.createElementNS(WNS,'w:r'),br=body.ownerDocument.createElementNS(WNS,'w:br');br.setAttributeNS(WNS,'w:type','page');r.appendChild(br);pb.appendChild(r);body.insertBefore(pb,grupo[0]);nuevos.add(pb)}
    for(const e of quitar){e.parentNode.removeChild(e);quit++}
    i=j;
  }
  /* 1.17: un salto de página que no lleva a un título de apartado se quita: con el texto adaptado (más largo) dejaba páginas casi vacías */
  SALTOS=0;const kids2=[...body.childNodes].filter(n=>n.nodeType===1);
  for(let i=0;i<kids2.length;i++){const e=kids2[i];if(!isW(e,'p')||nuevos.has(e)||e.getElementsByTagNameNS(WNS,'sectPr').length)continue;
    const brs=[...e.getElementsByTagNameNS(WNS,'br')].filter(b=>(b.getAttributeNS(WNS,'type')||b.getAttribute('w:type'))==='page');if(!brs.length)continue;
    let j=i+1;while(j<kids2.length&&esVacio(kids2[j]))j++;const nx=kids2[j];if(!nx||titulos.has(nx)||i<3||/^\s*(emaitzak|erantzunak|soluzioak|soluciones|respuestas|solucionario)\b/i.test(pText(nx)))continue;  /* las soluciones siguen en página aparte */
    brs.forEach(b=>b.parentNode.removeChild(b));SALTOS++}
  return quit;
}
async function buildDocx(r,d){
  Object.assign(DOCX,await parseDocx(DOCX.buf));
  /* 1.20: antes de tocar nada, se calcula dónde empieza cada página del original */
  let S0=null,E0=null;BLANCAS=0;const MOD=new Set(),APOYOS=[];
  try{const sf=DOCX.zip.file('word/styles.xml');S0=estilos(sf?new DOMParser().parseFromString(await sf.async('string'),'application/xml'):null);E0=estimaPaginas(DOCX.xml,S0)}catch(e){console.warn('estimación',e);E0=null}
  const eu=d.tipo==='H1',L=eu?{b:'Hitz-bankua',t:'Hitza',x:'Esanahia',e:'Adibide ebatzia',s:'Emaitza'}:{b:'Banco de palabras',t:'Palabra',x:'Qué significa',e:'Ejemplo resuelto',s:'Solución'};
  const byId=Object.fromEntries(DOCX.paras.map(x=>[x.id,x]));
  let n=0;
  for(const [k,v] of Object.entries(r.parrafos||{})){const P=byId[k];if(P&&typeof v==='string'&&v.trim()&&v.trim()!==P.text.trim()){setPara(P,v.trim(),d.lf?(d.tipo==='H1'?2:true):false);MOD.add(P.p);n++}}
  const body=DOCX.xml.getElementsByTagNameNS(WNS,'body')[0];
  QUITADOS=0;
  if(d.quitar){const ini=new Set((r.apartados||[]).map(a=>a.inicio));for(const k of r.quitar||[]){const P=byId[k];if(!P||P.tbl||ini.has(k)||/^(Heading|Title|Titulo|Ttulo)/i.test(P.style)||P.p.getElementsByTagNameNS(WNS,'drawing').length||P.p.parentNode!==body||(k in (r.parrafos||{})))continue;body.removeChild(P.p);QUITADOS++}}
  for(const a of r.apartados||[]){
    const P=byId[a.inicio];if(!P)continue;
    let s='';
    if(a.banco&&a.banco.length)s+=xBanco(a,d,L);
    if(d.ejemplo!==false&&a.ejemplo&&(a.ejemplo.enunciado||(a.ejemplo.pasos||[]).length))s+=xEjemplo(a.ejemplo,L);
    if(!s)continue;
    let anchor=P.p;for(let x=P.p;x&&x.parentNode;x=x.parentNode)if(x.parentNode===body){anchor=x;break}
    const nx=trasTabla(anchor).nextSibling,g=xNodes(SEP+s);for(const nd of g)body.insertBefore(nd,nx);g.titulo=a.titulo;g.tit=anchor;APOYOS.push(g);
  }
  /* 1.14: ideas clave al principio (después del primer título) y subtítulos cortos para orientar la lectura */
  const top=P=>{for(let x=P.p;x&&x.parentNode;x=x.parentNode)if(x.parentNode===body)return x;return P.p};
  if((r.ideas_clave||[]).length){
    const P0=byId[(r.apartados||[])[0]&&r.apartados[0].inicio]||DOCX.paras[0];
    if(P0){const a0=top(P0),box=`<w:tbl><w:tblPr><w:tblW w:w="5000" w:type="pct"/>${BRD('0B6E4F')}<w:tblCellMar><w:top w:w="60" w:type="dxa"/><w:left w:w="120" w:type="dxa"/><w:bottom w:w="60" w:type="dxa"/><w:right w:w="120" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid><w:gridCol w:w="9600"/></w:tblGrid><w:tr><w:trPr><w:cantSplit/></w:trPr><w:tc><w:tcPr><w:tcW w:w="5000" w:type="pct"/><w:shd w:val="clear" w:color="auto" w:fill="EEF6F2"/></w:tcPr>${xP(eu?'Ideia nagusiak':'Ideas clave',true)}${r.ideas_clave.map(x=>xP('• '+x)).join('')}</w:tc></w:tr></w:tbl>`+SEP;
      const nx=trasTabla(a0).nextSibling,g=xNodes(SEP+box);for(const nd of g)body.insertBefore(nd,nx);g.ideas=true;APOYOS.push(g)}
  }
  const tits=new Set((r.apartados||[]).map(a=>a.inicio));
  for(const [k,v] of Object.entries(r.subtitulos||{})){
    const P=byId[k];if(!P||P.tbl||tits.has(k)||/^(Heading|Title|Titulo|Ttulo)/i.test(P.style))continue;
    for(const nd of xNodes(`<w:p><w:pPr><w:keepNext/><w:spacing w:before="240" w:after="120"/><w:jc w:val="left"/></w:pPr><w:r><w:rPr><w:b/><w:color w:val="0B6E4F"/><w:sz w:val="24"/><w:szCs w:val="24"/></w:rPr><w:t xml:space="preserve">${xe(v)}</w:t></w:r></w:p>`))body.insertBefore(nd,top(P));
  }
  const titulos=new Set();for(const a of r.apartados||[]){const P=byId[a.inicio];if(!P)continue;for(let x=P.p;x&&x.parentNode;x=x.parentNode)if(x.parentNode===body){titulos.add(x);break}}
  PAGI=null;SALTOS=0;
  apoyosBajoFlotantes(body,APOYOS);
  encadena(body,APOYOS);
  if(E0&&d.pagina!==false){try{PAGI=paginaComoOriginal(body,S0,E0,MOD,APOYOS,titulos,eu);VACIAS=PAGI.quitadas}catch(e){console.warn("paginación",e);PAGI=null}}
  if(!PAGI)VACIAS=limpiarVacios(body,titulos);
  FLOT=DOCX.xml.getElementsByTagNameNS('http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing','anchor').length;
  const sect=[...body.childNodes].reverse().find(c=>isW(c,'sectPr'));
  const glo=glosario(r);
  if(eu&&glo.length)for(const nd of xNodes(SEP+SEP+xBanco({banco:glo.map(g=>({termino:g.t,explicacion:g.x}))},d,{...L,b:'Glosarioa'})))body.insertBefore(nd,sect||null);
  try{BLANCAS=sinBlancas(body,S0)}catch(e){console.warn('blancas',e)}
  /* 1.14: la hoja del profesor ya no va en el Word; los avisos se ven en la pantalla */
  DOCX.zip.file('word/document.xml',new XMLSerializer().serializeToString(DOCX.xml));
  OUTDOCX=await DOCX.zip.generateAsync({type:'blob',mimeType:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
  return n;
}
function promptDocx(d){
  const base=CRIT.comun.split('\n').filter(l=>!/^(PÁGINAS|TABLAS|IMÁGENES|DIBUJOS|SUBTÍTULOS)/.test(l)).join('\n');
  return `Adaptas material didáctico de ESO del País Vasco. El profesor te da SU material y tú generas la versión adaptada al tipo indicado. El profesor revisa y decide.

${base}
${CRIT[d.tipo].replace('LENGUA',d.lengua||'la lengua materna del alumno')}${d.ejemplo?'':'\nEL PROFESOR NO QUIERE EJEMPLOS RESUELTOS: deja "ejemplo" en null en todos los apartados (esto anula el punto 2 de los apoyos obligatorios).'}

FORMATO WORD (MUY IMPORTANTE): el material es un documento Word. Te doy sus párrafos numerados (P1, P2…). La maquetación (tablas, columnas, colores, recuadros, imágenes, viñetas) se conserva sola: tú solo cambias el TEXTO de cada párrafo.
- [tabla] = el párrafo está dentro de una celda de tabla: que el texto adaptado no sea mucho más largo que el original. [lista] = Word ya pone la viñeta o el número: no los escribas tú. [título] = es un título.
- Cada texto adaptado sustituye SOLO a su párrafo. No pases contenido de un párrafo a otro y no inventes párrafos. Para separar ideas dentro del mismo párrafo usa frases cortas seguidas, sin saltos de línea.
- No cambies nombres propios, fórmulas, símbolos, números, unidades ni las soluciones.
- Si un párrafo no necesita cambios (títulos cortos, nombres, fórmulas, datos), NO lo incluyas en "parrafos".
- Términos técnicos en **negrita** (solo con dobles asteriscos).
- Los huecos de pictograma, si el tipo los pide, van dentro del texto del párrafo: [pictograma: descripción].

CONTEXTO: ${d.curso}. Asignatura: ${d.asig}. Objetivo de aprendizaje: ${d.obj||'no indicado: dedúcelo del material y escríbelo en "objetivo"'}.

DEVUELVE SOLO un objeto JSON válido, sin texto fuera, con esta forma:
{"titulo":"...","curso_material":"curso y asignatura que indica el propio material (p. ej. DBH3 · Fisika eta Kimika), o null","objetivo":"objetivo de aprendizaje (igual que el original)","parrafos":{"P3":"texto adaptado","P4":"..."},"apartados":[{"inicio":"P5","titulo":"título del apartado","banco":[{"termino":"...","explicacion":"...","traduccion":""}],"ejemplo":{"enunciado":"...","pasos":["sin número delante"],"solucion":"..."}}],"glosario":[{"termino":"...","explicacion":"..."}],"ideas_clave":["..."],"subtitulos":{"P5":"..."},"quitar":[],"quitado":[],"respuesta":"cómo puede responder el alumno","nota_cambios":"máximo 3 frases en castellano","revisar":["puntos concretos en castellano"]}
- "apartados": un elemento por cada apartado REAL del original (los que tienen título propio en el original, incluida la presentación inicial si la hay), en orden; "inicio" es el número del párrafo del TÍTULO de ese apartado. Una cita, un artículo, un párrafo o una actividad NO son apartados: no crees apartados nuevos para ellos. El banco de palabras y el ejemplo se insertarán justo después de ese título.
- "banco": de 3 a 6 palabras como máximo. Una palabra va en un solo banco: no la repitas en otro apartado.
- "glosario": SOLO en H1; hasta 6 palabras difíciles del texto que NO estén en ningún banco y que no se entiendan por el contexto, con explicación sencilla en euskera. Si no hay, déjalo vacío [].
- "ideas_clave": de 3 a 5 frases cortas (máximo 8 palabras cada una) con las ideas clave del material, en la lengua del material adaptado. Se ponen al principio, en un recuadro, para orientar la lectura.
- "subtitulos": si el original tiene tramos largos de texto sin títulos, propone subtítulos cortos (de 2 a 5 palabras, en la lengua del material) que digan de qué trata cada tramo: {"P5":"subtítulo"} = el subtítulo va justo antes del párrafo P5. Como mucho uno cada 3 párrafos; nunca delante de un párrafo que ya es un título, ni dentro de una cita. Si no hacen falta, {}.
- "ejemplo": SOLO si ese apartado del original tiene actividades o preguntas para el alumno (ariketa, jarduera, galdera, ejercicio…). Una lectura o un texto sin actividades no lleva ejemplo: deja "ejemplo" en null.
- "pasos": sin números ni letras delante (se numeran solos).
- "traduccion": vacío salvo en H3.
- "nota_cambios" y "revisar" en castellano. ${d.tipo==='H1'?'Incluye en "revisar": "Texto en euskera pendiente de revisión por una persona que domine el euskera".':''}${d.tipo==='H3'?'Incluye en "revisar" la revisión de traducciones y pictogramas.':''}${d.cut?' El material se ha recortado por su longitud: dilo en "revisar".':''}

${d.quitar?`INFORMACIÓN SECUNDARIA (el profesor lo ha pedido): puedes quitar detalles que NO estén ligados al objetivo de aprendizaje (anécdotas, datos de contexto que no se trabajan, repeticiones, ejemplos de más) y simplificar el resto. Nunca quites conceptos de la materia, datos necesarios para las actividades, actividades, preguntas ni títulos. Para quitar un párrafo entero, pon su número en "quitar" (y no lo pongas en "parrafos"); si quitas solo una parte de un párrafo, no la incluyas en el texto adaptado. Anota TODO lo que quites en "quitado", en castellano: [{"p":"P7","que":"resumen breve de lo quitado"}].

`:''}PÁRRAFOS DEL MATERIAL ORIGINAL
"""
${d.src.slice(0,MAXC)}
"""`;
}

const use=n=>window.claude&&window.claude.use?window.claude.use(n):Promise.resolve(null);
use('sample').then(s=>{sample=s;if(!s)$('noAI').classList.remove('hidden')}).catch(()=>$('noAI').classList.remove('hidden'));
let downloads=null;use('downloads').then(x=>{downloads=x;if(x){$('dl').classList.remove('hidden');$('dlpdf').classList.remove('hidden')}}).catch(()=>{});

let res=null,ctx=null,ctl=null;
const err=t=>{$('err').textContent=t;$('err').classList.toggle('hidden',!t)};
const busy=b=>{$('go').disabled=b;$('go').textContent=b?'Adaptando…':'Adaptar el material';$('stop').classList.toggle('hidden',!b)};

$('f').addEventListener('submit',async e=>{
  e.preventDefault();err('');
  const d={tipo:tipo(),lengua:lengua(),curso:$('curso').value,asig:$('asig').value==='Otra'?($('asigOtra').value.trim()||'sin especificar'):$('asig').value,obj:$('obj').value.trim(),src:$('src').value.trim(),ejemplo:$('ejem').checked,lf:$('lf').checked,quitar:$('quitar').checked,pagina:$('pagina').checked};
  d.cut=d.src.length>MAXC;d.docx=!!DOCX;
  if(!d.tipo)return err('Elige el tipo de adaptación (H1, H2 o H3).');
  if(d.tipo==='H3'&&(!$('lm').value||$('lm').value==='Castellano'))return err('Para H3 indica la lengua materna del alumno: se usa en el banco de palabras.');
  if(!d.src&&!image)return err('Falta el material: sube un archivo o pega el texto.');
  if(!$('ok').checked)return err('Marca la casilla que confirma que no hay datos personales del alumnado.');
  const pd=personal(d.src);
  if(pd.length&&!$('go').dataset.again){$('go').dataset.again='1';return err('Parece que el texto contiene '+pd.join(', ')+'. Bórralo antes de seguir. Si es un falso aviso, vuelve a pulsar.')}
  delete $('go').dataset.again;
  if(!sample)return err('Claude no está disponible en esta vista. Usa tu propia copia de la página, abierta en claude.ai con tu sesión iniciada.');
  busy(true);
  $('doc').innerHTML='<div class="prog"><div class="spin"></div><span>Adaptando el material…</span></div>';
  try{
    ctl=new AbortController();
    const o={modelTier:'default',signal:ctl.signal,onText:({text})=>{const s=$('doc').querySelector('.prog span');if(s)s.textContent='Escribiendo la adaptación… ('+text.length.toLocaleString('es')+' caracteres)'}};
    if(image)o.images=[image];
    const r=await sample.json(d.docx?promptDocx(d):prompt(d),o);
    if(d.docx&&(!r||!r.parrafos||typeof r.parrafos!=='object'))throw{message:'La respuesta no tiene el formato esperado. Prueba otra vez.'};
    if(!d.docx&&(!r||!Array.isArray(r.apartados)))throw{message:'La respuesta no tiene el formato esperado. Prueba otra vez.'};
    LARGAS=null;normaliza(r);
    if(!/(ariketa|arketa|jarduera|galdera|ejercicio|actividad|pregunta|erantzun|responde|contesta)/i.test(d.src)&&(r.apartados||[]).some(a=>a.ejemplo)){(r.apartados||[]).forEach(a=>a.ejemplo=null);(r.revisar=r.revisar||[]).push('El original no tiene actividades: no se ha añadido ejemplo resuelto.')}
    if(d.docx&&r.parrafos){
      /* segunda revisión: frases largas del texto + erratas y frases largas de bancos, ejemplos y glosario */
      const max=d.tipo==='H3'?6:8,mal=Object.entries(r.parrafos).filter(([k,v])=>typeof v==='string'&&largas(v,max).length);
      /* 1.14: párrafos difíciles que Claude no ha adaptado: se piden en la segunda revisión */
      const faltan=DOCX.paras.filter(P=>!(P.id in r.parrafos)&&!(d.quitar&&(r.quitar||[]).includes(P.id))&&largas(P.text,max).length&&!/^(Heading|Title|Titulo|Ttulo)/i.test(P.style)).map(P=>[P.id,P.text]);
      const antes=mal.reduce((a,[k,v])=>a+largas(v,max).length,0)+faltan.reduce((a,[k,v])=>a+largas(v,max).length,0);
      const bancos={},ejemplos={};(r.apartados||[]).forEach((a,i)=>{if(a.banco&&a.banco.length)bancos['A'+i]=a.banco.map(g=>({termino:g.termino,explicacion:g.explicacion}));if(d.ejemplo!==false&&a.ejemplo)ejemplos['A'+i]=a.ejemplo});
      const hay=antes>=3||faltan.length||Object.keys(bancos).length||Object.keys(ejemplos).length||(r.glosario||[]).length;
      if(hay){
        const s=$('doc').querySelector('.prog span');if(s)s.textContent='Segunda revisión: frases largas y erratas…';
        try{
          const r2=await sample.json(`Eres revisor de material adaptado ${d.tipo==='H1'?'en euskera batua (H1)':'en castellano ('+d.tipo+')'}. Revisa lo que te doy:
1) "parrafos": tienen frases de más de ${max} palabras. Reescribe cada párrafo para que NINGUNA frase tenga más de ${max} palabras: parte las frases largas, una idea por frase, ${d.tipo==='H1'?'':'orden directo y '}palabras de uso frecuente. El texto entre {{dobles llaves}} es una cita original: cópialo EXACTAMENTE igual, sin tocarlo.
2) "sin_adaptar": párrafos del original que todavía no se han adaptado. Adáptalos con las mismas reglas (frases cortas, palabras frecuentes, conectores, términos técnicos en **negrita**). ${d.tipo==='H1'?'Si es una cita o un texto de una fuente (texto histórico, artículo de una ley o declaración, discurso), devuelve: {{texto original exacto}} Errazago: versión fácil.':''} Devuélvelos también dentro de "parrafos".
3) "bancos", "ejemplos" y "glosario": corrige las erratas y la ortografía, y parte las frases de más de ${max} palabras. No cambies los términos ni el contenido, ni añadas o quites elementos.
No cambies el contenido, los datos, los nombres, las fechas ni la numeración. Si un párrafo trae texto en otra lengua junto al de la lengua del material (por ejemplo «… / Calcula …»), conserva esa otra parte tal cual y adapta solo la lengua del material. Mantén las marcas **negrita** y los huecos [pictograma: …]. ${d.tipo==='H1'?'Todo en euskera batua; no añadas castellano.':''}
DEVUELVE SOLO un JSON con la misma forma y las mismas claves: {"parrafos":{"P1":"texto"},"bancos":{"A0":[{"termino":"...","explicacion":"..."}]},"ejemplos":{"A0":{"enunciado":"...","pasos":["..."],"solucion":"..."}},"glosario":[{"termino":"...","explicacion":"..."}]}
${JSON.stringify({parrafos:Object.fromEntries(mal.length&&antes>=3?mal:[]),sin_adaptar:Object.fromEntries(faltan),bancos,ejemplos,glosario:r.glosario||[]})}`,{modelTier:'default',signal:ctl.signal});
          const orig=Object.fromEntries(faltan);
          if(r2&&r2.parrafos)for(const [k,v] of Object.entries(r2.parrafos))if(orig[k]&&typeof v==='string'&&v.trim()){
            /* la cita entre {{ }} tiene que ser el texto original exacto */
            r.parrafos[k]=v.trim().replace(/\{\{[\s\S]*?\}\}/,()=>'{{'+orig[k].trim()+'}}');
          }
          if(r2&&r2.parrafos)for(const [k,v] of Object.entries(r2.parrafos))if(!orig[k]&&r.parrafos[k]&&typeof v==='string'&&v.trim()){
            const c0=(r.parrafos[k].match(/\{\{[\s\S]*?\}\}/g)||[]).join('|'),c1=(v.match(/\{\{[\s\S]*?\}\}/g)||[]).join('|');
            if(c0===c1)r.parrafos[k]=v.trim();   /* si la cita original ha cambiado, se queda la primera versión */
          }
          const okLista=(x,y)=>Array.isArray(x)&&x.length===y.length&&x.every((g,i)=>g&&typeof g.explicacion==='string'&&kTerm(g)===kTerm(y[i]));
          if(r2&&r2.bancos)(r.apartados||[]).forEach((a,i)=>{const x=r2.bancos['A'+i];if(a.banco&&okLista(x,a.banco))a.banco.forEach((g,j)=>g.explicacion=x[j].explicacion)});
          if(r2&&r2.ejemplos)(r.apartados||[]).forEach((a,i)=>{const x=r2.ejemplos['A'+i];if(a.ejemplo&&x&&typeof x==='object'&&Array.isArray(x.pasos)&&x.pasos.length===(a.ejemplo.pasos||[]).length)a.ejemplo=x});
          if(r2&&okLista(r2.glosario,r.glosario||[]))r.glosario.forEach((g,j)=>g.explicacion=r2.glosario[j].explicacion);
        }catch(e){if(e&&e.code==='cancelled')throw e}
        if(antes>=3||faltan.length){const despues=Object.values(r.parrafos).reduce((a,v)=>a+(typeof v==='string'?largas(v,max).length:0),0)+faltan.filter(([k])=>!(k in r.parrafos)).reduce((a,[k,v])=>a+largas(v,max).length,0);LARGAS={antes,despues,max}}
      }
    }
    res=r;ctx=d;if(d.docx)await showDocx();else show();
  }catch(x){
    $('doc').innerHTML='';
    const c=x&&x.code;
    err(c==='cancelled'?'Adaptación detenida.':'No se ha podido adaptar: '+(c==='invalid_json'?'la respuesta llegó incompleta. Vuelve a intentarlo o prueba con un material más corto.':c==='rate_limited'?'has llegado al límite de uso de tu cuenta por ahora. Prueba más tarde.':c==='not_granted'?'no se ha dado permiso para usar Claude desde la página.':c==='session_expired'?'tu sesión ha caducado. Vuelve a iniciar sesión.':(x&&x.message)||'error desconocido.'));
  }finally{busy(false)}
});
$('stop').addEventListener('click',()=>ctl&&ctl.abort());

const kTerm=g=>String(g&&g.termino||'').replace(/\*\*/g,'').trim().toLowerCase();
/* bancos: 6 palabras como máximo y sin repetir una palabra en dos bancos; glosario: solo palabras que no están en ningún banco, 10 como máximo */
function normaliza(r){
  /* 1.18: tipos seguros aunque Claude devuelva campos vacíos o de otro tipo */
  const str=x=>typeof x==='string'?x:(typeof x==='number'?String(x):'');
  r.revisar=Array.isArray(r.revisar)?r.revisar.map(str).filter(Boolean):(typeof r.revisar==='string'&&r.revisar.trim()?[r.revisar]:[]);
  r.nota_cambios=str(r.nota_cambios);r.titulo=str(r.titulo);r.objetivo=str(r.objetivo);r.respuesta=str(r.respuesta);r.curso_material=str(r.curso_material)||null;
  if(!Array.isArray(r.apartados))r.apartados=[];r.apartados=r.apartados.filter(a=>a&&typeof a==='object');
  for(const a of r.apartados){a.inicio=str(a.inicio);a.titulo=str(a.titulo);const e=a.ejemplo;if(e&&typeof e==='object'){e.enunciado=str(e.enunciado);e.solucion=str(e.solucion);e.pasos=Array.isArray(e.pasos)?e.pasos.map(str).filter(Boolean):(typeof e.pasos==='string'&&e.pasos.trim()?[e.pasos]:[]);if(!e.enunciado&&!e.pasos.length)a.ejemplo=null}else a.ejemplo=null;
    if(Array.isArray(a.banco))a.banco=a.banco.filter(g=>g&&typeof g==='object').map(g=>({termino:str(g.termino),explicacion:str(g.explicacion),traduccion:str(g.traduccion)}))}
  if(r.parrafos&&typeof r.parrafos==='object')for(const k of Object.keys(r.parrafos)){const v=r.parrafos[k];if(typeof v==='number')r.parrafos[k]=String(v);else if(typeof v!=='string')delete r.parrafos[k]}
  const vistos=new Set();
  for(const a of r.apartados||[]){if(!Array.isArray(a.banco)){a.banco=[];continue}a.banco=a.banco.filter(g=>{const k=kTerm(g);if(!k||vistos.has(k))return false;vistos.add(k);return true}).slice(0,6)}
  const gl=[],gv=new Set();for(const g of Array.isArray(r.glosario)?r.glosario:[]){const k=kTerm(g);if(k&&!vistos.has(k)&&!gv.has(k)){gv.add(k);gl.push(g)}}
  r.glosario=gl.slice(0,6);
  /* las marcas {{ }} son internas: fuera del texto del alumno no se ven */
  const limpia=x=>typeof x==='string'?x.replace(/\s*(entre|con)\s+\{\{\s*\}\}/g,'').replace(/\{\{\s*\}\}/g,'«…»').replace(/\{\{([\s\S]*?)\}\}/g,'«$1»'):x;
  r.nota_cambios=limpia(r.nota_cambios);if(Array.isArray(r.revisar))r.revisar=r.revisar.map(limpia);
  const lg=g=>{if(g){g.termino=limpia(g.termino);g.explicacion=limpia(g.explicacion)}};
  for(const a of r.apartados||[]){(a.banco||[]).forEach(lg);if(a.ejemplo&&typeof a.ejemplo==='object'){a.ejemplo.enunciado=limpia(a.ejemplo.enunciado);a.ejemplo.solucion=limpia(a.ejemplo.solucion);if(Array.isArray(a.ejemplo.pasos))a.ejemplo.pasos=a.ejemplo.pasos.map(limpia)}}
  r.glosario.forEach(lg);
  r.quitar=(Array.isArray(r.quitar)?r.quitar:[]).filter(k=>typeof k==='string'&&/^P\d+$/.test(k));
  r.quitado=(Array.isArray(r.quitado)?r.quitado:[]).filter(x=>x&&typeof x.que==='string'&&x.que.trim());
  r.ideas_clave=(Array.isArray(r.ideas_clave)?r.ideas_clave:[]).filter(x=>typeof x==='string'&&x.trim()).map(x=>limpia(x).replace(/\{\{|\}\}/g,'').trim()).slice(0,5);
  r.subtitulos=(r.subtitulos&&typeof r.subtitulos==='object'&&!Array.isArray(r.subtitulos))?Object.fromEntries(Object.entries(r.subtitulos).filter(([k,v])=>/^P\d+$/.test(k)&&typeof v==='string'&&v.trim()&&v.trim().split(/\s+/).length<=8).map(([k,v])=>[k,v.replace(/\*\*/g,'').trim()])):{};
  return r;
}
function glosario(r){return (r.glosario||[]).map(g=>({t:String(g.termino??'').replace(/\*\*/g,'').trim(),x:g.explicacion})).filter(g=>g.t).sort((a,b)=>a.t.localeCompare(b.t,'eu'))}
const NOM={H1:'H1 · Euskera más fácil',H2:'H2 · Castellano más sencillo',H3:'H3 · Material más básico'};
function body(r,d){
  const eu=d.tipo==='H1',h3=d.tipo==='H3';
  const L=eu?{b:'Hitz-bankua',t:'Hitza',x:'Esanahia',e:'Adibide ebatzia',s:'Emaitza',r:'Nola erantzun dezakezu'}:{b:'Banco de palabras',t:'Palabra',x:'Qué significa',e:'Ejemplo resuelto',s:'Solución',r:'Cómo puedes responder'};
  let h=`<h2>${fmt(r.titulo)}</h2>`;
  if((r.ideas_clave||[]).length)h+=`<div class="banco" style="border-color:#0B6E4F;background:#EEF6F2"><b>${eu?'Ideia nagusiak':'Ideas clave'}</b><ul>${r.ideas_clave.map(x=>`<li>${fmt(x)}</li>`).join('')}</ul></div>`;
  for(const a of r.apartados){
    if(a.titulo)h+=`<h3 class="atal">${fmt(a.titulo)}</h3>`;
    if(a.banco&&a.banco.length)h+=`<div class="banco"><b>${L.b}</b><table><thead><tr><th>${L.t}</th>${h3?'<th>Imagen</th>':''}<th>${L.x}</th>${h3?`<th>${esc(d.lengua)}</th>`:''}</tr></thead><tbody>`+
      a.banco.map(g=>`<tr><td><b>${esc(String(g.termino??'').replace(/\*\*/g,''))}</b></td>${h3?'<td><span class="pic">[imagen]</span></td>':''}<td>${fmt(g.explicacion)}</td>${h3?`<td>${esc(g.traduccion||'[traducción · revisar]')}</td>`:''}</tr>`).join('')+`</tbody></table></div>`;
    const ej=d.ejemplo===false?null:a.ejemplo;
    if(ej&&(ej.enunciado||(ej.pasos&&ej.pasos.length)))h+=`<div class="ejemplo"><b>${L.e}</b>${ej.enunciado?`<p>${fmt(ej.enunciado)}</p>`:''}${ej.pasos&&ej.pasos.length?`<ol>${ej.pasos.map(x=>`<li>${fmt(pasoLimpio(x))}</li>`).join('')}</ol>`:''}${ej.solucion?`<p><b>${L.s}:</b> ${fmt(ej.solucion)}</p>`:''}</div>`;
    for(const b of a.bloques||[]){
      const it=(b.items||[]).map(fmt);
      if(b.tipo==='actividad')h+=`<div class="act"><p>${fmt(b.texto)}</p>${it.length?`<ul class="it">${it.map(i=>`<li>${i}</li>`).join('')}</ul>`:''}${'<div class="linea"></div>'.repeat(Math.min(+b.lineas||0,10))}</div>`;
      else if(b.tipo==='tabla'&&Array.isArray(b.filas)&&b.filas.length){const F={hasiera:'#1f7a3f',inicio:'#1f7a3f',garapena:'#1d5fa8',desarrollo:'#1d5fa8',amaiera:'#7a4a12',final:'#7a4a12',cierre:'#7a4a12'};h+=(b.texto?`<p>${fmt(b.texto)}</p>`:'')+`<table class="tab"><thead><tr>${(b.filas[0]||[]).map(c=>`<th>${fmt(c)}</th>`).join('')}</tr></thead><tbody>${b.filas.slice(1).map(r=>`<tr>${(Array.isArray(r)?r:[r]).map(c=>{const k=F[String(c).trim().toLowerCase()];return k?`<td><span class="fase" style="background:${k}">${fmt(c)}</span></td>`:`<td>${fmt(c)}</td>`}).join('')}</tr>`).join('')}</tbody></table>`}
      else if(b.tipo==='subtitulo')h+=`<h4 class="sub">${fmt(b.texto)}</h4>`;
      else if(b.tipo==='lista')h+=(b.texto?`<p>${fmt(b.texto)}</p>`:'')+`<ul>${it.map(i=>`<li>${i}</li>`).join('')}</ul>`;
      else h+=`<p>${fmt(b.texto)}</p>`;
      const sv=String(b.dibujo||'').trim();
      if(/^<svg[\s>]/i.test(sv)&&/<\/svg>\s*$/i.test(sv)){const x=/xmlns=/.test(sv)?sv:sv.replace(/^<svg/i,'<svg xmlns="http://www.w3.org/2000/svg"');h+=`<img class="dib" alt="" src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(x)}">`}
    }
  }
  if(r.respuesta)h+=`<h3>${L.r}</h3><p>${fmt(r.respuesta)}</p>`;
  const glo=glosario(r);if(eu&&glo.length)h+=`<h3 class="atal">Glosarioa</h3><table><thead><tr><th>Hitza</th><th>Esanahia</th></tr></thead><tbody>${glo.map(g=>`<tr><td><b>${esc(g.t)}</b></td><td>${fmt(g.x)}</td></tr>`).join('')}</tbody></table>`;
  return h.replace(/(?:<p>\s*(?:<img class="orig"[^>]*>\s*)+<\/p>\s*){2,}/g,m=>`<div class="imgs">${m.replace(/<\/?p>/g,'')}</div>`);
}
const CHECK=['¿El objetivo y el criterio de evaluación son los mismos que en el original?','¿Se conserva la estructura del Lan Metodoa?','¿Frases dentro del límite (8 palabras; H3: 6), vocabulario frecuente y banco de palabras en cada apartado?','¿Las explicaciones de las palabras clave son correctas? (H1: también el glosario final)','H1: ¿los pictogramas añadidos ayudan y se han insertado?','¿Los ejemplos resueltos son correctos y no resuelven la tarea del alumno?','¿La forma de respuesta permite demostrar lo que pide el criterio?','H3: ¿traducciones y pictogramas revisados?','H1: ¿texto revisado por una persona que domine el euskera?'];
function profe(r){
  return `<div class="profe"><h3>Para el profesor (solo en esta pantalla: no va en el archivo descargado)</h3>`+(ctx?`<p class="datos">${esc(ctx.curso)} · ${esc(ctx.asig)} · Adaptación ${esc(NOM[ctx.tipo])}</p>`+(ctx.tipo==='H1'?'<p class="aviso">Texto en euskera pendiente de revisión por una persona que domine el euskera.</p>':''):'')+(ctx&&ctx.cut?`<p class="aviso"><b>Atención:</b> el material era muy largo y solo se han adaptado los primeros ${MAXC.toLocaleString('es')} caracteres. Sube solo la parte que necesitas.</p>`:'')+
   (r.curso_material&&ctx?`<p><b>Curso y asignatura según el material:</b> ${esc(r.curso_material)}. En el formulario: ${esc(ctx.curso)} · ${esc(ctx.asig)}. Si no coinciden, corrige el formulario y vuelve a adaptar.</p>`:'')+(ctx&&ctx.docx&&FLOT?`<p><b>Imágenes flotantes:</b> el documento tiene ${FLOT} imágenes colocadas junto al texto. Si el texto ha crecido, alguna puede haberse movido o quedar cortada al pie de una página: revísalas en Word.</p>`:'')+
   (r.objetivo?`<p><b>Objetivo (no cambia):</b> ${fmt(r.objetivo)}</p>`:'')+
   `<p><b>Qué ha cambiado:</b> ${fmt(r.nota_cambios)}</p>`+(ctx&&ctx.docx&&LARGAS?`<p><b>Frases largas:</b> la revisión automática ha acortado las frases de más de ${LARGAS.max} palabras (de ${LARGAS.antes} a ${LARGAS.despues}).${LARGAS.despues?' Revisa las que quedan.':''}</p>`:'')+(ctx&&ctx.docx&&PAGI?`<p><b>Maquetación:</b> cada página del original empieza también página en el adaptado (${PAGI.n0} páginas en el original, ${PAGI.n} en el adaptado según el cálculo de la página; puede variar un poco en Word o Docs).${PAGI.quitadas?` Para que cada parte quepa en su página se han quitado ${PAGI.quitadas} líneas vacías de relleno; las líneas para responder se conservan.`:''}${PAGI.movidos?` ${PAGI.movidos} ${PAGI.movidos>1?'apoyos (banco de palabras, ejemplo o ideas clave) se han puesto':'apoyo (banco de palabras, ejemplo o ideas clave) se ha puesto'} al final de su apartado, donde el original tenía sitio, para no añadir páginas.`:''}${PAGI.anexo?` ${PAGI.anexo} ${PAGI.anexo>1?'apoyos no cabían':'apoyo no cabía'} sin descuadrar las páginas y ${PAGI.anexo>1?'van':'va'} al final, en «${ctx.tipo==='H1'?'Hitz-bankuak eta laguntzak':'Bancos de palabras y apoyos'}», con el nombre de su apartado.`:''}${PAGI.imagenes?` Para que todo quepa, ${PAGI.imagenes} ${PAGI.imagenes>1?'imágenes se han reducido':'imagen se ha reducido'} un poco (como mucho un 20 %).`:''}${PAGI.mas?` El texto adaptado y los apoyos ocupan ${PAGI.mas} página${PAGI.mas>1?'s':''} más que el original.`:''}</p>`:'')+(ctx&&ctx.docx&&(VACIAS||SALTOS)?`<p><b>Maquetación:</b> se han quitado ${VACIAS} líneas vacías de relleno${SALTOS?` y ${SALTOS} saltos de página dentro de los apartados (para no dejar páginas casi vacías; cada apartado sigue empezando en página nueva)`:''}. Se han conservado las líneas para responder. Comprueba que hay espacio suficiente para escribir.</p>`:'')+
   (ctx&&ctx.quitar?((r.quitado||[]).length?`<p><b>Información quitada</b> (comprueba que no hace falta para el objetivo; si hace falta, cópiala del original)${QUITADOS?` · ${QUITADOS} ${QUITADOS===1?'párrafo entero':'párrafos enteros'}`:''}:</p><ul>${r.quitado.map(x=>`<li>${x.p?esc(x.p)+': ':''}${fmt(x.que)}</li>`).join('')}</ul>`:'<p><b>Información quitada:</b> no se ha quitado nada.</p>'):'')+
   (r.revisar&&r.revisar.length?`<p><b>Revisa antes de usar:</b></p><ul>${r.revisar.map(x=>`<li>${fmt(x)}</li>`).join('')}</ul>`:'')+
   (()=>{const used=new Set((JSON.stringify(r).match(/\[IMG(\d+)\]/g)||[]).map(x=>x.slice(4,-1)));const miss=Object.keys(IMGS).filter(k=>!used.has(k));return miss.length?`<p><b>Imágenes del archivo que no se han colocado (${miss.length}):</b> pueden ser de otra versión del material o haberse omitido. Si alguna hace falta, cópiala del original.</p><p>${miss.map(k=>`<img src="${IMGS[k]}" alt="" style="height:70px;margin:2px;border:1px solid #ccc">`).join('')}</p>`:''})()+
   `<p><b>Lista de revisión:</b></p><ol>${CHECK.map(x=>`<li>${x}</li>`).join('')}</ol><p style="font-size:13px;color:#555">Borrador generado con IA. No diagnostica. El profesor revisa siempre el resultado.</p></div>`;
}
function modoBotones(word){
  if(!downloads)return;
  $('dldocx').classList.toggle('hidden',!word);$('dlpdf').classList.toggle('hidden',word);$('dl').classList.toggle('hidden',word);
  if(word){$('dldocx').disabled=true;$('dldocx').title='Se activa cuando termina la adaptación'}
}
async function showDocx(){
  const n=await buildDocx(res,ctx);
  if(!window.mammoth)await loadScript('https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.8.0/mammoth.browser.min.js');
  let html='';try{html=(await window.mammoth.convertToHtml({arrayBuffer:await OUTDOCX.arrayBuffer()})).value}catch(e){}
  $('doc').innerHTML=`<p class="msg" style="background:var(--soft)"><b>Material adaptado en Word (${n} párrafos cambiados).</b> Pulsa «Descargar Word (.docx)», ábrelo en Google Docs o Word, revísalo y, si lo quieres en PDF, Archivo → Descargar → PDF. Abajo tienes una vista previa sencilla: el Word conserva la maquetación del original.</p><div class="doc">${html}</div>${profe(res)}`;
  $('dldocx').classList.toggle('hidden',!downloads);$('dldocx').disabled=false;$('copy').disabled=false;
  $('dlpdf').classList.add('hidden');$('dl').classList.add('hidden');
}
function show(){if(downloads){$('dlpdf').classList.remove('hidden');$('dl').classList.remove('hidden')}$('dldocx').classList.add('hidden');$('doc').innerHTML=`<div class="doc">${body(res,ctx)}${profe(res)}</div>`;$('doc').querySelectorAll('img.dib').forEach(i=>i.addEventListener('error',()=>i.remove()));$('copy').disabled=false;$('dl').disabled=false;$('dlpdf').disabled=false}

const CSS='body{background:#fff;color:#111;font:16px/1.6 Arial,Helvetica,sans-serif;max-width:820px;margin:24px auto;padding:0 20px}h2{font-size:24px}h3{font-size:18px;margin-top:20px}.datos{color:#444}.aviso{border:1px solid #999;padding:6px 10px;font-size:14px}.act{border:1px solid #999;border-left:5px solid #111;padding:10px 14px;margin:12px 0;page-break-inside:avoid}.pic{border:1px dashed #666;padding:1px 6px;font-size:14px}.linea{border-bottom:1px solid #999;height:30px}h3.atal{border:1.5px solid #111;background:#f2f2f2;padding:6px 12px;text-align:center}.tab th{background:#f8c9a0}.fase{color:#fff;padding:1px 6px}img.orig{display:inline-block;vertical-align:top;max-width:100%;max-height:260px;object-fit:contain;margin:6px 8px 6px 0}h4.sub{margin:14px 0 4px;font-size:16px}.imgs{page-break-inside:avoid}img.dib{display:block;width:100%;max-width:520px;margin:8px 0;border:1px dashed #999}.banco,.ejemplo{border:1px solid #999;padding:10px 14px;margin:12px 0;page-break-inside:avoid}.ejemplo{border-left:5px solid #0b6e4f}ul.it{list-style:none;padding-left:4px}table{border-collapse:collapse;width:100%}th,td{border:1px solid #999;padding:6px 8px;text-align:left;vertical-align:top}th{background:#f2f2f2}.profe{page-break-before:always;border-top:2px solid #111;margin-top:30px;padding-top:10px}';
const full=()=>`<!DOCTYPE html><html lang="${ctx.tipo==='H1'?'eu':'es'}"><head><meta charset="utf-8"><title>${esc(res.titulo)} · ${ctx.tipo}</title><style>${CSS}</style></head><body>${body(res,ctx)}</body></html>`;
const fname=()=>(String(res.titulo||'material').toLowerCase().normalize('NFD').replace(/[^\w]+/g,'-').replace(/^-|-$/g,'').slice(0,40)||'material')+'-'+ctx.tipo+'.html';

$('copy').addEventListener('click',async()=>{
  let ok=false;
  try{if(window.ClipboardItem&&navigator.clipboard.write){await navigator.clipboard.write([new ClipboardItem({'text/html':new Blob([ctx&&ctx.docx?'<meta charset="utf-8">'+$('doc').innerHTML:full()],{type:'text/html'}),'text/plain':new Blob([$('doc').innerText],{type:'text/plain'})})]);ok=true}}catch(e){}
  if(!ok){try{await navigator.clipboard.writeText($('doc').innerText);ok=true}catch(e){}}
  $('copy').textContent=ok?'Copiado: pégalo en Word o Google Docs':'No se pudo copiar';setTimeout(()=>$('copy').textContent='Copiar con formato',3000);
});
$('dlpdf').addEventListener('click',async()=>{
  if(!downloads||!res)return;
  const btn=$('dlpdf');btn.disabled=true;btn.textContent='Preparando el PDF…';
  let box=null,hid=[];
  try{
    if(!window.html2pdf)await loadScript('https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js');
    box=document.createElement('div');
    box.style.cssText='position:static;width:760px;margin:0;background:#fff';
    const scoped=CSS.replace('max-width:820px;margin:24px auto;padding:0 20px','padding:0').replace(/(^|})([^{}]+){/g,(m,a,sel)=>a+sel.split(',').map(x=>x.trim()==='body'?'.pdfdoc':'.pdfdoc '+x.trim()).join(',')+'{');
    box.innerHTML=`<style>${scoped}.pdfdoc{background:#fff}.pdfdoc .profe{break-before:page}.pdfdoc img[data-portada]{display:none}</style><div class="pdfdoc">${body(res,ctx)}</div>`;
    document.body.appendChild(box);
    for(const im of [...box.querySelectorAll('img.dib')]){
      try{const png=await new Promise((ok,ko)=>{const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=1040;c.height=Math.round(1040*(i.naturalHeight||220)/(i.naturalWidth||400));const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(i,0,0,c.width,c.height);ok(c.toDataURL('image/png'))};i.onerror=ko;i.src=im.src});im.src=png}catch(e){im.remove()}
    }
    const sx=window.scrollX,sy=window.scrollY;hid=[...document.body.children].filter(x=>x!==box&&x.style.display!=='none');hid.forEach(x=>x.style.display='none');window.scrollTo(0,0);
    const mm=pt=>pt*25.4/72,hm=DECO&&DECO.head?mm(DECO.hh):0,fm=DECO&&DECO.foot?mm(DECO.fh):0;
    const pdf=await window.html2pdf().set({margin:[Math.max(12,hm+5),12,Math.max(14,fm+5),12],image:{type:'jpeg',quality:.92},html2canvas:{scale:2,backgroundColor:'#ffffff',scrollX:0,scrollY:0},jsPDF:{unit:'mm',format:'a4',orientation:'portrait'},pagebreak:{mode:['css','legacy'],avoid:['.act','.banco','.ejemplo','.imgs','img','tr','h3','h4','li','p']}}).from(box.firstElementChild.nextElementSibling).toPdf().get('pdf');
    hid.forEach(x=>x.style.display='');window.scrollTo(sx,sy);
    const W=pdf.internal.pageSize.getWidth(),PH=pdf.internal.pageSize.getHeight(),N=pdf.internal.getNumberOfPages();
    if(DECO)for(let i=1;i<=N;i++){pdf.setPage(i);if(DECO.head)pdf.addImage(DECO.head,'JPEG',0,0,W,hm);if(DECO.foot)pdf.addImage(DECO.foot,'JPEG',0,PH-fm,W,fm)}
    const pn=parseInt(res.portada,10);
    if(PDFDOC&&pn>=1&&pn<=PDFDOC.numPages){
      const pg=await PDFDOC.getPage(pn),vp=pg.getViewport({scale:2}),c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;
      const cx=c.getContext('2d');cx.fillStyle='#fff';cx.fillRect(0,0,c.width,c.height);await pg.render({canvasContext:cx,viewport:vp}).promise;
      pdf.insertPage(1);pdf.setPage(1);const r=Math.min(W/vp.width,PH/vp.height);pdf.addImage(c.toDataURL('image/jpeg',.9),'JPEG',(W-vp.width*r)/2,(PH-vp.height*r)/2,vp.width*r,vp.height*r);
    }
    const blob=pdf.output('blob');
    await downloads.save({filename:fname().replace(/\.html$/,'.pdf'),data:new Blob([blob],{type:'application/pdf'})});
  }catch(e){err('No se ha podido crear el PDF ('+(e&&(e.message||e.code)||'error')+'). Usa «Descargar HTML» y guárdalo como PDF desde el navegador.')}
  finally{if(box)box.remove();hid.forEach(x=>x.style.display='');btn.disabled=false;btn.textContent='Descargar PDF'}
});
$('dldocx').addEventListener('click',async()=>{
  if(!downloads||!OUTDOCX)return;
  try{await downloads.save({filename:DOCX.name.replace(/\.docx$/i,'')+'-'+ctx.tipo+'.docx',data:OUTDOCX})}catch(e){err('No se ha guardado el archivo.')}
});
$('dl').addEventListener('click',async()=>{
  if(!downloads)return;
  try{await downloads.save({filename:fname(),data:new Blob([full()],{type:'text/html'})})}catch(e){err('No se ha guardado el archivo.')}
});
propose();
}
