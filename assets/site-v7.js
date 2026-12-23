(()=>{
"use strict";
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const page=document.body.dataset.page;
const root=new URL("../",document.currentScript.src);
const legacy={horarios:"horarios/",servicios:"estudios/",pacientes:"pacientes/",resultados:"resultados/",nosotros:"nosotros/",contacto:"contacto/",preguntas:"pacientes/#preguntas",consultas:"contacto/#consultas",coberturas:"pacientes/#coberturas"};
// Keep bookmarks and shared links from the former one-page version functional.
function routeLegacy(){if(page!=="inicio")return false;const key=location.hash.slice(1);if(Object.prototype.hasOwnProperty.call(legacy,key)){location.replace(new URL(legacy[key],root).href);return true}return false}
if(routeLegacy())return;window.addEventListener("hashchange",routeLegacy);
const menu=$(".native-menu");
if(menu){const summary=$("summary",menu);$$("a",menu).forEach(a=>a.addEventListener("click",()=>{menu.open=false}));document.addEventListener("keydown",e=>{if(e.key==="Escape"&&menu.open){menu.open=false;summary.focus()}});document.addEventListener("click",e=>{if(menu.open&&!menu.contains(e.target))menu.open=false});const wide=matchMedia("(min-width:1041px)"),close=()=>{if(wide.matches)menu.open=false};if(wide.addEventListener)wide.addEventListener("change",close);else if(wide.addListener)wide.addListener(close)}
const days=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
function intervals(kind,d){if(d===0)return [];if(kind==="extraction")return d===6?[[480,590]]:[[450,590]];return d===6?[[480,720]]:[[450,750],[990,1140]]}
function formatTime(n){return String(Math.floor(n/60)).padStart(2,"0")+":"+String(n%60).padStart(2,"0")}
function computeStatus(kind,day,minute){const today=intervals(kind,day),now=today.find(([a,b])=>minute>=a&&minute<b);if(now)return {open:true,label:(kind==="extraction"?"Hasta ":"Abierto hasta ")+formatTime(now[1])};const next=today.find(([a])=>minute<a);if(next)return {open:false,label:(kind==="extraction"?"Comienza ":"Abre ")+formatTime(next[0])};for(let i=1;i<=7;i++){const d=(day+i)%7,n=intervals(kind,d);if(n.length)return {open:false,label:(kind==="extraction"?"Próxima: ":"Abre ")+(i===1?"mañana":"el "+days[d])+" "+formatTime(n[0][0])}}return {open:false,label:"Horario habitual"}}
function updateHours(){try{const parts=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Argentina/Buenos_Aires",weekday:"short",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));const d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(parts.weekday),m=Number(parts.hour)*60+Number(parts.minute);if(d<0||!Number.isFinite(m))return;for(const [kind,selector] of [["extraction","#extraction-status"],["attention","#attention-status"]]){const el=$(selector);if(!el)continue;const s=computeStatus(kind,d,m);el.dataset.open=String(s.open);el.textContent=s.label}}catch(_){}}
if($("#extraction-status")||$("#attention-status")){updateHours();setInterval(updateHours,30000);document.addEventListener("visibilitychange",()=>{if(!document.hidden)updateHours()})}
const directory=$("#study-directory");
if(directory){
 const input=$("#study-search"),groups=$$(".study-group",directory),count=$("#study-count"),empty=$("#empty-studies");
 const normalize=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
 function render(){const terms=normalize(input.value).split(/\s+/).filter(Boolean);let found=0;groups.forEach(group=>{let n=0;$$(".study-item",group).forEach(item=>{const visible=terms.every(term=>normalize(item.textContent+" "+item.dataset.keywords).includes(term));item.hidden=!visible;if(visible)n++});group.hidden=n===0;found+=n});count.textContent=found+" especialidades";empty.hidden=found!==0}
 $("#catalog-controls").hidden=false;input.addEventListener("input",render);render();
}
// Configure only when the official provider supplies its HTTPS URL.
const portalUrl="",portal=$("#portal-link");
if(portal&&portalUrl){try{const url=new URL(portalUrl);if(url.protocol==="https:"){portal.href=url.href;portal.target="_blank";portal.rel="noopener noreferrer";portal.hidden=false}}catch(_){}}
const offline=$("#offline-notice");if(offline){function online(){offline.hidden=navigator.onLine!==false}window.addEventListener("online",online);window.addEventListener("offline",online);online()}
if("serviceWorker" in navigator&&window.isSecureContext){const register=()=>navigator.serviceWorker.register(new URL("sw.js",root)).catch(()=>{});if(document.readyState==="complete")register();else window.addEventListener("load",register,{once:true})}
const install=$("#install-app");if(install){let prompt=null;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();prompt=e;install.hidden=false});install.addEventListener("click",async()=>{if(!prompt)return;try{await prompt.prompt();await prompt.userChoice}catch(_){}finally{prompt=null;install.hidden=true}});window.addEventListener("appinstalled",()=>{prompt=null;install.hidden=true})}
})();
