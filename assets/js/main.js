(() => {
  const C = window.CONTENT, root = document.documentElement;
  const $ = s => document.querySelector(s);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const save = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
  const links = { ...C.links, repos: C.links.github + '?tab=repositories' };
  const ids = { projects: 'proyectos', experience: 'experiencia', about: 'sobre-mi', stack: 'stack', contact: 'contacto' };
  let lang = root.lang === 'en' ? 'en' : 'es';

  /* ---------- Letras que se estiran ----------
     Archivo tiene un eje de ancho (62 a 125). Cada letra recibe un ancho
     según qué tan cerca está el foco, y se busca el ajuste que hace que la
     fila siempre mida lo mismo: si una crece, las otras le hacen lugar. */
  const MIN = 62, MID = 100, MAX = 125;
  const stretches = [];

  class Stretch {
    constructor(el, rowsFor, heightFor) {
      Object.assign(this, { el, rowsFor, heightFor, focus: .2, target: .2, pointer: false, visible: true, rows: [] });
      el.addEventListener('pointermove', e => {
        if (e.pointerType !== 'mouse') return;
        const r = el.getBoundingClientRect();
        this.pointer = true;
        this.target = (e.clientX - r.left) / r.width;
      });
      el.addEventListener('pointerleave', () => { this.pointer = false; });
      new IntersectionObserver(([e]) => { this.visible = e.isIntersecting; }).observe(el);
      stretches.push(this);
    }
    build() {
      const width = this.el.clientWidth;
      if (!width) return;
      const words = this.rowsFor(width);
      const probe = document.createElement('span');
      probe.style.cssText = 'position:absolute;visibility:hidden;white-space:pre;font-size:200px;line-height:1';
      this.el.append(probe);
      const measure = ch => [MIN, MID, MAX].map(w => {
        probe.style.fontVariationSettings = `"wdth" ${w}`;
        probe.textContent = ch;
        return probe.getBoundingClientRect().width / 200;
      });
      this.rows = words.map(w => [...w].map(ch => ({ ch, m: measure(ch) })));
      probe.remove();
      const natural = Math.max(...this.rows.map(r => r.reduce((s, l) => s + l.m[1], 0)));
      const limit = this.heightFor ? this.heightFor(words.length) : Infinity;
      const size = Math.min(width / natural * 1.02, limit);
      this.el.style.fontSize = size + 'px';
      this.goal = Math.min(width / size, natural * 1.02);
      this.el.replaceChildren(...this.rows.map(r => {
        const row = document.createElement('span');
        row.className = 'row';
        row.setAttribute('aria-hidden', 'true');
        row.append(...r.map(l => {
          l.el = document.createElement('span');
          l.el.textContent = l.ch;
          return l.el;
        }));
        return row;
      }));
      this.draw();
    }
    draw() {
      const advance = (l, w) => w < MID
        ? l.m[0] + (l.m[1] - l.m[0]) * (w - MIN) / (MID - MIN)
        : l.m[1] + (l.m[2] - l.m[1]) * (w - MID) / (MAX - MID);
      this.rows.forEach((row, k) => {
        const focus = this.pointer || k % 2 === 0 ? this.focus : 1 - this.focus;
        const pull = row.map((_, i) => Math.exp(-(((i + .5) / row.length - focus) ** 2) / .045) * 95);
        const widths = bias => row.map((_, i) => Math.min(MAX, Math.max(MIN, bias + pull[i])));
        let lo = MIN - 100, hi = MAX;
        for (let n = 0; n < 18; n++) {
          const mid = (lo + hi) / 2;
          if (widths(mid).reduce((s, w, i) => s + advance(row[i], w), 0) > this.goal) hi = mid; else lo = mid;
        }
        widths(lo).forEach((w, i) => { row[i].el.style.fontVariationSettings = `"wdth" ${w.toFixed(1)}`; });
      });
    }
    tick(t) {
      if (!this.visible) return;
      if (!this.pointer) this.target = .5 + .5 * Math.sin(t / 2600);
      this.focus += (this.target - this.focus) * .07;
      this.draw();
    }
  }

  const name = new Stretch($('#name'),
    w => w / innerHeight > 1.5 ? ['Elenio García'] : ['Elenio', 'García'],
    n => Math.max(110, (innerHeight - 68 - 330) / (n * .9)));
  const talk = new Stretch($('#talk'), () => [C[lang].contact.word]);
  const loop = t => { stretches.forEach(s => s.tick(t)); requestAnimationFrame(loop); };

  /* ---------- Contenido ---------- */
  const list = a => a.join(', ');
  const items = a => `<ul>${a.map(b => `<li>${b}</li>`).join('')}</ul>`;

  function render() {
    const L = C[lang], S = C.shared;
    root.lang = lang;
    document.title = L.meta.title;
    document.querySelectorAll('[data-t]').forEach(el => { el.textContent = el.dataset.t.split('.').reduce((o, k) => o[k], L); });
    document.querySelectorAll('[data-link]').forEach(el => { el.href = links[el.dataset.link]; el.target = '_blank'; el.rel = 'noopener'; });
    $('#nav').innerHTML = Object.entries(L.nav).map(([k, v]) => `<a href="#${ids[k]}">${v}</a>`).join('');
    $('#lang').textContent = lang === 'es' ? 'EN' : 'ES';
    $('#lang').setAttribute('aria-label', L.ui.lang);
    $('#theme').setAttribute('aria-label', L.ui.theme);
    $('#talk').setAttribute('aria-label', `${L.contact.word} (LinkedIn)`);

    $('#panels').innerHTML = S.panels.map(p => {
      const t = L.projects[p.id];
      return `<article class="panel panel-${p.id}">
        <div>
          <h3>${t.title}</h3>
          <p class="role">${t.role}</p>
          <p class="desc">${t.desc}</p>
          <p class="tags">${list(S.tags[p.id])}</p>
          <a class="btn" href="${p.url}" target="_blank" rel="noopener">${L.ui.visit} ${p.domain}</a>
        </div>
        <a class="shot" href="${p.url}" target="_blank" rel="noopener" tabindex="-1"><img src="${p.image}" width="${p.w}" height="${p.h}" alt="${t.alt}"></a>
      </article>`;
    }).join('');

    $('#more').innerHTML = S.more.map(id => {
      const t = L.projects[id];
      return `<article class="item"><div><h4>${t.title}</h4><p class="role">${t.role}</p></div><div><p>${t.desc}</p><p class="tags">${list(S.tags[id])}</p></div></article>`;
    }).join('');

    $('#jobs').innerHTML = S.experience.map(id => {
      const e = L.experience[id], long = e.bullets.length > 3;
      const rest = long ? `<details><summary>${L.ui.more}</summary>${items(e.bullets.slice(2))}</details>` : '';
      return `<article class="job"><div><h3>${e.role}</h3><p class="where">${e.org}</p><p class="when">${e.period}</p></div><div class="job-body"><p>${e.summary}</p>${items(long ? e.bullets.slice(0, 2) : e.bullets)}${rest}</div></article>`;
    }).join('');

    $('#about').innerHTML = L.about.map(p => `<p>${p}</p>`).join('');
    $('#education').innerHTML = L.education.map(e => `<div class="study"><h4>${e.title}</h4><p>${e.inst}</p><p>${e.period}. ${e.status.join('. ')}.</p></div>`).join('');
    $('#languages').innerHTML = L.languages.map(x => `<div><dt>${x.name}</dt><dd>${x.level}</dd></div>`).join('');
    $('#tools').innerHTML = L.stack.map(g => `<div class="tools"><h3>${g.title}</h3><div><ul>${g.items.map(i => {
      const ic = S.icons[i];
      return `<li>${ic ? `<img src="assets/icons/${ic}.svg" alt="" width="26" height="26"${S.mono.includes(ic) ? ' class="mono"' : S.deep.includes(ic) ? ' class="deep"' : ''}>` : ''}${i}</li>`;
    }).join('')}</ul>${g.note ? `<p>${g.note}</p>` : ''}</div></div>`).join('');

    drawCode();
    talk.build();
    scroll();
  }

  /* ---------- Código de barras: una barra por semana ---------- */
  let weeks = [];
  function drawCode() {
    if (!weeks.length) return;
    const cell = 10, top = Math.max(...weeks.map(w => w.n), 1), T = C[lang].hero;
    const day = d => new Date(d + 'T12:00').toLocaleDateString(lang === 'es' ? 'es-AR' : 'en-US', { day: 'numeric', month: 'long' });
    $('#barcode').innerHTML = `<svg viewBox="0 0 ${weeks.length * cell - 1.5} 100" preserveAspectRatio="none" role="img" aria-label="${T.barcode}">` +
      weeks.map((w, i) => `<rect style="--i:${i}" x="${i * cell}" width="${(w.n ? 3.6 + 4.9 * Math.sqrt(w.n / top) : 1.8).toFixed(2)}" height="100"><title>${T.week} ${day(w.d)}: ${w.n}</title></rect>`).join('') + '</svg>';
  }
  const load = url => fetch(url).then(r => r.ok ? r.json() : Promise.reject()).then(d => { weeks = d.weeks; drawCode(); });
  load('assets/data/weeks.json').catch(() => {})
    .then(() => load('https://raw.githubusercontent.com/eleniogarcia/eleniogarcia/output/weeks.json')).catch(() => {});
  if (!calm) setTimeout(() => $('#barcode').classList.add('scan'), 1800);

  /* ---------- Scroll: las capturas se recorren solas ---------- */
  function scroll() {
    const vh = innerHeight;
    $('.top').classList.toggle('on-flood', $('#inicio').getBoundingClientRect().bottom > 60);
    if (calm) return;
    let y = $('#panels').getBoundingClientRect().top;
    document.querySelectorAll('.panel').forEach(p => {
      const box = p.querySelector('.shot'), img = box.firstElementChild, extra = img.clientHeight - box.clientHeight;
      const k = Math.min(1, Math.max(0, (vh * .3 - y) / p.offsetHeight));
      if (extra > 4) img.style.transform = `translateY(${-Math.min(extra, box.clientHeight * 2.4) * k}px)`;
      y += p.offsetHeight;
    });
  }
  addEventListener('scroll', scroll, { passive: true });

  /* ---------- Controles ---------- */
  $('#lang').onclick = () => { lang = lang === 'es' ? 'en' : 'es'; save('lang', lang); render(); };
  $('#theme').onclick = () => {
    const t = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = t;
    save('theme', t);
  };
  const mate = () => {
    if (calm) return;
    for (let i = 0; i < 26; i++) {
      const d = document.createElement('div');
      d.className = 'drop';
      d.textContent = '🧉';
      d.setAttribute('aria-hidden', 'true');
      d.style.cssText = `left:${Math.random() * 96}vw;font-size:${1.4 + Math.random() * 2.2}rem;--r:${Math.random() * 720 - 360}deg;animation-duration:${1.8 + Math.random() * 2}s;animation-delay:${Math.random() * .7}s`;
      d.onanimationend = () => d.remove();
      document.body.append(d);
    }
  };
  $('#mate').onclick = mate;
  let typed = '';
  addEventListener('keydown', e => { typed = (typed + e.key).slice(-4).toLowerCase(); if (typed === 'mate') mate(); });

  let timer;
  addEventListener('resize', () => {
    clearTimeout(timer);
    timer = setTimeout(() => { stretches.forEach(s => s.build()); scroll(); }, 120);
  });
  render();
  name.build();
  document.fonts.load('800 40px Archivo').then(() => {
    stretches.forEach(s => s.build());
    if (!calm) requestAnimationFrame(loop);
  });
})();
