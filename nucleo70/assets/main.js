(function () {
  'use strict';

  var WA = 'https://wa.me/5521995605749';
  function waLink(msg) { return WA + '?text=' + encodeURIComponent(msg); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- links de WhatsApp com mensagem pronta ---------- */
  document.querySelectorAll('[data-wa]').forEach(function (a) { a.href = waLink(a.getAttribute('data-wa')); });

  /* ---------- header + menu mobile ---------- */
  var header = document.querySelector('.header');
  var burger = document.querySelector('.burger');
  var menu = document.getElementById('menu');
  function onScroll() { header.classList.toggle('scrolled', window.scrollY > 20); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  function setMenu(open) {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    menu.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
  }
  burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
  menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { setMenu(false); closeLightbox(); } });

  /* ---------- modalidades ---------- */
  var MODS = [
    { n: 'Hip Hop', d: 'Groove, base e atitude. A raiz da caverna.', feature: true },
    { n: 'Coreo', d: 'Coreografia pra quem quer palco e vídeo.' },
    { n: 'Jazz', d: 'Técnica, linha e expressão.' },
    { n: 'Jazz Funk', d: 'Jazz com peso, atitude e groove.' },
    { n: 'Contemporâneo', d: 'Corpo, chão e emoção.' },
    { n: 'Danças Urbanas', d: 'Os fundamentos da dança de rua.' },
    { n: 'Passinho', d: 'Velocidade e criatividade, do jeito carioca.' },
    { n: 'Kpop', d: 'As coreôs dos idols, na energia da caverna.' },
    { n: 'Vogue', d: 'Pose, catwalk e presença.' },
    { n: 'Dancehall', d: 'Vibe jamaicana, energia lá em cima.' },
    { n: 'Afro Fusion / Afro Beat', d: 'Ritmos afro com fusão urbana.' },
    { n: 'Heels', d: 'Salto, presença e confiança.' },
    { n: 'Dança de Salão', d: 'A dois, no ritmo.' },
    { n: 'Alongamento', d: 'Flexibilidade e cuidado com o corpo.' }
  ];
  var modsEl = document.getElementById('mods');
  modsEl.innerHTML = MODS.map(function (m, i) {
    return '<article class="mod reveal' + (m.feature ? ' feature' : '') + '"><span class="idx">' + String(i + 1).padStart(2, '0') + ' /</span>' +
      '<div><h3>' + esc(m.n) + '</h3><p>' + esc(m.d) + '</p></div></article>';
  }).join('') +
    '<article class="mod kids reveal"><span class="idx">15 / Infantil</span><div><h3>Núcleo Kids</h3>' +
    '<p>Turmas pra crianças e adolescentes na Sala Refúgio.</p><div class="kids-list">' +
    '<span>Baby Class · 3–6</span><span>Ballet Infantil · 7–12</span><span>Ballet Infanto · 13–17</span><span>Hip Hop Kids · 7–12</span><span>Jazz Kids · 7–12</span>' +
    '</div></div></article>';

  /* ---------- grade de horários ---------- */
  var DAYS = [
    { k: 'seg', label: 'Seg', full: 'Segunda', msg: 'segunda' },
    { k: 'ter', label: 'Ter', full: 'Terça', msg: 'terça' },
    { k: 'qua', label: 'Qua', full: 'Quarta', msg: 'quarta' },
    { k: 'qui', label: 'Qui', full: 'Quinta', msg: 'quinta' },
    { k: 'sex', label: 'Sex', full: 'Sexta', msg: 'sexta' },
    { k: 'sab', label: 'Sáb', full: 'Sábado', msg: 'sábado' }
  ];
  // [hora, modalidade, professor]
  var GRADE = {
    caverna: {
      seg: [['18h30', 'Hip Hop Iniciante', 'Davi Avelar'], ['19h30', 'Hip Hop Intermediário', 'Junior Shady'], ['20h30', 'Coreo Intermediário', 'Davi Avelar']],
      ter: [['18h', 'Alongamento', 'Thay Fernelli'], ['19h', 'Intervalo', null], ['19h30', 'Jazz Iniciante II', 'Thay Fernelli'], ['20h30', 'Contemporâneo', 'Thay Fernelli']],
      qua: [['18h30', 'Danças Urbanas Iniciante I e II', 'Bia Ziizs'], ['19h30', 'Coreo Intermediário', 'Bia Ziizs'], ['20h30', 'Passinho', 'Neguebites']],
      qui: [['17h30', 'Kpop', 'João Gabriel'], ['18h30', 'Vogue', 'André Barros'], ['19h30', 'Dancehall Intermediário', 'Aline Braga'], ['20h30', 'Coreo Intermediário', 'Leo Mendes']],
      sex: [['18h30', 'Afro Fusion Intermediário', 'Zeca Pita'], ['19h30', 'Jazz Funk Intermediário', 'Manélle'], ['20h30', 'Heels Intermediário', 'Manélle']],
      sab: [['11h', 'Hip Hop Iniciante', 'Junior Shady']]
    },
    refugio: {
      seg: [['18h30', 'Hip Hop Kids (7 a 12 anos)', 'Monalisa Crispim'], ['19h30', 'Jazz Kids (7 a 12 anos)', 'Thay Fernelli'], ['20h30', 'Jazz Intermediário', 'Thay Fernelli']],
      ter: [['19h30', 'Jazz Iniciante I', 'Sara Mariano']],
      qua: [['19h', 'Dança de Salão', 'Rudson Monteiro']],
      qui: [],
      sex: [['18h30', 'Jazz Funk Iniciante I', 'Manélle'], ['19h30', 'Afro Beat Iniciante', 'Zeca Pita'], ['20h30', 'Heels Iniciante', 'Vittor Hugo']],
      sab: [['9h', 'Baby Class (3 a 6 anos)', 'Gabi Machado'], ['10h', 'Ballet Infantil (7 a 12 anos)', 'Gabi Machado'], ['11h', 'Ballet Infanto (13 a 17 anos)', 'Gabi Machado']]
    }
  };
  var ROOM_NAME = { caverna: 'Sala Caverna', refugio: 'Sala Refúgio' };
  function toMin(t) { var p = t.replace('h', ':').split(':'); return (+p[0]) * 60 + (+(p[1] || 0)); }

  var state = { day: 'seg', room: 'all' };
  var today = new Date().getDay(); // 0 dom … 6 sáb
  if (today >= 1 && today <= 6) state.day = DAYS[today - 1].k;

  var daysEl = document.getElementById('days');
  daysEl.innerHTML = DAYS.map(function (d) {
    return '<button type="button" class="day-btn" role="tab" id="tab-' + d.k + '" aria-controls="schedPanel" data-day="' + d.k + '" aria-label="' + d.full + '">' + d.label + '</button>';
  }).join('');
  var dayBtns = Array.prototype.slice.call(daysEl.querySelectorAll('.day-btn'));
  dayBtns.forEach(function (b, i) {
    b.addEventListener('click', function () { state.day = b.dataset.day; render(); });
    b.addEventListener('keydown', function (e) {
      var j = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
      if (j === null) return;
      e.preventDefault(); j = (j + dayBtns.length) % dayBtns.length;
      dayBtns[j].focus(); state.day = dayBtns[j].dataset.day; render();
    });
  });
  var filterBtns = document.querySelectorAll('#roomFilter button');
  filterBtns.forEach(function (b) {
    b.addEventListener('click', function () { state.room = b.dataset.room; render(); });
  });

  var listEl = document.getElementById('schedList');
  var dayTitle = document.getElementById('schedDay');
  var countEl = document.getElementById('schedCount');

  function render() {
    var day = DAYS.filter(function (d) { return d.k === state.day; })[0];
    dayBtns.forEach(function (b) {
      var on = b.dataset.day === state.day;
      b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1;
    });
    filterBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.room === state.room)); });
    document.getElementById('schedPanel').setAttribute('aria-labelledby', 'tab-' + day.k);

    var rooms = state.room === 'all' ? ['caverna', 'refugio'] : [state.room];
    var items = [];
    rooms.forEach(function (r) { (GRADE[r][day.k] || []).forEach(function (c) { items.push({ t: c[0], m: c[1], p: c[2], r: r }); }); });
    items.sort(function (a, b) { return toMin(a.t) - toMin(b.t) || (a.r > b.r ? 1 : -1); });

    dayTitle.textContent = day.full;
    var nClasses = items.filter(function (i) { return i.p; }).length;
    countEl.textContent = nClasses + (nClasses === 1 ? ' aula' : ' aulas') + ' · ' + (state.room === 'all' ? '2 salas' : ROOM_NAME[state.room]);

    if (!items.length) {
      listEl.innerHTML = '<div class="sched-empty">Sem aula na ' + ROOM_NAME[state.room] + ' nesse dia.<br>Dá uma olhada na outra sala ou em outro dia.</div>';
      return;
    }
    listEl.innerHTML = items.map(function (c, i) {
      var delay = ' style="animation-delay:' + (i * 50) + 'ms"';
      if (!c.p) {
        return '<div class="class break ' + c.r + '"' + delay + '><span class="time">' + c.t + '</span><div class="info"><h4>' + esc(c.m) + '</h4><p>' + ROOM_NAME[c.r] + '</p></div></div>';
      }
      var msg = 'Olá! Quero saber sobre a aula de ' + c.m + ' de ' + day.msg + ' às ' + c.t + '.';
      return '<div class="class ' + c.r + '"' + delay + '>' +
        '<span class="time">' + c.t + '</span>' +
        '<div class="info"><h4>' + esc(c.m) + '</h4><p>com <b>' + esc(c.p) + '</b></p><span class="room-chip">' + ROOM_NAME[c.r] + '</span></div>' +
        '<a class="btn small" href="' + waLink(msg) + '" target="_blank" rel="noopener"><svg><use href="#i-wa"/></svg>Quero essa aula</a>' +
        '</div>';
    }).join('');
  }
  render();

  /* ---------- professores ---------- */
  var TEACHERS = [
    { n: 'Junior Shady', s: 'Hip Hop · Diretor', img: 'prof-junior-shady.jpg', poster: true, role: 'Diretor', cls: 'feature' },
    { n: 'Bia Ziizs', s: 'Coreo · Danças Urbanas', img: 'prof-bia-ziizs.jpg', poster: true },
    { n: 'Davi Avelar', s: 'Hip Hop · Coreo', img: 'face-davi-avelar.jpg' },
    { n: 'Manélle', s: 'Jazz Funk · Heels', img: 'face-manelle.jpg' },
    { n: 'Zeca Pita', s: 'Afro Fusion · Afro Beat', img: 'face-zeca-pita.jpg' },
    { n: 'Aline Braga', s: 'Dancehall', img: 'face-aline-braga.jpg' },
    { n: 'Leo Mendes', s: 'Coreo', img: 'face-leo-mendes.jpg' },
    { n: 'Thay Fernelli', s: 'Jazz · Contemporâneo · Alongamento' },
    { n: 'Sara Mariano', s: 'Jazz' },
    { n: 'Neguebites', s: 'Passinho' },
    { n: 'João Gabriel', s: 'Kpop' },
    { n: 'André Barros', s: 'Vogue' },
    { n: 'Monalisa Crispim', s: 'Hip Hop Kids' },
    { n: 'Rudson Monteiro', s: 'Dança de Salão' },
    { n: 'Vittor Hugo', s: 'Heels' },
    { n: 'Gabi Machado', s: 'Baby Class · Ballet' }
  ];
  var GUESTS = [
    { n: 'Orias', s: 'Jazz Funk', img: 'prof-orias.jpg', poster: true },
    { n: 'Anyel Aran', s: 'Video Dance', img: 'prof-anyel-aran.jpg', poster: true },
    { n: 'Marcela Souza', s: 'Convidada NC/26', img: 'face-marcela-souza.jpg' },
    { n: 'Amanda Paixão', s: 'Convidada NC/26', img: 'face-amanda-paixao.jpg' },
    { n: 'Mynzoca', s: 'Convidada NC/26', img: 'turma-4.jpg', cls: 'wide' }
  ];
  function initials(n) { return n.split(' ').map(function (w) { return w[0]; }).slice(0, 2).join(''); }
  function card(t, i, guest) {
    var ph = t.img
      ? '<div class="ph"><img src="assets/' + t.img + '" alt="' + esc(t.n) + '" loading="lazy"></div>'
      : '<div class="ph blank" aria-hidden="true"><b>' + esc(initials(t.n)) + '</b></div>';
    var role = t.role ? '<span class="role">' + t.role + '</span>' : guest ? '<span class="role guest">Convidado</span>' : '';
    return '<article class="teacher reveal' + (t.poster ? ' poster' : '') + (t.cls ? ' ' + t.cls : '') + (i % 4 ? ' d' + (i % 4) : '') + '">' + role + ph +
      '<div class="meta"><h3>' + esc(t.n) + '</h3><div class="style">' + esc(t.s) + '</div></div></article>';
  }
  document.getElementById('teachers').innerHTML = TEACHERS.filter(function (t) { return t.img; }).map(function (t, i) { return card(t, i, false); }).join('');
  document.getElementById('teachersMore').innerHTML = TEACHERS.filter(function (t) { return !t.img; }).map(function (t, i) { return card(t, i, false); }).join('');
  document.getElementById('guests').innerHTML = GUESTS.map(function (t, i) { return card(t, i, true); }).join('');

  /* ---------- reveal on scroll ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- lightbox da galeria ---------- */
  var lb = document.getElementById('lightbox');
  var lbImg = lb.querySelector('img');
  function closeLightbox() { lb.classList.remove('open'); document.body.classList.remove('menu-open'); }
  document.querySelectorAll('#gallery figure').forEach(function (f) {
    f.tabIndex = 0;
    function open() { var im = f.querySelector('img'); lbImg.src = im.src; lbImg.alt = im.alt; lb.classList.add('open'); document.body.classList.add('menu-open'); lb.querySelector('button').focus(); }
    f.addEventListener('click', open);
    f.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  });
  lb.addEventListener('click', function (e) { if (e.target !== lbImg) closeLightbox(); });
})();
