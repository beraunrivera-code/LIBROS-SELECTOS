/* ============================================================
   HABLAR BIEN — tema (claro/oscuro) + tamaño de letra
   Inyecta los controles en la barra superior y persiste en
   localStorage. Funciona en las 6 paginas.
   ============================================================ */
(function () {
  var root = document.documentElement;
  var STEPS = [14.5, 15.75, 17, 18.5, 20, 21.5];

  var theme = localStorage.getItem('hb-theme') || 'dark';
  root.setAttribute('data-theme', theme);

  var fs = parseFloat(localStorage.getItem('hb-fs'));
  if (isNaN(fs)) fs = 17;
  root.style.setProperty('--read-size', fs + 'px');

  function setFs(v) {
    fs = Math.max(STEPS[0], Math.min(STEPS[STEPS.length - 1], v));
    root.style.setProperty('--read-size', fs + 'px');
    localStorage.setItem('hb-fs', fs);
  }
  function step(dir) {
    var i = 0, best = 1e9;
    for (var k = 0; k < STEPS.length; k++) {
      var d = Math.abs(STEPS[k] - fs);
      if (d < best) { best = d; i = k; }
    }
    i = Math.max(0, Math.min(STEPS.length - 1, i + dir));
    setFs(STEPS[i]);
  }

  var bar = document.querySelector('.topbar');
  if (!bar) return;
  var box = document.createElement('div');
  box.className = 'tb-ctrl';

  var aMinus = document.createElement('button');
  aMinus.textContent = 'A−'; aMinus.title = 'Letra mas pequena';
  aMinus.onclick = function () { step(-1); };

  var aPlus = document.createElement('button');
  aPlus.textContent = 'A+'; aPlus.title = 'Letra mas grande';
  aPlus.onclick = function () { step(1); };

  var tBtn = document.createElement('button');
  tBtn.title = 'Cambiar tema claro / oscuro';
  tBtn.textContent = theme === 'light' ? '🌙' : '☀️';
  tBtn.onclick = function () {
    theme = theme === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', theme);
    localStorage.setItem('hb-theme', theme);
    tBtn.textContent = theme === 'light' ? '🌙' : '☀️';
  };

  box.appendChild(aMinus);
  box.appendChild(aPlus);
  box.appendChild(tBtn);
  bar.appendChild(box);
})();
