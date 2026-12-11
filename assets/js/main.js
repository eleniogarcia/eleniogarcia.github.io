/* ==========================================================
   Portfolio · Elenio García Bustamante — interacciones y animaciones
   Sin dependencias: HTML + CSS + JS puro.
   ========================================================== */
(() => {
  'use strict';

  const DATA = window.CONTENT;
  if (!DATA) return;

  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const get = (obj, path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), obj);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const ICON = n => `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/${n}/${n}-original.svg`;
  const introDelay = root.classList.contains('no-preload') ? 250 : 1450;
  const FLAG = '<img class="flag" src="assets/img/ar.svg" alt="Argentina" width="18" height="12">';
  const fx = s => String(s).split('\u{1F1E6}\u{1F1F7}').join(FLAG);

  let lang = root.lang === 'en' ? 'en' : 'es';
  let T = DATA[lang];
  let filter = 'all';

  const SVG = {
    arrow: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7"/></svg>',
    external: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    github: '<svg viewBox="0 0 16 16" width="30" height="30" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>'
  };

  const fmt = (n, d = 0) =>
    new Intl.NumberFormat(lang === 'es' ? 'es-AR' : 'en-US', { minimumFractionDigits: d, maximumFractionDigits: d }).format(n);

  /* =====================================================
     Ilustraciones animadas para proyectos sin captura
     ===================================================== */
  const ART = {
    bakery: () => `
      <span class="art-emoji" aria-hidden="true">🥐</span>
      <span class="art-chip c1">🧾 ${T.art.costs}</span>
      <span class="art-chip c2">📲 QR</span>
      <span class="art-chip c3">💵 ${T.art.cash}</span>`,

    roc: () => {
      let grid = '';
      for (let i = 0; i <= 5; i++) {
        const x = 40 + i * 50, y = 20 + i * 30;
        grid += `<line class="gridl" x1="${x}" y1="20" x2="${x}" y2="170"/><line class="gridl" x1="40" y1="${y}" x2="290" y2="${y}"/>`;
      }
      return `
      <svg class="roc" viewBox="0 0 320 200" aria-hidden="true">
        <defs>
          <linearGradient id="rocLine" x1="0" x2="1"><stop offset="0" stop-color="#7cc4ff"/><stop offset=".6" stop-color="#a78bfa"/><stop offset="1" stop-color="#ffc857"/></linearGradient>
          <linearGradient id="rocArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a78bfa" stop-opacity=".45"/><stop offset="1" stop-color="#a78bfa" stop-opacity="0"/></linearGradient>
        </defs>
        ${grid}
        <line class="axis" x1="40" y1="170" x2="290" y2="170"/>
        <line class="axis" x1="40" y1="20" x2="40" y2="170"/>
        <line class="diag" x1="40" y1="170" x2="290" y2="20"/>
        <path class="area" fill="url(#rocArea)" d="M40,170 C48,95 90,52 150,38 S250,22 290,20 L290,170 Z"/>
        <path class="curve" stroke="url(#rocLine)" d="M40,170 C48,95 90,52 150,38 S250,22 290,20"/>
        <circle class="pt" cx="76" cy="81" r="4.5"/>
        <text class="auc" x="166" y="120">AUC ${fmt(0.83, 2)}</text>
        <text class="lbl" x="290" y="186" text-anchor="end">FPR</text>
        <text class="lbl" x="34" y="24" text-anchor="end">TPR</text>
      </svg>`;
    },

    bot: () => {
      const cx = 160, cy = 102, n = 10;
      let links = '', nodes = '';
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 - Math.PI / 2;
        const x = (cx + Math.cos(a) * 120).toFixed(1), y = (cy + Math.sin(a) * 72).toFixed(1);
        const hot = i === 3 || i === 7;
        links += `<line class="link${hot ? ' hot' : ''}" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}"/>`;
        nodes += `<circle class="node${hot ? ' hot' : ''}" style="--i:${i}" cx="${x}" cy="${y}" r="9"/>`;
      }
      return `
      <svg class="bot" viewBox="0 0 320 200" aria-hidden="true">
        ${links}${nodes}
        <circle class="hub-ring" cx="${cx}" cy="${cy}" r="22"/>
        <circle class="hub-ring r2" cx="${cx}" cy="${cy}" r="22"/>
        <circle class="hub" cx="${cx}" cy="${cy}" r="24"/>
        <text class="hub-emoji" x="${cx}" y="${cy + 1}">🤖</text>
        <text class="bot-lbl" x="6" y="12">10 exchanges · 24/7</text>
      </svg>
      <span class="bot-alert">⚡ ${T.art.opportunity}</span>`;
    },

    clips: () => {
      const bars = Array.from({ length: 28 }, (_, i) =>
        `<i style="--i:${i};--h:${Math.round(30 + Math.abs(Math.sin(i * 1.7)) * 70)}%"></i>`).join('');
      return `
      <div class="clips" aria-hidden="true">
        <div class="bars">${bars}</div>
        <div class="phone"><span class="rec">REC</span><span class="play">▶</span><span class="sub">${T.art.sub}</span></div>
      </div>`;
    }
  };

  /* =====================================================
     Render de contenido
     ===================================================== */
  function applyI18n() {
    $$('[data-i18n]').forEach(n => {
      const v = get(T, n.dataset.i18n);
      if (typeof v === 'string') n.innerHTML = fx(v);
    });
    $$('[data-i18n-attr]').forEach(n => {
      n.dataset.i18nAttr.split(';').forEach(pair => {
        const [attr, key] = pair.split(':');
        const v = get(T, key);
        if (v) n.setAttribute(attr, v);
      });
    });
    document.title = T.meta.title;
    $('meta[name="description"]').setAttribute('content', T.meta.description);
    root.lang = lang;
    $('#langBtn').textContent = lang === 'es' ? 'EN' : 'ES';
  }

  function renderChips() {
    $('#heroChips').innerHTML = DATA.shared.heroChips.map(c =>
      `<span class="hero-chip ${c.cls}" style="--depth:${c.depth}"><img src="${ICON(c.icon)}" alt="" width="22" height="22">${c.label}</span>`
    ).join('');
  }

  function renderAbout() {
    const a = T.about;
    $('#aboutText').innerHTML =
      a.paragraphs.map(p => `<p>${p}</p>`).join('') +
      `<div class="now"><p class="now-title"><span class="dot" aria-hidden="true"></span>${a.now.title}</p>
        <ul>${a.now.items.map(i => `<li>${i}</li>`).join('')}</ul></div>`;
    $('#facts').innerHTML = a.facts.map(f =>
      `<li><span class="fi" aria-hidden="true">${f.icon}</span><span>${f.text}</span></li>`).join('');
  }

  function renderStats() {
    $('#stats').innerHTML = T.stats.map((s, i) => {
      const d = s.decimals || 0, pre = s.prefix || '', suf = s.suffix || '';
      return `
      <div class="stat spot" data-reveal style="--d:${(i % 3) * 90}ms">
        <div class="stat-num grad-text" data-count="${s.value}" data-decimals="${d}" data-prefix="${pre}" data-suffix="${suf}">${pre}${fmt(s.value, d)}${suf}</div>
        <p class="stat-label">${s.label}</p>
        <div class="stat-bar" aria-hidden="true"><span></span></div>
      </div>`;
    }).join('');
  }

  function renderExperience() {
    $('#timeline').innerHTML = '<div class="timeline-progress" aria-hidden="true"></div>' +
      DATA.shared.experience.map((x, i) => {
        const t = T.experience[x.id];
        const first = t.bullets.slice(0, 3), extra = t.bullets.slice(3);
        const li = arr => arr.map(b => `<li>${b}</li>`).join('');
        return `
        <article class="tl-item" data-reveal="right" style="--d:${i * 70}ms">
          <span class="tl-dot" aria-hidden="true"></span>
          <div class="tl-card spot">
            <div class="tl-head">
              <span class="tl-icon" aria-hidden="true">${x.icon}</span>
              <div class="tl-titles">
                <h3 class="tl-role">${t.role}</h3>
                <p class="tl-org">${t.org}${x.link ? ` · <a href="${x.link}" target="_blank" rel="noopener">${x.linkLabel}&nbsp;↗</a>` : ''}</p>
              </div>
              <span class="tl-period">${t.period}</span>
            </div>
            <p class="tl-meta">${t.type}</p>
            <p class="tl-summary">${t.summary}</p>
            <ul class="tl-list">${li(first)}</ul>
            ${extra.length ? `
              <div class="tl-more"><div><ul class="tl-list">${li(extra)}</ul></div></div>
              <button class="tl-toggle" type="button" aria-expanded="false" data-count="${extra.length}">
                <span>${T.ui.showMore} (+${extra.length})</span>${SVG.chevron}
              </button>` : ''}
            <div class="tags">${x.tags.map(g => `<span class="tag">${g}</span>`).join('')}</div>
          </div>
        </article>`;
      }).join('');
  }

  function renderProjects() {
    $('#filters').innerHTML = T.filters.map(f =>
      `<button class="filter${f.id === filter ? ' active' : ''}" type="button" data-filter="${f.id}" aria-pressed="${f.id === filter}">${f.label}</button>`
    ).join('');

    const cards = DATA.shared.projects.map((p, i) => {
      const t = T.projects[p.id];
      const media = p.image
        ? `<div class="project-media browser">
             <div class="browser-bar" aria-hidden="true"><i></i><i></i><i></i><span>${p.domain}</span></div>
             <img src="${p.image}" alt="${t.alt}" loading="lazy" decoding="async" width="1200" height="750">
           </div>`
        : `<div class="project-media art art-${p.art}">${ART[p.art]()}</div>`;
      const links = (p.links || []).map(l =>
        `<a class="p-link" href="${l.url}" target="_blank" rel="noopener">${SVG.external}<span>${T.ui[l.label]}</span></a>`).join('');
      return `
      <div class="project-wrap${p.featured ? ' featured' : ''}" data-reveal data-cats="${p.cats.join(' ')}" style="--d:${(i % 3) * 90}ms">
        <article class="project spot" data-tilt="5">
          ${media}
          <div class="project-body">
            <div class="project-top"><span class="p-badge ${p.status}">${t.badge}</span><span class="p-role">${t.role}</span></div>
            <h3 class="p-title">${t.title}</h3>
            <p class="p-tagline">${t.tagline}</p>
            <p class="p-desc">${t.desc}</p>
            <div class="tags">${p.tags.map(g => `<span class="tag">${g}</span>`).join('')}</div>
            ${links ? `<div class="p-links">${links}</div>` : ''}
          </div>
        </article>
      </div>`;
    }).join('');

    const more = `
      <div class="project-wrap" data-reveal data-cats="always" style="--d:180ms">
        <a class="project project-more spot" href="${DATA.links.github}?tab=repositories" target="_blank" rel="noopener">
          <span class="gh">${SVG.github}</span>
          <h3>${T.ui.moreTitle}</h3>
          <p>${T.ui.moreText}</p>
          <span class="more-cta">${T.ui.moreCta} ${SVG.arrow}</span>
        </a>
      </div>`;

    const grid = $('#projectsGrid');
    grid.innerHTML = cards + more;
    applyFilter(false);
  }

  function applyFilter(animate = true) {
    const grid = $('#projectsGrid');
    grid.classList.toggle('filtered', filter !== 'all');
    let k = 0;
    $$('.project-wrap', grid).forEach(w => {
      const cats = w.dataset.cats.split(' ');
      const show = filter === 'all' || cats.includes('always') || cats.includes(filter);
      w.hidden = !show;
      if (show && animate) {
        w.classList.add('is-visible');
        w.classList.remove('pop');
        void w.offsetWidth;
        w.style.setProperty('--pd', `${k++ * 60}ms`);
        w.classList.add('pop');
      }
    });
  }

  function renderMarquee() {
    DATA.shared.marquee.forEach((row, r) => {
      const group = hidden => `<div class="marquee-group"${hidden ? ' aria-hidden="true"' : ''}>${row.map(t =>
        `<span class="tech">${t.icon
          ? `<img src="${ICON(t.icon)}" alt="" width="26" height="26" loading="lazy"${t.inv ? ' class="inv"' : t.invL ? ' class="inv-l"' : ''}>`
          : `<span class="emo" aria-hidden="true">${t.emoji}</span>`}${t.label}</span>`).join('')}</div>`;
      $(`#marquee${r + 1} .marquee-track`).innerHTML = group(false) + group(true);
    });
  }

  function renderStack() {
    $('#stackGrid').innerHTML = T.stack.map((c, i) => `
      <div class="stack-card spot" data-reveal style="--d:${(i % 3) * 90}ms">
        <div class="stack-head"><span class="stack-icon" aria-hidden="true">${c.icon}</span><h3>${c.title}</h3></div>
        <div class="chips">${c.items.map((it, j) => `<span class="chip" style="--ci:${j}">${it}</span>`).join('')}</div>
        ${c.note ? `<p class="stack-note">${c.note}</p>` : ''}
      </div>`).join('');
  }

  function renderEducation() {
    const L = T.languages;
    $('#eduGrid').innerHTML = T.education.map((e, i) => `
      <div class="edu-card spot" data-reveal style="--d:${i * 90}ms">
        <span class="edu-icon" aria-hidden="true">${e.icon}</span>
        <p class="edu-period">${e.period}</p>
        <h3>${e.title}</h3>
        <p class="edu-inst">${e.inst}</p>
        <ul class="edu-status">${e.status.map(s => `<li class="${s.done ? 'done' : 'wip'}">${s.text}</li>`).join('')}</ul>
      </div>`).join('') + `
      <div class="edu-card spot" data-reveal style="--d:${T.education.length * 90}ms">
        <span class="edu-icon" aria-hidden="true">${L.icon}</span>
        <h3>${L.title}</h3>
        <ul class="lang-list">${L.items.map(it => `
          <li class="lang-item">
            <span class="lang-name">${it.name}<span class="lang-level">${it.level}</span></span>
            <span class="lang-dots" role="img" aria-label="${it.dots}/5">${Array.from({ length: 5 }, (_, k) =>
              `<i class="${k < it.dots ? 'on' : ''}" style="--di:${k}"></i>`).join('')}</span>
          </li>`).join('')}
        </ul>
      </div>`;
  }

  function renderAll() {
    T = DATA[lang];
    applyI18n();
    renderAbout();
    renderStats();
    renderExperience();
    renderProjects();
    renderStack();
    renderEducation();
    observeReveals();
    bindTilt();
    requestAnimationFrame(() => { movePill(); timelineProgress(); });
  }

  /* =====================================================
     Hero: tipeo de roles, terminal y notificaciones
     ===================================================== */
  let typeToken = 0;
  async function typeRoles(delay = 0) {
    const token = ++typeToken;
    const el = $('#typed');
    const roles = T.hero.roles;
    if (reduced) { el.textContent = roles[0]; return; }
    el.textContent = '';
    await sleep(delay);
    for (let i = 0; token === typeToken; i++) {
      const word = roles[i % roles.length];
      for (let c = 1; c <= word.length; c++) {
        if (token !== typeToken) return;
        el.textContent = word.slice(0, c);
        await sleep(48 + Math.random() * 55);
      }
      await sleep(1800);
      for (let c = word.length; c >= 0; c--) {
        if (token !== typeToken) return;
        el.textContent = word.slice(0, c);
        await sleep(26);
      }
      await sleep(320);
    }
  }

  const hl = s => s
    .replace(/"([^"]*)"(\s*:)?/g, (m, str, colon) =>
      colon ? `<span class="t-key">"${str}"</span>${colon}` : `<span class="t-str">"${str}"</span>`)
    .replace(/(^|[\s:[,])(\d+(?:\.\d+)?)(?=[\s,}\]]|$)/g, '$1<span class="t-num">$2</span>');

  let termToken = 0, termStarted = false;
  async function runTerminal(delay = 0) {
    const token = ++termToken;
    const body = $('#termBody');
    const prompt = '<span class="t-prompt">elenio@sanluis</span><span class="t-dim">:</span><span class="t-path">~</span><span class="t-dim">$</span> ';
    const add = (html, cls = '') => {
      const d = document.createElement('div');
      d.className = `t-line ${cls}`;
      d.innerHTML = html;
      body.appendChild(d);
      return d;
    };
    const outLine = (s, o) => (s.json ? hl(o) : `<span class="t-out">${fx(o)}</span>`);
    body.innerHTML = '';
    if (reduced) {
      T.terminal.forEach(s => { add(`${prompt}<span class="t-cmd">${s.cmd}</span>`); s.out.forEach(o => add(outLine(s, o))); });
      add(`${prompt}<span class="t-cursor"></span>`);
      return;
    }
    add(`${prompt}<span class="t-cursor"></span>`);
    await sleep(delay);
    if (token !== termToken) return;
    body.innerHTML = '';
    for (const s of T.terminal) {
      if (token !== termToken) return;
      const line = add(`${prompt}<span class="t-cmd"></span><span class="t-cursor"></span>`);
      const cmd = $('.t-cmd', line);
      for (let c = 1; c <= s.cmd.length; c++) {
        if (token !== termToken) return;
        cmd.textContent = s.cmd.slice(0, c);
        await sleep(45 + Math.random() * 65);
      }
      await sleep(240);
      $('.t-cursor', line)?.remove();
      for (const o of s.out) {
        if (token !== termToken) return;
        add(outLine(s, o), 't-in');
        await sleep(75);
      }
      await sleep(560);
    }
    if (token === termToken) add(`${prompt}<span class="t-cursor"></span>`);
  }

  function startTerminalWhenVisible() {
    const term = $('.terminal');
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { io.disconnect(); termStarted = true; runTerminal(introDelay); }
    }, { threshold: .35 });
    io.observe(term);
  }

  let notifTimer = 0;
  function runNotifs() {
    clearInterval(notifTimer);
    const box = $('#notifs');
    const items = T.hero.notifs;
    let i = 0;
    box.innerHTML = '';
    const show = () => {
      const it = items[i];
      const n = document.createElement('div');
      n.className = 'notif';
      n.innerHTML = `<span class="notif-ico">${it.icon}</span><span><b>${it.title}</b><small>${it.text}</small></span>`;
      box.appendChild(n);
      requestAnimationFrame(() => requestAnimationFrame(() => n.classList.add('in')));
      const live = $$('.notif:not(.out)', box);
      if (live.length > 2) {
        const old = live[0];
        old.classList.add('out');
        setTimeout(() => old.remove(), 600);
      }
      i = (i + 1) % items.length;
    };
    setTimeout(() => {
      show();
      if (!reduced) notifTimer = setInterval(show, 3200);
    }, reduced ? 0 : introDelay + 900);
  }

  /* =====================================================
     Fondo de partículas (constelación interactiva)
     ===================================================== */
  function particles() {
    const cv = $('#particles');
    if (!cv || reduced) return;
    const ctx = cv.getContext('2d');
    const hero = $('.hero');
    let w = 0, h = 0, pts = [], raf = 0, running = false, visible = true;
    const mouse = { x: -9999, y: -9999 };
    let col;
    const setColors = () => {
      col = root.dataset.theme === 'light'
        ? { dot: '26,115,217', line: '124,58,237', a: .55 }
        : { dot: '124,196,255', line: '167,139,250', a: .8 };
    };
    setColors();
    window.__particlesTheme = setColors;

    function resize() {
      const r = cv.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(95, Math.max(28, (w * h) / 15000)));
      pts = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - .5) * .38, vy: (Math.random() - .5) * .38,
        r: Math.random() * 1.6 + .6
      }));
    }

    function frame() {
      ctx.clearRect(0, 0, w, h);
      const L = 120, L2 = L * L, M = 170, M2 = M * M;
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < 130 * 130) { const d = Math.sqrt(d2) || 1, f = (130 - d) / 130 * .7; p.x += dx / d * f; p.y += dy / d * f; }
      }
      ctx.lineWidth = 1;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j], dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy;
          if (d2 < L2) {
            ctx.strokeStyle = `rgba(${col.line},${(1 - Math.sqrt(d2) / L) * .3})`;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        const mx = a.x - mouse.x, my = a.y - mouse.y, md = mx * mx + my * my;
        if (md < M2) {
          ctx.strokeStyle = `rgba(${col.dot},${(1 - Math.sqrt(md) / M) * .45})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
        ctx.fillStyle = `rgba(${col.dot},${col.a})`;
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    }

    const start = () => { if (!running && visible && !document.hidden) { running = true; raf = requestAnimationFrame(frame); } };
    const stop = () => { running = false; cancelAnimationFrame(raf); };

    resize();
    let rt;
    addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(resize, 200); });
    hero.addEventListener('pointermove', e => {
      const r = cv.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    }, { passive: true });
    hero.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; });
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop(); }).observe(hero);
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
    start();
  }

  /* =====================================================
     Reveal al scrollear, contadores y texto "scramble"
     ===================================================== */
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver(entries => entries.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-visible');
        io.unobserve(e.target);
        onReveal(e.target);
      }), { threshold: .12, rootMargin: '0px 0px -8% 0px' })
    : null;

  function observeReveals() {
    $$('[data-reveal]:not(.is-visible)').forEach(n => (io ? io.observe(n) : n.classList.add('is-visible')));
  }

  function onReveal(el) {
    if (el.classList.contains('stat')) countUp($('[data-count]', el));
    const eb = el.classList.contains('section-head') ? $('.eyebrow', el) : null;
    if (eb) scramble(eb);
  }

  function countUp(n) {
    if (!n) return;
    const end = parseFloat(n.dataset.count), d = +n.dataset.decimals || 0;
    const pre = n.dataset.prefix || '', suf = n.dataset.suffix || '';
    if (reduced) { n.textContent = pre + fmt(end, d) + suf; return; }
    const dur = 1900, t0 = performance.now();
    const tick = t => {
      const p = Math.min(1, (t - t0) / dur);
      const e = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      n.textContent = pre + fmt(end * e, d) + suf;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  function scramble(node) {
    if (reduced) return;
    const final = node.textContent;
    const glyphs = '!<>-_/[]{}=+*^?#01';
    const ends = [...final].map((_, i) => 4 + i * 1.3 + Math.random() * 6);
    const total = Math.max(...ends);
    const token = (node._scr = (node._scr || 0) + 1);
    let f = 0;
    const tick = () => {
      if (token !== node._scr) return;
      node.textContent = [...final].map((ch, i) =>
        (ch === ' ' || f >= ends[i]) ? ch : glyphs[(Math.random() * glyphs.length) | 0]).join('');
      if (f++ < total) requestAnimationFrame(tick); else node.textContent = final;
    };
    tick();
  }

  /* =====================================================
     Tilt 3D, spotlight, botones magnéticos y glow del cursor
     ===================================================== */
  function bindTilt() {
    if (!fine || reduced) return;
    $$('[data-tilt]').forEach(card => {
      if (card._tilt) return;
      card._tilt = true;
      const max = +card.dataset.tilt || 6;
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        card.style.transform = `perspective(1000px) rotateX(${((.5 - y) * max).toFixed(2)}deg) rotateY(${((x - .5) * max).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
  }

  function bindPointer() {
    if (!fine || reduced) return;
    const glow = $('.cursor-glow');
    let gx = innerWidth / 2, gy = innerHeight / 2, cx = gx, cy = gy, raf = 0;
    const loop = () => {
      cx += (gx - cx) * .14; cy += (gy - cy) * .14;
      glow.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
      raf = Math.abs(gx - cx) + Math.abs(gy - cy) > .4 ? requestAnimationFrame(loop) : 0;
    };
    document.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      gx = e.clientX; gy = e.clientY;
      if (!raf) raf = requestAnimationFrame(loop);
      document.body.classList.add('has-cursor');
      const s = e.target.closest && e.target.closest('.spot');
      if (s) {
        const r = s.getBoundingClientRect();
        s.style.setProperty('--mx', `${e.clientX - r.left}px`);
        s.style.setProperty('--my', `${e.clientY - r.top}px`);
      }
    }, { passive: true });
    root.addEventListener('mouseleave', () => document.body.classList.remove('has-cursor'));

    // Botones magnéticos
    document.addEventListener('pointermove', e => {
      const b = e.target.closest && e.target.closest('.magnetic');
      $$('.magnetic.mag-on').forEach(m => { if (m !== b) { m.classList.remove('mag-on'); m.style.translate = ''; } });
      if (!b) return;
      const r = b.getBoundingClientRect();
      b.classList.add('mag-on');
      b.style.translate = `${((e.clientX - r.left - r.width / 2) * .22).toFixed(1)}px ${((e.clientY - r.top - r.height / 2) * .3).toFixed(1)}px`;
    }, { passive: true });

    // Parallax de los chips del hero
    const visual = $('.hero-visual');
    $('.hero').addEventListener('pointermove', e => {
      const r = visual.getBoundingClientRect();
      visual.style.setProperty('--px', (((e.clientX - (r.left + r.width / 2)) / innerWidth) * 2).toFixed(3));
      visual.style.setProperty('--py', (((e.clientY - (r.top + r.height / 2)) / innerHeight) * 2).toFixed(3));
    }, { passive: true });
  }

  /* =====================================================
     Navegación, scroll y timeline
     ===================================================== */
  const nav = $('#nav');
  function movePill() {
    const pill = $('.nav-pill');
    const a = $('.nav-links a.active');
    if (!pill) return;
    if (!a) { pill.style.opacity = '0'; return; }
    pill.style.opacity = '1';
    pill.style.left = `${a.offsetLeft}px`;
    pill.style.width = `${a.offsetWidth}px`;
  }

  function watchSections() {
    const links = $$('.nav-links a');
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const id = e.target.id;
        links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
        movePill();
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main > section[id]').forEach(s => obs.observe(s));
  }

  function timelineProgress() {
    const tl = $('#timeline');
    if (!tl) return;
    const r = tl.getBoundingClientRect(), line = innerHeight * .62;
    const p = Math.min(1, Math.max(0, (line - r.top) / r.height));
    tl.style.setProperty('--p', p.toFixed(4));
    $$('.tl-item', tl).forEach(it => it.classList.toggle('lit', it.getBoundingClientRect().top + 40 < line));
  }

  let lastY = scrollY, ticking = false;
  const ringP = $('#ringP'), toTop = $('#toTop');
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? Math.min(1, y / max) : 0;
      root.style.setProperty('--scroll', p.toFixed(4));
      nav.classList.toggle('scrolled', y > 20);
      if (!root.classList.contains('menu-open')) nav.classList.toggle('hide', y > lastY + 4 && y > 420);
      if (y < lastY - 4) nav.classList.remove('hide');
      lastY = y;
      toTop.classList.toggle('show', y > 700);
      ringP.style.strokeDashoffset = (125.7 * (1 - p)).toFixed(1);
      timelineProgress();
      ticking = false;
    });
  }

  /* =====================================================
     Tema, idioma, menú y easter eggs
     ===================================================== */
  function setTheme(next, origin) {
    const apply = () => {
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
      $('meta[name="theme-color"]').setAttribute('content', next === 'light' ? '#f5f7fb' : '#070b14');
      window.__particlesTheme && window.__particlesTheme();
    };
    if (!document.startViewTransition || reduced || !origin) return apply();
    const r = origin.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const vt = document.startViewTransition(apply);
    vt.ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
        { duration: 700, easing: 'cubic-bezier(.7,0,.3,1)', pseudoElement: '::view-transition-new(root)' }
      );
    }).catch(() => {});
  }

  function setLang(next) {
    if (next === lang) return;
    lang = next;
    try { localStorage.setItem('lang', lang); } catch (e) {}
    const url = new URL(location.href);
    if (url.searchParams.has('lang')) { url.searchParams.delete('lang'); history.replaceState(null, '', url); }
    document.body.classList.add('switching');
    setTimeout(() => {
      renderAll();
      typeRoles(300);
      if (termStarted) runTerminal(300);
      runNotifsNow();
      document.body.classList.remove('switching');
    }, 230);
  }

  function runNotifsNow() {
    clearInterval(notifTimer);
    const box = $('#notifs');
    box.innerHTML = '';
    let i = 0;
    const items = T.hero.notifs;
    const show = () => {
      const it = items[i];
      const n = document.createElement('div');
      n.className = 'notif';
      n.innerHTML = `<span class="notif-ico">${it.icon}</span><span><b>${it.title}</b><small>${it.text}</small></span>`;
      box.appendChild(n);
      requestAnimationFrame(() => requestAnimationFrame(() => n.classList.add('in')));
      const live = $$('.notif:not(.out)', box);
      if (live.length > 2) { const old = live[0]; old.classList.add('out'); setTimeout(() => old.remove(), 600); }
      i = (i + 1) % items.length;
    };
    show();
    if (!reduced) notifTimer = setInterval(show, 3200);
  }

  let toastTimer = 0;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 3200);
  }

  function mateRain() {
    toast(T.ui.mateToast);
    if (reduced) return;
    for (let i = 0; i < 38; i++) {
      const s = document.createElement('span');
      s.className = 'mate-drop';
      s.setAttribute('aria-hidden', 'true');
      s.textContent = Math.random() < .82 ? '🧉' : (Math.random() < .5 ? '💙' : '☀️');
      s.style.left = `${Math.random() * 100}vw`;
      s.style.fontSize = `${20 + Math.random() * 24}px`;
      s.style.animationDuration = `${2.3 + Math.random() * 2.3}s`;
      s.style.animationDelay = `${Math.random() * .9}s`;
      s.style.setProperty('--r', `${Math.round(Math.random() * 720 - 360)}deg`);
      s.addEventListener('animationend', () => s.remove());
      document.body.appendChild(s);
    }
  }

  function bindUI() {
    $('#themeBtn').addEventListener('click', e => setTheme(root.dataset.theme === 'light' ? 'dark' : 'light', e.currentTarget));
    $('#langBtn').addEventListener('click', () => setLang(lang === 'es' ? 'en' : 'es'));

    const menuBtn = $('#menuBtn');
    const setMenu = open => { root.classList.toggle('menu-open', open); menuBtn.setAttribute('aria-expanded', String(open)); if (open) nav.classList.remove('hide'); };
    menuBtn.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')));
    $$('#mobileMenu a').forEach(a => a.addEventListener('click', () => setMenu(false)));
    addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

    $('#filters').addEventListener('click', e => {
      const b = e.target.closest('.filter');
      if (!b || b.dataset.filter === filter) return;
      filter = b.dataset.filter;
      $$('.filter').forEach(f => { const on = f === b; f.classList.toggle('active', on); f.setAttribute('aria-pressed', String(on)); });
      applyFilter(true);
    });

    $('#timeline').addEventListener('click', e => {
      const b = e.target.closest('.tl-toggle');
      if (!b) return;
      const card = b.closest('.tl-card');
      const open = card.classList.toggle('expanded');
      b.setAttribute('aria-expanded', String(open));
      $('span', b).textContent = open ? T.ui.showLess : `${T.ui.showMore} (+${b.dataset.count})`;
      setTimeout(timelineProgress, 600);
    });

    toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }));
    $('#eggBtn').addEventListener('click', mateRain);
    $('.avatar-mate').addEventListener('click', mateRain);

    // Escribí "mate" (o el código Konami) en cualquier parte
    let buf = '', k = 0;
    const konami = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a'];
    addEventListener('keydown', e => {
      if (e.target.closest && e.target.closest('input, textarea, [contenteditable]')) return;
      const key = (e.key || '').toLowerCase();
      if (key.length === 1) {
        buf = (buf + key).slice(-4);
        if (buf === 'mate') { buf = ''; mateRain(); }
      }
      k = key === konami[k] ? k + 1 : (key === konami[0] ? 1 : 0);
      if (k === konami.length) { k = 0; mateRain(); }
    });

    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', () => { movePill(); timelineProgress(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(movePill);
  }

  function greet() {
    const c1 = 'font: 700 18px system-ui; color: #7cc4ff;';
    const c2 = 'font: 14px system-ui; color: #a78bfa;';
    console.log(`%c${T.ui.consoleHi}`, c1);
    console.log(`%c${T.ui.consoleMsg}${DATA.links.linkedin}`, c2);
    console.log('%c🧉 tip: escribí "mate" / type "mate"', 'color:#ffc857');
  }

  /* =====================================================
     Inicio
     ===================================================== */
  function init() {
    renderChips();
    renderMarquee();
    renderAll();
    $('#year').textContent = String(new Date().getFullYear());
    typeRoles(introDelay + 200);
    startTerminalWhenVisible();
    runNotifs();
    particles();
    bindPointer();
    bindUI();
    watchSections();
    onScroll();
    greet();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
