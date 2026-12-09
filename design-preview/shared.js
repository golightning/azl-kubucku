// Gemeinsame Fakten und Verhalten aller Entwürfe. Klassisches Script, damit die Dateien auch per file:// laufen.
window.AZL = (() => {
  const TEL = 'tel:+4973335017';
  const WA = '#whatsapp-nummer-folgt'; // shortcut: WhatsApp-Nummer liefert der Inhaber, bis dahin Platzhalter
  const ROUTE = 'https://www.google.com/maps/dir/?api=1&destination=AZL+Kubukcu+Gottlieb-Daimler-Stra%C3%9Fe+16+89150+Laichingen';
  // [Tag, öffnet, schließt] laut Google-Unternehmensprofil, Stand 09.12.2026
  const HOURS = [['Montag', 9, 18], ['Dienstag', 9, 18], ['Mittwoch', 9, 18], ['Donnerstag', 9, 18], ['Freitag', 9, 18], ['Samstag', 10, 12], ['Sonntag', null, null]];

  // Laichinger Zeit, auch wenn das Gerät in einer anderen Zeitzone steht
  function berlin(d = new Date()) {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(d).map(x => [x.type, x.value]));
    return { day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(p.weekday), h: +p.hour + +p.minute / 60 };
  }

  function status(d) {
    const { day, h } = berlin(d), [, o, c] = HOURS[day];
    if (o != null && h >= o && h < c) return { open: true, short: `bis ${c}:00`, text: `Jetzt geöffnet bis ${c}:00 Uhr` };
    if (o != null && h < o) return { open: false, short: `ab ${o}:00`, text: `Öffnet heute um ${o}:00 Uhr` };
    for (let i = 1; i <= 7; i++) {
      const n = (day + i) % 7, [name, no] = HOURS[n];
      if (no != null) return { open: false, short: `${i === 1 ? 'morgen' : name.slice(0, 2)} ${no}:00`, text: `Geschlossen · öffnet ${i === 1 ? 'morgen' : name} um ${no}:00 Uhr` };
    }
  }

  // Selbstprüfung der Zeitlogik (läuft einmal, meldet nur Fehler)
  (() => {
    const at = iso => status(new Date(iso));
    console.assert(at('2026-12-09T10:00:00+01:00').open, 'Mi 10 Uhr offen');
    console.assert(!at('2026-12-12T13:00:00+01:00').open && at('2026-12-12T13:00:00+01:00').text.includes('Montag'), 'Sa 13 Uhr zu, öffnet Montag');
    console.assert(at('2026-12-13T12:00:00+01:00').text.includes('morgen'), 'So öffnet morgen');
  })();

  function boot() {
    const s = status(), today = berlin().day;
    document.querySelectorAll('[data-status]').forEach(el => {
      el.classList.toggle('closed', !s.open);
      const t = el.querySelector('[data-status-text]') || el;
      t.textContent = el.hasAttribute('data-short') ? s.short : s.text;
    });
    document.querySelectorAll('[data-hours]').forEach(ul => {
      ul.innerHTML = HOURS.map(([d, o, c], i) => `<li${i === today ? ' class="today" aria-current="date"' : ''}><span class="d">${d}</span><span class="t">${o == null ? 'geschlossen' : `${String(o).padStart(2, '0')}–${c} Uhr`}</span></li>`).join('');
    });
    document.querySelectorAll('[data-tel]').forEach(a => a.href = TEL);
    document.querySelectorAll('[data-wa]').forEach(a => a.href = WA);
    document.querySelectorAll('[data-route]').forEach(a => { a.href = ROUTE; a.target = '_blank'; a.rel = 'noopener noreferrer'; });

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rv = document.querySelectorAll('[data-reveal]');
    if (reduce || !('IntersectionObserver' in window)) rv.forEach(el => el.classList.add('in'));
    else {
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
      rv.forEach(el => io.observe(el));
    }
    const dock = document.querySelector('[data-dock]'), cta = document.querySelector('[data-cta]');
    if (dock && cta) new IntersectionObserver(([e]) => dock.classList.toggle('show', !e.isIntersecting && e.boundingClientRect.top < 0)).observe(cta);
    return { reduce };
  }

  // Echte Google-Rezensionen (gekürzt, Stand 09.12.2026)
  const REVIEWS = [
    { q: 'Diese Werkstatt hat mir wirklich den Urlaub gerettet! Ich hatte ein Softwareproblem am Auto und mir wurde extrem schnell, unkompliziert und vor allem zuverlässig geholfen.', n: 'E. Kneer' },
    { q: 'Ich hatte am Freitagmittag auf der Autobahn Probleme mit der Lichtmaschine, 500 km von zu Hause entfernt. Mit Google eine Werkstatt gesucht und zum Glück diese gefunden.', n: 'Norbert' },
    { q: 'Ich habe mein RS-Modell für einen kompletten Kundendienst und den Wechsel der Bremsen abgegeben und bin mehr als begeistert.', n: 'Ridvan Ozdemir' },
  ];

  return { TEL, HOURS, REVIEWS, status, boot };
})();
