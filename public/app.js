(() => {
  const $ = s => document.querySelector(s);

  const form = $('#f');
  if (form) {
    const env = $('#env'), msg = $('#m');
    const update = () => {
      const d = new FormData(form);
      const q = String(d.get('q') || '').toLowerCase();
      const c = String(d.get('c') || '').toLowerCase();
      const text = `Hola MADALAB, quisiera ${q}.` + (c && c !== "sin indicar" ? ` Cobertura: ${c}.` : "");
      msg.textContent = text;
      const link = new URL(env.dataset.whatsapp);
      link.searchParams.set('text', text);
      env.href = link.href;
    };
    form.addEventListener('change', update);
    form.addEventListener('submit', event => event.preventDefault());
    update();
  }

  const filter = $('#b');
  if (filter) {
    const normalize = value => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
    const buttons = [...document.querySelectorAll('#study-filters button')];
    const groups = [...document.querySelectorAll('#areas [data-area-group]')];
    const clear = $('#clear-search'), countLabel = $('#study-count'), mobileSelect=$('#study-group-select');
    let selected = 'all';
    const select = value => {
      selected = value;
      mobileSelect.value = value;
      buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.group === value)));
    };
    const updateFilter = () => {
      const term = normalize(filter.value);
      const terms = term.split(' ').filter(Boolean);
      let count = 0;
      groups.forEach(group => {
        let visible = 0;
        group.querySelectorAll('[data-directory-item]').forEach(item => {
          const matchesGroup = selected === 'all' || group.dataset.areaGroup === selected || (selected === 'confirmed' && item.dataset.confirmed === 'true');
          const index = normalize(item.dataset.search || '');
          // Short abbreviations match a whole word; longer tokens support partial input.
          const matchesSearch = terms.every(t => t.length <= 3 ? index.split(' ').some(w=>w.startsWith(t)) : index.includes(t));
          item.hidden = !matchesGroup || !matchesSearch;
          if (!item.hidden) visible++;
        });
        group.hidden = visible === 0;
        count += visible;
      });
      countLabel.textContent = count === 1 ? '1 coincidencia' : count+' coincidencias';
      $('#nada').hidden = count > 0;
      clear.hidden = !filter.value;
    };
    filter.addEventListener('input', updateFilter);
    buttons.forEach(button=>button.addEventListener('click', () => {select(button.dataset.group);updateFilter();}));
    mobileSelect.addEventListener('change',()=>{select(mobileSelect.value);updateFilter();});
    clear.addEventListener('click', () => { filter.value='';updateFilter();filter.focus(); });
    $('#reset-filters').addEventListener('click', () => {filter.value='';select('all');updateFilter();filter.focus();});
    $('#study-filters').hidden=false;
    $('#mobile-filter').hidden=false;
    countLabel.hidden=false;
    updateFilter();
  }

  // Calculations use the laboratory's local time zone, not the visitor's device.
  const localClock = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Argentina/Buenos_Aires', year: 'numeric', month: '2-digit',
    day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  });
  const weekday = new Intl.DateTimeFormat('es-AR', { weekday: 'long', timeZone: 'UTC' });
  const minuteOf = h => {const [hours, minutes] = h.split(':').map(Number); return hours * 60 + minutes;};
  const displayTime = h => h.replace(/^0/, '');
  const iso = date => date.toISOString().slice(0,10);
  const statuses = [...document.querySelectorAll('[data-schedule-type]')].map(el=>({
    el, tipo:el.dataset.scheduleType,
    schedule:JSON.parse(el.dataset.schedule||'[]'), exceptions:JSON.parse(el.dataset.exceptions||'[]')
  }));
  const forDay = (date, schedule, exceptions) => {
    const special = exceptions.find(item => item.fecha === iso(date));
    if (special?.cerrado) return [];
    const regular = schedule.find(item => item.dias.includes(date.getUTCDay()));
    const periods = special?.franjas ?? regular?.franjas ?? [];
    return periods.slice().filter(p=>minuteOf(p.inicio)<minuteOf(p.fin)).sort((a,b)=>minuteOf(a.inicio)-minuteOf(b.inicio));
  };
  function clock() {
    const parts = Object.fromEntries(localClock.formatToParts(new Date()).map(p=>[p.type,p.value]));
    const date = new Date(Date.UTC(Number(parts.year),Number(parts.month)-1,Number(parts.day)));
    const mins = Number(parts.hour)*60 + Number(parts.minute);
    document.querySelectorAll('[data-d]').forEach(el=>el.classList.toggle('hoy',el.dataset.d.includes(String(date.getUTCDay()))));
    for (const {el,tipo,schedule,exceptions} of statuses) {
      const isExtraction = tipo==='extracciones';
      const today = forDay(date,schedule,exceptions);
      const special = exceptions.find(item=>item.fecha===iso(date));
      const active = today.find(p=>mins>=minuteOf(p.inicio)&&mins<minuteOf(p.fin));
      const label=el.querySelector('[data-status-label]'), time=el.querySelector('[data-status-time]'), info=el.querySelector('[data-status-info]'), note=el.querySelector('[data-status-exception]');
      el.classList.toggle('on',Boolean(active));
      if (active) {
        label.textContent = special?.franjas ? 'Dentro del horario especial' : 'Dentro del horario habitual';
        time.textContent = 'Hasta las '+displayTime(active.fin)+' hs';
      } else {
        let next, offset, whenDate;
        for (let i=0;i<367;i++) {
          const candidate=new Date(date);candidate.setUTCDate(candidate.getUTCDate()+i);
          const period=forDay(candidate,schedule,exceptions).find(p=>i>0||mins<minuteOf(p.inicio));
          if (period) {next=period;offset=i;whenDate=candidate;break;}
        }
        label.textContent=isExtraction?'Próximas extracciones':'Próximo horario de atención';
        if (next) {
          const when=offset===0?'Hoy':offset===1?'Mañana':offset<7?'El '+weekday.format(whenDate):whenDate.toLocaleDateString('es-AR',{timeZone:'UTC',day:'numeric',month:'short'});
          time.textContent=when+' · '+displayTime(next.inicio)+' hs';
        } else time.textContent='Consultá disponibilidad';
      }
      info.textContent = special?.cerrado ? (isExtraction?'Sin extracciones programadas para hoy.':'Sin atención programada para hoy.') : (isExtraction?'Por orden de llegada.':'Consultas y administración.');
      note.textContent=special?.nota||(special?.franjas?'Horario excepcional confirmado para hoy.':'');
      note.hidden=!note.textContent;
    }
  }
  if (statuses.length || document.querySelector('[data-d]')) {
    clock();
    setInterval(clock, 60_000);
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)clock();});
  }

  // Enhance contextual links without exposing personal information or creating a patient portal.
  const coverage = $('#cobertura');
  if (coverage && form && location.hash === '#cobertura') {
    const radio = [...form.querySelectorAll('input[name="q"]')].find(input=>input.value==='Consultar cobertura');
    if (radio) {radio.checked=true;radio.dispatchEvent(new Event('change',{bubbles:true}));}
  }

  // Only apply progressive visual transitions when a visitor permits motion.
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry=>{ if(entry.isIntersecting){entry.target.classList.add('arrived');observer.unobserve(entry.target);} });
    },{threshold:.08});
    document.querySelectorAll('.home-intro,.quick-link,.directory-group,.schedule-card,.editor-about').forEach(el=>observer.observe(el));
  }

  const nav = $('.site-nav'), menu = $('#menu');
  if (nav && menu) {
    const isOpen = () => nav.classList.contains('abierto');
    const open = value => {
      nav.classList.toggle('abierto', value);
      menu.setAttribute('aria-expanded', String(value));
    };
    menu.addEventListener('click', () => open(!isOpen()));
    nav.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => open(false)));
    document.addEventListener('click', event => {
      if (isOpen() && event.target instanceof Node && !nav.contains(event.target)) open(false);
    });
    addEventListener('keydown', event => {
      if (event.key === 'Escape' && isOpen()) { open(false); menu.focus(); }
    });
    document.documentElement.classList.add('menu-ready');
  }
})();
