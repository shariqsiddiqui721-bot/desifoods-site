(function () {
  var root = document.documentElement, ctx, on = true;
  function get(k) { try { return localStorage.getItem(k) } catch (e) { return null } }
  function set(k, v) { try { localStorage.setItem(k, v) } catch (e) {} }
  on = get('snd') !== 'off';
  var TONE = { dumba: [330, 440, 550], prawn: [660, 880], chicken: [520, 660], mutton: [300, 400], beef: [220, 330], camel: [260, 390, 320], bbq: [180, 240], naan: [600], drink: [900, 1200], sweet: [523, 659, 784], pulao: [440, 550, 660] };
  function play(name) {
    var C = window.AudioContext || window.webkitAudioContext; if (!on || !C) return;
    ctx = ctx || new C(); ctx.resume(); var t = ctx.currentTime;
    (TONE[name] || [440]).forEach(function (f, i) {
      var o = ctx.createOscillator(), g = ctx.createGain(), s = t + i * .1; o.frequency.value = f;
      g.gain.setValueAtTime(.001, s); g.gain.exponentialRampToValueAtTime(.18, s + .02); g.gain.exponentialRampToValueAtTime(.001, s + .35);
      o.connect(g); g.connect(ctx.destination); o.start(s); o.stop(s + .4);
    });
  }
  var snd = document.getElementById('snd');
  function paint() {
    var l = root.getAttribute('data-lang');
    document.querySelectorAll('[data-set]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.set === l) });
    snd.textContent = on ? '🔊' : '🔇';
  }
  document.querySelectorAll('[data-set]').forEach(function (b) {
    b.onclick = function () { root.setAttribute('data-lang', b.dataset.set); set('lang', b.dataset.set); paint(); play('naan') };
  });
  snd.onclick = function () { on = !on; set('snd', on ? 'on' : 'off'); paint(); play('sweet') };
  paint();
  document.querySelectorAll('[data-snd]').forEach(function (el) { el.addEventListener('click', function () { play(el.dataset.snd) }) });

  var p = document.querySelector('.pulao');
  if (p) {
    var wrap = p.querySelector('.pwrap'), stage = p.querySelector('.stage'), btn = p.querySelector('.pbtn');
    var fit = function () { var k = Math.min(1.25, wrap.clientWidth / 390); stage.style.transform = 'translateX(-50%) scale(' + k + ')'; wrap.style.height = (p.classList.contains('open') ? 840 : 300) * k + 'px' };
    var toggle = function () { var o = p.classList.toggle('open'); btn.setAttribute('aria-pressed', o); if (o) play('pulao'); fit() };
    btn.onclick = toggle; p.querySelector('.bowl').onclick = toggle; addEventListener('resize', fit); fit();
  }

  var tabs = document.querySelectorAll('[data-tab]');
  if (tabs.length) {
    root.classList.add('tabbed');
    var show = function () {
      var h = location.hash === '#fb' ? 'fb' : 'north';
      tabs.forEach(function (a) { a.setAttribute('aria-current', a.dataset.tab === h) });
      document.querySelectorAll('.tabpanel').forEach(function (d) { d.classList.toggle('active', d.id === h) });
    };
    tabs.forEach(function (a) { a.onclick = function (e) { e.preventDefault(); history.replaceState(null, '', '#' + a.dataset.tab); show(); play('naan') } });
    addEventListener('hashchange', show); show();
  }
})();
