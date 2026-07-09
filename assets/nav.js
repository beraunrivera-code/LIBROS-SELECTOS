/* ============================================================
   HABLAR BIEN — navegacion compartida
   - Cambia el apartado visible (una "ventana" a la vez)
   - Resalta el activo en el sidebar
   - Construye el RIEL derecho: progreso + stepper + libros
   - Paginador inferior anterior / siguiente
   - Hash de URL (deep-link) y boton hamburguesa en movil
   ============================================================ */
(function () {
  const links = Array.from(document.querySelectorAll('.nav-link'));
  const sections = Array.from(document.querySelectorAll('section'));
  if (!sections.length) return;
  const ids = sections.map(s => s.id);

  const labelOf = sec => {
    const lk = links.find(l => l.dataset.sec === sec);
    if (!lk) return sec;
    const num = lk.querySelector('.n');
    const n = num ? num.textContent.trim() : '';
    const rest = (lk.textContent || '').replace(n, '').replace(/\s+/g, ' ').trim();
    return { n, rest, full: (n ? n + '  ' : '') + rest };
  };

  // ---- construir el riel una vez ----
  const rail = document.getElementById('rail');
  if (rail) {
    let html = '<h4>Apartados del pilar</h4>' +
      '<div class="rail-prog"><div class="rail-bar" id="railbar"></div></div>' +
      '<div class="rail-count" id="railcount"></div><ol class="stepper">';
    ids.forEach(id => {
      const l = labelOf(id);
      html += '<li class="step" data-go="' + id + '">' +
        (l.n ? '<b style="color:var(--accent2)">' + l.n + '</b> ' : '') + l.rest + '</li>';
    });
    html += '</ol><h4>Libros de este apartado</h4><div class="rail-books" id="railbooks"></div>';
    rail.innerHTML = html;
    rail.querySelectorAll('.step').forEach(s =>
      s.addEventListener('click', () => show(s.dataset.go, true)));
  }

  function updateRail(id) {
    if (!rail) return;
    const i = ids.indexOf(id);
    const steps = rail.querySelectorAll('.step');
    steps.forEach((s, k) => {
      s.classList.toggle('active', k === i);
      s.classList.toggle('done', k < i);
    });
    const bar = document.getElementById('railbar');
    if (bar) bar.style.width = Math.round(((i + 1) / ids.length) * 100) + '%';
    const cnt = document.getElementById('railcount');
    if (cnt) cnt.innerHTML = '<b>' + (i + 1) + '</b> / ' + ids.length;
    const box = document.getElementById('railbooks');
    if (box) {
      const sec = document.getElementById(id);
      const books = sec ? sec.querySelectorAll('.book') : [];
      box.innerHTML = books.length
        ? Array.from(books).map(b => b.outerHTML).join('')
        : '<span style="color:var(--dim);font-size:12px">Sin libro asignado a este apartado.</span>';
    }
  }

  function buildPager(id) {
    const sec = document.getElementById(id);
    const pager = sec ? sec.querySelector('.pager') : null;
    if (!pager) return;
    const i = ids.indexOf(id);
    const prev = i > 0 ? ids[i - 1] : null;
    const next = i < ids.length - 1 ? ids[i + 1] : null;
    pager.innerHTML =
      '<button ' + (prev ? '' : 'disabled') + ' data-go="' + (prev || '') + '">' +
      (prev ? '← ' + labelOf(prev).full : '←') + '</button>' +
      '<button ' + (next ? '' : 'disabled') + ' data-go="' + (next || '') + '">' +
      (next ? labelOf(next).full + ' →' : '→') + '</button>';
    pager.querySelectorAll('button[data-go]').forEach(b => {
      if (b.dataset.go) b.addEventListener('click', () => show(b.dataset.go, true));
    });
  }

  function show(id, push) {
    if (!document.getElementById(id)) return;
    links.forEach(l => l.classList.toggle('active', l.dataset.sec === id));
    sections.forEach(s => s.classList.toggle('active', s.id === id));
    buildPager(id);
    updateRail(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const sb = document.getElementById('sidebar');
    if (sb) sb.classList.remove('open');
    if (push && location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
  }

  links.forEach(l => l.addEventListener('click', () => show(l.dataset.sec, true)));

  const start = (location.hash || '').replace('#', '');
  show(ids.indexOf(start) >= 0 ? start : ids[0], false);

  window.addEventListener('hashchange', () => {
    const id = (location.hash || '').replace('#', '');
    if (document.getElementById(id)) show(id, false);
  });

  const burger = document.getElementById('burger');
  if (burger) burger.addEventListener('click', () => {
    const sb = document.getElementById('sidebar');
    if (sb) sb.classList.toggle('open');
  });
})();
