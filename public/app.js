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
    const normalize = value => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
    const updateFilter = () => {
      const term = normalize(filter.value.trim());
      let count = 0;
      document.querySelectorAll('#areas [data-area-group]').forEach(group => {
        let visible = 0;
        group.querySelectorAll('a').forEach(a => {
          a.hidden = !normalize(a.textContent).includes(term);
          if (!a.hidden) visible++;
        });
        group.hidden = visible === 0;
        count += visible;
      });
      $('#nada').hidden = count > 0;
    };
    filter.addEventListener('input', updateFilter);
    updateFilter();
  }

  // The calculation uses the laboratory's time zone, never the visitor's device time zone.
  const localClock = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Argentina/Buenos_Aires', year: 'numeric', month: '2-digit',
    day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  });
  const weekday = new Intl.DateTimeFormat('es-AR', { weekday: 'long', timeZone: 'UTC' });
  const minuteOf = h => {const [hours, minutes] = h.split(':').map(Number); return hours * 60 + minutes;};
  const displayTime = h => h.replace(/^0/, '');
  const iso = date => date.toISOString().slice(0,10);
  const status = $('#estado');
  const schedule = status ? JSON.parse(status.dataset.schedule || '[]') : [];
  const exceptions = status ? JSON.parse(status.dataset.exceptions || '[]') : [];
  const forDay = date => {
    const special = exceptions.find(item => item.fecha === iso(date));
    if (special?.cerrado) return null;
    if (special?.inicio && special?.fin) return {inicio:special.inicio, fin:special.fin, especial:true};
    const regular = schedule.find(item => item.dias.includes(date.getUTCDay()));
    return regular || null;
  };
  function clock() {
    const parts = Object.fromEntries(localClock.formatToParts(new Date()).map(p=>[p.type,p.value]));
    const date = new Date(Date.UTC(Number(parts.year),Number(parts.month)-1,Number(parts.day)));
    const mins = Number(parts.hour)*60 + Number(parts.minute);
    document.querySelectorAll('[data-d]').forEach(el=>el.classList.toggle('hoy',el.dataset.d.includes(String(date.getUTCDay()))));
    if (!status) return;
    const planned = forDay(date);
    const special = exceptions.find(item=>item.fecha===iso(date));
    const active = planned && mins>=minuteOf(planned.inicio) && mins<minuteOf(planned.fin);
    status.classList.toggle('on', Boolean(active));
    if (active) {
      $('#e1').textContent = planned.especial ? 'Horario especial de extracciones' : 'Dentro del horario habitual';
      $('#e2').textContent = 'Hasta las '+ displayTime(planned.fin) +' hs';
    } else {
      let nextDate, nextSchedule, offset;
      for (let i=0;i<367;i++) {
        const candidate = new Date(date);
        candidate.setUTCDate(candidate.getUTCDate()+i);
        const s=forDay(candidate);
        if (s && (i>0 || mins<minuteOf(s.inicio))) { nextDate=candidate; nextSchedule=s; offset=i; break; }
      }
      $('#e1').textContent = 'Próximas extracciones';
      if (nextSchedule) {
        const when = offset===0 ? 'Hoy' : offset===1 ? 'Mañana' : offset<7 ? 'El '+weekday.format(nextDate) : nextDate.toLocaleDateString('es-AR',{timeZone:'UTC',day:'numeric',month:'short'});
        $('#e2').textContent = when+' · '+displayTime(nextSchedule.inicio)+' hs';
      } else {
        $('#e2').textContent = 'Consultá disponibilidad';
      }
    }
    $('#e3').textContent = special?.nota || (special?.cerrado ? 'No hay extracciones programadas para hoy.' : 'Por orden de llegada.');
  }
  if (status || document.querySelector('[data-d]')) {
    clock();
    setInterval(clock, 60_000);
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
