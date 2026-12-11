(function () {
  const E = window.ENCUESTA;
  const CLAVE = 'encuesta_sj_v4_borrador';
  const MESES = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const ESPECIALES = [['97', 'No aplica'], ['98', 'No sabe'], ['99', 'No responde']];
  const $ = (id) => document.getElementById(id);
  const h = (tag, attrs = {}, ...hijos) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === 'class') e.className = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else if (v !== undefined && v !== null && v !== false) e.setAttribute(k, v === true ? '' : v);
    }
    for (const x of hijos.flat()) if (x !== null && x !== undefined && x !== false) e.append(x.nodeType ? x : document.createTextNode(x));
    return e;
  };

  // Pantallas: una por grupo del cuestionario, más el cierre
  const GRUPOS = [...E.GRUPOS, { ...E.CIERRE, m: 'Q' }];
  const MODS = [...E.MODULOS, { c: 'Q', t: 'Cierre' }];
  const PREG = {};
  GRUPOS.forEach((g) => [...(g.once || []), ...((g.rep && g.rep.q) || [])].forEach((q) => { PREG[q.c] = q; }));

  let datos = {};
  try { datos = JSON.parse(localStorage.getItem(CLAVE) || '{}') || {}; } catch { datos = {}; }
  let habiaBorrador = !!datos.I1;
  const hoy = () => new Date().toISOString().slice(0, 10);
  if (!datos.I2_fecha) datos.I2_fecha = hoy();
  let paso = -1;
  let direccion = 1;
  // Modo revisor: recorre todas las pantallas sin validar ni guardar
  let revisor = false;
  let datosReales = null;

  let t;
  const guardarBorrador = () => {
    if (revisor) return;
    clearTimeout(t);
    t = setTimeout(() => { try { localStorage.setItem(CLAVE, JSON.stringify(datos)); } catch {} }, 250);
  };

  // ---------- Filtros y saltos ----------
  const filas = (c) => (Array.isArray(datos[c]) ? datos[c] : []);
  const CONDICIONES = {
    riego: () => filas('A2').some((p) => p['A2.4'] === '1'),   // A2.4: sin parcelas con riego se omite T3
    animales: () => filas('A6').length > 0                       // A6: sin animales se omiten A7 a A9 y E10
  };
  const visible = (g) => revisor || !g.si || CONDICIONES[g.si]();
  const sinConsentimiento = () => !revisor && datos.I7 === '2';
  const sinCredito = () => !revisor && datos['T9.1'] === '2';

  function ocultasEn(obj, preguntas) {
    const oc = new Set();
    if (revisor) return oc;
    for (const q of preguntas) {
      if (!q.salto || !q.salto.oculta) continue;
      const v = obj[q.partes[0].k];
      if (v !== undefined && v !== '' && q.salto.si.includes(String(v))) q.salto.oculta.forEach((x) => oc.add(x));
    }
    return oc;
  }

  function borrarRespuestas(obj, q) {
    q.partes.forEach((p) => delete obj[p.k]);
    delete obj[`${q.c}_esp`];
  }

  // ---------- Etiquetas de filas (listas que remiten a otra tabla) ----------
  const opcion = (cod, v) => {
    const p = PREG[cod] && PREG[cod].partes[0];
    const o = p && p.o && p.o.find((x) => x[0] === String(v));
    return o ? o[1] : '';
  };
  const ETIQUETA = {
    S1: (r, i) => `${i + 1}. ${opcion('S1.1', r['S1.1']) || 'Miembro'}${r['S1.3'] ? `, ${r['S1.3']} años` : ''}`,
    A2: (r, i) => `Parcela ${r['A2.1'] || i + 1}${r['A2.2'] ? ` · ${r['A2.2']} ha` : ''}`,
    A3: (r, i) => `${r['A3.2'] || `Cultivo ${i + 1}`}${r['A3.1'] ? ` · ${etiquetaRef(r['A3.1'])}` : ''}`,
    A6: (r, i) => opcion('A6.0', r['A6.0']) || `Categoría ${i + 1}`,
    A8: (r, i) => opcion('A8.1', r['A8.1']) || `Producto ${i + 1}`,
    T5: (r, i) => r['T5.1'] || `Producto ${i + 1}`
  };
  function etiquetaRef(v) {
    const [g, n] = String(v || '').split(':');
    const r = filas(g)[Number(n) - 1];
    return r && ETIQUETA[g] ? ETIQUETA[g](r, Number(n) - 1) : '';
  }

  // ---------- Controles ----------
  function numero(obj, p) {
    const attrs = { class: 'input', type: 'number', inputmode: 'decimal', step: p.step || 'any', value: obj[p.k] ?? '', placeholder: p.ph || '' };
    if (p.min !== null) attrs.min = p.min ?? 0;
    if (p.max !== undefined) attrs.max = p.max;
    const inp = h('input', attrs);
    inp.addEventListener('input', () => { obj[p.k] = inp.value; guardarBorrador(); });
    return p.u ? h('div', { class: 'unit' }, inp, h('span', {}, p.u)) : inp;
  }

  function texto(obj, p, tipo = 'text') {
    const inp = h('input', { class: 'input', type: tipo, value: obj[p.k] ?? '', placeholder: p.ph || '' });
    inp.addEventListener('input', () => { obj[p.k] = inp.value; guardarBorrador(); });
    return inp;
  }

  function area(obj, p) {
    const a = h('textarea', { class: 'area', placeholder: p.ph || '' });
    a.value = obj[p.k] || '';
    a.addEventListener('input', () => { obj[p.k] = a.value; guardarBorrador(); });
    return a;
  }

  // Una opción: segmentado si son pocas y cortas; si no, lista con su código
  function unaOpcion(obj, p, alCambiar) {
    const corto = p.o.length <= 4 && p.o.reduce((s, o) => s + o[1].length, 0) <= 34;
    const cont = h('div', { class: corto ? 'seg' : 'list' });
    p.o.forEach(([cod, l]) => {
      const b = h('button', { type: 'button', class: String(obj[p.k]) === cod ? 'on' : '' }, corto ? null : h('span', { class: 'n' }, cod), l);
      b.onclick = () => {
        obj[p.k] = String(obj[p.k]) === cod ? '' : cod;
        [...cont.children].forEach((x, i) => x.classList.toggle('on', p.o[i][0] === obj[p.k]));
        guardarBorrador();
        if (alCambiar) alCambiar();
      };
      cont.append(b);
    });
    return cont;
  }

  function variasOpciones(obj, p, opciones) {
    if (!Array.isArray(obj[p.k])) obj[p.k] = [];
    const cont = h('div', { class: 'chips' });
    opciones.forEach(([cod, l]) => {
      const b = h('button', { type: 'button', class: obj[p.k].includes(cod) ? 'on' : '' }, l);
      b.onclick = () => {
        const i = obj[p.k].indexOf(cod);
        if (i >= 0) obj[p.k].splice(i, 1); else obj[p.k].push(cod);
        b.classList.toggle('on', i < 0);
        guardarBorrador();
      };
      cont.append(b);
    });
    return cont;
  }

  function referencia(obj, p) {
    const grupos = Array.isArray(p.de) ? p.de : [p.de];
    const ops = grupos.flatMap((g) => filas(g).map((r, i) => [`${g}:${i + 1}`, ETIQUETA[g](r, i)]));
    if (!ops.length) return h('div', { class: 'aviso' }, `Primero registra las filas de ${grupos.join(' o ')}.`);
    const s = h('select', { class: 'select' }, h('option', { value: '' }, 'Elegir…'),
      ...ops.map(([v, l]) => h('option', { value: v, selected: obj[p.k] === v }, l)));
    s.addEventListener('change', () => { obj[p.k] = s.value; guardarBorrador(); });
    return s;
  }

  function geo(obj, p) {
    if (!obj[p.k] || typeof obj[p.k] !== 'object') obj[p.k] = {};
    const g = obj[p.k];
    const inputs = {};
    const campo = (k, ph, u) => {
      const box = numero(g, { k, ph, u, min: null });
      inputs[k] = box.tagName === 'INPUT' ? box : box.querySelector('input');
      return box;
    };
    const fila = h('div', { class: 'parts three' }, campo('lat', 'Latitud'), campo('lon', 'Longitud'), campo('alt', 'Altitud', 'm'));
    const btn = h('button', { class: 'btn small', type: 'button' }, 'Leer GPS del equipo');
    btn.onclick = () => {
      if (!navigator.geolocation) { btn.textContent = 'Sin GPS en este equipo'; return; }
      btn.textContent = 'Buscando…';
      navigator.geolocation.getCurrentPosition((pos) => {
        g.lat = pos.coords.latitude.toFixed(6); g.lon = pos.coords.longitude.toFixed(6);
        if (pos.coords.altitude !== null) g.alt = Math.round(pos.coords.altitude);
        for (const k of ['lat', 'lon', 'alt']) if (g[k] !== undefined) inputs[k].value = g[k];
        btn.textContent = 'Ubicación registrada'; guardarBorrador();
      }, () => { btn.textContent = 'No se pudo obtener'; }, { enableHighAccuracy: true, timeout: 15000 });
    };
    return h('div', { class: 'stack' }, fila, btn);
  }

  function parte(obj, p, alCambiar) {
    switch (p.t) {
      case 'one': return unaOpcion(obj, p, alCambiar);
      case 'multi': return variasOpciones(obj, p, p.o);
      case 'meses': return variasOpciones(obj, p, MESES.map((m, i) => [String(i + 1), m]));
      case 'num': {
        const box = numero(obj, p);
        if (alCambiar) (box.tagName === 'INPUT' ? box : box.querySelector('input')).addEventListener('change', alCambiar);
        return box;
      }
      case 'date': return texto(obj, p, 'date');
      case 'area': return area(obj, p);
      case 'geo': return geo(obj, p);
      case 'ref': return referencia(obj, p);
      default: return texto(obj, p);
    }
  }

  // Códigos especiales 97, 98 y 99 (normas de aplicación)
  function especiales(obj, q) {
    const k = `${q.c}_esp`;
    const cont = h('div', { class: 'esp' });
    ESPECIALES.forEach(([cod, l]) => {
      const b = h('button', { type: 'button', class: obj[k] === cod ? 'on' : '' }, l);
      b.onclick = () => {
        obj[k] = obj[k] === cod ? '' : cod;
        [...cont.children].forEach((x, i) => x.classList.toggle('on', ESPECIALES[i][0] === obj[k]));
        guardarBorrador();
      };
      cont.append(b);
    });
    return cont;
  }

  function pregunta(obj, q, redibujar) {
    const conSalto = q.salto ? redibujar : null;
    const simples = q.partes.every((p) => p.t === 'num' || p.t === 'text');
    const cuerpo = q.partes.length === 1
      ? parte(obj, q.partes[0], conSalto)
      : h('div', { class: `parts${simples ? (q.partes.length === 3 ? ' three' : '') : ' stack'}` },
        q.partes.map((p) => h('div', { class: 'part' }, p.l ? h('div', { class: 'sublabel' }, p.l) : null, parte(obj, p, conSalto))));
    const sinEspeciales = q.c === 'I1' || q.c === 'I7' || q.c.startsWith('Q') || /\.0$/.test(q.c);
    return h('div', { class: 'q' },
      h('div', { class: 'qhead' }, h('span', { class: 'code' }, q.c), h('span', { class: 'qtext' }, q.p)),
      q.nota ? h('div', { class: 'nota' }, q.nota) : null,
      cuerpo,
      sinEspeciales ? null : especiales(obj, q));
  }

  function listaPreguntas(obj, preguntas, redibujar) {
    const oc = ocultasEn(obj, preguntas);
    return preguntas.filter((q) => {
      if (oc.has(q.c)) { borrarRespuestas(obj, q); return false; }
      return true;
    }).map((q) => pregunta(obj, q, redibujar));
  }

  // ---------- Filas de una tabla ----------
  function sincronizarFilas(g) {
    if (!Array.isArray(datos[g.c])) datos[g.c] = [];
    const lista = datos[g.c];
    const meta = g.rep.de ? filas(g.rep.de).length : g.rep.fijas ? g.rep.fijas.length : null;
    if (meta !== null) {
      while (lista.length < meta) lista.push({});
      lista.length = meta;
    }
    if (revisor && !lista.length) lista.push({});
    return lista;
  }

  function tituloFila(g, i) {
    if (g.rep.fijas) return g.rep.fijas[i];
    if (g.rep.de) return ETIQUETA[g.rep.de](filas(g.rep.de)[i] || {}, i);
    const r = datos[g.c][i];
    if (ETIQUETA[g.c]) return ETIQUETA[g.c](r, i);
    if (g.c === 'A7') return opcion('A7.0', r['A7.0']) || `Especie ${i + 1}`;
    return `Fila ${i + 1}`;
  }

  function tabla(g, redibujar) {
    const lista = sincronizarFilas(g);
    const cont = h('div', { class: 'rep' });
    if (g.rep.de && !lista.length) {
      cont.append(h('div', { class: 'aviso' }, `Esta tabla lleva una fila por cada registro de ${g.rep.de}. Primero completa ${g.rep.de}.`));
      return cont;
    }
    const libre = !g.rep.de && !g.rep.fijas;
    const algunaAbierta = [...abiertas].some((k) => k.startsWith(`${g.c}:`));
    lista.forEach((fila, i) => {
      const clave = `${g.c}:${i}`;
      if (!algunaAbierta && i === 0) abiertas.add(clave);
      let quitar = null;
      if (libre) {
        quitar = h('button', { type: 'button', class: 'quitar' }, 'Quitar');
        quitar.onclick = (ev) => { ev.preventDefault(); lista.splice(i, 1); guardarBorrador(); redibujar(); };
      }
      cont.append(h('details', { class: 'fila', open: abiertas.has(clave) },
        h('summary', { onclick: (ev) => { if (ev.currentTarget.parentNode.open) abiertas.delete(clave); else abiertas.add(clave); } },
          h('span', { class: 'fn' }, `${i + 1}`), h('span', { class: 'ft' }, tituloFila(g, i).replace(/^\d+\.\s*/, '')), quitar),
        h('div', { class: 'fila-cuerpo' }, listaPreguntas(fila, g.rep.q, redibujar))));
    });
    if (libre && (!g.rep.max || lista.length < g.rep.max)) {
      const add = h('button', { class: 'btn add', type: 'button' }, g.rep.add || 'Agregar fila');
      add.onclick = () => { lista.push({}); abiertas.add(`${g.c}:${lista.length - 1}`); guardarBorrador(); redibujar(); };
      cont.append(add);
    }
    return cont;
  }
  const abiertas = new Set();

  // ---------- Navegación ----------
  const pantallas = () => GRUPOS.filter(visible);
  const steps = $('steps');
  MODS.forEach((m) => {
    const b = h('button', { type: 'button', title: m.t }, m.c === 'Q' ? 'Cierre' : m.c);
    b.onclick = () => {
      if (paso < 0 || sinConsentimiento() || validar()) return;
      const j = pantallas().findIndex((g) => g.m === m.c);
      if (j >= 0) { direccion = j >= paso ? 1 : -1; paso = j; render(); }
    };
    steps.append(b);
  });

  function cabecera(titulo, meta) {
    $('head').innerHTML = '';
    $('head').append(h('h1', {}, titulo));
    if (meta) $('head').append(h('p', { class: 'meta' }, meta));
  }
  const progreso = (f) => { $('bar').style.transform = `scaleX(${f})`; };

  function validar() {
    if (revisor) return '';
    const g = pantallas()[paso];
    if (!g || g.c !== 'I') return '';
    if (!String(datos.I1 || '').trim()) return 'Escribe el código de la finca (I1).';
    if (!datos.I7) return 'Registra la respuesta al consentimiento (I7).';
    return '';
  }

  function inicio() {
    paso = -1;
    const total = E.GRUPOS.reduce((s, g) => s + (g.once || []).length + (g.rep ? g.rep.q.filter((q) => !/\.0$/.test(q.c) || q.c === 'A6.0').length : 0), 0);
    cabecera('Cuestionario a familias productoras de San Joaquín');
    $('dotsWrap').classList.add('off');
    progreso(0);
    $('card').classList.add('bare');
    $('nav').style.display = 'none';
    const btn = h('button', { class: 'breathe', type: 'button' }, habiaBorrador ? 'Continuar' : 'Iniciar');
    btn.onclick = () => {
      const n = pantallas().length;
      paso = habiaBorrador && datos._paso ? Math.min(datos._paso, n - 1) : 0;
      direccion = 1; render();
    };
    $('body').innerHTML = '';
    const rev = h('button', { class: 'breathe desfase', type: 'button' }, 'Modo revisor');
    rev.onclick = entrarRevisor;
    $('body').append(h('div', { class: 'inicio' }, h('div', { class: 'circulos' }, btn, rev),
      h('p', { class: 'meta' }, `${total} preguntas · ${E.MODULOS.length} módulos · unos 90 minutos`)));
    $('draft').innerHTML = '';
    if (habiaBorrador) $('draft').append(h('div', { class: 'draft' }, `Hay un borrador de la finca ${datos.I1}. `,
      h('button', { type: 'button', onclick: nueva }, 'Empezar de cero')));
  }

  function entrarRevisor() {
    datosReales = datos;
    datos = { I2_fecha: hoy() };
    revisor = true;
    abiertas.clear();
    paso = 0; direccion = 1; render();
  }

  function salirRevisor() {
    if (!revisor) return;
    revisor = false;
    datos = datosReales || { I2_fecha: hoy() };
    datosReales = null;
    abiertas.clear();
  }

  function render(mantenerScroll) {
    const lista = pantallas();
    if (paso >= lista.length) paso = lista.length - 1;
    const g = lista[paso];
    const mod = MODS.find((m) => m.c === g.m);
    cabecera(g.t, `${g.m === 'Q' ? 'Cierre' : `${g.c} · ${mod.t}`} · ${paso + 1} de ${lista.length}${revisor ? ' · Modo revisor' : ''}`);
    progreso((paso + 1) / lista.length);
    $('dotsWrap').classList.remove('off');
    $('card').classList.remove('bare');
    const mi = MODS.indexOf(mod);
    [...steps.children].forEach((s, i) => { s.className = i === mi ? 'now' : i < mi ? 'pasado' : ''; });
    $('draft').innerHTML = '';

    const y = window.scrollY;
    const redibujar = () => render(true);
    const cont = h('div', { class: `viewport${mantenerScroll ? ' quieto' : direccion < 0 ? ' atras' : ''}` },
      g.u ? h('p', { class: 'unidad' }, g.u) : null,
      g.c === 'I' ? h('div', { class: 'consent' }, h('div', { class: 'sublabel' }, 'Texto de consentimiento: leer antes de I7'), E.CONSENTIMIENTO.map((p) => h('p', {}, p))) : null,
      g.once && g.once.length ? h('div', { class: 'qs' }, listaPreguntas(datos, g.once, redibujar)) : null,
      g.rep && !(g.c === 'T9' && sinCredito()) ? tabla(g, redibujar) : null,
      h('div', { class: 'err', id: 'err' }));
    $('body').innerHTML = '';
    $('body').append(cont);

    $('nav').style.display = '';
    const fin = g.c === 'I' && sinConsentimiento();
    $('next').textContent = fin ? 'Terminar' : paso === lista.length - 1 ? (revisor ? 'Terminar revisión' : 'Guardar entrevista') : 'Siguiente';
    $('next').disabled = false;
    datos._paso = paso; guardarBorrador();
    if (mantenerScroll) window.scrollTo(0, y);
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function vaciar() {
    datos = { I2_fecha: hoy() };
    habiaBorrador = false;
    abiertas.clear();
    try { localStorage.removeItem(CLAVE); } catch {}
  }

  function nueva() { vaciar(); direccion = -1; inicio(); }

  function terminarSinConsentimiento() {
    vaciar();
    $('nav').style.display = 'none';
    $('dotsWrap').classList.add('off');
    cabecera('Fin de la entrevista');
    $('body').innerHTML = '';
    $('body').append(h('div', { class: 'viewport' }, h('div', { class: 'done' },
      h('h2', {}, 'La familia no aceptó participar'),
      h('p', {}, 'Según I7, la entrevista termina aquí y no se guarda ningún dato.'),
      h('button', { class: 'btn primary', type: 'button', onclick: inicio }, 'Volver al inicio'))));
  }

  // Quita lo que no se preguntó: grupos omitidos por un filtro
  function limpio() {
    const d = JSON.parse(JSON.stringify(datos));
    delete d._paso;
    GRUPOS.filter((g) => !visible(g)).forEach((g) => {
      delete d[g.c];
      (g.once || []).forEach((q) => borrarRespuestas(d, q));
    });
    if (d['T9.1'] === '2') delete d.T9;
    d._version = E.VERSION;
    return d;
  }

  async function siguiente() {
    const e = validar();
    if (e) { $('err').textContent = e; return; }
    const lista = pantallas();
    if (lista[paso].c === 'I' && sinConsentimiento()) { terminarSinConsentimiento(); return; }
    if (paso < lista.length - 1) { paso++; direccion = 1; render(); return; }
    if (revisor) { salirRevisor(); direccion = -1; inicio(); return; }
    const btn = $('next');
    btn.disabled = true; btn.textContent = 'Guardando…';
    try {
      const res = await fetch('/api/entrevistas', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ datos: limpio() }) });
      const j = await res.json().catch(() => ({}));
      if (!res.ok || !j.ok) throw new Error(j.error || 'No se pudo guardar');
      const codigo = datos.I1;
      vaciar();
      $('nav').style.display = 'none';
      [...steps.children].forEach((s) => (s.className = 'pasado'));
      cabecera('Cuestionario San Joaquín');
      progreso(1);
      $('body').innerHTML = '';
      $('body').append(h('div', { class: 'viewport' }, h('div', { class: 'done' },
        h('h2', {}, j.actualizada ? 'Entrevista actualizada' : 'Entrevista guardada'),
        h('p', {}, `Finca ${codigo}. Quedó registrada en la base de datos.`),
        h('button', { class: 'btn primary', type: 'button', onclick: inicio }, 'Nueva entrevista'))));
    } catch (err) {
      $('err').textContent = `${err.message}. El borrador sigue guardado en este equipo; intenta de nuevo.`;
      btn.disabled = false; btn.textContent = 'Guardar entrevista';
    }
  }

  $('back').onclick = () => { if (paso > 0) { paso--; direccion = -1; render(); } else { salirRevisor(); direccion = -1; inicio(); } };
  $('next').onclick = siguiente;

  inicio();
})();
