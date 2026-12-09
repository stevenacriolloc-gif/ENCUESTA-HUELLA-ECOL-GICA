(function () {
  const B = window.ENTREVISTA.BLOQUES;
  const PREG = window.ENTREVISTA.PREGUNTAS;
  let avanceAuto = null;
  const CLAVE = 'entrevista_borrador_v1';
  const $ = (id) => document.getElementById(id);
  const h = (tag, attrs = {}, ...hijos) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === 'class') e.className = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else if (v !== undefined && v !== null) e.setAttribute(k, v);
    }
    for (const x of hijos.flat()) if (x !== null && x !== undefined) e.append(x.nodeType ? x : document.createTextNode(x));
    return e;
  };

  let datos = {};
  let paso = -1;
  try { datos = JSON.parse(localStorage.getItem(CLAVE) || '{}') || {}; } catch { datos = {}; }
  let habiaBorrador = !!datos.codigo_finca;
  if (!datos.fecha) datos.fecha = new Date().toISOString().slice(0, 10);

  let t;
  const guardarBorrador = () => {
    clearTimeout(t);
    t = setTimeout(() => { try { localStorage.setItem(CLAVE, JSON.stringify(datos)); } catch {} }, 300);
  };

  // ---------- Controles ----------
  function etiqueta(c) {
    return h('div', { class: 'label' }, c.c ? h('span', { class: 'code' }, c.c) : null, c.l);
  }

  function inputSimple(obj, k, def, compacto) {
    const tipo = def.t === 'num' ? 'number' : def.t === 'date' ? 'date' : 'text';
    const attrs = { class: 'input', type: tipo, value: obj[k] ?? '', placeholder: def.ph || '' };
    if (tipo === 'number') { attrs.inputmode = 'decimal'; attrs.step = 'any'; attrs.min = '0'; }
    const inp = h('input', attrs);
    inp.addEventListener('input', () => { obj[k] = inp.value; guardarBorrador(); });
    if (def.u) return h('div', { class: 'unit' }, inp, h('span', {}, def.u));
    return inp;
  }

  function seg(obj, k, opciones) {
    const cont = h('div', { class: 'seg' });
    opciones.forEach((op) => {
      const b = h('button', { type: 'button', class: obj[k] === op ? 'on' : '' }, op);
      b.onclick = () => {
        obj[k] = obj[k] === op ? '' : op;
        [...cont.children].forEach((x) => x.classList.toggle('on', x.textContent === obj[k]));
        guardarBorrador();
        if (obj[k] && avanceAuto) avanceAuto(obj, k);
      };
      cont.append(b);
    });
    return cont;
  }

  function multi(obj, k, opciones) {
    if (!Array.isArray(obj[k])) obj[k] = [];
    const cont = h('div', { class: 'chips' });
    opciones.forEach((op) => {
      const b = h('button', { type: 'button', class: obj[k].includes(op) ? 'on' : '' }, op);
      b.onclick = () => {
        const i = obj[k].indexOf(op);
        if (i >= 0) obj[k].splice(i, 1); else obj[k].push(op);
        b.classList.toggle('on', i < 0);
        guardarBorrador();
      };
      cont.append(b);
    });
    return cont;
  }

  function select(obj, k, opciones) {
    const s = h('select', { class: 'select' }, h('option', { value: '' }, '—'),
      ...opciones.map((o) => h('option', { value: o, ...(obj[k] === o ? { selected: '' } : {}) }, o)));
    s.addEventListener('change', () => { obj[k] = s.value; guardarBorrador(); });
    return s;
  }

  function control(obj, def) {
    switch (def.t) {
      case 'seg': return seg(obj, def.k, def.o);
      case 'multi': return multi(obj, def.k, def.o);
      case 'sel': return select(obj, def.k, def.o);
      case 'area': {
        const a = h('textarea', { class: 'area', placeholder: def.ph || '' });
        a.value = obj[def.k] || '';
        a.addEventListener('input', () => { obj[def.k] = a.value; guardarBorrador(); });
        return a;
      }
      case 'range': {
        if (obj[def.k] === undefined || obj[def.k] === '') obj[def.k] = 50;
        const val = h('div', { class: 'range-val' }, `${obj[def.k]} ${def.u || ''}`);
        const r = h('input', { class: 'range', type: 'range', min: def.min, max: def.max, step: def.step, value: obj[def.k] });
        const pintar = () => { r.style.setProperty('--p', ((r.value - def.min) / (def.max - def.min)) * 100 + '%'); val.textContent = `${r.value} ${def.u || ''}`; };
        r.addEventListener('input', () => { obj[def.k] = Number(r.value); pintar(); guardarBorrador(); });
        pintar();
        return h('div', {}, val, r);
      }
      case 'group': {
        if (!obj[def.k] || typeof obj[def.k] !== 'object') obj[def.k] = {};
        return h('div', { class: 'grid2' }, def.f.map((s) =>
          h('div', {}, h('div', { class: 'label' }, s.l), inputSimple(obj[def.k], s.k, { t: 'num', u: s.u || def.u }))));
      }
      case 'geo': {
        if (!obj[def.k] || typeof obj[def.k] !== 'object') obj[def.k] = {};
        const g = obj[def.k];
        const campos = [['lat', 'Latitud'], ['lon', 'Longitud'], ['alt', 'Altitud']];
        const inputs = {};
        const fila = h('div', { class: 'geo' }, campos.map(([k, l]) => {
          const box = inputSimple(g, k, { t: 'num', ph: l, u: k === 'alt' ? 'm s. n. m.' : undefined });
          inputs[k] = box.querySelector ? (box.querySelector('input') || box) : box;
          return box;
        }));
        const btn = h('button', { class: 'btn', type: 'button' }, 'Usar mi ubicación');
        btn.onclick = () => {
          if (!navigator.geolocation) return;
          btn.textContent = 'Buscando…';
          navigator.geolocation.getCurrentPosition((p) => {
            g.lat = p.coords.latitude.toFixed(6); g.lon = p.coords.longitude.toFixed(6);
            if (p.coords.altitude !== null) g.alt = Math.round(p.coords.altitude);
            for (const k of ['lat', 'lon', 'alt']) if (g[k] !== undefined) inputs[k].value = g[k];
            btn.textContent = 'Ubicación registrada'; guardarBorrador();
          }, () => { btn.textContent = 'No se pudo obtener'; }, { enableHighAccuracy: true, timeout: 15000 });
        };
        return h('div', {}, fila, btn);
      }
      case 'matrix': {
        if (!obj[def.k] || typeof obj[def.k] !== 'object') obj[def.k] = {};
        const m = obj[def.k];
        const cab = h('div', { class: 'mtx-row mtx-head' }, h('span', {}, ''), def.cols.map((c) => h('span', {}, `${c.l} (${c.u})`)));
        return h('div', { class: 'mtx' }, cab, def.rows.map((r) => {
          if (!m[r.k] || typeof m[r.k] !== 'object') m[r.k] = {};
          return h('div', { class: 'mtx-row' }, h('span', { class: 'mtx-l' }, r.l), def.cols.map((c) => inputSimple(m[r.k], c.k, { t: 'num' })));
        }));
      }
      case 'repeat': return repetir(obj, def);
      default: return inputSimple(obj, def.k, def);
    }
  }

  function repetir(obj, def) {
    if (!Array.isArray(obj[def.k])) obj[def.k] = [];
    const lista = obj[def.k];
    const cont = h('div', { class: 'rep' });
    const nombre = def.add.replace('Agregar ', '');
    const pintar = () => {
      cont.innerHTML = '';
      lista.forEach((item, i) => {
        const quitar = h('button', { type: 'button' }, 'Quitar');
        quitar.onclick = () => { lista.splice(i, 1); guardarBorrador(); pintar(); };
        cont.append(h('div', { class: 'rep-item' },
          h('div', { class: 'rh' }, `${nombre[0].toUpperCase()}${nombre.slice(1)} ${i + 1}`, quitar),
          def.f.map((s) => h('div', { class: 'sub2' }, h('div', { class: 'label' }, s.l), control(item, s)))));
      });
      const add = h('button', { class: 'btn ghost', type: 'button' }, `+ ${def.add}`);
      add.onclick = () => { lista.push({}); guardarBorrador(); pintar(); };
      cont.append(add);
    };
    pintar();
    return cont;
  }

  // ---------- Pantallas: una pregunta de la guía por pantalla ----------
  const P = [];
  B.forEach((b, bi) => b.campos.forEach((c) => {
    const ult = P[P.length - 1];
    if (ult && ult.bi === bi && ult.c === c.c) ult.campos.push(c);
    else P.push({ bi, c: c.c, campos: [c] });
  }));

  const steps = $('steps');
  B.forEach(() => steps.append(h('i')));
  let direccion = 1;

  function validar() {
    const ks = P[paso].campos.map((c) => c.k);
    if (ks.includes('codigo_finca') && !String(datos.codigo_finca || '').trim()) return 'Escribe el código de la finca.';
    if (ks.includes('consentimiento') && datos.consentimiento !== 'Sí') return 'Sin consentimiento informado no se puede continuar.';
    return '';
  }

  function cabecera(eyebrow, titulo, sub) {
    $('head').innerHTML = '';
    $('head').append(h('div', { class: 'eyebrow' }, eyebrow), h('h1', {}, titulo));
    if (sub) $('head').append(h('p', { class: 'sub' }, sub));
  }

  function inicio() {
    paso = -1;
    avanceAuto = null;
    cabecera('Entrevista', 'Sistemas de producción', 'Análisis de la finca familiar con enfoque sistémico');
    steps.style.opacity = 0;
    $('card').classList.add('bare');
    $('nav').style.display = 'none';
    const btn = h('button', { class: 'breathe', type: 'button' }, habiaBorrador ? 'Continuar' : 'Iniciar');
    btn.onclick = () => { paso = habiaBorrador && datos._paso ? Math.min(datos._paso, P.length - 1) : 0; direccion = 1; render(); };
    $('body').innerHTML = '';
    $('body').append(h('div', { class: 'inicio' }, btn,
      h('div', { class: 'meta' },
        h('div', {}, h('b', {}, String(P.length)), 'preguntas'),
        h('div', {}, h('b', {}, String(B.length)), 'bloques'),
        h('div', {}, h('b', {}, '60–90'), 'minutos'))));
    $('draft').innerHTML = '';
    if (habiaBorrador) $('draft').append(h('div', { class: 'draft' }, `Hay un borrador de la finca ${datos.codigo_finca}. `,
      h('button', { type: 'button', onclick: nueva }, 'Empezar de cero')));
  }

  function render() {
    const pan = P[paso], b = B[pan.bi];
    const enBloque = P.filter((x) => x.bi === pan.bi), k = enBloque.indexOf(pan) + 1;
    cabecera(`${b.n} · ${b.titulo} · ${pan.c}`, PREG[pan.c] || pan.campos[0].l, `Pregunta ${paso + 1} de ${P.length}`);
    steps.style.opacity = 1;
    [...steps.children].forEach((s, i) => { s.className = i === pan.bi ? 'now' : i < pan.bi ? 'pasado' : ''; });
    $('card').classList.remove('bare');
    $('draft').innerHTML = '';

    const solo = pan.campos.length === 1;
    const cont = h('div', { class: `viewport${direccion < 0 ? ' atras' : ''}` },
      h('div', { class: solo ? '' : 'row2' },
        pan.campos.map((c) => h('div', { class: `f${c.half ? ' half' : ''}` }, solo && c.t !== 'repeat' ? null : h('div', { class: 'label' }, c.l), control(datos, c)))),
      h('div', { class: 'err', id: 'err' }));
    $('body').innerHTML = '';
    $('body').append(cont);

    // Avance automático en preguntas de una sola opción
    avanceAuto = solo && pan.campos[0].t === 'seg'
      ? (obj, key) => setTimeout(() => { if (P[paso] === pan && !(key === 'consentimiento' && obj[key] !== 'Sí')) siguiente(); }, 380)
      : null;

    $('nav').style.display = 'flex';
    $('back').disabled = false;
    $('next').disabled = false;
    $('next').textContent = paso === P.length - 1 ? 'Guardar entrevista' : 'Siguiente';
    datos._paso = paso; guardarBorrador();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function nueva() {
    datos = { fecha: new Date().toISOString().slice(0, 10) };
    habiaBorrador = false;
    try { localStorage.removeItem(CLAVE); } catch {}
    direccion = -1; inicio();
  }

  async function siguiente() {
    const e = validar();
    if (e) { $('err').textContent = e; return; }
    if (paso < P.length - 1) { paso++; direccion = 1; render(); return; }
    const btn = $('next');
    btn.disabled = true; btn.textContent = 'Guardando…';
    try {
      const enviar = { ...datos }; delete enviar._paso;
      const res = await fetch('/api/entrevistas', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ datos: enviar }) });
      const j = await res.json().catch(() => ({}));
      if (!res.ok || !j.ok) throw new Error(j.error || 'No se pudo guardar');
      const codigo = datos.codigo_finca;
      try { localStorage.removeItem(CLAVE); } catch {}
      habiaBorrador = false;
      $('nav').style.display = 'none';
      [...steps.children].forEach((s) => (s.className = 'pasado'));
      cabecera('Entrevista', 'Sistemas de producción');
      $('body').innerHTML = '';
      $('body').append(h('div', { class: 'viewport' }, h('div', { class: 'done' },
        h('div', { class: 'ok' }),
        h('h2', {}, j.actualizada ? 'Entrevista actualizada' : 'Entrevista guardada'),
        h('p', {}, `Finca ${codigo}. Quedó registrada en la base de datos.`),
        h('button', { class: 'btn primary', type: 'button', onclick: () => { datos = { fecha: new Date().toISOString().slice(0, 10) }; inicio(); } }, 'Nueva entrevista'))));
      $('body').querySelector('.ok').innerHTML = '<svg viewBox="0 0 34 34"><path d="M8 18 l6 6 l12 -13"/></svg>';
    } catch (err) {
      $('err').textContent = `${err.message}. El borrador sigue guardado en este equipo; intenta de nuevo.`;
      btn.disabled = false; btn.textContent = 'Guardar entrevista';
    }
  }

  $('back').onclick = () => { if (paso > 0) { paso--; direccion = -1; render(); } else { direccion = -1; inicio(); } };
  $('next').onclick = siguiente;

  inicio();
})();
