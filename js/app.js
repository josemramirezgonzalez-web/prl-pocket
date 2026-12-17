/* Motor de PRL Pocket. No hace falta tocar este archivo para añadir contenido:
   el contenido está en data/. */
(function () {
  'use strict';
  const $ = (s, el) => (el || document).querySelector(s);
  const esc = MD.esc;
  const view = $('#view');
  const P = window.PRL;

  /* ---------- Índices ---------- */
  const FICHAS = {};
  P.modulos.forEach((m) => (m.fichas || []).forEach((f) => { f.modulo = m.id; FICHAS[f.id] = f; }));
  const MODS = Object.fromEntries(P.modulos.map((m) => [m.id, m]));
  const LISTAS = Object.fromEntries(P.checklists.map((c) => [c.id, c]));
  const TIPOS = {
    ley: ['t-ley', 'Legislación'],
    tecnica: ['t-tec', 'Recomendación técnica'],
    empresa: ['t-emp', 'Verificar con la empresa']
  };
  const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

  const INDICE = [];
  Object.values(FICHAS).forEach((f) => INDICE.push({
    tipo: 'ficha', id: f.id, titulo: f.titulo, sub: MODS[f.modulo].titulo, href: '#/f/' + f.id,
    t: norm(f.titulo + ' ' + (f.resumen || '')), c: norm(MD.plain(f.texto)), raw: MD.plain(f.texto)
  }));
  P.glosario.forEach((g) => INDICE.push({
    tipo: 'glosario', id: g.t, titulo: g.t, sub: 'Glosario', href: '#/glosario/' + encodeURIComponent(g.t),
    t: norm(g.t + ' ' + (g.l || '')), c: norm(g.d), raw: g.d
  }));
  P.checklists.forEach((c) => {
    const items = c.grupos.flatMap((g) => g.items.map((i) => i[1])).join(' · ');
    INDICE.push({ tipo: 'lista', id: c.id, titulo: c.titulo, sub: 'Checklist', href: '#/c/' + c.id, t: norm(c.titulo + ' ' + c.descripcion), c: norm(items), raw: items });
  });

  const FCT = P.fct || { ras: [] };
  FCT.ras.forEach((r) => r.actividades.forEach((a) => INDICE.push({
    tipo: 'fct', id: a.cod, titulo: a.cod + '. ' + a.texto, sub: 'Mi FCT · ' + r.corto, href: '#/fct/' + r.id,
    t: norm(a.cod + ' ' + a.texto + ' ' + r.tema), c: norm(MD.plain(a.como) + ' ' + r.titulo), raw: MD.plain(a.como)
  })));

  /* ---------- Buscador: sinónimos, relevancia y búsqueda flexible ---------- */
  INDICE.forEach((it) => { it.ti = norm(it.titulo); });
  const VACIAS = new Set(['de', 'la', 'el', 'en', 'y', 'o', 'los', 'las', 'del', 'al', 'para', 'con', 'por', 'un', 'una', 'que', 'se', 'su', 'sus', 'a', 'e']);
  const GRUPOS = (P.sinonimos || []).map((g) => g.map(norm));
  const reCache = {};
  function contiene(texto, alt) {
    if (alt.length > 4) return texto.includes(alt);
    // palabras cortas (cae, epi, mt…): solo al inicio de palabra, para no encontrar «caer» al buscar «cae»
    const re = reCache[alt] || (reCache[alt] = new RegExp('(^|[^a-z0-9])' + alt.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
    return re.test(texto);
  }
  function terminos(q) {
    let txt = ' ' + norm(q).replace(/\s+/g, ' ') + ' ';
    const out = [];
    // 1) expresiones de varias palabras que estén en un grupo de sinónimos
    GRUPOS.forEach((g) => g.filter((m) => m.includes(' ')).sort((x, y) => y.length - x.length).forEach((m) => {
      if (txt.includes(' ' + m + ' ')) { out.push({ base: m, alts: g }); txt = txt.replace(' ' + m + ' ', ' '); }
    }));
    // 2) palabras sueltas
    txt.trim().split(' ').filter((w) => w.length > 1 && !VACIAS.has(w)).forEach((w) => {
      const g = GRUPOS.find((gr) => gr.includes(w));
      out.push({ base: w, alts: g ? [w].concat(g.filter((x) => x !== w)) : [w] });
    });
    return out;
  }
  if (FCT.practico) INDICE.push({ tipo: 'fct', id: 'org', titulo: 'Organización de mi FCT', sub: 'Mi FCT · primer día, tutores, ficha semanal', href: '#/fct', t: norm('organizacion fct primer dia tutora ficha semanal moodle'), c: norm(MD.plain(FCT.practico)), raw: MD.plain(FCT.practico), ti: norm('Organización de mi FCT') });

  function buscar(q) {
    const terms = terminos(q);
    if (!terms.length) return { res: [], parcial: false, terms };
    const evalua = (it) => {
      let score = 0, hits = 0, primero = null;
      for (const t of terms) {
        let mejor = 0;
        for (const alt of t.alts) {
          const pes = alt === t.base ? 1 : 0.8; // la palabra escrita pesa algo más que su sinónimo
          const v = contiene(it.ti, alt) ? 12 : contiene(it.t, alt) ? 6 : contiene(it.c, alt) ? 1 : 0;
          if (v * pes > mejor) { mejor = v * pes; if (!primero) primero = alt; }
        }
        if (mejor) { hits++; score += mejor; }
      }
      if (hits && it.ti.startsWith(terms[0].base)) score += 5;
      return { score, hits, primero };
    };
    const todos = INDICE.map((it) => ({ it, ...evalua(it) }));
    let res = todos.filter((x) => x.hits === terms.length);
    let parcial = false;
    if (!res.length && terms.length > 1) { res = todos.filter((x) => x.hits > 0); parcial = true; }
    res.forEach((x) => { x.snip = snippet(x.it.raw, x.primero || terms[0].base); });
    res.sort((a, b) => b.hits - a.hits || b.score - a.score);
    return { res: res.slice(0, 80), parcial, terms };
  }
  function snippet(raw, term) {
    const n = norm(raw), i = n.indexOf(term);
    if (i < 0) return raw.slice(0, 110) + (raw.length > 110 ? '…' : '');
    const a = Math.max(0, i - 50);
    return (a ? '…' : '') + raw.slice(a, i + 80) + '…';
  }
  function marcar(texto, q) {
    let h = esc(texto);
    norm(q).split(/\s+/).filter((x) => x.length > 1).forEach((t) => {
      // resaltado aproximado sin tildes
      const re = new RegExp('(' + t.split('').map((ch) => ({ a: '[aáà]', e: '[eéè]', i: '[iíì]', o: '[oóò]', u: '[uúüù]', n: '[nñ]' }[ch] || ch.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))).join('') + ')', 'gi');
      h = h.replace(re, '<mark>$1</mark>');
    });
    return h;
  }

  /* ---------- Utilidades de interfaz ---------- */
  function setTitle(t, back) {
    $('#title').textContent = t;
    $('#btn-back').hidden = !back;
    document.title = t === 'PRL Pocket' ? 'PRL Pocket' : t + ' · PRL Pocket';
  }
  function toast(msg) {
    const el = $('#toast'); el.textContent = msg; el.classList.add('on');
    clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.remove('on'), 2200);
  }
  function chips(tipos) {
    return (tipos || []).map((t) => TIPOS[t] ? '<span class="chip ' + TIPOS[t][0] + '">' + TIPOS[t][1] + '</span>' : '').join('');
  }
  function navActivo(key) {
    document.querySelectorAll('.bottomnav a').forEach((a) => a.classList.toggle('on', a.dataset.nav === key));
  }
  function descargar(nombre, contenido, tipo) {
    const blob = new Blob([contenido], { type: tipo });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = nombre;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }
  const hoyISO = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };
  const fmtFecha = (iso) => iso ? iso.split('-').reverse().join('/') : '';
  const sello = () => hoyISO();
  async function toggleFav(tipo, id, titulo) {
    const f = await DB.get('favoritos', id);
    if (f) { await DB.del('favoritos', id); toast('Quitado de favoritos'); return false; }
    await DB.put('favoritos', { id, tipo, titulo, ts: Date.now() }); toast('Añadido a favoritos'); return true;
  }
  async function registrar(tipo, id, titulo) {
    await DB.put('historial', { id, tipo, titulo, ts: Date.now() });
    const h = await DB.all('historial');
    if (h.length > 40) { h.sort((a, b) => a.ts - b.ts); for (const x of h.slice(0, h.length - 40)) await DB.del('historial', x.id); }
  }
  function hrefDe(x) {
    if (x.tipo === 'ficha') return '#/f/' + x.id;
    if (x.tipo === 'lista') return '#/c/' + x.id;
    if (x.tipo === 'fct') return '#/fct';
    if (x.tipo === 'glosario') return '#/glosario/' + encodeURIComponent(x.id);
    return '#/';
  }
  function filaEnlace(href, titulo, sub) {
    return '<a class="row" href="' + href + '"><span class="row-t">' + esc(titulo) + '</span>' + (sub ? '<span class="row-s">' + esc(sub) + '</span>' : '') + '</a>';
  }

  /* ---------- Vistas ---------- */
  const V = {};

  V.inicio = async () => {
    setTitle('PRL Pocket', false); navActivo('inicio');
    const [favs, hist] = await Promise.all([DB.all('favoritos'), DB.all('historial')]);
    favs.sort((a, b) => b.ts - a.ts); hist.sort((a, b) => b.ts - a.ts);
    const tiles = (FCT.ras.length ? '<a class="tile tile-fct" href="#/fct"><span class="tile-i">RA</span><span class="tile-t">Mi FCT</span><span class="tile-n">Resultados de aprendizaje</span></a>' : '') + P.modulos.map((m) => '<a class="tile" href="#/m/' + m.id + '"><span class="tile-i">' + m.icono + '</span><span class="tile-t">' + esc(m.titulo) + '</span><span class="tile-n">' + m.fichas.length + ' fichas</span></a>').join('')
      + '<a class="tile" href="#/checklists"><span class="tile-i">☑</span><span class="tile-t">Checklists</span><span class="tile-n">' + P.checklists.length + ' listas</span></a>'
      + '<a class="tile" href="#/diario"><span class="tile-i">✎</span><span class="tile-t">Diario FCT</span><span class="tile-n">Registro local</span></a>'
      + (window.INV ? '<a class="tile" href="#/inv"><span class="tile-i">⛑</span><span class="tile-t">Inventario</span><span class="tile-n">Emergencias y altura</span></a>' : '')
      + (window.OBS ? '<a class="tile" href="#/obs"><span class="tile-i">◉</span><span class="tile-t">Observaciones</span><span class="tile-n">Foto y análisis guiado</span></a>' : '')
      + '<a class="tile" href="#/glosario"><span class="tile-i">Az</span><span class="tile-t">Glosario</span><span class="tile-n">' + P.glosario.length + ' términos</span></a>';
    view.innerHTML =
      '<form class="search-home" id="f-home" role="search"><input id="q-home" type="search" placeholder="Buscar en fichas, glosario y listas" autocomplete="off" enterkeyhint="search"><button class="btn">Buscar</button></form>' +
      '<nav class="quick" aria-label="En el trabajo"><a href="#/c/visita">Preparar visita</a><a href="#/c/observacion">Observación</a><a href="#/c/inspeccion">Inspección</a><a href="#/diario/nuevo">+ Diario</a>' + (window.OBS ? '<a href="#/obs/nueva">+ Observación</a>' : '') + (window.SEMANA ? '<a href="#/semana/actual">Ficha semanal</a>' : '') + (window.INV ? '<a href="#/inv">Inventario</a>' : '') + '</nav>' +
      '<div class="grid">' + tiles + '</div>' +
      '<section class="card"><h2>Favoritos</h2>' + (favs.length ? favs.slice(0, 6).map((x) => filaEnlace(hrefDe(x), x.titulo, x.tipo === 'ficha' ? 'Ficha' : x.tipo === 'lista' ? 'Checklist' : 'Glosario')).join('') + (favs.length > 6 ? '<a class="more" href="#/favoritos">Ver todos (' + favs.length + ')</a>' : '') : '<p class="muted">Pulsa ☆ en cualquier ficha para guardarla aquí.</p>') + '</section>' +
      '<section class="card"><h2>Últimas consultas</h2>' + (hist.length ? hist.slice(0, 6).map((x) => filaEnlace(hrefDe(x), x.titulo, new Date(x.ts).toLocaleDateString('es-ES'))).join('') + '<a class="more" href="#/historial">Ver historial</a>' : '<p class="muted">Aún no has consultado ninguna ficha.</p>') + '</section>' +
      '<p class="muted small pad">Fichas: ' + chips(['ley']) + chips(['tecnica']) + chips(['empresa']) + ' · Material de estudio, no sustituye a los procedimientos de la empresa.</p>';
    $('#f-home').addEventListener('submit', (e) => { e.preventDefault(); location.hash = '#/buscar/' + encodeURIComponent($('#q-home').value); });
  };

  V.modulo = async (id) => {
    const m = MODS[id]; if (!m) return V.noexiste();
    setTitle(m.titulo, true); navActivo('inicio');
    view.innerHTML = '<section class="intro"><p>' + esc(m.descripcion) + '</p></section>' +
      '<div class="list">' + m.fichas.map((f) => '<a class="item" href="#/f/' + f.id + '"><span class="item-t">' + esc(f.titulo) + '</span><span class="item-s">' + esc(f.resumen || '') + '</span><span class="chips">' + chips(f.tipos) + '</span></a>').join('') + '</div>' +
      (m.listas ? '<section class="card"><h2>Checklists relacionadas</h2>' + m.listas.map((l) => LISTAS[l] ? filaEnlace('#/c/' + l, LISTAS[l].titulo) : '').join('') + '</section>' : '');
  };

  V.ficha = async (id) => {
    const f = FICHAS[id]; if (!f) return V.noexiste();
    const m = MODS[f.modulo];
    setTitle(m.titulo, true); navActivo('inicio');
    const fav = await DB.get('favoritos', id);
    const normas = (f.normas || []).map((k) => {
      const n = P.normas[k]; if (!n) return '<li>' + esc(k) + ' <span class="badge b-no">no catalogada</span></li>';
      return '<li>' + esc(n.cita) + ' <span class="badge ' + (n.estado === 'verificada' ? 'b-ok">verificada ' + esc(n.comprobada) : n.estado === 'derogada' ? 'b-no">derogada (comprobado ' + esc(n.comprobada) + ')' : 'b-no">no verificada') + '</span></li>';
    }).join('');
    const idx = m.fichas.indexOf(f), prev = m.fichas[idx - 1], next = m.fichas[idx + 1];
    view.innerHTML = '<article class="ficha">' +
      '<div class="ficha-h"><h2>' + esc(f.titulo) + '</h2><button class="fav ' + (fav ? 'on' : '') + '" id="b-fav" aria-label="Favorito">' + (fav ? '★' : '☆') + '</button></div>' +
      '<div class="chips">' + chips(f.tipos) + '</div>' +
      (f.resumen ? '<p class="lead">' + esc(f.resumen) + '</p>' : '') +
      '<div class="md">' + MD.render(f.texto) + '</div>' +
      (normas ? '<section class="refs"><h3>Normativa y referencias citadas</h3><ul>' + normas + '</ul><p class="muted small">«No verificada»: comprueba la versión consolidada en www.boe.es antes de citarla en un informe.</p></section>' : '') +
      (f.listas ? '<section class="refs"><h3>Checklists</h3>' + f.listas.map((l) => LISTAS[l] ? filaEnlace('#/c/' + l, LISTAS[l].titulo) : '').join('') + '</section>' : '') +
      '<nav class="pager">' + (prev ? '<a class="btn ghost" href="#/f/' + prev.id + '">‹ Anterior</a>' : '<span></span>') + (next ? '<a class="btn ghost" href="#/f/' + next.id + '">Siguiente ›</a>' : '<span></span>') + '</nav>' +
      '</article>';
    const hs = view.querySelectorAll('.md h3');
    if (hs.length >= 3) {
      const nav = document.createElement('nav'); nav.className = 'toc'; nav.setAttribute('aria-label', 'En esta ficha');
      hs.forEach((h) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = h.textContent; b.addEventListener('click', () => h.scrollIntoView({ behavior: 'smooth', block: 'start' })); nav.appendChild(b); });
      const md = view.querySelector('.ficha .md'); md.parentNode.insertBefore(nav, md);
    }
    $('#b-fav').addEventListener('click', async (e) => {
      const on = await toggleFav('ficha', id, f.titulo);
      e.target.classList.toggle('on', on); e.target.textContent = on ? '★' : '☆';
    });
    registrar('ficha', id, f.titulo);
  };

  V.buscar = async (q) => {
    q = q || '';
    setTitle('Buscar', false); navActivo('buscar');
    view.innerHTML = '<form class="search-home" id="f-q" role="search"><input id="q" type="search" placeholder="Ej.: consignación, arnés, simulacro, CAE" value="' + esc(q) + '" autocomplete="off" enterkeyhint="search"></form><div id="res"></div>';
    const input = $('#q'), res = $('#res');
    const pintar = () => {
      const v = input.value.trim();
      if (v.length < 2) { res.innerHTML = '<p class="muted pad">Escribe al menos dos letras. La búsqueda funciona sin conexión y no distingue tildes.</p>'; return; }
      const { res: r, parcial, terms } = buscar(v);
      const sin = terms.filter((t) => t.alts.length > 1).map((t) => t.base);
      const GRUPO = [['ficha', 'Fichas'], ['fct', 'Mi FCT'], ['lista', 'Checklists'], ['glosario', 'Glosario']];
      res.innerHTML = '<p class="muted pad">' + r.length + ' resultado' + (r.length === 1 ? '' : 's') +
        (parcial ? ' · <b>ninguno contiene todas las palabras</b>; se muestran los que contienen alguna' : '') +
        (sin.length ? ' · incluye sinónimos de: ' + esc(sin.join(', ')) : '') + '</p>' +
        GRUPO.map(([tipo, nom]) => {
          const g = r.filter((x) => x.it.tipo === tipo); if (!g.length) return '';
          return '<h3 class="grp-h">' + nom + ' <span class="muted">(' + g.length + ')</span></h3>' + g.map(({ it, snip }) =>
            '<a class="item" href="' + it.href + '"><span class="item-t">' + marcar(it.titulo, v) + '</span><span class="item-k">' + esc(it.sub) + '</span><span class="item-s">' + marcar(snip, v) + '</span></a>').join('');
        }).join('');
    };
    input.addEventListener('input', () => { pintar(); history.replaceState(null, '', '#/buscar/' + encodeURIComponent(input.value)); });
    $('#f-q').addEventListener('submit', (e) => { e.preventDefault(); input.blur(); });
    pintar();
    if (!q) input.focus();
  };

  V.glosario = async (term) => {
    setTitle('Glosario', true); navActivo('mas');
    term = term ? decodeURIComponent(term) : '';
    const lista = P.glosario.slice().sort((a, b) => norm(a.t).localeCompare(norm(b.t)));
    view.innerHTML = '<form class="search-home" id="f-g"><input id="qg" type="search" placeholder="Filtrar término o sigla" autocomplete="off" value=""></form><div id="gl" class="glos"></div>';
    const inp = $('#qg'), gl = $('#gl');
    const pintar = () => {
      const q = norm(inp.value);
      const r = lista.filter((g) => !q || norm(g.t + ' ' + (g.l || '') + ' ' + g.d).includes(q));
      gl.innerHTML = r.length ? r.map((g) => '<div class="gterm' + (g.t === term ? ' on' : '') + '" id="g-' + encodeURIComponent(g.t) + '"><div class="gt"><strong>' + esc(g.t) + '</strong>' + (g.l ? ' <span class="muted">' + esc(g.l) + '</span>' : '') + '</div><div class="gd">' + MD.render(g.d) + '</div></div>').join('') : '<p class="muted pad">Sin resultados.</p>';
    };
    inp.addEventListener('input', pintar);
    $('#f-g').addEventListener('submit', (e) => { e.preventDefault(); inp.blur(); });
    pintar();
    if (term) {
      const el = document.getElementById('g-' + encodeURIComponent(term));
      if (el) { el.scrollIntoView({ block: 'center' }); registrar('glosario', term, term); }
    }
  };

  V.checklists = async () => {
    setTitle('Checklists', false); navActivo('checklists');
    const estados = Object.fromEntries((await DB.all('listas')).map((x) => [x.id, x]));
    view.innerHTML = '<section class="intro"><p>Listas de comprobación de apoyo. Se guardan solo en este teléfono. Adáptalas siempre al procedimiento y a los formatos de la empresa.</p></section><div class="list">' +
      P.checklists.map((c) => {
        const total = c.grupos.reduce((n, g) => n + g.items.length, 0);
        const hechos = estados[c.id] ? Object.values(estados[c.id].marcados || {}).filter(Boolean).length : 0;
        return '<a class="item" href="#/c/' + c.id + '"><span class="item-t">' + esc(c.titulo) + '</span><span class="item-s">' + esc(c.descripcion) + '</span><span class="prog"><span class="bar"><i data-w="' + Math.round(100 * hechos / total) + '"></i></span>' + hechos + '/' + total + '</span></a>';
      }).join('') + '</div>' +
      '<section class="card"><h2>Registro de medidas correctoras</h2><p class="muted">Para el seguimiento de medidas con responsable, plazo y estado.</p><a class="btn" href="#/medidas">Abrir registro</a></section>';
    anchos();
  };
  function anchos() { document.querySelectorAll('.bar i[data-w]').forEach((i) => { i.style.width = i.dataset.w + '%'; }); }

  V.lista = async (id) => {
    const c = LISTAS[id]; if (!c) return V.noexiste();
    setTitle('Checklist', true); navActivo('checklists');
    const st = (await DB.get('listas', id)) || { id, marcados: {}, notas: '', ts: 0 };
    const fav = await DB.get('favoritos', id);
    const total = c.grupos.reduce((n, g) => n + g.items.length, 0);
    view.innerHTML = '<article class="ficha"><div class="ficha-h"><h2>' + esc(c.titulo) + '</h2><button class="fav ' + (fav ? 'on' : '') + '" id="b-fav">' + (fav ? '★' : '☆') + '</button></div>' +
      '<p class="lead">' + esc(c.descripcion) + '</p>' +
      (c.aviso ? '<div class="callout c-emp"><span class="ctag">Verificar con la empresa</span>' + esc(c.aviso) + '</div>' : '') +
      '<div class="prog big"><span class="bar"><i id="pbar"></i></span><span id="pnum"></span></div>' +
      c.grupos.map((g) => '<h3 class="grp">' + esc(g.titulo) + '</h3><ul class="checks">' + g.items.map(([iid, txt]) =>
        '<li><label><input type="checkbox" data-i="' + iid + '"' + (st.marcados[iid] ? ' checked' : '') + '><span>' + esc(txt) + '</span></label></li>').join('') + '</ul>').join('') +
      '<label class="fld"><span>Notas (sin nombres de clientes, instalaciones ni personas)</span><textarea id="notas" rows="4">' + esc(st.notas || '') + '</textarea></label>' +
      '<p class="muted small" id="ult">' + (st.ts ? 'Última modificación: ' + new Date(st.ts).toLocaleString('es-ES') : '') + '</p>' +
      '<div class="actions"><button class="btn ghost" id="b-reset">Reiniciar lista</button><button class="btn ghost" id="b-md">Exportar (.md)</button></div></article>';
    const pintarProg = () => {
      const n = Object.values(st.marcados).filter(Boolean).length;
      $('#pbar').style.width = Math.round(100 * n / total) + '%'; $('#pnum').textContent = n + ' de ' + total;
    };
    const guardar = async () => { st.ts = Date.now(); await DB.put('listas', st); $('#ult').textContent = 'Última modificación: ' + new Date(st.ts).toLocaleString('es-ES'); };
    pintarProg();
    view.querySelectorAll('input[type=checkbox]').forEach((cb) => cb.addEventListener('change', () => { st.marcados[cb.dataset.i] = cb.checked; pintarProg(); guardar(); }));
    let tNotas; $('#notas').addEventListener('input', (e) => { st.notas = e.target.value; clearTimeout(tNotas); tNotas = setTimeout(guardar, 400); });
    $('#b-reset').addEventListener('click', async () => {
      if (!confirm('¿Desmarcar todos los elementos? Las notas se conservan.')) return;
      st.marcados = {}; view.querySelectorAll('input[type=checkbox]').forEach((cb) => { cb.checked = false; }); pintarProg(); await guardar(); toast('Lista reiniciada');
    });
    $('#b-md').addEventListener('click', () => {
      let md = '# ' + c.titulo + '\n\nFecha: ' + fmtFecha(hoyISO()) + '\n\n';
      c.grupos.forEach((g) => { md += '## ' + g.titulo + '\n\n' + g.items.map(([iid, t]) => '- [' + (st.marcados[iid] ? 'x' : ' ') + '] ' + t).join('\n') + '\n\n'; });
      if (st.notas) md += '## Notas\n\n' + st.notas + '\n';
      descargar('checklist_' + id + '_' + sello() + '.md', md, 'text/markdown;charset=utf-8');
    });
    $('#b-fav').addEventListener('click', async (e) => { const on = await toggleFav('lista', id, c.titulo); e.target.classList.toggle('on', on); e.target.textContent = on ? '★' : '☆'; });
    registrar('lista', id, c.titulo);
  };

  /* ---------- Formularios genéricos: diario y medidas ---------- */
  /* Actividades del Anexo I y su RA. La actividad del diario se guarda en el campo «act».
     Las entradas antiguas (v1.1.0) solo tenían el texto «ra»: se leen de ahí hasta que se vuelvan a guardar. */
  const ACTS = {};
  FCT.ras.forEach((r) => r.actividades.forEach((a) => { ACTS[a.cod] = { ra: r, texto: a.texto }; }));
  function codigosDe(d) {
    if (d.act && ACTS[d.act]) return [d.act];
    return ((norm(d.ra || '').match(/\b\d[a-z]\b/g)) || []).filter((c, i, arr) => ACTS[c] && arr.indexOf(c) === i);
  }
  const raTexto = (cod) => (ACTS[cod] ? ACTS[cod].ra.corto + ', ' + cod : '');

  const CAMPOS = {
    diario: [
      ['fecha', 'Fecha', 'date'], ['horas', 'Horas de la jornada', 'number'], ['act', 'Actividad del programa formativo (Anexo I)', 'act'],
      ['actividad', 'Qué he hecho', 'area'], ['conocimientos', 'Conocimientos adquiridos', 'area'],
      ['aspectos', 'Aspectos preventivos observados', 'area'], ['evidencia', 'Evidencia de aprendizaje (checklist, borrador, tabla… sin datos de la empresa)', 'area'], ['dudas', 'Dudas técnicas', 'area'],
      ['reflexion', 'Reflexión personal', 'area'], ['ideasPI', 'Ideas para el Proyecto Integrado', 'area']
    ],
    medidas: [
      ['fecha', 'Fecha de detección', 'date'], ['origen', 'Origen (visita, inspección, simulacro, incidente…)', 'text'],
      ['descripcion', 'Deficiencia y medida propuesta', 'area'], ['responsable', 'Responsable (cargo, no nombre)', 'text'],
      ['plazo', 'Plazo', 'date'], ['estado', 'Estado', 'select', ['Pendiente', 'En curso', 'Realizada', 'Verificada eficaz', 'Descartada']],
      ['notas', 'Comprobación de eficacia / notas', 'area']
    ]
  };
  const TITULOS = { diario: ['Diario FCT', 'Entrada del diario'], medidas: ['Medidas correctoras', 'Medida correctora'] };

  V.diario = async () => {
    setTitle('Diario FCT', true); navActivo('fct');
    const filas = (await DB.all('diario')).sort((a, b) => (b.fecha || '').localeCompare(a.fecha || '') || b.id - a.id);
    const horas = filas.reduce((n, f) => n + (parseFloat(f.horas) || 0), 0);
    const objetivo = 260, pct = Math.min(100, Math.round(100 * horas / objetivo));
    view.innerHTML = '<section class="card"><h2>Horas registradas</h2><div class="prog big"><span class="bar"><i data-w="' + pct + '"></i></span><span>' + horas.toLocaleString('es-ES') + ' / ' + objetivo + ' h</span></div><p class="muted small">Quedan ' + Math.max(0, objetivo - horas).toLocaleString('es-ES') + ' h sobre las 260 h del calendario (Anexo II). Solo cuentan las horas que anotas en cada entrada.</p></section>' +
      '<div class="actions"><a class="btn" href="#/diario/nuevo">+ Nueva entrada</a>' + (window.SEMANA ? '<a class="btn ghost" href="#/semana/actual">Ficha semanal</a>' : '') + '<a class="btn ghost" href="#/copia">Exportar</a></div>' +
      '<div class="callout c-avi"><span class="ctag">Confidencialidad</span>No anotes nombres de clientes, parques, ubicaciones, trabajadores ni documentación interna. Usa descripciones genéricas («un parque eólico», «la contrata de mantenimiento»).</div>' +
      '<div class="list">' + (filas.length ? filas.map((f) => '<a class="item" href="#/diario/' + f.id + '"><span class="item-t">' + fmtFecha(f.fecha) + (f.horas ? ' · ' + esc(f.horas) + ' h' : '') + (codigosDe(f).length ? ' · ' + esc(codigosDe(f).map(raTexto).join(' · ')) : '') + '</span><span class="item-s">' + esc((f.actividad || '').slice(0, 140)) + '</span></a>').join('') : '<p class="muted pad">Todavía no hay entradas.</p>') + '</div>';
    anchos();
  };

  V.medidas = async () => {
    setTitle('Medidas correctoras', true); navActivo('checklists');
    const filas = (await DB.all('medidas')).sort((a, b) => (a.plazo || '9').localeCompare(b.plazo || '9'));
    const cuenta = {}; filas.forEach((f) => { cuenta[f.estado] = (cuenta[f.estado] || 0) + 1; });
    view.innerHTML = '<section class="intro"><p>Registro personal para practicar el seguimiento de medidas: deficiencia, medida, responsable, plazo, estado y comprobación de eficacia. No sustituye a la planificación preventiva oficial de la empresa.</p></section>' +
      '<div class="actions"><a class="btn" href="#/medidas/nuevo">+ Nueva medida</a><a class="btn ghost" href="#/c/medidas">Checklist de seguimiento</a></div>' +
      (filas.length ? '<p class="muted pad">' + Object.entries(cuenta).map(([k, v]) => esc(k) + ': ' + v).join(' · ') + '</p>' : '') +
      '<div class="list">' + (filas.length ? filas.map((f) => {
        const vencida = f.plazo && f.plazo < hoyISO() && !/Realizada|Verificada|Descartada/.test(f.estado || '');
        return '<a class="item" href="#/medidas/' + f.id + '"><span class="item-t">' + esc((f.descripcion || 'Sin descripción').slice(0, 90)) + '</span><span class="item-s">' + esc(f.estado || 'Pendiente') + (f.plazo ? ' · plazo ' + fmtFecha(f.plazo) : '') + (f.responsable ? ' · ' + esc(f.responsable) : '') + '</span>' + (vencida ? '<span class="chips"><span class="chip t-avi">Plazo vencido</span></span>' : '') + '</a>';
      }).join('') : '<p class="muted pad">Sin medidas registradas.</p>') + '</div>';
  };

  async function editar(store, id) {
    const [idBase, raPre] = String(id).split('/');
    id = idBase;
    const nuevo = id === 'nuevo';
    const reg = nuevo ? { fecha: hoyISO(), horas: store === 'diario' ? 5 : undefined, estado: 'Pendiente', act: ACTS[raPre] ? raPre : '' } : await DB.get(store, Number(id));
    if (!reg) return V.noexiste();
    if (nuevo && store === 'diario') {
      // Datos que deja una observación al pulsar «Crear la entrada del diario»
      try { const pre = JSON.parse(sessionStorage.getItem('prl-prefill-diario') || 'null'); if (pre) { ['fecha', 'act', 'aspectos', 'evidencia'].forEach((k) => { if (pre[k]) reg[k] = String(pre[k]); }); } } catch (e) { /* sin datos */ }
      sessionStorage.removeItem('prl-prefill-diario');
    }
    const codsAntes = store === 'diario' ? codigosDe(reg) : [];
    if (store === 'diario' && !reg.act) reg.act = codsAntes[0] || '';
    const volverA = store === 'diario' ? (ACTS[raPre] ? '#/fct/' + ACTS[raPre].ra.id : '#/diario') : '#/medidas';
    setTitle(TITULOS[store][1], true); navActivo(store === 'diario' ? 'fct' : 'checklists');
    view.innerHTML = '<form id="frm" class="ficha">' + CAMPOS[store].map(([k, lab, tipo, opts]) => {
      const v = reg[k] == null ? '' : reg[k];
      if (tipo === 'area') return '<label class="fld"><span>' + lab + '</span><textarea name="' + k + '" rows="4">' + esc(v) + '</textarea></label>';
      if (tipo === 'act') {
        const otros = codsAntes.filter((c) => c !== v);
        return '<label class="fld"><span>' + lab + '</span><select name="' + k + '"><option value="">Sin vincular a una actividad</option>' +
          FCT.ras.map((r) => '<optgroup label="' + esc(r.corto + ' · ' + r.tema) + '">' + r.actividades.map((a) => '<option value="' + a.cod + '"' + (a.cod === v ? ' selected' : '') + '>' + a.cod + ' · ' + esc(a.texto) + '</option>').join('') + '</optgroup>').join('') +
          '</select>' + (otros.length ? '<small class="muted">Esta entrada también citaba: ' + esc(otros.join(', ')) + '. Si la guardas, se queda solo la actividad elegida; para las demás, crea otra entrada.</small>' : '') + '</label>';
      }
      if (tipo === 'select') return '<label class="fld"><span>' + lab + '</span><select name="' + k + '">' + opts.map((o) => '<option' + (o === v ? ' selected' : '') + '>' + o + '</option>').join('') + '</select></label>';
      return '<label class="fld"><span>' + lab + '</span><input name="' + k + '" type="' + tipo + '"' + (tipo === 'number' ? ' step="0.5" min="0" max="12" inputmode="decimal"' : '') + ' value="' + esc(v) + '"></label>';
    }).join('') +
      '<div class="actions"><button class="btn" type="submit">Guardar</button>' + (nuevo ? '' : '<button class="btn ghost danger" type="button" id="b-del">Borrar</button>') + '</div></form>';
    $('#frm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const obj = nuevo ? {} : reg;
      CAMPOS[store].forEach(([k]) => { obj[k] = String(fd.get(k) || '').trim(); });
      if (store === 'diario') obj.ra = raTexto(obj.act); // texto legible y compatible con versiones anteriores
      obj.ts = Date.now();
      await DB.put(store, obj);
      toast('Guardado');
      location.hash = volverA;
    });
    if (!nuevo) $('#b-del').addEventListener('click', async () => {
      if (!confirm('¿Borrar este registro? No se puede deshacer si no tienes copia.')) return;
      await DB.del(store, reg.id); toast('Borrado'); location.hash = volverA;
    });
  }

  /* ---------- Mi FCT: pestañas por resultado de aprendizaje ---------- */
  function cuentaDiario(diario, cod) { return diario.filter((d) => codigosDe(d).includes(cod)).length; }
  V.fct = async (tab) => {
    if (!FCT.ras.length) return V.noexiste();
    setTitle('Mi FCT', !!tab); navActivo('fct');
    const st = (await DB.get('listas', 'fct')) || { id: 'fct', marcados: {}, notas: '', ts: 0 };
    const diario = await DB.all('diario');
    const horas = diario.reduce((n, f) => n + (parseFloat(f.horas) || 0), 0);
    const nObs = window.OBS ? (await OBS.contar()).obs : 0;
    const tabs = '<nav class="tabs" role="tablist"><a role="tab" href="#/fct" class="' + (!tab ? 'on' : '') + '">Resumen</a>' +
      FCT.ras.map((r) => '<a role="tab" href="#/fct/' + r.id + '" class="' + (tab === r.id ? 'on' : '') + '">' + esc(r.corto) + '</a>').join('') + '</nav>';
    let body = '';
    const trabajada = (cod) => !!st.marcados[cod] || cuentaDiario(diario, cod) > 0;
    if (!tab) {
      const todas = FCT.ras.flatMap((r) => r.actividades);
      const nTrab = todas.filter((a) => trabajada(a.cod)).length, nAnot = todas.filter((a) => cuentaDiario(diario, a.cod) > 0).length;
      const nEvid = diario.filter((d) => (d.evidencia || '').trim()).length, sinVinc = diario.filter((d) => !codigosDe(d).length).length;
      const ult = diario.slice().sort((a, b) => (b.fecha || '').localeCompare(a.fecha || '') || b.id - a.id).slice(0, 3);
      body = '<section class="card"><h2>Horas</h2><div class="prog big"><span class="bar"><i data-w="' + Math.min(100, Math.round(100 * horas / FCT.horas)) + '"></i></span><span>' + horas.toLocaleString('es-ES') + ' / ' + FCT.horas + ' h</span></div><p class="muted small">Total del calendario del Anexo II: 52 jornadas de 5 h.</p>' +
        '<div class="stats"><div><b>' + nTrab + '/' + todas.length + '</b><span>actividades trabajadas</span></div><div><b>' + nAnot + '</b><span>con anotaciones</span></div><div><b>' + (todas.length - nTrab) + '</b><span>pendientes</span></div><div><b>' + nEvid + '</b><span>entradas con evidencia</span></div>' + (window.OBS ? '<div><b>' + nObs + '</b><span>observaciones</span></div>' : '') + '</div>' +
        '<div class="actions"><a class="btn" href="#/diario/nuevo">+ Nueva entrada</a><a class="btn ghost" href="#/diario">Diario</a>' + (window.OBS ? '<a class="btn ghost" href="#/obs">Observaciones</a>' : '') + (window.SEMANA ? '<a class="btn ghost" href="#/semana/actual">Ficha semanal</a>' : '') + '<button class="btn ghost" id="b-pi">Exportar para el PI</button></div></section>' +
        '<div class="list">' + FCT.ras.map((r) => {
          const n = r.actividades.length, h = r.actividades.filter((a) => trabajada(a.cod)).length;
          const ent = diario.filter((d) => codigosDe(d).some((c) => ACTS[c].ra === r)).length;
          return '<a class="item" href="#/fct/' + r.id + '"><span class="item-k">' + esc(r.corto) + '</span><span class="item-t">' + esc(r.tema) + '</span><span class="prog"><span class="bar"><i data-w="' + Math.round(100 * h / n) + '"></i></span>' + h + '/' + n + ' trabajadas · ' + ent + ' entrada' + (ent === 1 ? '' : 's') + '</span></a>';
        }).join('') + '</div>' +
        (ult.length ? '<section class="card"><h2>Últimas anotaciones</h2>' + ult.map((f) => filaEnlace('#/diario/' + f.id, fmtFecha(f.fecha) + (codigosDe(f).length ? ' · ' + codigosDe(f).join(', ') : ''), (f.actividad || '').slice(0, 90))).join('') + '</section>' : '') +
        (sinVinc ? '<div class="callout c-emp"><span class="ctag">Revisar</span>' + sinVinc + ' entrada' + (sinVinc === 1 ? '' : 's') + ' del diario sin actividad vinculada. Ábrelas y elige la actividad para que cuenten aquí.</div>' : '') +
        '<div class="callout c-nota">' + esc(FCT.nota) + '</div>';
      if (FCT.practico) body = '<details class="card org"' + (diario.length ? '' : ' open') + '><summary>Organización de mi FCT: primer día, tutores y ficha semanal</summary><div class="md">' + MD.render(FCT.practico) + '</div></details>' + body;
    } else {
      const r = FCT.ras.find((x) => x.id === tab); if (!r) return V.noexiste();
      body = '<section class="card"><span class="item-k">' + esc(r.corto) + ' · ' + esc(r.tema) + '</span><h2 class="ra-t">' + esc(r.titulo) + '</h2>' +
        '<details><summary>Criterios de evaluación (' + r.criterios.length + ')</summary><ol class="crit">' + r.criterios.map(([l, t]) => '<li><b>' + l + ')</b> ' + esc(t) + '</li>').join('') + '</ol></details></section>' +
        r.actividades.map((a) => {
          const n = cuentaDiario(diario, a.cod);
          const enl = (a.fichas || []).filter((f) => FICHAS[f]).map((f) => '<a class="pill" href="#/f/' + f + '">' + esc(FICHAS[f].titulo) + '</a>').join('') +
            (a.listas || []).filter((l) => LISTAS[l]).map((l) => '<a class="pill pill-l" href="#/c/' + l + '">☑ ' + esc(LISTAS[l].titulo) + '</a>').join('');
          return '<section class="card act"><div class="act-h"><span class="code">' + esc(a.cod) + '</span><span class="act-t">' + esc(a.texto) + '</span></div>' +
            (n ? '<p class="ok-line">✓ Trabajada: tiene anotaciones en el diario</p>' : '<label class="chk"><input type="checkbox" data-cod="' + esc(a.cod) + '"' + (st.marcados[a.cod] ? ' checked' : '') + '> Trabajada en la FCT (sin anotación todavía)</label>') +
            '<p class="muted small">' + n + ' entrada' + (n === 1 ? '' : 's') + ' del diario vinculada' + (n === 1 ? '' : 's') + ' a ' + esc(a.cod) + '</p>' +
            '<details><summary>Cómo trabajarla y qué evidencia guardar</summary><div class="md">' + MD.render(a.como) + '</div>' + (enl ? '<div class="pills">' + enl + '</div>' : '') + '</details>' +
            '<div class="actions"><a class="btn ghost" href="#/diario/nuevo/' + a.cod + '">+ Anotar en el diario</a></div></section>';
        }).join('');
    }
    view.innerHTML = tabs + body;
    anchos();
    const on = view.querySelector('.tabs a.on'); if (on) on.scrollIntoView({ inline: 'center', block: 'nearest' });
    view.querySelectorAll('input[data-cod]').forEach((cb) => cb.addEventListener('change', async () => {
      st.marcados[cb.dataset.cod] = cb.checked; st.ts = Date.now(); await DB.put('listas', st); toast(cb.checked ? 'Marcada como trabajada' : 'Desmarcada');
    }));
    const bpi = $('#b-pi'); if (bpi) bpi.addEventListener('click', exportarPI);
  };

  /* Diario agrupado por RA y actividad, para preparar el Proyecto Integrado y la memoria */
  async function exportarPI() {
    const filas = (await DB.all('diario')).sort((a, b) => (a.fecha || '').localeCompare(b.fecha || ''));
    const horas = filas.reduce((n, f) => n + (parseFloat(f.horas) || 0), 0);
    const bloque = (f) => {
      let t = '#### ' + fmtFecha(f.fecha) + (f.horas ? ' (' + f.horas + ' h)' : '') + '\n\n';
      CAMPOS.diario.slice(3).forEach(([k, lab]) => { if (f[k]) t += '**' + lab.replace(/ \(.*\)$/, '') + ':** ' + f[k] + '\n\n'; });
      return t;
    };
    let md = '# Diario de aprendizaje FCT por resultados de aprendizaje\n\nExportado el ' + fmtFecha(hoyISO()) + '. Horas registradas: ' + horas + ' de ' + FCT.horas + ' h. Entradas: ' + filas.length + '.\n\n' +
      '> Texto de trabajo personal. Revisa que no contenga nombres de clientes, instalaciones ni personas antes de usarlo en el Proyecto Integrado.\n\n';
    FCT.ras.forEach((r) => {
      md += '## ' + r.corto + '. ' + r.titulo + '\n\n';
      r.actividades.forEach((a) => {
        const fs = filas.filter((f) => codigosDe(f).includes(a.cod));
        md += '### ' + a.cod + '. ' + a.texto + '\n\n' + (fs.length ? fs.map(bloque).join('') : '_Sin anotaciones._\n\n');
      });
    });
    const sin = filas.filter((f) => !codigosDe(f).length);
    if (sin.length) md += '## Entradas sin actividad vinculada\n\n' + sin.map(bloque).join('');
    descargar('diario_por_RA_' + sello() + '.md', md, 'text/markdown;charset=utf-8');
  }

  V.favoritos = async () => {
    setTitle('Favoritos', true); navActivo('mas');
    const f = (await DB.all('favoritos')).sort((a, b) => b.ts - a.ts);
    view.innerHTML = '<div class="card">' + (f.length ? f.map((x) => filaEnlace(hrefDe(x), x.titulo)).join('') : '<p class="muted">Sin favoritos.</p>') + '</div>';
  };
  V.historial = async () => {
    setTitle('Historial', true); navActivo('mas');
    const h = (await DB.all('historial')).sort((a, b) => b.ts - a.ts);
    view.innerHTML = '<div class="card">' + (h.length ? h.map((x) => filaEnlace(hrefDe(x), x.titulo, new Date(x.ts).toLocaleString('es-ES'))).join('') : '<p class="muted">Vacío.</p>') + '</div>' +
      (h.length ? '<div class="actions"><button class="btn ghost" id="b-clh">Vaciar historial</button></div>' : '');
    const b = $('#b-clh'); if (b) b.addEventListener('click', async () => { await DB.clear('historial'); V.historial(); });
  };

  V.mas = async () => {
    setTitle('Más', false); navActivo('mas');
    view.innerHTML = '<div class="card">' +
      filaEnlace('#/glosario', 'Glosario PRL y eólico', P.glosario.length + ' términos') +
      filaEnlace('#/favoritos', 'Favoritos') + filaEnlace('#/historial', 'Últimas consultas') +
      filaEnlace('#/diario', 'Diario FCT', 'Todas las entradas') +
      filaEnlace('#/medidas', 'Registro de medidas correctoras') +
      (window.OBS ? filaEnlace('#/obs', 'Observaciones con foto', 'Registro FCT y espacio PI') : '') + (window.SEMANA ? filaEnlace('#/semana', 'Ficha semanal', 'Diario y observaciones por semana, para la ficha de Moodle') : '') +
      (window.INV ? filaEnlace('#/inv', 'Inventario de emergencias y altura', 'Extintores, botiquines, equipos de altura; alertas y CSV para el Excel') : '') +
      filaEnlace('#/normas', 'Catálogo de normas citadas', 'Estado de verificación') +
      filaEnlace('#/copia', 'Copia de seguridad y exportación', 'JSON, CSV y Markdown') +
      filaEnlace('#/acerca', 'Acerca de, privacidad y actualización') + '</div>';
  };

  V.normas = async () => {
    setTitle('Normas citadas', true); navActivo('mas');
    const usos = {}; Object.values(FICHAS).forEach((f) => (f.normas || []).forEach((k) => { (usos[k] = usos[k] || []).push(f); }));
    view.innerHTML = '<section class="intro"><p>Normas citadas en las fichas. Todas se comprobaron en la fecha indicada: las españolas en la versión consolidada de www.boe.es, los reglamentos europeos en EUR-Lex, las normas UNE en el catálogo de AENOR y GWO en globalwindsafety.org. Antes de citar una norma en un informe, vuelve a mirar su versión consolidada: puede haber cambiado después.</p></section><div class="list">' +
      Object.entries(P.normas).map(([k, n]) => '<div class="item"><span class="item-t">' + esc(n.cita) + '</span><span class="item-s"><span class="badge ' + (n.estado === 'verificada' ? 'b-ok">verificada ' + esc(n.comprobada) : n.estado === 'derogada' ? 'b-no">derogada (comprobado ' + esc(n.comprobada) + ')' : 'b-no">no verificada') + '</span> ' + (usos[k] ? 'Citada en: ' + usos[k].map((f) => '<a href="#/f/' + f.id + '">' + esc(f.titulo) + '</a>').join(', ') : '') + '</span></div>').join('') + '</div>';
  };

  V.copia = async () => {
    setTitle('Copia de seguridad', true); navActivo('mas');
    const n = {}; for (const s of DB.STORES) n[s] = (await DB.all(s)).length;
    const no = window.OBS ? await OBS.contar() : null;
    const ni = window.INV ? await INV.contar() : null;
    view.innerHTML = '<section class="card"><h2>Tus datos en este teléfono</h2><p>Entradas del diario: <b>' + n.diario + '</b> · Medidas: <b>' + n.medidas + '</b> · Listas usadas: <b>' + n.listas + '</b> · Favoritos: <b>' + n.favoritos + '</b>' + (no ? ' · Observaciones: <b>' + no.obs + '</b> · Copias PI: <b>' + no.pi + '</b> · Fotos anonimizadas guardadas: <b>' + no.fotos + '</b>' : '') + (ni ? ' · Inventario: <b>' + ni.equipos + '</b> equipos, <b>' + ni.historial + '</b> revisiones y <b>' + ni.fotos + '</b> fotos (no van en el .json)' : '') + '</p>' +
      (no ? '<p class="muted small">La copia .json incluye las observaciones, el espacio PI y los retoques de la ficha semanal, pero no las fotos. Si quieres conservar una foto anonimizada, descárgala desde su observación.</p>' : '') +
      '<div class="callout c-avi"><span class="ctag">Importante</span>Los datos solo están en este navegador. Si borras los datos de Chrome o desinstalas la app, se pierden. Haz una copia JSON cada semana (por ejemplo, el viernes al preparar la ficha de Moodle) y guárdala en tu Drive o en el ordenador.</div></section>' +
      '<section class="card"><h2>Exportar</h2><div class="stack">' +
      '<button class="btn" id="e-json">Copia completa (.json)</button>' +
      '<button class="btn ghost" id="e-pi">Diario por RA para el PI (.md)</button>' +
      '<button class="btn ghost" id="e-csv">Diario en tabla (.csv, abre en Excel)</button>' +
      '<button class="btn ghost" id="e-md">Diario en texto (.md)</button>' +
      '<button class="btn ghost" id="e-mcsv">Medidas correctoras (.csv)</button>' +
      (no ? '<button class="btn ghost" id="e-ocsv">Observaciones FCT (.csv)</button><button class="btn ghost" id="e-opi">Espacio PI (.md)</button>' : '') + '</div></section>' +
      '<section class="card"><h2>Restaurar copia</h2><p class="muted">Elige un archivo .json exportado desde esta app.</p><input type="file" id="i-file" accept=".json,application/json"><label class="chk"><input type="checkbox" id="i-rep"> Sustituir los datos actuales (si no, se combinan)</label><button class="btn ghost" id="i-go">Importar</button></section>' +
      '<section class="card"><h2>Borrar todo</h2><p class="muted">Elimina diario, medidas, listas, favoritos, historial' + (no ? ', observaciones, espacio PI y fotos' : '') + (ni ? ', inventario y sus fotos' : '') + ' de este teléfono.</p><button class="btn ghost danger" id="b-wipe">Borrar todos mis datos</button></section>';
    $('#e-json').addEventListener('click', async () => descargar('prl-pocket_copia_' + sello() + '.json', JSON.stringify(await DB.exportAll(), null, 2), 'application/json'));
    const csvCell = (v) => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
    $('#e-pi').addEventListener('click', exportarPI);
    if (no) { $('#e-ocsv').addEventListener('click', () => OBS.csvFCT()); $('#e-opi').addEventListener('click', () => OBS.exportarPI()); }
    $('#e-csv').addEventListener('click', async () => {
      const filas = (await DB.all('diario')).sort((a, b) => (a.fecha || '').localeCompare(b.fecha || ''));
      const cols = CAMPOS.diario.map((c) => c[0]);
      const val = (f, k) => (k === 'fecha' ? fmtFecha(f[k]) : k === 'act' ? codigosDe(f).join(' ') : f[k]);
      const csv = '\ufeff' + ['RA'].concat(CAMPOS.diario.map((c) => c[1])).map(csvCell).join(';') + '\r\n' +
        filas.map((f) => [codigosDe(f).map((c) => ACTS[c].ra.corto).filter((x, j, a) => a.indexOf(x) === j).join(' ')].concat(cols.map((k) => val(f, k))).map(csvCell).join(';')).join('\r\n');
      descargar('diario_fct_' + sello() + '.csv', csv, 'text/csv;charset=utf-8');
    });
    $('#e-mcsv').addEventListener('click', async () => {
      const filas = await DB.all('medidas');
      const cols = CAMPOS.medidas.map((c) => c[0]);
      const csv = '﻿' + CAMPOS.medidas.map((c) => csvCell(c[1])).join(';') + '\r\n' + filas.map((f) => cols.map((k) => csvCell(/fecha|plazo/.test(k) ? fmtFecha(f[k]) : f[k])).join(';')).join('\r\n');
      descargar('medidas_correctoras_' + sello() + '.csv', csv, 'text/csv;charset=utf-8');
    });
    $('#e-md').addEventListener('click', async () => {
      const filas = (await DB.all('diario')).sort((a, b) => (a.fecha || '').localeCompare(b.fecha || ''));
      let md = '# Diario de aprendizaje FCT\n\nExportado el ' + fmtFecha(hoyISO()) + '\n\n';
      filas.forEach((f) => {
        md += '## ' + fmtFecha(f.fecha) + (f.horas ? ' (' + f.horas + ' h)' : '') + (codigosDe(f).length ? ' · ' + codigosDe(f).map(raTexto).join(' · ') : '') + '\n\n';
        CAMPOS.diario.slice(3).forEach(([k, lab]) => { if (f[k]) md += '**' + lab + ':** ' + f[k] + '\n\n'; });
      });
      descargar('diario_fct_' + sello() + '.md', md, 'text/markdown;charset=utf-8');
    });
    $('#i-go').addEventListener('click', async () => {
      const file = $('#i-file').files[0]; if (!file) return toast('Elige un archivo');
      try {
        if (file.size > 20 * 1024 * 1024) throw new Error('el archivo es demasiado grande');
        let obj; try { obj = JSON.parse(await file.text()); } catch (e) { throw new Error('el archivo no es un JSON válido'); }
        const datos = DB.validar(obj); // comprueba todo antes de tocar nada
        const datosObs = window.OBS ? OBS.validar(obj.observaciones) : null;
        const datosSem = window.SEMANA ? SEMANA.validar(obj.fichaSemanal) : null;
        const datosInv = window.INV ? INV.validar(obj.inventario) : null;
        const n = datos.diario ? datos.diario.length : 0;
        const rep = $('#i-rep').checked;
        if (rep) {
          if (!confirm('El archivo es válido (' + n + ' entradas de diario). Se sustituirán TODOS los datos actuales. Antes se descargará una copia automática de lo que tienes ahora. ¿Continuar?')) return;
          descargar('prl-pocket_antes_de_restaurar_' + sello() + '.json', JSON.stringify(await DB.exportAll(), null, 2), 'application/json');
        }
        const r = await DB.importAll(obj, rep);
        const ro = window.OBS ? await OBS.importar(datosObs, rep) : null;
        if (window.SEMANA) await SEMANA.importar(datosSem, rep);
        if (window.INV && (datosInv || rep)) await INV.importar(datosInv, rep);
        toast('Copia importada: ' + (r.diario || 0) + ' entradas de diario' + (ro && (ro.obs || ro.pi) ? ', ' + ro.obs + ' observaciones y ' + ro.pi + ' copias PI' + (ro.renumeradas ? ' (' + ro.renumeradas + ' con número nuevo)' : '') : '')); V.copia();
      } catch (err) { toast('No se pudo importar: ' + err.message + '. No se ha cambiado nada.'); }
    });
    $('#b-wipe').addEventListener('click', async () => {
      if (!confirm('¿Seguro? Se borrarán todos tus registros de este teléfono.')) return;
      if (!confirm('Última confirmación: ¿has hecho una copia JSON?')) return;
      for (const s of DB.STORES) await DB.clear(s);
      if (window.OBS) await OBS.borrarTodo();
      if (window.SEMANA) await SEMANA.borrarTodo();
      if (window.INV) await INV.borrarTodo();
      toast('Datos borrados'); V.copia();
    });
  };

  V.acerca = async () => {
    setTitle('Acerca de', true); navActivo('mas');
    const persist = navigator.storage && navigator.storage.persisted ? await navigator.storage.persisted() : false;
    view.innerHTML = '<article class="ficha md">' + MD.render(
      '## PRL Pocket\n\nVersión del contenido: **' + P.version + '** (' + P.fechaContenido + ').\n\nHerramienta personal de consulta y apoyo al aprendizaje durante la FCT del CFGS de Prevención de Riesgos Profesionales. **No es una aplicación oficial de ninguna empresa** ni contiene información de empresas, clientes ni procedimientos internos.\n\n' +
      '## Cómo leer las fichas\n\n> LEY: obligación recogida en una norma.\n\n> TÉCNICA: criterio técnico (NTP, guías del INSST, normas UNE).\n\n> EMPRESA: depende del procedimiento interno, el permiso de trabajo o las instrucciones de la empresa y del fabricante.\n\n' +
      '## Privacidad\n\n- Sin cuentas, sin servidores, sin IA y sin analítica.\n- La app no puede conectarse a ningún sitio externo (lo impide su política de seguridad).\n- Diario, listas, medidas, favoritos, observaciones, retoques de la ficha semanal e inventario se guardan solo en este teléfono (IndexedDB).\n- Fotos: la original nunca se guarda. Solo se conserva la versión anonimizada (reducida y sin datos EXIF ni GPS) si eliges guardarla.\n\n' +
      '## Límites del contenido\n\n> AVISO: El contenido es una base de estudio. No sustituye a la evaluación de riesgos, a los procedimientos y permisos de trabajo de la empresa, a las instrucciones del fabricante ni al criterio del técnico competente. Cada norma indica si se comprobó en el BOE consolidado y en qué fecha; vuelve a comprobarla antes de citarla.\n\n' +
      '## Funcionamiento sin conexión\n\nTodo el contenido se descarga al instalar la app. Cuando publiques una versión nueva y abras la app con conexión, aparecerá el aviso «Actualizar».\n\nAlmacenamiento persistente concedido: **' + (persist ? 'sí' : 'no (Chrome puede liberar espacio si el teléfono va muy lleno; haz copias)') + '**.'
    ) + '</article>';
  };

  V.noexiste = async () => { setTitle('No encontrado', true); view.innerHTML = '<p class="pad">Esta página no existe. <a href="#/">Volver al inicio</a></p>'; };

  /* ---------- Observaciones con foto (js/obs.js) ---------- */
  if (window.OBS) OBS.init({ V, view, setTitle, navActivo, toast, descargar, hoyISO, fmtFecha, sello, FCT, ACTS, raTexto, FICHAS });
  if (window.INV) INV.init({ V, view, setTitle, navActivo, toast, descargar, hoyISO, fmtFecha, sello });
  if (window.SEMANA) SEMANA.init({ V, view, setTitle, navActivo, toast, descargar, hoyISO, fmtFecha, sello, FCT, ACTS, raTexto, codigosDe, DB });

  /* ---------- Router ---------- */
  async function route() {
    const parts = location.hash.replace(/^#\/?/, '').split('/');
    const [a, b] = [parts[0], parts.slice(1).join('/')];
    if (a !== 'obs' && window.OBS) OBS.salir(); // al salir del asistente, la foto en memoria se descarta
    try {
      if (!a) await V.inicio();
      else if (a === 'm') await V.modulo(b);
      else if (a === 'f') await V.ficha(b);
      else if (a === 'buscar') await V.buscar(decodeURIComponent(b || ''));
      else if (a === 'checklists') await V.checklists();
      else if (a === 'c') await V.lista(b);
      else if (a === 'diario') b ? await editar('diario', b) : await V.diario();
      else if (a === 'medidas') b ? await editar('medidas', b) : await V.medidas();
      else if (a === 'glosario') await V.glosario(b);
      else if (a === 'fct') await V.fct(b);
      else if (a === 'obs' && window.OBS) await OBS.ruta(b);
      else if (a === 'semana' && window.SEMANA) await SEMANA.ruta(b);
      else if (a === 'inv' && window.INV) await INV.ruta(b);
      else if (V[a] && !['ficha', 'modulo', 'lista', 'fct'].includes(a)) await V[a]();
      else await V.noexiste();
    } catch (e) {
      console.error(e);
      view.innerHTML = '<p class="pad">Error al cargar esta vista: ' + esc(e.message) + '</p>';
    }
    if (!/^#\/buscar/.test(location.hash) || !route.same) window.scrollTo(0, 0);
    view.focus({ preventScroll: true });
  }
  window.addEventListener('hashchange', route);
  $('#btn-back').addEventListener('click', () => (history.length > 1 ? history.back() : (location.hash = '#/')));
  $('#btn-search').addEventListener('click', () => { location.hash = '#/buscar'; });
  route();

  /* ---------- Almacenamiento persistente y Service Worker ---------- */
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((reg) => {
      const aviso = (w) => { $('#update-bar').hidden = false; $('#btn-update').onclick = () => w.postMessage('skipWaiting'); };
      if (reg.waiting && navigator.serviceWorker.controller) aviso(reg.waiting);
      reg.update().catch(() => {});
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}); });
      reg.addEventListener('updatefound', () => {
        const w = reg.installing;
        w.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) aviso(w); });
      });
    }).catch((e) => console.warn('SW', e));
    // Solo se recarga al actualizar una versión ya instalada, no en la primera visita
    const habiaVersion = !!navigator.serviceWorker.controller;
    let recargado = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (habiaVersion && !recargado) { recargado = true; location.reload(); } });
  }
})();
