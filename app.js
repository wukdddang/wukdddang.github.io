// 서버 일지 — 기록 사이트 렌더러 (빌드 없음)
// 글 하나 = 이런 상태였다 → 처음엔 이렇게 해 봤다(빗나감) → 다시 들여다보니 → 그래서 이렇게 했다 → 해결됐다/아직
(function () {
  'use strict';
  // ───────── 언어 ─────────
  var KO = {
    brand: '서버 일지', navPosts: '글', navAll: '전체', navLevels: '단계', navAbout: '소개',
    kind: { incident: '장애', build: '구축', migration: '이전' }, catAll: '전체', catAria: '카테고리', catIntro: '{name} 글 {n}편', todoH: '아직 쓰지 못한 글', stageEmpty: '아직 이 분류의 글은 없어요.', where: { work: '회사', home: '개인' }, flag: { watching: '지켜보는 중', open: '원인 미확정' },
    heroH1: '겪은 일을 적어 둡니다', heroRole: '소프트웨어를 만들다가 서버 운영에 손대기 시작한 사람의 기록입니다.',
    heroLine: '회사 서버, 집 서버, 개인 서비스를 운영하면서 겪은 일을 적습니다. 무엇이 있었고, 무엇을 해 봤고, 어디서 틀렸고, 어떻게 풀었는지.',
    heroMeta: '글 {n}편 · {since}부터', down: '↓ 글 읽기', nowLabel: '지금 하는 일 ({date} 기준)', nowLog: '바뀐 과정', nowMore: '글에서 자세히 보기', related: '관련 글',
    todo: '아직 쓰지 못한 글 — ', tocLevels: '단계', tocPost: '이 글', tocAbout: '소개', top: '↑ 맨 위로', tocAria: '목차',
    notFound: '글을 찾을 수 없습니다', backToList: '목록으로', minRead: '{n}분', next: '다음엔', photoPending: '사진 자리 — ',
    termTitle: '그때의 터미널', replay: '다시 재생', levelsH1: '단계', levelsIntro: '다루는 문제의 성격에 따라 나눴습니다. 글이 있는 단계와 그다음 단계만 보입니다.',
    here: '지금 여기', nextCond: '다음 레벨 조건: ', postsN: '글 {n}편', aboutBlog: '이 사이트', history: '이력', aboutHow: '쓰는 방식',
    howP1: '판단한 것, 해 본 것, 안 된 것, 다시 본 것, 된 것을 일어난 순서대로 적습니다. 틀린 판단도 지우지 않습니다.',
    howP2: '터미널 출력은 실제 기록을 옮겼고, 모양만 다시 적은 것은 표시해 두었습니다. 회사 업무 이야기는 글로 싣지 않습니다.',
    aboutStack: '써 본 것 · 배울 것', used: '써 본 것', learn: '배울 것', certs: '자격', links: '링크',
    footer: '', bgCredit: '오늘의 배경: {by} · Unsplash (배경은 하루에 한 장씩 바뀝니다)', translated: ''
  };
  var I18N = window.I18N || {}, LANGS = ['ko', 'en', 'ja'];
  function pickLang() {
    var q = /[?&]lang=(ko|en|ja)\b/.exec(location.search);
    if (q) { try { localStorage.setItem('lang', q[1]); } catch (e) {} return q[1]; }
    try { var s = localStorage.getItem('lang'); if (LANGS.indexOf(s) >= 0) return s; } catch (e) {}
    var nl = (navigator.languages || [navigator.language || 'ko']);
    for (var i = 0; i < nl.length; i++) { var c = String(nl[i]).slice(0, 2).toLowerCase(); if (c === 'ko') return 'ko'; if (c === 'ja') return 'ja'; if (c === 'en') return 'en'; }
    return 'en';
  }
  var LANG = pickLang(), TR = LANG === 'ko' ? null : I18N[LANG];
  if (!TR) LANG = 'ko';
  var UI = TR ? Object.assign({}, KO, TR.ui) : KO;
  function t(k, v) { return String(UI[k] == null ? KO[k] : UI[k]).replace(/\{(\w+)\}/g, function (_, x) { return v && v[x] != null ? v[x] : ''; }); }
  function over(base, o) { return o ? Object.assign({}, base, o) : base; }

  var LEVELS = (window.LEVELS || []).map(function (L) { return over(L, TR && TR.levels && TR.levels[L.lv]); });
  var RECORDS = (window.RECORDS || []).map(function (r) {
    var o = TR && TR.records && TR.records[r.id]; if (!o) return r;
    var c = Object.assign({}, r, { title: o.title || r.title, summary: o.summary || r.summary, tags: o.tags || r.tags, log: o.log || r.log });
    c.photos = (r.photos || []).map(function (p, i) { return o.photos && o.photos[i] ? Object.assign({}, p, { caption: o.photos[i] }) : p; });
    c.terminal = (r.terminal || []).map(function (x, i) { return over(x, o.terminal && o.terminal[i]); });
    return c;
  });
  var QUESTS = (window.QUESTS || []).map(function (q, i) { return over(q, TR && TR.quests && TR.quests[i]); });
  var PROFILE = over(window.PROFILE || {}, TR && TR.profile), NOW = window.NOW && over(window.NOW, TR && TR.now);
  var RANK = over(window.RANK || { lv: 1 }, TR && TR.rankNote ? { note: TR.rankNote } : null);
  var STORIES = (TR && TR.stories) ? Object.assign({}, window.STORIES, TR.stories) : (window.STORIES || {});
  var app = document.getElementById('app'), hero = document.getElementById('hero'), toc = document.getElementById('toc');
  var KIND = UI.kind, FLAG = { solved: '', watching: UI.flag.watching, open: UI.flag.open };
  var timer = null, observer = null;

  function ttl(r) { var s = esc(r.title), h = (window.TITLE_HL || {})[r.id], k = h && h[LANG]; if (!k) return s; var e = esc(k), i = s.indexOf(e); return i < 0 ? s : s.slice(0, i) + '<em class="hl">' + e + '</em>' + s.slice(i + e.length); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function md(s) { return esc(s).replace(/\[([^\]]+)\]\(#\/r\/([a-z0-9-]+)\)/g, '<a href="#/r/$2">$1</a>').replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\$([^$\s][^$]*?[^$\s])\$/g, '<span class="math">$1</span>'); }
  function lvOf(n) { return LEVELS.filter(function (l) { return l.lv === n; })[0] || { lv: n, name: 'Lv' + n }; }
  function maxLv() { return RECORDS.reduce(function (m, r) { return Math.max(m, r.level || 1); }, 1); }
  // 메뉴 · 소개에는 글이 있는 분류만 (글 0편인 분류는 숨김)
  function shownLevels() { return LEVELS.filter(function (L) { return RECORDS.some(function (r) { return r.level === L.lv; }); }); }
  function fmtMonth(d) {
    var p = String(d || '').split('-'), y = p[0], m = Number(p[1]);
    if (!y || !m) return '';
    if (LANG === 'en') return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m - 1] + ' ' + y;
    if (LANG === 'ja') return y + '年' + m + '月';
    return y + '년 ' + m + '월';
  }
  function sorted() { return RECORDS.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }); }
  function fmtDate(d) {
    var p = d.split('-'), y = p[0], m = Number(p[1]), dd = Number(p[2]);
    if (LANG === 'en') return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m - 1] + ' ' + dd + ', ' + y;
    if (LANG === 'ja') return y + '年' + m + '月' + dd + '日';
    return y + '년 ' + m + '월 ' + dd + '일';
  }
  function readMin(r) {
    var st = (STORIES[r.id] || []).map(function (x) { return [x.h, x.p, x.quote, x.next].concat(x.ul || [], x.ol || [], x.nextUl || [], x.nextOl || [], x.table ? [].concat.apply([], x.table.rows) : []).join(''); }).join('');
    var t = st || [r.summary].concat(r.what || [], r.impact || [], (r.cause || []).map(function (c) { return c.t; }), r.fix || [], r.prevent || []).join('');
    return Math.max(2, Math.round(t.length / (LANG === 'en' ? 1100 : LANG === 'ja' ? 500 : 450)));
  }

  // ───────── 홈 ─────────
  function home() {
    var since = RECORDS.reduce(function (m, r) { return !m || r.date < m ? r.date : m; }, '');
    hero.className = 'hero';
    hero.innerHTML = '<h1>' + esc(t('heroH1')) + '</h1>' +
      '<p>' + esc(t('heroRole')) + '</p>' +
      '<p>' + esc(t('heroLine')) + '</p>' +
      '<p class="meta">' + esc(t('heroMeta', { n: RECORDS.length, since: fmtMonth(since) })) + '</p><p class="down">' + esc(t('down')) + '</p>';

    var h = '';
    if (NOW) {
      var nr = RECORDS.filter(function (r) { return r.id === NOW.record; })[0];
      h += '<div class="now"><p><b>' + esc(t('nowLabel', { date: fmtDate(NOW.updated) })) + '</b> — ' + esc(NOW.title) + (LANG === 'ja' ? '。' : '. ') + esc(NOW.text) +
        (nr ? ' <a href="#/r/' + esc(nr.id) + '">' + esc(t('nowMore')) + ' →</a>' : '') + '</p>';
      h += '</div>';
    }
    h += catNav('');
    h += listHtml(sorted());
    app.innerHTML = h;
    buildToc();
  }

  // 필터 = 머리글 메뉴와 같은 분류(Fix · Guard · Rebuild …). 글이 있는 분류만 버튼으로.
  function catNav(cur) {
    var h = '<nav class="cats" aria-label="' + esc(t('catAria')) + '"><a href="#/"' + (!cur ? ' class="on"' : '') + '>' + esc(t('catAll')) + ' <span>' + RECORDS.length + '</span></a>';
    LEVELS.forEach(function (L) {
      var n = RECORDS.filter(function (r) { return r.level === L.lv; }).length; if (!n) return;
      h += '<a href="#/s/' + L.lv + '"' + (cur === L.lv ? ' class="on"' : '') + ' title="' + esc(L.bar || '') + '">' + esc(L.short || L.name) + ' <span>' + n + '</span></a>';
    });
    ['work', 'home'].forEach(function (w) {
      var n = RECORDS.filter(function (r) { return (r.where || 'home') === w; }).length; if (!n || n === RECORDS.length) return;
      h += '<a class="wh' + (w === 'work' ? ' sep' : '') + (cur === 'w:' + w ? ' on' : '') + '" href="#/w/' + w + '">' + esc(UI.where[w]) + ' <span>' + n + '</span></a>';
    });
    return h + '</nav>';
  }
  function whereList(w) {
    var list = sorted().filter(function (r) { return (r.where || 'home') === w; });
    hero.className = 'hero short';
    hero.innerHTML = '<h1>' + esc(UI.where[w] || w) + '</h1><p>' + esc(t('catIntro', { name: UI.where[w] || w, n: list.length })) + '</p>';
    app.innerHTML = catNav('w:' + w) + listHtml(list);
    buildToc();
  }
  function listHtml(list) {
    var h = '<ul class="posts">';
    list.forEach(function (r) {
      h += '<li><time>' + esc(fmtDate(r.date)) + '</time> · <a class="cat" href="#/s/' + r.level + '">' + esc(lvOf(r.level).short || lvOf(r.level).name) + '</a>' + (r.where === 'work' ? '<span class="flag work">' + esc(UI.where.work) + '</span>' : '<span class="flag home">' + esc(UI.where.home) + '</span>') + (FLAG[r.status] ? '<span class="flag ' + esc(r.status) + '">' + esc(FLAG[r.status]) + '</span>' : '') +
        '<a class="t" href="#/r/' + esc(r.id) + '">' + ttl(r) + '</a><span class="s">' + esc(r.summary) + '</span></li>';
    });
    return h + '</ul>';
  }
  function category(k) {
    var list = sorted().filter(function (r) { return r.kind === k; });
    hero.className = 'hero short';
    hero.innerHTML = '<h1>' + esc(KIND[k] || k) + '</h1><p>' + esc(t('catIntro', { name: KIND[k] || k, n: list.length })) + '</p>';
    app.innerHTML = catNav(k) + listHtml(list);
    buildToc();
  }

  function stage(n) {
    var L = lvOf(n), list = sorted().filter(function (r) { return r.level === n; });
    var qs = []; // 아직 쓰지 못한 글은 공개하지 않음 (QUESTS 데이터는 records.js 에 남김)
    hero.className = 'hero short';
    hero.innerHTML = '<h1>' + esc(L.short || L.name) + '</h1><p><b>' + esc(L.bar || '') + '</b></p><p>' + esc(L.desc || '') + '</p><p class="meta">' + esc(t('postsN', { n: list.length })) + '</p>';
    var h = catNav(n) + (list.length ? listHtml(list) : '<p class="mute">' + esc(t('stageEmpty')) + '</p>');
    if (qs.length) h += '<h2 id="todo" class="todo-h2">' + esc(t('todoH')) + '</h2><ul class="posts">' + qs.map(function (q) { return '<li class="todo"><span class="t">' + esc(q.title) + '</span><span class="s">' + esc(q.note) + '</span></li>'; }).join('') + '</ul>';
    app.innerHTML = h;
    buildToc();
  }

  // ───────── 글 ─────────

  function post(id) {
    var r = RECORDS.filter(function (x) { return x.id === id; })[0];
    if (!r) { hero.className = 'hero short'; hero.innerHTML = '<h1>' + esc(t('notFound')) + '</h1>'; app.innerHTML = '<p><a href="#/">' + esc(t('backToList')) + '</a></p>'; buildToc(); return; }
    var L = lvOf(r.level);
    hero.className = 'hero short';
    hero.innerHTML = '<p class="meta">' + fmtDate(r.date) + ' · <a href="#/s/' + L.lv + '">' + esc(L.short || L.name) + '</a> · ' + (r.where === 'work' ? esc(UI.where.work) : esc(UI.where.home)) + ' · ' + esc(t('minRead', { n: readMin(r) })) + '</p>' +
      '<h1>' + ttl(r) + '</h1>';
    var story = STORIES[r.id] || [], n = 0, h = '', logDone = false;
    function logHtml() {
      if (logDone || !r.log || !r.log.length) return '';
      logDone = true;
      var s = '<h2 id="s' + (n++) + '">' + esc(t('nowLog')) + '</h2><ol class="tl">';
      r.log.forEach(function (x) {
        s += '<li><div class="tl-d">' + esc(fmtDate(x.date)) + ' <span>' + esc(x.title || '') + '</span></div><p>' + md(x.text) + '</p>';
        if (x.changes && x.changes.length) {
          s += '<dl class="tl-c">';
          x.changes.forEach(function (c) { s += '<div><dt>' + esc(c.k) + '</dt><dd>' + (c.from ? '<s>' + esc(c.from) + '</s> <span class="ar">→</span> ' : '') + '<b>' + esc(c.to) + '</b></dd></div>'; });
          s += '</dl>';
        }
        s += '</li>';
      });
      return s + '</ol>';
    }
    story.forEach(function (it) {
      if (it.next) h += logHtml();
      if (it.h) h += '<h2 id="s' + (n++) + '">' + esc(it.h) + '</h2>';
      else if (it.p) h += '<p>' + md(it.p) + '</p>';
      else if (it.ol) h += '<ol class="st-list">' + it.ol.map(function (x) { return '<li>' + md(x) + '</li>'; }).join('') + '</ol>';
      else if (it.ul) h += '<ul class="st-list">' + it.ul.map(function (x) { return '<li>' + md(x) + '</li>'; }).join('') + '</ul>';
      else if (it.table) h += '<div class="st-table"><table><thead><tr>' + it.table.head.map(function (x) { return '<th>' + md(x) + '</th>'; }).join('') + '</tr></thead><tbody>' + it.table.rows.map(function (row) { return '<tr>' + row.map(function (c, ci) { return '<td' + ((it.table.num || []).indexOf(ci) >= 0 ? ' class="num"' : '') + '>' + md(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
      else if (it.quote) h += '<blockquote class="st-quote">' + md(it.quote) + '</blockquote>';
      else if (it.photo != null) { var p = (r.photos || [])[it.photo]; if (p) h += photoHtml(p); }
      else if (it.term && r.terminal && r.terminal.length) h += termHtml(r);
      else if (it.next) h += '<div class="next"><h2 id="s' + (n++) + '">' + esc(t('next')) + '</h2><p>' + md(it.next) + '</p>' +
        (it.nextOl ? '<ol class="st-list">' + it.nextOl.map(function (x) { return '<li>' + md(x) + '</li>'; }).join('') + '</ol>' : '') +
        (it.nextUl ? '<ul class="st-list">' + it.nextUl.map(function (x) { return '<li>' + md(x) + '</li>'; }).join('') + '</ul>' : '') + '</div>';
    });
    h += logHtml();
    h += '<p class="tags">' + (r.tags || []).map(esc).join(' · ') + '</p>';
    var all = sorted(), i = all.map(function (x) { return x.id; }).indexOf(r.id);
    h += '<div class="pager">' + (i < all.length - 1 ? '<a href="#/r/' + esc(all[i + 1].id) + '">← ' + esc(all[i + 1].title) + '</a>' : '<span></span>') +
      (i > 0 ? '<a href="#/r/' + esc(all[i - 1].id) + '" style="text-align:right">' + esc(all[i - 1].title) + ' →</a>' : '<span></span>') + '</div>';
    app.innerHTML = h;
    bindTerm(r);
    buildToc(t('tocPost'));
  }
  function photoHtml(p) {
    return '<figure>' + (p.src && !p.pending ? '<img loading="lazy" src="' + esc(p.src) + '" alt="' + esc(p.caption) + '">' : '<div class="ph">' + esc(t('photoPending')) + esc(p.caption) + '</div>') + '<figcaption>' + esc(p.caption) + '</figcaption></figure>';
  }

  // 터미널 = 상태 화면
  function termHtml(r) {
    return '<div class="term"><div class="bar"><i></i><i></i><i></i><span>' + esc(t('termTitle')) + '</span><button id="t-play">' + esc(t('replay')) + '</button></div><pre id="t-out"></pre></div>';
  }
  function lineHtml(t) {
    return '<span class="p">$ </span>' + esc(t.cmd) + (t.note ? '  <span class="n">(' + esc(t.note) + ')</span>' : '') + '\n' + (t.out ? '<span class="o">' + esc(t.out) + '</span>\n' : '');
  }
  function bindTerm(r) {
    var out = document.getElementById('t-out'); if (!out) return;
    out.innerHTML = r.terminal.map(lineHtml).join('\n');
    document.getElementById('t-play').onclick = function () {
      clearInterval(timer);
      var i = 0, j = 0, done = '';
      timer = setInterval(function () {
        var t = r.terminal[i];
        if (!t) { clearInterval(timer); out.innerHTML = done + '<span class="p">$ </span><span class="cursor">&nbsp;</span>'; return; }
        if (j <= t.cmd.length) { out.innerHTML = done + '<span class="p">$ </span>' + esc(t.cmd.slice(0, j)) + '<span class="cursor">&nbsp;</span>'; j += 2; }
        else { done += lineHtml(t) + '\n'; out.innerHTML = done; i++; j = 0; }
      }, 28);
    };
  }

  // 떠다니는 목차
  function buildToc(title) {
        var hs = app.querySelectorAll('h2[id]');
    if (!title || hs.length < 2) { toc.innerHTML = ''; toc.classList.remove('show'); return; }
    var h = '<b>' + esc(title) + '</b><ol>';
    hs.forEach(function (x) { h += '<li><a href="#' + x.id + '" data-id="' + x.id + '">' + esc(x.textContent.replace(/\s+/g, ' ').trim()) + '</a></li>'; });
    toc.innerHTML = h + '</ol><div class="top-link"><a href="#" data-top="1">' + esc(t('top')) + '</a></div>';
    toc.querySelectorAll('a').forEach(function (a) {
      a.onclick = function (e) {
        e.preventDefault();
        if (a.getAttribute('data-top')) window.scrollTo({ top: 0, behavior: 'smooth' });
        else document.getElementById(a.getAttribute('data-id')).scrollIntoView({ behavior: 'smooth' });
      };
    });
    onScroll();
  }
  function onScroll() {
    var start = hero.getBoundingClientRect().bottom;
    var dim = Math.min(1, Math.max(0, 1 - (start - window.innerHeight * 0.25) / (window.innerHeight * 0.6)));
    if (bgBlur) bgBlur.style.opacity = dim.toFixed(3);
    toc.classList.toggle('show', !!toc.innerHTML && app.getBoundingClientRect().top < window.innerHeight * 0.5);
    var cur = null;
    app.querySelectorAll('h2[id]').forEach(function (x) { if (x.getBoundingClientRect().top < window.innerHeight * 0.3) cur = x.id; });
    toc.querySelectorAll('a[data-id]').forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-id') === cur); });
  }
  var bgBlur = document.getElementById('bgblur'), ticking = false;
  window.addEventListener('scroll', function () { if (ticking) return; ticking = true; requestAnimationFrame(function () { ticking = false; onScroll(); }); }, { passive: true });

  // ───────── 레벨 · 소개 ─────────
  function levels() {
    hero.className = 'hero short';
    hero.innerHTML = '<h1>' + esc(t('levelsH1')) + '</h1><p>' + esc(t('levelsIntro')) + '</p>';
    var h = '<ul class="lvlist">';
    shownLevels().forEach(function (L) {
      var n = RECORDS.filter(function (r) { return r.level === L.lv; }).length;
      h += '<li><h2 id="lvd' + L.lv + '">' + esc(L.name) + '</h2>' +
        '<p><b>' + esc(L.bar) + '</b><br>' + esc(L.desc) + '</p>' +
        '<p class="small mute">' + esc(t('postsN', { n: n })) + '</p>' +
        (function () { var qs = []; /* 못 쓴 글 숨김 */ if (!qs.length) return ''; return '<p class="small mute todo-h">' + esc(t('todoH')) + '</p><ul class="posts small">' + qs.map(function (q) { return '<li class="todo"><span class="t">' + esc(q.title) + '</span><span class="s">' + esc(q.note) + '</span></li>'; }).join('') + '</ul>'; })() + '</li>';
    });
    app.innerHTML = h + '</ul>';
    buildToc(t('tocLevels'));
  }
  function about() {
    hero.className = 'hero short';
    hero.innerHTML = '<h1>' + esc(PROFILE.name || '') + '</h1><p>' + esc(PROFILE.role || '') + '</p>';
    var h = '<h2 id="a-me">' + esc(t('aboutBlog')) + '</h2>' + (PROFILE.lines || []).map(function (l) { return '<p>' + esc(l) + '</p>'; }).join('');
    if (PROFILE.history && PROFILE.history.length) {
      h += '<h2 id="a-cv">' + esc(t('history')) + '</h2><ul class="cv">' + PROFILE.history.map(function (x) {
        return '<li><span class="when">' + esc(x.when) + '</span><div><b>' + esc(x.title) + '</b>' +
          (x.items && x.items.length ? '<ul>' + x.items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>' : '') + '</div></li>';
      }).join('') + '</ul>';
    }
    h += '<h2 id="a-how">' + esc(t('aboutHow')) + '</h2><p>' + esc(t('howP1')) + '</p><p>' + esc(t('howP2')) + '</p>';
    h += '<h2 id="a-stack">' + esc(t('aboutStack')) + '</h2><dl class="facts"><dt>' + esc(t('used')) + '</dt><dd>' + (PROFILE.stack || []).map(esc).join(', ') + '</dd>' +
      '<dt>' + esc(t('learn')) + '</dt><dd>' + (PROFILE.next || []).map(esc).join(', ') + '</dd>' +
      (PROFILE.certs ? '<dt>' + esc(t('certs')) + '</dt><dd>' + PROFILE.certs.map(esc).join(', ') + '</dd>' : '') +
      '<dt>' + esc(t('links')) + '</dt><dd>' + (PROFILE.links || []).map(function (l) { return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + '</a>'; }).join(' · ') + '</dd></dl>';
    app.innerHTML = h;
    buildToc(t('tocAbout'));
  }

  // ───────── 라우터 ─────────
  function route() {
    clearInterval(timer);
    var parts = (location.hash || '#/').replace(/^#\/?/, '').split('/');
    var MOVED = { 'app-db-s3-backup-2026-11': 'backup-old-db-2026-12' }; // 합친 글의 옛 주소
    if (parts[0] === 'r' && MOVED[parts[1]]) { location.replace('#/r/' + MOVED[parts[1]]); return; }
    if (parts[0] && parts[0] !== 'r' && parts[0] !== 'c' && parts[0] !== 's' && parts[0] !== 'w' && parts[0] !== 'levels' && parts[0] !== 'about') return; // 목차 앵커는 무시
    var navKey = '#/';
    if (parts[0] === 's') navKey = '#/s/' + parts[1];
    else if (parts[0] === 'about') navKey = '#/about';
    else if (parts[0] === 'r') { var pr = RECORDS.filter(function (x) { return x.id === decodeURIComponent(parts[1] || ''); })[0]; if (pr) navKey = '#/s/' + pr.level; }
    document.querySelectorAll('.top nav.main a').forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === navKey); });
    if (parts[0] === 'r' && parts[1]) post(decodeURIComponent(parts[1]));
    else if (parts[0] === 's' && parts[1]) stage(Number(parts[1]));
    else if (parts[0] === 'w' && parts[1]) whereList(parts[1]);
    else if (parts[0] === 'about') about();
    else home();
    window.scrollTo(0, 0);
    onScroll();
  }
  var cr = document.getElementById('bg-credit'), bt = window.BG_TODAY;
  if (cr && bt) cr.innerHTML = esc(t('bgCredit', { by: '\u0001' })).replace('\u0001', '<a href="' + esc(bt.url) + '" target="_blank" rel="noopener">' + esc(bt.by) + '</a>');
  function staticText() {
    document.documentElement.lang = TR ? TR.htmlLang : 'ko';
    if (TR && TR.meta) { document.title = TR.meta.title; var md0 = document.querySelector('meta[name=description]'); if (md0) md0.content = TR.meta.description; }
    var b = document.querySelector('.top .brand-t'); if (b) b.textContent = t('brand');
    var nav = document.querySelector('.top nav.main');
    if (nav) nav.innerHTML = '<a href="#/">' + esc(t('navAll')) + '</a>' +
      shownLevels().map(function (L) { return '<a href="#/s/' + L.lv + '" title="' + esc(L.bar) + '">' + esc(L.short || L.name) + '</a>'; }).join('') +
      '<a href="#/about">' + esc(t('navAbout')) + '</a>';
    toc.setAttribute('aria-label', t('tocAria'));
    var fn = document.getElementById('foot-note'); if (fn && UI.footer) fn.textContent = UI.footer;
    var tn = document.getElementById('tr-note'); if (tn) { tn.textContent = UI.translated || ''; tn.hidden = !UI.translated; }
  }
  function langLinks() {
    var box = document.getElementById('lang'); if (!box) return;
    var names = { ko: '한국어', en: 'EN', ja: '日本語' };
    box.innerHTML = LANGS.map(function (l) {
      return '<a href="?lang=' + l + location.hash + '" lang="' + l + '"' + (l === LANG ? ' class="on" aria-current="true"' : '') + '>' + names[l] + '</a>';
    }).join('');
  }
  staticText(); langLinks();
  window.addEventListener('hashchange', langLinks);
  window.addEventListener('hashchange', route);
  route();
})();
