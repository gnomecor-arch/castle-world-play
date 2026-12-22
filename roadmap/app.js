/* Page behaviour: the written list, the 3D view's labels and panel, and choosing between the two. */
(() => {
  const D = window.ROADMAP, $ = (q) => document.querySelector(q), phone = matchMedia('(max-width: 820px) and (min-height: 481px)'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const KIND = {
    done: ['Done', 'Solid buildings. Already built into the game.', 'M3 9l4 4 7-9'],
    now: ['In progress', 'Scaffolding up. Being worked on now.', 'M3 14L10 7M7 4l6 6 1.5-3.5L10.500 2.500z'],
    plan: ['Planned', 'Pegs and string. Decided, but not started.', 'M4 15V2M4 3h9l-3 3 3 3H4'],
    idea: ['Idea', 'See-through. A suggestion that may never happen.', 'M5 6a3.500 3.500 0 1 1 5 3.200Q8.500 10 8.500 11.500M8.500 14v1']};
  const esc = (s) => s.replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  const glyph = (k) => `<svg class="g" viewBox="0 0 17 17" aria-hidden="true"><path d="${KIND[k][2]}"/></svg>`;
  const items = (a) => `<ul class="items">${a.items.map(([k, t, fresh]) => `<li class="${k}">${glyph(k)}<div><span class="sr">${KIND[k][0]}: </span>${esc(t)}${fresh ? ' <span class="fresh">Next update</span>' : ''}</div></li>`).join('')}</ul>`;
  const count = (k) => D.areas.filter(a => a.status === k).length;
  $('#play').href = D.play;

  // ---- written list: always complete, works without 3D
  $('#list').innerHTML = `<p>What is in the game, what is being built, and what is only an idea. ${D.next ? `Things marked <span class="fresh">Next update</span> are built and arrive with ${esc(D.next)}.` : ""}</p><p>Last changed ${esc(D.updated)}. Plans change, and ideas are not promises.</p>` +
    ['now', 'plan', 'idea', 'done'].map(k => `<div class="group ${k}"><h2>${glyph(k)}${KIND[k][0]}</h2><p>${KIND[k][1].split('. ').slice(1).join('. ')}</p><div class="areas">${D.areas.filter(a => a.status === k).map(a => `<article><h3>${esc(a.name)}</h3><p class="hook">${esc(a.hook)}</p>${items(a)}<button class="see" type="button" data-go="${a.id}">See it in the valley<span class="sr">: ${esc(a.name)}</span></button></article>`).join('')}</div></div>`).join('');

  // ---- 3D view
  let ready = null, chosen = null, only = null, failed = false; const tags = {}, sizes = {};
  const load = (src) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.body.append(s); });
  const can3d = () => { try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; } };
  async function prepare() {
    await Promise.all([load('vendor/three.js'), load('assets/models.js')]); await load('engine.js'); await load('valley.js');
    $('#key').innerHTML = Object.keys(KIND).map(k => `<button type="button" class="${k}" data-only="${k}" aria-pressed="false" title="${KIND[k][1]}">${glyph(k)}${KIND[k][0]} <small>${count(k)}</small></button>`).join('');
    for (const a of D.areas) { const b = document.createElement('button'); b.type = 'button'; b.className = 'tag ' + a.status; b.innerHTML = `${glyph(a.status)}<span>${esc(a.name)}</span>`; b.setAttribute('aria-label', `${a.name}, ${KIND[a.status][0]}`); b.setAttribute('aria-pressed', 'false'); b.onclick = () => open(a.id); $('#labels').append(b); tags[a.id] = b; }
    await document.fonts.ready; Valley.still(calm);
    await new Promise(r => setTimeout(r, 30)); await Valley.init($('#view'), D.areas, {pick: open, empty: () => {}, bell: ring, labels: place, slow: () => { if (!calm && !sessionStorage.stay) { show('list'); note('The valley was running slowly here, so this is the written list. You can still open the valley above.'); } }});
    for (const id in tags) sizes[id] = [tags[id].offsetWidth, tags[id].offsetHeight];
    $('#wait').hidden = true;
  }
  function note(t) { let n = $('#note'); if (!n) { n = document.createElement('p'); n.id = 'note'; n.className = 'hook'; n.setAttribute('role', 'status'); n.style.marginBottom = '1em'; $('#list').prepend(n); } n.textContent = t; }
  async function show(v, id) {
    const w = v === 'valley'; document.body.classList.toggle('world', w); $('#valley').hidden = !w; $('#list').hidden = w; $('#toValley').setAttribute('aria-pressed', w); $('#toList').setAttribute('aria-pressed', !w);
    if (!w) { if (window.Valley) Valley.run(false); return; }
    try { ready ||= prepare(); await ready; } catch (e) { console.error(e); failed = true; $('#toValley').hidden = true; document.querySelectorAll('.see').forEach(b => b.hidden = true); show('list'); note('The 3D valley could not start on this device, so here is the written list. It says the same things.'); return; }
    if ($('#valley').hidden) return; dispatchEvent(new Event('resize')); Valley.run(true); if (id) open(id);
  }
  function open(id) {
    const a = D.areas.find(q => q.id === id); if (!a) return close(); chosen = id; for (const k in tags) tags[k].setAttribute('aria-pressed', k === id);
    const c = $('#card'), i = D.areas.indexOf(a), n = D.areas.length; c.innerHTML = `<button class="x" type="button" aria-label="Close">✕</button><span class="mark ${a.status}">${glyph(a.status)}${KIND[a.status][0]}</span><h2>${esc(a.name)}</h2><p class="hook">${esc(a.hook)}</p>${items(a)}<div class="steps"><button type="button" data-step="${D.areas[(i + n - 1) % n].id}">Previous</button><button type="button" data-step="${D.areas[(i + 1) % n].id}">Next</button></div>`;
    c.hidden = false; c.scrollTop = 0; document.body.classList.add('carding'); inset(); Valley.go(id); history.replaceState(null, '', '#' + id);
  }
  function close() { chosen = null; $('#card').hidden = true; document.body.classList.remove('carding'); for (const k in tags) tags[k].setAttribute('aria-pressed', 'false'); inset(); history.replaceState(null, '', location.pathname + location.search); }
  function inset() { const c = $('#card'); if (c.hidden) Valley.inset(0, 0); else phone.matches ? Valley.inset(0, c.offsetHeight - 60) : Valley.inset(innerWidth > 1000 ? 392 : 300, 0); }
  function place(ps, dist) {                                  // nearest names win; crowded ones shrink to their symbol
    const used = [], W = innerWidth, topEdge = phone.matches ? 112 : 84, cardL = !$('#card').hidden && !phone.matches ? $('#card').offsetLeft : W, floor = !$('#card').hidden && phone.matches ? $('#card').offsetTop : innerHeight;
    const hit = (r) => used.some(u => r[0] < u[2] && r[2] > u[0] && r[1] < u[3] && r[3] > u[1]);
    ps.sort((a, b) => (b.id === chosen) - (a.id === chosen) || a.d - b.d);
    for (const p of ps) { if (p.id === chosen && p.on) p.y = Math.max(p.y, topEdge + 46); const b = tags[p.id], a = D.areas.find(q => q.id === p.id);
      if (only && a.status === only && p.front) { const half = (sizes[p.id]?.[0] || 120) / 2 + 8; p.x = Math.min(W - half, Math.max(half, p.x)); p.y = Math.min(innerHeight - (phone.matches ? 120 : 70), Math.max(phone.matches && p.x > W - 190 ? 335 : topEdge + 66, p.y)); p.on = true; }   // while a filter is on, places out of view wait at the edge
      let ok = p.on && (!only || a.status === only) && p.y > topEdge && p.x < cardL && p.y < floor, small = false;
      if (ok) { const [w, h] = sizes[p.id] || [120, 32], box = (w) => [p.x - w / 2 - 3, p.y - h - 17, p.x + w / 2 + 3, p.y - 12]; let r = box(w); small = phone.matches && dist > 200 && p.id !== chosen && !only || hit(r) || r[0] < 0 || r[2] > cardL; if (small) { r = box(32); if (hit(r)) ok = false; } if (ok) { used.push(r); b.style.transform = `translate(${Math.round(p.x)}px, ${Math.round(p.y - 14)}px) translate(-50%, -100%)`; } }
      b.classList.toggle('off', !ok); b.classList.toggle('small', small); }
  }
  let ac; function ring() { Valley.ring(); try { ac ||= new AudioContext(); const t = ac.currentTime; for (const [f, g, d] of [[98, .2, 5], [196.500, .12, 4], [235, .09, 3], [294, .06, 2.200], [523, .03, 1.200]]) { const o = ac.createOscillator(), v = ac.createGain(); o.frequency.value = f; v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + .008); v.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(v).connect(ac.destination); o.start(t); o.stop(t + d); } } catch { /* silence is fine */ } }

  document.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.go) { scrollTo(0, 0); sessionStorage.stay = 1; show('valley', b.dataset.go); } else if (b.dataset.step) { open(b.dataset.step); $('#card').querySelector(`.steps button:${b.previousElementSibling ? 'last' : 'first'}-child`).focus(); } else if (b.classList.contains('x')) { const id = chosen; close(); tags[id]?.focus(); }
    else if (b.dataset.only) { only = only === b.dataset.only ? null : b.dataset.only; document.querySelectorAll('[data-only]').forEach(q => q.setAttribute('aria-pressed', q.dataset.only === only)); if (chosen) close(); Valley.go(null); } });
  $('#toValley').onclick = () => { sessionStorage.stay = 1; scrollTo(0, 0); show('valley'); }; $('#toList').onclick = () => show('list');
  $('#nearer').onclick = () => Valley.zoom(.8); $('#farther').onclick = () => Valley.zoom(1.25); $('#home').onclick = () => { close(); Valley.go(null); };
  $('#dusk').onclick = (e) => { const on = e.currentTarget.getAttribute('aria-pressed') !== 'true'; e.currentTarget.setAttribute('aria-pressed', on); e.currentTarget.textContent = on ? 'Day' : 'Dusk'; Valley.night(on); };
  document.querySelector('.skip').onclick = () => { show('list'); $('#list').focus(); };
  addEventListener('keydown', e => { if (e.key === 'Escape' && chosen) { const id = chosen; close(); tags[id]?.focus(); } }); addEventListener('resize', () => window.Valley && ready && $('#wait').hidden && inset());
  document.addEventListener('visibilitychange', () => { if (window.Valley && !$('#valley').hidden && $('#wait').hidden) Valley.run(!document.hidden); });

  addEventListener('hashchange', () => { const id = location.hash.slice(1); if (id === 'list') show('list'); else if (tags[id] && !$('#valley').hidden) open(id); });
  const h = location.hash.slice(1), weak = navigator.connection?.saveData || (navigator.deviceMemory && navigator.deviceMemory <= 2) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2);
  if (!can3d()) { $('#toValley').hidden = true; document.querySelectorAll('.see').forEach(b => b.hidden = true); show('list'); note('This device cannot draw the 3D valley, so here is the written list. It says the same things.'); }
  else show(h === 'list' || weak && !D.areas.some(a => a.id === h) ? 'list' : 'valley', D.areas.some(a => a.id === h) ? h : null);
})();
