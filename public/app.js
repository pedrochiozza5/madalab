(() => {
  const $ = s => document.querySelector(s);
  const form = $('#f');
  if (form) {
    const env = $('#env'), msg = $('#m');
    const update = () => {
      const d = new FormData(form);
      const q = String(d.get('q') || '').toLowerCase();
      const c = String(d.get('c') || '').toLowerCase();
      const text = `Hola MADALAB, quisiera ${q}. Cobertura: ${c}.`;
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
    const normalize = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
    filter.addEventListener('input', () => {
      const term = normalize(filter.value.trim());
      let n = 0;
      document.querySelectorAll('#areas a').forEach(a => {
        a.hidden = !normalize(a.textContent).includes(term);
        if (!a.hidden) n++;
      });
      $('#nada').hidden = n > 0;
    });
  }

  const horarios = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Argentina/Buenos_Aires', weekday: 'short',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  });
  function clock() {
    const parts = Object.fromEntries(horarios.formatToParts(new Date()).map(x => [x.type, x.value]));
    const day = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(parts.weekday);
    const mins = Number(parts.hour) * 60 + Number(parts.minute);
    const start = day === 6 ? 480 : 450;
    const hasToday = day > 0 && mins < 590;
    const active = hasToday && mins >= start;
    document.querySelectorAll('[data-d]').forEach(el => el.classList.toggle('hoy', el.dataset.d.includes(String(day))));
    const state = $('#estado');
    if (!state) return;
    state.classList.toggle('on', active);
    const nextDay = hasToday ? day : (day + 1) % 7 || 1;
    const when = hasToday ? 'Hoy' : day === 6 ? 'El lunes' : 'Mañana';
    $('#e1').textContent = active ? 'Horario habitual de extracciones' : 'Próximas extracciones';
    $('#e2').textContent = active ? 'Hasta las 9:50 hs' : `${when} ${nextDay === 6 ? '8:00' : '7:30'} hs`;
    $('#e3').textContent = 'Por orden de llegada. Consulte si su estudio requiere horario especial.';
  }
  if ($('#estado') || document.querySelector('[data-d]')) {
    clock();
    setInterval(clock, 60_000);
  }

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('v');
        observer.unobserve(e.target);
      }
    }), {threshold:.05});
    document.querySelectorAll('.r').forEach(e => observer.observe(e));
    document.documentElement.classList.add('js');
  }
  const nav = $('.site-nav'), menu = $('#menu'), progress = $('#avance');
  if (nav && menu) {
    const open = value => {
      nav.classList.toggle('abierto', value);
      menu.setAttribute('aria-expanded', String(value));
    };
    menu.addEventListener('click', () => open(!nav.classList.contains('abierto')));
    nav.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => open(false)));
    addEventListener('keydown', event => {
      if (event.key === 'Escape' && nav.classList.contains('abierto')) { open(false); menu.focus(); }
    });
    document.documentElement.classList.add('menu-ready');
    const scroll = () => {
      const y = scrollY, total = document.documentElement.scrollHeight - innerHeight;
      if (progress) progress.style.width = (total > 0 ? Math.min(100, Math.max(0, y/total*100)) : 0) + '%';
      nav.classList.toggle('min', y > 40);
    };
    addEventListener('scroll', scroll, {passive:true});
    scroll();
  }
})();
