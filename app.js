const el=(t,a={},...c)=>{const e=document.createElement(t);for(const k in a){if(k==='class')e.className=a[k];else if(k.startsWith('on'))e.addEventListener(k.slice(2),a[k]);else e.setAttribute(k,a[k])}c.flat().forEach(x=>e.append(x&&x.nodeType?x:document.createTextNode(x??'')));return e};
/* Audios: IndexedDB por navegador; si falla, la página sigue funcionando */
let db=null;
function openDb(){return new Promise(res=>{try{const r=indexedDB.open('atlas-sonoro-colombia',1);r.onupgradeneeded=()=>r.result.createObjectStore('a');r.onsuccess=()=>{db=r.result;res(true)};r.onerror=()=>res(false)}catch(e){res(false)}})}
function dbGet(k){return new Promise(res=>{if(!db)return res(null);try{const q=db.transaction('a').objectStore('a').get(k);q.onsuccess=()=>res(q.result||null);q.onerror=()=>res(null)}catch(e){res(null)}})}
function dbPut(k,v){return new Promise(res=>{if(!db)return res(false);try{const t=db.transaction('a','readwrite');t.objectStore('a').put(v,k);t.oncomplete=()=>res(true);t.onerror=()=>res(false)}catch(e){res(false)}})}
function dbDel(k){return new Promise(res=>{if(!db)return res(false);try{const t=db.transaction('a','readwrite');t.objectStore('a').delete(k);t.oncomplete=()=>res(true);t.onerror=()=>res(false)}catch(e){res(false)}})}
function soundBox(id,def,credit){
  const state=el('span',{class:'state'},'Audio pendiente');
  const holder=el('div');
  const input=el('input',{type:'file',accept:'audio/*',id:'f-'+id});
  const label=el('label',{for:'f-'+id},input,el('span',{},'Cargar audio'));
  const del=el('button',{class:'del',type:'button',hidden:''},'Quitar');
  let url=null;
  function show(blob,name){
    if(url)URL.revokeObjectURL(url);
    url=URL.createObjectURL(blob);
    holder.replaceChildren(el('audio',{controls:'',src:url,preload:'none'}));
    state.textContent=name||'Audio cargado';del.hidden=false;
  }
  input.addEventListener('change',async()=>{
    const f=input.files[0];if(!f)return;
    show(f,f.name);
    const ok=await dbPut(id,{blob:f,name:f.name});
    if(!ok)state.textContent=f.name+' (no se guardó en este navegador)';
  });
  del.addEventListener('click',async()=>{
    await dbDel(id);if(url)URL.revokeObjectURL(url);url=null;
    holder.replaceChildren();state.textContent='Audio pendiente';del.hidden=true;input.value='';
  });
  if(def){holder.replaceChildren(el('audio',{controls:'',src:def,preload:'none'}));state.textContent='Audio incluido'+(credit?': '+credit:'')}
  dbGet(id).then(r=>{if(r&&r.blob)show(r.blob,r.name)});
  return el('div',{class:'sound'},el('div',{class:'row'},label,del,state),holder);
}
function card(it){
  const dl=el('dl');
  [['Dónde',it.who],['Para qué',it.use],['Materiales o formato',it.mat],['Dato',it.extra]].forEach(([a,b])=>{if(b){dl.append(el('dt',{},a),el('dd',{},b))}});
  return el('article',{class:'card'},el('div',{},el('h3',{},it.n),el('div',{class:'kind'},it.k)),dl,soundBox(it.id,it.audio,it.credit),el('div',{class:'src'},'Fuente: '+it.src));
}
function region(key){
  const r=REGIONS[key];
  const m=el('div',{},
    el('p',{class:'lead'},r.lead),el('p',{class:'meta'},r.meta),
    el('div',{class:'grid'},r.items.map(card)));
  const areas=el('div',{class:'panel'},el('h3',{},'Pueblos indígenas de esta región'),
    el('p',{class:'meta'},'Cartografía mínima de áreas culturales del artículo (Bermúdez 1987). Los instrumentos están en lengua propia de cada pueblo.'),
    r.areas.map(a=>el('div',{class:'area'},el('strong',{},a.t),el('span',{},a.d))));
  m.append(areas);return m;
}
function contexto(){
  const m=el('div',{},
    el('p',{class:'lead'},'Tres capas de historia y una mirada académica que cambia la pregunta: no solo cómo suena un instrumento, sino de qué mundo viene.'),
    el('p',{class:'meta'},'El artículo cuenta cerca de 150 aerófonos vigentes en Colombia; el 90 % pertenece a pueblos indígenas.'),
    el('h2',{},'Tres capas históricas'),
    el('div',{class:'grid'},GENERAL.layers.map(l=>el('article',{class:'card'},el('h3',{},l.t),el('p',{style:'margin:0'},l.d)))),
    el('h2',{},'Cómo se clasifican'),
    el('div',{class:'panel'},
      el('p',{},'Se usa de forma general la clasificación de Hornbostel y Sachs (1914), en la que los aerófonos suenan por insuflación o circulación de aire. El artículo subraya que la clasificación no basta si no se mira la cultura.'),
      GENERAL.types.map(t=>el('div',{class:'area'},el('strong',{},t[0]),el('span',{},t[1])))),
    el('h2',{},'Mirada académica'),
    el('div',{class:'panel'},el('ul',{class:'plain'},
      el('li',{},'Kartomi: las clasificaciones son construcciones culturales, no universales ni neutrales; las indígenas no son primitivas.'),
      el('li',{},'Grebe: analizar solo la música es reduccionista; propone partir de lo que dicen los propios músicos.'),
      el('li',{},'Blacking: el análisis formal no tiene sentido si no parte de la situación social que engendra la música.'),
      el('li',{},'Pérez de Arce: hace falta mirar más allá del objeto sonoro.'))),
    el('h2',{},'Fuera de estas tres regiones'),
    el('div',{class:'panel'},
      el('p',{},'En la Amazonía, los curripaco celebran la fiesta del Pudale con flautas largas llamadas yapurutus. La música es la estructura del ritual: sonoriza momentos de los mitos y acompaña danzas, y reproduce el ciclo invierno-verano-invierno.'),
      el('p',{},'Los Llanos Orientales, Inírida y Guainía (sikuani, cuiva, guayabero y otros) y la Amazonía completan la cartografía de siete áreas; quedan para una segunda versión.')),
    el('h2',{},'Para conversar'),
    el('div',{class:'panel'},el('p',{class:'meta'},'Propuestas de preguntas para el público, a partir de las tensiones del artículo.'),
      el('ul',{class:'plain'},
      el('li',{},'¿Qué se pierde y qué se gana cuando un instrumento ritual pasa a géneros comerciales?'),
      el('li',{},'¿Quién transmite hoy el saber de construir una flauta o una gaita?'),
      el('li',{},'¿Cómo conviven la preservación como patrimonio y el cambio de las tradiciones?'))));
  return m;
}
const TABS=[...Object.keys(REGIONS).map(k=>({k,t:REGIONS[k].name,f:()=>region(k)})),{k:'contexto',t:'Historia y academia',f:contexto}];
const tabsEl=document.getElementById('tabs'),main=document.getElementById('main');
function go(k,push){
  const t=TABS.find(x=>x.k===k)||TABS[0];
  [...tabsEl.children].forEach(b=>b.setAttribute('aria-selected',String(b.dataset.k===t.k)));
  main.replaceChildren(t.f());
  if(push){try{history.replaceState(null,'','#'+t.k)}catch(e){location.hash=t.k}}
}
TABS.forEach(t=>tabsEl.append(el('button',{type:'button',role:'tab','data-k':t.k,onclick:()=>go(t.k,true)},t.t)));
window.addEventListener('hashchange',()=>go(location.hash.slice(1)));
openDb().then(()=>go(location.hash.slice(1)||'caribe'));
