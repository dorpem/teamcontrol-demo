const personalData=[
{rut:'10.123.456-7',nombre:'Carlos Ruiz',cargo:'Supervisor',estado:'Activo',brigada:'Brigada A'},
{rut:'12.345.678-9',nombre:'María López',cargo:'Técnico',estado:'Activo',brigada:'Brigada B'},
{rut:'9.876.543-2',nombre:'José Pérez',cargo:'Operario',estado:'Inactivo',brigada:'Brigada A'}
];
const equiposData=[
{codigo:'EQ-001',serial:'S-1001',desc:'Cinta aisladora',tipo:'Herramienta',estado:'Disponible',venc:'2026-02-10',prox:'2026-02-01',asignado:''},
{codigo:'EQ-002',serial:'S-1002',desc:'Extintor 5kg',tipo:'Seguridad',estado:'Asignado',venc:'2025-09-05',prox:'2025-08-20',asignado:'Carlos Ruiz'},
{codigo:'EQ-003',serial:'S-1003',desc:'Arnés seguridad',tipo:'EPP',estado:'Disponible',venc:'2025-08-22',prox:'2025-08-10',asignado:''}
];
function $(s){return document.querySelector(s)}
function $all(s){return Array.from(document.querySelectorAll(s))}
function renderIndicators(){
$('#total-equipos').innerText=equiposData.length;
$('#equipos-vencer').innerText=equiposData.filter(e=>{let d=new Date(e.venc);let today=new Date();let diff=(d-today)/(1000*60*60*24);return diff<=60}).length;
$('#personal-activo').innerText=personalData.filter(p=>p.estado==='Activo').length;
$('#brigadas-act').innerText=new Set(personalData.filter(p=>p.estado==='Activo').map(p=>p.brigada)).size;
$('#movements').innerHTML=['Carlos Ruiz asignó EQ-002 a sí mismo.','Se creó equipo EQ-003 (Arnés seguridad).','María López editó su perfil.'].map(m=>`<li>${m}</li>`).join('');
}
function renderPersonal(f=''){
let tb=$('#table-personal tbody');tb.innerHTML='';
personalData.filter(p=>`${p.rut} ${p.nombre}`.toLowerCase().includes(f.toLowerCase())).forEach(p=>{
let tr=document.createElement('tr');
tr.innerHTML=`<td>${p.rut}</td><td>${p.nombre}</td><td>${p.cargo}</td><td>${p.estado}</td><td>${p.brigada}</td><td><button>Editar</button></td>`;
tb.appendChild(tr);
});
}
function renderEquipos(f=''){
let tb=$('#table-equipos tbody');tb.innerHTML='';
equiposData.filter(e=>`${e.codigo} ${e.serial} ${e.desc}`.toLowerCase().includes(f.toLowerCase())).forEach(e=>{
let tr=document.createElement('tr');
tr.innerHTML=`<td>${e.codigo}</td><td>${e.serial}</td><td>${e.desc}</td><td>${e.tipo}</td><td>${e.estado}</td><td>${e.venc}</td><td>${e.prox}</td><td>${e.asignado}</td><td><button>Asignar</button></td>`;
tb.appendChild(tr);
});
}
$all('.navbtn').forEach(b=>b.addEventListener('click',()=>{$all('.navbtn').forEach(n=>n.classList.remove('active'));b.classList.add('active');$all('.panel').forEach(p=>p.classList.add('hidden'));$('#'+b.id.replace('nav-','')).classList.remove('hidden')}));
$('#search-personal').addEventListener('input',e=>renderPersonal(e.target.value));
$('#search-equipos').addEventListener('input',e=>renderEquipos(e.target.value));
renderIndicators();renderPersonal();renderEquipos();
