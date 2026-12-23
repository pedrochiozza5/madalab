(()=>{"use strict";
const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>Array.from(root.querySelectorAll(s));
const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
const menu=$(".native-menu"), summary=$("summary",menu);
$$("a",menu).forEach(a=>a.addEventListener("click",()=>{menu.open=false;const target=document.getElementById(a.hash.slice(1));if(target){target.setAttribute("tabindex","-1");target.focus({preventScroll:true})}}));
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&menu.open){menu.open=false;summary.focus()}});
document.addEventListener("click",e=>{if(menu.open&&!menu.contains(e.target))menu.open=false});
const menuMedia=matchMedia("(min-width:1051px)");const closeMenu=()=>{if(menuMedia.matches)menu.open=false};if(menuMedia.addEventListener)menuMedia.addEventListener("change",closeMenu);
const days=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
function intervals(kind,d){if(d===0)return [];if(kind==="extraction")return d===6?[[480,590]]:[[450,590]];return d===6?[[480,720]]:[[450,750],[990,1140]]}
function formatTime(n){return String(Math.floor(n/60)).padStart(2,"0")+":"+String(n%60).padStart(2,"0")}
function computeStatus(kind,day,minute){const today=intervals(kind,day),now=today.find(([a,b])=>minute>=a&&minute<b);
 if(now)return {open:true,label:(kind==="extraction"?"Hasta ":"Abierto hasta ")+formatTime(now[1])};
 const next=today.find(([a])=>minute<a);
 if(next)return {open:false,label:(kind==="extraction"?"Comienza ":"Abre ")+formatTime(next[0])};
 for(let i=1;i<=7;i++){const d=(day+i)%7,n=intervals(kind,d);if(n.length)return {open:false,label:(kind==="extraction"?"Próxima: ":"Abre ")+(i===1?"mañana":"el "+days[d])+" "+formatTime(n[0][0])}}
 return {open:false,label:"Horario habitual"};
}
function updateHours(){try{const parts=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Argentina/Buenos_Aires",weekday:"short",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));const d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(parts.weekday),m=Number(parts.hour)*60+Number(parts.minute);if(d<0||!Number.isFinite(m))return;
 for(const [kind,selector] of [["extraction","#extraction-status"],["attention","#attention-status"]]){const s=computeStatus(kind,d,m),el=$(selector);el.dataset.open=String(s.open);el.textContent=s.label;}
 }catch(_){/* Static hours remain visible if timezone information is unavailable. */}}
