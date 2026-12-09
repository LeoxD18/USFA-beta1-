/* Campus Digital · lógica principal (navegación, buscador, actividades, horarios, trámites y servicios)
   Grupo 1 · USFA, sede Tupiza (2026) */

{
/* ---------- íconos ---------- */
const I={
 inicio:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/></svg>',
 actividades:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
 horarios:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
 tramites:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/></svg>',
 servicios:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21V8l8-5 8 5v13"/><path d="M9 21v-6h6v6"/></svg>',
 pagos:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/></svg>',
 libro:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/></svg>',
 corazon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
 pc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
 caja:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h3"/></svg>',
 gente:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="8" r="3"/><path d="M3 19c0-3 2.7-5 6-5s6 2 6 5"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14c2.8.2 5 2 5 5"/></svg>',
 wifi:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/></svg>',
 star:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
 down:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg>'
};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- datos de ejemplo (se reemplazan por los reales de la USFA, sede Tupiza) ---------- */
const VIEWS=[['inicio','Inicio'],['actividades','Actividades'],['horarios','Horarios'],['tramites','Trámites'],['servicios','Servicios'],['pagos','Pagos']];
const CATS={academico:'Académico',cultural:'Cultural',deportivo:'Deportivo',tramite:'Plazo de trámite'};
const EVENTS=[
 {id:'e1',d:'2026-12-09',t:'Inicio de exámenes finales',p:'Revisa tu horario de exámenes en Horarios.',c:'academico'},
 {id:'e2',d:'2026-12-11',t:'Feria de proyectos de Ingeniería',p:'Patio central · 10:00 a 13:00',c:'academico'},
 {id:'e3',d:'2026-12-12',t:'Último día para pagar la cuota del semestre',p:'Caja · sin recargo',c:'tramite'},
 {id:'e4',d:'2026-12-15',t:'Campeonato relámpago de fútsal',p:'Inscripciones en Bienestar Estudiantil',c:'deportivo'},
 {id:'e5',d:'2026-12-18',t:'Festival navideño universitario',p:'Auditorio · 18:00',c:'cultural'},
 {id:'e6',d:'2027-01-11',t:'Inicio de inscripciones para el próximo semestre',p:'Por la plataforma académica o en Registro',c:'tramite'},
 {id:'e7',d:'2027-01-20',t:'Curso de verano: Excel para universitarios',p:'Laboratorio 2 · cupos limitados',c:'academico'}
];
const SCHED={
 'Ingeniería de Sistemas':{
  '1.º':{Lun:[['Cálculo I','08:00–09:30','Aula 201'],['Introducción a la programación','10:00–11:30','Lab. 1']],Mar:[['Álgebra lineal','08:00–09:30','Aula 203']],Mié:[['Cálculo I','08:00–09:30','Aula 201'],['Habilidades digitales y proyectos','11:00–12:30','Aula 105']],Jue:[['Introducción a la programación','10:00–11:30','Lab. 1']],Vie:[['Álgebra lineal','08:00–09:30','Aula 203']]},
  '2.º':{Lun:[['Cálculo II','08:00–09:30','Aula 204']],Mar:[['Programación II','10:00–11:30','Lab. 2'],['Física I','14:00–15:30','Aula 110']],Mié:[['Cálculo II','08:00–09:30','Aula 204']],Jue:[['Programación II','10:00–11:30','Lab. 2']],Vie:[['Física I','14:00–15:30','Aula 110']]}
 },
 'Administración de Empresas':{
  '1.º':{Lun:[['Fundamentos de administración','09:00–10:30','Aula 301']],Mar:[['Matemática financiera','09:00–10:30','Aula 302']],Mié:[['Contabilidad I','11:00–12:30','Aula 305']],Jue:[['Fundamentos de administración','09:00–10:30','Aula 301']],Vie:[]},
  '2.º':{Lun:[['Microeconomía','09:00–10:30','Aula 306']],Mar:[],Mié:[['Contabilidad II','11:00–12:30','Aula 305']],Jue:[['Estadística','14:00–15:30','Aula 110']],Vie:[['Microeconomía','09:00–10:30','Aula 306']]}
 }
};
const TRAMITES=[
 {id:'t1',t:'Certificado de notas',s:'Para becas, trabajos o traspasos',req:['Fotocopia de carnet de identidad','Comprobante de pago del certificado','Estar al día con las cuotas'],pasos:['Paga el certificado en Caja.','Llena el formulario en Registro Académico.','Entrega los requisitos en ventanilla.','Recoge el certificado en el plazo indicado.'],dur:'3 días hábiles',lugar:'Registro Académico'},
 {id:'t2',t:'Inscripción de materias',s:'Cada inicio de semestre',req:['Matrícula pagada','Usuario de la plataforma académica','Haber aprobado los prerrequisitos'],pasos:['Paga la matrícula.','Entra a la plataforma académica.','Elige materias y paralelos.','Descarga tu boleta de inscripción.'],dur:'El mismo día',lugar:'En línea o Registro Académico'},
 {id:'t3',t:'Credencial universitaria',s:'Primera vez o reposición',req:['Fotocopia de carnet de identidad','Foto digital con fondo blanco','Comprobante de pago (si es reposición)'],pasos:['Envía tu foto o tómatela en Bienestar.','Paga en Caja si es reposición.','Recoge la credencial con tu carnet.'],dur:'5 días hábiles',lugar:'Bienestar Estudiantil'},
 {id:'t4',t:'Retiro de materia',s:'Dentro del plazo del calendario',req:['Formulario de retiro','Firma del jefe de carrera'],pasos:['Descarga o pide el formulario.','Consigue la firma del jefe de carrera.','Entrega el formulario en Registro Académico.'],dur:'2 días hábiles',lugar:'Registro Académico'}
];
const SERV=[
 {id:'s1',t:'Biblioteca',i:'libro',p:'Préstamo de libros, sala de estudio y computadoras.',h:[8,21],dias:'Lun a Sáb',lugar:'Planta baja'},
 {id:'s2',t:'Bienestar Estudiantil',i:'corazon',p:'Orientación, becas, salud y actividades.',h:[8,18],dias:'Lun a Vie',lugar:'1.er piso'},
 {id:'s3',t:'Registro Académico',i:'tramites',p:'Inscripciones, certificados, notas y kárdex.',h:[8,18],dias:'Lun a Vie',lugar:'Planta baja'},
 {id:'s4',t:'Caja',i:'caja',p:'Pagos de cuotas, matrículas y trámites.',h:[8,19],dias:'Lun a Sáb',lugar:'Planta baja'},
 {id:'s5',t:'Laboratorios de computación',i:'pc',p:'Uso libre fuera del horario de clases.',h:[7,22],dias:'Lun a Sáb',lugar:'2.º piso'},
 {id:'s6',t:'Soporte de plataforma y WiFi',i:'wifi',p:'Ayuda con tu usuario, correo y red WiFi.',h:[9,17],dias:'Lun a Vie',lugar:'Lab. 1'},
 {id:'s7',t:'Jefatura de carrera',i:'gente',p:'Consultas académicas y firmas.',h:[10,13],dias:'Lun a Vie',lugar:'Según carrera'}
];

/* ---------- guardados (solo en este navegador) ---------- */
let favs=[];try{favs=JSON.parse(localStorage.getItem('cd-favs')||'[]')}catch(e){}
let checks={};try{checks=JSON.parse(localStorage.getItem('cd-checks')||'{}')}catch(e){}
const store=()=>{try{localStorage.setItem('cd-favs',JSON.stringify(favs));localStorage.setItem('cd-checks',JSON.stringify(checks))}catch(e){}};
const isFav=id=>favs.includes(id);
const toggleFav=id=>{favs=isFav(id)?favs.filter(x=>x!==id):[...favs,id];store();renderAll()};

/* ---------- fechas ---------- */
const now=new Date();
const MES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
const dParts=s=>{const[y,m,d]=s.split('-').map(Number);return{d,m:MES[m-1]}};
const daysTo=s=>{const[y,m,d]=s.split('-').map(Number);const a=new Date(y,m-1,d);const b=new Date(now.getFullYear(),now.getMonth(),now.getDate());return Math.round((a-b)/864e5)};
const when=s=>{const n=daysTo(s);return n===0?'Hoy':n===1?'Mañana':n<0?'Ya pasó':`En ${n} días`};

/* ---------- navegación ---------- */
const navHTML=VIEWS.map(([k,l])=>`<button class="nav" data-go="${k}">${I[k]}<span>${l}</span></button>`).join('');
document.getElementById('sideNav').innerHTML=navHTML;document.getElementById('botNav').innerHTML=navHTML;
function show(k){if(!VIEWS.some(v=>v[0]===k))k='inicio';
 document.querySelectorAll('.view').forEach(v=>v.classList.toggle('on',v.id==='v-'+k));
 document.querySelectorAll('.nav').forEach(b=>{if(b.dataset.go===k)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 window.scrollTo(0,0)}
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g){e.preventDefault();location.hash=g.dataset.go;if(g.dataset.open)setTimeout(()=>openTr(g.dataset.open),50)}});
window.addEventListener('hashchange',()=>show(location.hash.slice(1)));