updateHours();setInterval(updateHours,30000);document.addEventListener("visibilitychange",()=>{if(!document.hidden)updateHours()});
const studyGrid=$("#study-grid"),items=$$(".study-item",studyGrid),input=$("#study-search"),controls=$("#catalog-controls"),filters=$$(".filter"),show=$("#show-studies"),count=$("#study-count"),empty=$("#empty-studies");let category="all",expanded=false;
const normalize=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
function renderStudies(){const query=normalize(input.value),criteria=query.split(/\s+/).filter(Boolean);
 const matched=items.filter(item=>(category==="all"||item.dataset.group===category)&&criteria.every(term=>normalize(item.textContent+" "+item.dataset.keywords).includes(term)));
 const compact=!query&&category==="all",visible=compact&&!expanded?matched.slice(0,6):matched;
 items.forEach(item=>item.hidden=!visible.includes(item));empty.hidden=matched.length!==0;
 count.textContent=matched.length===0?"Sin resultados":visible.length===matched.length?(matched.length+" "+(matched.length===1?"área":"áreas")+" de consulta"):"Mostrando "+visible.length+" de "+matched.length+" áreas";
 show.hidden=!compact||matched.length<=6;show.textContent=expanded?"Ver menos especialidades":"Ver todas las especialidades ("+items.length+") →";show.setAttribute("aria-expanded",String(expanded));show.setAttribute("aria-controls","study-grid");
}
controls.hidden=false;filters.forEach(btn=>btn.addEventListener("click",()=>{category=btn.dataset.filter;expanded=false;filters.forEach(b=>{let on=b===btn;b.classList.toggle("active",on);b.setAttribute("aria-pressed",String(on))});renderStudies()}));input.addEventListener("input",()=>{expanded=false;renderStudies()});show.addEventListener("click",()=>{expanded=!expanded;renderStudies();if(!expanded)controls.scrollIntoView({block:"nearest",behavior:reduced.matches?"auto":"smooth"})});renderStudies();
const boxes=$$("#visit-checklist input[type=checkbox]"),checkCount=$("#check-count"),checkProgress=$("#check-progress"),message=$("#check-message"),reset=$("#reset-checklist"),print=$("#print-checklist");const total=boxes.length;
function updateChecks(){const done=boxes.filter(b=>b.checked).length;checkCount.textContent=done+" de "+total;checkProgress.style.transform="scaleX("+(done/total)+")";message.textContent=done===total?"¡Checklist completo! Confirmá igualmente las indicaciones específicas de tu estudio.":done===0?"Podés marcar los pasos a medida que los completes.":"Te quedan "+(total-done)+" "+(total-done===1?"paso por revisar.":"pasos por revisar.");reset.disabled=done===0}
boxes.forEach(b=>b.addEventListener("change",updateChecks));reset.hidden=false;reset.addEventListener("click",()=>{boxes.forEach(b=>b.checked=false);updateChecks();boxes[0].focus()});print.hidden=false;print.addEventListener("click",()=>window.print());updateChecks();
const messages={"preparacion":"Hola, quisiera consultar las indicaciones de preparación para un estudio de laboratorio.","horario":"Hola, quisiera consultar si mi estudio necesita un horario específico de extracción.","estudio":"Hola, quisiera consultar la disponibilidad de un estudio de laboratorio.","cobertura":"Hola, quisiera consultar sobre mi cobertura y los requisitos de atención.","resultados":"Hola, quisiera consultar la modalidad y el plazo de entrega de resultados.","otra":"Hola, quisiera hacer una consulta al laboratorio."};
const reason=$("#consult-reason"),preview=$("#message-preview"),submit=$(".consult-submit");
function updateConsult(){const msg=messages[reason.value]||messages.preparacion;preview.textContent=msg;submit.href="https://wa.me/5492241680697?text="+encodeURIComponent(msg)}
reason.addEventListener("change",updateConsult);updateConsult();
// Use an official HTTPS address below once the external laboratory portal is supplied.
const portalUrl="";
if(portalUrl){try{const url=new URL(portalUrl);if(url.protocol==="https:"){const link=$("#portal-link");link.href=url.href;link.target="_blank";link.rel="noopener noreferrer";link.hidden=false}}catch(_){}}
const faq=$$(".faq-list details");faq.forEach(d=>d.addEventListener("toggle",()=>{if(d.open)faq.filter(x=>x!==d&&x.open).forEach(x=>x.open=false)}));
if("IntersectionObserver" in window&&!reduced.matches){const elements=$$(".reveal");const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("is-visible");observer.unobserve(e.target)}}),{threshold:.08,rootMargin:"0px 0px 0px 0px"});document.documentElement.classList.add("motion-ready");elements.forEach(el=>observer.observe(el));}
const navLinks=$$("header nav a"),navIds=[...new Set(navLinks.map(a=>a.hash.slice(1)))],sections=navIds.map(id=>document.getElementById(id)).filter(Boolean);const progress=$("#reading-bar");let scheduled=false;
function paintScroll(){scheduled=false;const offset=document.documentElement.scrollTop||window.scrollY,range=document.documentElement.scrollHeight-innerHeight;progress.style.transform="scaleX("+(range>0?Math.max(0,Math.min(1,offset/range)):0)+")";const cutoff=Math.min(170,innerHeight*.32);let active="";for(const el of sections.slice().sort((a,b)=>a.offsetTop-b.offsetTop)){if(el.getBoundingClientRect().top<=cutoff)active=el.id}
 navLinks.forEach(a=>{if(a.hash==="#"+active)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current")})}
function scheduleScroll(){if(!scheduled){scheduled=true;requestAnimationFrame(paintScroll)}}window.addEventListener("scroll",scheduleScroll,{passive:true});window.addEventListener("resize",scheduleScroll);scheduleScroll();
const offline=$("#offline-notice");function updateOnline(){offline.hidden=navigator.onLine!==false}window.addEventListener("online",updateOnline);window.addEventListener("offline",updateOnline);updateOnline();
if("serviceWorker" in navigator&&location.protocol==="https:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}),{once:true})}
const install=$("#install-app");let promptEvent=null;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();promptEvent=e;install.hidden=false});install.addEventListener("click",async()=>{if(!promptEvent)return;try{await promptEvent.prompt();await promptEvent.userChoice}catch(_){}finally{promptEvent=null;install.hidden=true}});window.addEventListener("appinstalled",()=>{promptEvent=null;install.hidden=true});
const share=$("#share-site");if(typeof navigator.share==="function"){share.hidden=false;share.addEventListener("click",async()=>{try{await navigator.share({title:"MADALAB · Tu laboratorio en Ranchos",text:"Horarios, estudios y atención al paciente.",url:"https://pedrochiozza5.github.io/madalab/"});$("#share-status").textContent="Sitio compartido."}catch(e){if(e.name!=="AbortError")$("#share-status").textContent="No se pudo compartir el sitio."}})}
})();