/* ---------- inicio ---------- */
const h=now.getHours();document.getElementById('hola').textContent=h<12?'Buenos días':h<19?'Buenas tardes':'Buenas noches';
document.getElementById('quick').innerHTML=[['tramites','Certificado de notas','Requisitos y pasos','t1'],['horarios','Mi horario','Clases de la semana'],['actividades','Exámenes','Fechas del calendario'],['servicios','Biblioteca','¿Está abierta ahora?']]
 .map(([k,t,s,o])=>`<button data-go="${k}"${o?` data-open="${o}"`:''}><span class="ic">${I[k]}</span><b>${t}</b><span>${s}</span></button>`).join('');
function evRow(e){const p=dParts(e.d);return `<div class="ev"><div class="date"><b>${p.d}</b><small>${p.m}</small></div><div><h4>${esc(e.t)}</h4><p><span class="cat-${e.c}">● ${CATS[e.c]}</span> · ${esc(e.p)} · <b>${when(e.d)}</b></p></div><button class="star" aria-pressed="${isFav(e.id)}" aria-label="Guardar ${esc(e.t)}" data-fav="${e.id}">${I.star}</button></div>`}
function renderHome(){
 const up=EVENTS.filter(e=>daysTo(e.d)>=0).slice(0,3);
 document.getElementById('nextAct').innerHTML=up.length?up.map(evRow).join(''):'<p class="empty">No hay actividades próximas.</p>';
 const all=[...EVENTS.map(e=>({id:e.id,t:e.t,s:when(e.d),go:'actividades'})),...TRAMITES.map(t=>({id:t.id,t:t.t,s:'Trámite',go:'tramites',o:t.id})),...SERV.map(s=>({id:s.id,t:s.t,s:'Servicio',go:'servicios'}))].filter(x=>isFav(x.id));
 document.getElementById('saved').innerHTML=all.length?all.map(x=>`<div class="ev" style="grid-template-columns:minmax(0,1fr) auto"><div><h4>${esc(x.t)}</h4><p>${esc(x.s)}</p></div><button class="btn" data-go="${x.go}"${x.o?` data-open="${x.o}"`:''}>Ver</button></div>`).join(''):'<p class="empty">Toca la estrella en una actividad, trámite o servicio para guardarlo aquí.</p>';
}
/* buscador */
const idx=[...EVENTS.map(e=>({t:e.t,s:'Actividad · '+when(e.d),k:'actividades',txt:e.t+' '+e.p})),...TRAMITES.map(t=>({t:t.t,s:'Trámite · '+t.lugar,k:'tramites',o:t.id,txt:t.t+' '+t.s+' '+t.req.join(' ')})),...SERV.map(s=>({t:s.t,s:'Servicio · '+s.lugar,k:'servicios',txt:s.t+' '+s.p})),...Object.keys(SCHED).map(c=>({t:'Horario de '+c,s:'Horarios',k:'horarios',txt:c+' horario clases materias'})),{t:'Pagos y solicitudes',s:'Demostración',k:'pagos',txt:'pagos pagar qr cuota certificado solicitud'}];
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const q=document.getElementById('q'),res=document.getElementById('res');
q.addEventListener('input',()=>{const v=norm(q.value.trim());if(!v){res.hidden=true;return}
 const words=v.split(/\s+/);const r=idx.filter(x=>words.every(w=>norm(x.txt).includes(w))).slice(0,6);
 res.hidden=false;res.innerHTML=r.length?r.map(x=>`<button data-go="${x.k}"${x.o?` data-open="${x.o}"`:''}><span><span class="t">${esc(x.t)}</span><br><span class="s">${esc(x.s)}</span></span></button>`).join(''):`<button disabled><span class="s">Sin resultados para "${esc(q.value)}". Prueba con otra palabra.</span></button>`});

/* ---------- actividades ---------- */
let cat='todas';
function renderAct(){
 document.getElementById('fil').innerHTML=[['todas','Todas'],...Object.entries(CATS),['guardadas','★ Guardadas']].map(([k,l])=>`<button data-cat="${k}" aria-pressed="${cat===k}">${l}</button>`).join('');
 const list=EVENTS.filter(e=>cat==='todas'||e.c===cat||(cat==='guardadas'&&isFav(e.id)));
 document.getElementById('evList').innerHTML=list.length?list.map(evRow).join(''):'<p class="empty">Nada por aquí todavía.</p>';
}
document.getElementById('fil').addEventListener('click',e=>{const b=e.target.closest('[data-cat]');if(b){cat=b.dataset.cat;renderAct()}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-fav]');if(b)toggleFav(b.dataset.fav)});

/* ---------- horarios ---------- */
const car=document.getElementById('car'),sem=document.getElementById('sem');
car.innerHTML=Object.keys(SCHED).map(c=>`<option>${esc(c)}</option>`).join('');
const fillSem=()=>{sem.innerHTML=Object.keys(SCHED[car.value]).map(s=>`<option>${s} semestre</option>`).join('')};
function renderWeek(){const s=SCHED[car.value][sem.value.split(' ')[0]];const dnames=['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];const td=dnames[now.getDay()];
 document.getElementById('week').innerHTML=['Lun','Mar','Mié','Jue','Vie'].map(d=>`<div class="day"><h4>${d}${d===td?' · hoy':''}</h4>${(s[d]||[]).length?s[d].map(c=>`<div class="cls${d===td?' today':''}"><b>${esc(c[0])}</b><span>${c[1]}</span><br><span>${esc(c[2])}</span></div>`).join(''):'<p class="empty">Sin clases</p>'}</div>`).join('')}
car.addEventListener('change',()=>{fillSem();renderWeek()});sem.addEventListener('change',renderWeek);fillSem();

/* ---------- trámites ---------- */
function renderTr(){const open=[...document.querySelectorAll('.tr.open')].map(x=>x.dataset.id);
 document.getElementById('trList').innerHTML=TRAMITES.map(t=>{const c=checks[t.id]||[];const pct=Math.round(c.length/t.req.length*100);
 return `<div class="tr${open.includes(t.id)?' open':''}" data-id="${t.id}"><button aria-expanded="${open.includes(t.id)}" data-tr="${t.id}"><span><b>${esc(t.t)}</b><small>${esc(t.s)} · ${pct}% de requisitos listos</small></span><span class="arr">${I.down}</span></button>
 <div class="body"><div><h5>Requisitos</h5><div class="req">${t.req.map((r,i)=>`<label><input type="checkbox" data-chk="${t.id}" data-i="${i}" ${c.includes(i)?'checked':''}>${esc(r)}</label>`).join('')}</div><div class="prog"><i style="width:${pct}%"></i></div>
 <div class="meta"><span class="chip">⏱ ${esc(t.dur)}</span><span class="chip">📍 ${esc(t.lugar)}</span><button class="star" aria-pressed="${isFav(t.id)}" aria-label="Guardar trámite" data-fav="${t.id}">${I.star}</button></div></div>
 <div><h5>Pasos</h5><ol>${t.pasos.map(p=>`<li>${esc(p)}</li>`).join('')}</ol></div></div></div>`}).join('')}
function openTr(id){const el=document.querySelector(`.tr[data-id="${id}"]`);if(el&&!el.classList.contains('open')){el.classList.add('open');el.querySelector('button').setAttribute('aria-expanded','true')}el&&el.scrollIntoView({behavior:'smooth',block:'center'})}
document.getElementById('trList').addEventListener('click',e=>{const b=e.target.closest('[data-tr]');if(b){const el=b.parentElement;el.classList.toggle('open');b.setAttribute('aria-expanded',el.classList.contains('open'))}});
document.getElementById('trList').addEventListener('change',e=>{const x=e.target.closest('[data-chk]');if(!x)return;const id=x.dataset.chk,i=+x.dataset.i;let c=checks[id]||[];c=x.checked?[...c,i]:c.filter(v=>v!==i);checks[id]=c;store();renderTr()});

/* ---------- servicios ---------- */
function renderSv(){const hr=now.getHours()+now.getMinutes()/60,dw=now.getDay();
 document.getElementById('svList').innerHTML=SERV.map(s=>{const dayOk=s.dias.includes('Sáb')?dw>=1&&dw<=6:dw>=1&&dw<=5;const open=dayOk&&hr>=s.h[0]&&hr<s.h[1];
 return `<div class="card sv"><div style="display:flex;justify-content:space-between;align-items:center"><span class="ic">${I[s.i]}</span><button class="star" aria-pressed="${isFav(s.id)}" aria-label="Guardar ${esc(s.t)}" data-fav="${s.id}">${I.star}</button></div><h3>${esc(s.t)}</h3><p>${esc(s.p)}</p><span class="status ${open?'op':'cl'}">● ${open?'Abierto ahora':'Cerrado ahora'}</span><p>${esc(s.dias)} · ${s.h[0]}:00 a ${s.h[1]}:00 · ${esc(s.lugar)}</p></div>`}).join('')}

function renderAll(){renderHome();renderAct();renderTr();renderSv()}
renderAll();renderWeek();show(location.hash.slice(1)||'inicio');
}
