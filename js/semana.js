/* Ficha semanal (desde la versión 1.5.0).
   - Junta, por semana del Anexo II (S01 a S12), las entradas del diario y las observaciones
     con la misma forma que la ficha semanal del centro: Día · Actividad desarrollada ·
     Tiempo empleado · Observaciones.
   - No cambia el diario ni las observaciones. Los retoques de cada casilla se guardan aparte,
     en la base «prl-pocket-semana», para que una vuelta a 1.4.x no se vea afectada.
   - Nunca incluye fotos, nombres de archivo ni datos de la empresa: solo lo que el alumno escribe.
*/
(function () {
  'use strict';
  const NOMBRE = 'prl-pocket-semana';
  let dbp = null;
  function open() {
    if (dbp) return dbp;
    dbp = new Promise((resolve, reject) => {
      const r = indexedDB.open(NOMBRE, 1);
      r.onupgradeneeded = () => { const db = r.result; if (!db.objectStoreNames.contains('celdas')) db.createObjectStore('celdas', { keyPath: 'id' }); };
      r.onsuccess = () => resolve(r.result);
      r.onerror = () => reject(r.error);
    });
    return dbp;
  }
  function tx(mode, fn) {
    return open().then((db) => new Promise((resolve, reject) => {
      const t = db.transaction('celdas', mode); const out = fn(t.objectStore('celdas'));
      t.oncomplete = () => resolve(out instanceof IDBRequest ? out.result : out);
      t.onerror = () => reject(t.error); t.onabort = () => reject(t.error);
    }));
  }
  const SDB = {
    all: () => tx('readonly', (s) => s.getAll()),
    put: (v) => tx('readwrite', (s) => s.put(v)),
    del: (id) => tx('readwrite', (s) => s.delete(id)),
    clear: () => tx('readwrite', (s) => s.clear())
  };

  let C = null;
  const esc = (s) => window.MD.esc(s == null ? '' : s);
  const $ = (s) => document.querySelector(s);

  /* Calendario del Anexo II: semanas (lunes a domingo) y jornadas de 5 h. */
  const SEMANAS = [['S01', '2026-12-07', '2026-12-13'], ['S02', '2026-12-14', '2026-12-20'], ['S03', '2026-12-21', '2026-12-27'], ['S04', '2026-12-28', '2027-01-03'],
    ['S05', '2027-01-04', '2027-01-10'], ['S06', '2027-01-11', '2027-01-17'], ['S07', '2027-01-18', '2027-01-24'], ['S08', '2027-01-25', '2027-01-31'],
    ['S09', '2027-02-01', '2027-02-07'], ['S10', '2027-02-08', '2027-02-14'], ['S11', '2027-02-15', '2027-02-21'], ['S12', '2027-02-22', '2027-02-28']];
  const rango = (a, b) => { const out = []; for (let d = new Date(a + 'T12:00:00Z'); d.toISOString().slice(0, 10) <= b; d.setUTCDate(d.getUTCDate() + 1)) out.push(d.toISOString().slice(0, 10)); return out; };
  const JORNADAS = new Set([].concat(
    rango('2026-12-09', '2026-12-11'), rango('2026-12-14', '2026-12-18'), rango('2026-12-21', '2026-12-23'), rango('2026-12-28', '2026-12-30'),
    ['2027-01-04', '2027-01-05', '2027-01-07', '2027-01-08'], rango('2027-01-11', '2027-01-15'), rango('2027-01-18', '2027-01-22'), rango('2027-01-25', '2027-01-29'),
    rango('2027-02-01', '2027-02-05'), rango('2027-02-08', '2027-02-12'), rango('2027-02-15', '2027-02-19'), rango('2027-02-22', '2027-02-25')));
  const HORAS_JORNADA = 5;
  const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const diaSemana = (f) => new Date(f + 'T12:00:00Z').getUTCDay();
  const etiquetaDia = (f) => DIAS[diaSemana(f)] + ' ' + f.slice(8, 10) + '/' + f.slice(5, 7);
  const numES = (n) => (Math.round(n * 100) / 100).toLocaleString('es-ES');
  const CAB_ID = '_cabecera';
  const CAB_CAMPOS = [['alumno', 'Alumno/alumna'], ['ciclo', 'Ciclo formativo'], ['grado', 'Grado'], ['centro', 'Centro docente'], ['profesor', 'Profesor/a responsable del seguimiento'], ['empresa', 'Centro de trabajo colaborador'], ['tutor', 'Tutor/a del centro de trabajo']];
  const CAB_DEF = { ciclo: 'Prevención de Riesgos Profesionales', grado: 'Superior' };
  async function leerCab() { const c = (await SDB.all()).find((r) => r.id === CAB_ID); let d = {}; try { d = c ? JSON.parse(c.texto) : {}; } catch (e) { d = {}; } return Object.assign({}, CAB_DEF, d); }
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  function semanaTexto(a, b) {
    const [ya, ma, da] = a.split('-').map(Number), [yb, mb, db] = b.split('-').map(Number);
    if (ya === yb && ma === mb) return 'Semana del ' + da + ' al ' + db + ' de ' + MESES[mb - 1] + ' de ' + yb;
    return 'Semana del ' + da + ' de ' + MESES[ma - 1] + (ya !== yb ? ' de ' + ya : '') + ' al ' + db + ' de ' + MESES[mb - 1] + ' de ' + yb;
  }
  async function word(W) {
    const cab = await leerCab();
    const lunes = W.ini, dias = rango(lunes, rango(lunes, W.fin)[4]);
    const porFecha = Object.fromEntries(W.filas.map((r) => [r.fecha, r]));
    const doc = window.DOCX.fichaSemanal({
      hoja: Number(W.sid.slice(1)), semanaTexto: semanaTexto(W.desde, W.hasta), cab,
      dias: dias.map((f) => { const r = porFecha[f]; return { nombre: DIAS[diaSemana(f)].toUpperCase() + ' ' + f.slice(8, 10) + '/' + f.slice(5, 7), act: r ? r.val.act : '', tiempo: r ? r.val.tiempo : '', obs: r ? r.val.obs : '' }; })
    });
    C.descargar('Ficha_' + W.sid + '_' + W.desde.slice(8, 10) + '-' + W.hasta.slice(8, 10) + MESES[Number(W.hasta.slice(5, 7)) - 1].slice(0, 3) + '.docx', doc, doc.type);
    const finde = W.filas.filter((r) => [0, 6].includes(diaSemana(r.fecha)) && COLS.some(([k]) => r.val[k]));
    const falta = CAB_CAMPOS.filter(([k]) => !cab[k]).length;
    C.toast('Word descargado' + (finde.length ? '. Ojo: hay datos en fin de semana que no caben en la plantilla' : '') + (falta ? '. Faltan ' + falta + ' datos de la cabecera' : ''));
  }
  async function datos() {
    C.setTitle('Datos de la ficha', true); C.navActivo('fct');
    const cab = await leerCab();
    C.view.innerHTML = '<form id="fcab" class="ficha"><p class="muted">Se escriben una vez y van en la cabecera y las firmas del Word. Solo se guardan en este navegador (y en tu copia .json); la app publicada no los lleva.</p>' +
      CAB_CAMPOS.map(([k, t]) => '<label class="fld"><span>' + esc(t) + '</span><input name="' + k + '" value="' + esc(cab[k] || '') + '" maxlength="200"></label>').join('') +
      '<div class="actions"><button class="btn" type="submit">Guardar</button><a class="btn ghost" href="#/semana">Volver</a></div></form>';
    $('#fcab').addEventListener('submit', async (e) => {
      e.preventDefault(); const fd = new FormData(e.target); const d = {};
      CAB_CAMPOS.forEach(([k]) => { d[k] = String(fd.get(k) || '').trim().slice(0, 200); });
      await SDB.put({ id: CAB_ID, texto: JSON.stringify(d), ts: Date.now() }); C.toast('Datos guardados'); history.back();
    });
  }
  const COLS = [['act', 'Actividad desarrollada / puesto formativo'], ['tiempo', 'Tiempo empleado'], ['obs', 'Observaciones']];

  function semanaActual() {
    const hoy = C.hoyISO();
    if (hoy < SEMANAS[0][1]) return 'S01';
    const s = SEMANAS.find(([, a, b]) => hoy >= a && hoy <= b);
    return s ? s[0] : 'S12';
  }
  const fraseFin = (t) => { t = String(t || '').trim().replace(/\s*\n+\s*/g, ' '); return t && !/[.!?…]$/.test(t) ? t + '.' : t; };

  /* Construye la semana: filas automáticas, retoques y avisos. */
  async function construir(sid) {
    const S = SEMANAS.find((s) => s[0] === sid); if (!S) return null;
    const [, ini, fin] = S;
    const diario = await C.DB.all('diario');
    const obs = window.OBS ? await OBS.obsTodas() : [];
    const pis = window.OBS ? await OBS.piTodas() : [];
    const celdas = Object.fromEntries((await SDB.all()).filter((c) => c.id !== CAB_ID).map((c) => [c.id, c]));
    const hoy = C.hoyISO();
    const dias = rango(ini, fin);
    const filas = [], avisos = [];
    for (const f of dias) {
      const ent = diario.filter((d) => d.fecha === f).sort((a, b) => (a.id || 0) - (b.id || 0));
      const ob = obs.filter((o) => o.fecha === f && o.enFicha !== false).sort((a, b) => a.id.localeCompare(b.id));
      const dow = diaSemana(f), jornada = JORNADAS.has(f);
      if ((dow === 0 || dow === 6) && !ent.length && !ob.length) continue;
      const horas = ent.reduce((n, d) => n + (parseFloat(String(d.horas || '').replace(',', '.')) || 0), 0);
      const auto = {
        act: ent.map((d) => { const cods = C.codigosDe(d); const t = String(d.actividad || '').split('\n').map((l) => l.trim().replace(/[.;]+$/, '')).filter(Boolean).join('; ') || '[Sin texto en «Qué he hecho»]'; return fraseFin(t + (cods.length ? ' (' + cods.map(C.raTexto).join('; ') + ')' : '')); }).join(' '),
        tiempo: horas ? numES(horas) + ' h' : '',
        obs: ob.map((o) => OBS.lineaFicha(o)).join('\n')
      };
      const val = {}, retocada = {};
      COLS.forEach(([k]) => { const c = celdas[f + '|' + k]; retocada[k] = !!c; val[k] = c ? c.texto : auto[k]; });
      filas.push({ fecha: f, etiqueta: etiquetaDia(f), jornada, horas, auto, val, retocada, nEnt: ent.length });
      if (jornada && f <= hoy && !ent.length) avisos.push(etiquetaDia(f) + ': jornada sin entrada en el diario.');
      if (ent.length && !horas) avisos.push(etiquetaDia(f) + ': la entrada del diario no tiene horas.');
      if (!jornada && ent.length) avisos.push(etiquetaDia(f) + ': hay entrada en el diario, pero no es jornada del Anexo II. Revisa si va en la ficha.');
      ob.filter(() => !ent.length).forEach((o) => avisos.push('La observación ' + o.id + ' es del ' + C.fmtFecha(f) + ' y ese día no tiene entrada en el diario.'));
    }
    const jornadas = dias.filter((f) => JORNADAS.has(f));
    const horasSemana = filas.reduce((n, r) => n + r.horas, 0);
    const horasHasta = diario.filter((d) => d.fecha && d.fecha <= fin).reduce((n, d) => n + (parseFloat(String(d.horas || '').replace(',', '.')) || 0), 0);
    const obsSemana = obs.filter((o) => o.fecha >= ini && o.fecha <= fin);
    const idsObs = new Set(obsSemana.map((o) => o.id));
    const piSemana = pis.filter((r) => idsObs.has(r.origen)).sort((a, b) => a.id.localeCompare(b.id));
    const ideas = diario.filter((d) => d.fecha >= ini && d.fecha <= fin && String(d.ideasPI || '').trim()).sort((a, b) => a.fecha.localeCompare(b.fecha));
    const fuera = obsSemana.filter((o) => o.enFicha === false).map((o) => o.id);
    const desde = jornadas[0] || ini, hasta = jornadas[jornadas.length - 1] || fin;
    return { sid, ini, fin, desde, hasta, jornadas, filas, avisos, horasSemana, horasHasta, piSemana, ideas, fuera };
  }

  /* ---------- Copiar ---------- */
  async function copiar(texto, html) {
    try {
      if (html && window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) {
        await navigator.clipboard.write([new ClipboardItem({ 'text/html': new Blob([html], { type: 'text/html' }), 'text/plain': new Blob([texto], { type: 'text/plain' }) })]);
      } else await navigator.clipboard.writeText(texto);
      C.toast('Copiado');
    } catch (e) {
      const ta = document.createElement('textarea'); ta.value = texto; ta.setAttribute('readonly', ''); ta.className = 'copia-oculta'; document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch (e2) { ok = false; }
      ta.remove(); C.toast(ok ? 'Copiado' : 'No se pudo copiar. Mantén pulsado el texto para copiarlo a mano.');
    }
  }
  function tablaHTML(W) {
    const td = (t) => '<td>' + esc(t || '') + '</td>';
    return '<table border="1"><tr><th>Día</th>' + COLS.map(([, t]) => '<th>' + esc(t) + '</th>').join('') + '</tr>' +
      W.filas.map((r) => '<tr>' + td(r.etiqueta) + COLS.map(([k]) => td(r.val[k])).join('') + '</tr>').join('') + '</table>';
  }
  const tablaTexto = (W) => ['Día'].concat(COLS.map((c) => c[1])).join('\t') + '\n' + W.filas.map((r) => [r.etiqueta].concat(COLS.map(([k]) => String(r.val[k] || '').replace(/[\t\n]+/g, ' '))).join('\t')).join('\n');

  /* ---------- Texto (.md) ---------- */
  const celda = (s) => String(s == null ? '' : s).replace(/\|/g, '/').replace(/\s*\n\s*/g, ' ').trim();
  function semanaMD(W) {
    let md = '# Ficha semanal ' + W.sid + ': del ' + C.fmtFecha(W.desde) + ' al ' + C.fmtFecha(W.hasta) + '\n\n' +
      'Borrador para pasar a la plantilla oficial del centro. Exportado el ' + C.fmtFecha(C.hoyISO()) + ' desde PRL Pocket.\n\n' +
      '- Jornadas del Anexo II: ' + W.jornadas.length + ' (' + W.jornadas.map((f) => f.slice(8, 10) + '/' + f.slice(5, 7)).join(', ') + '), previstas ' + W.jornadas.length * HORAS_JORNADA + ' h\n' +
      '- Horas anotadas en la semana: ' + numES(W.horasSemana) + ' h\n' +
      '- Acumuladas al ' + C.fmtFecha(W.hasta) + ': ' + numES(W.horasHasta) + ' de ' + C.FCT.horas + ' h\n\n' +
      '| Día | ' + COLS.map((c) => c[1]).join(' | ') + ' |\n|---|---|---|---|\n' +
      W.filas.map((r) => '| ' + r.etiqueta + ' | ' + COLS.map(([k]) => celda(r.val[k])).join(' | ') + ' |').join('\n') + '\n\n';
    if (W.avisos.length) md += '## Avisos\n\n' + W.avisos.map((a) => '- ' + a).join('\n') + '\n\n';
    if (W.piSemana.length || W.ideas.length) {
      md += '## Para el PI (no va en la ficha)\n\n';
      W.piSemana.forEach((r) => { md += '- ' + r.id + ' · ' + r.titulo + ' · ' + (r.apartado || 'sin apartado') + ' · «' + r.marca + '» · ' + r.estado + '\n'; });
      W.ideas.forEach((d) => { md += '- Idea del ' + C.fmtFecha(d.fecha) + ': ' + celda(d.ideasPI) + '\n'; });
      md += '\n';
    }
    return md + 'La ficha oficial se rellena en Word, la revisa y firma la empresa, y se sube a Moodle en PDF.\n';
  }

  /* ---------- Vistas ---------- */
  async function lista() {
    C.setTitle('Ficha semanal', true); C.navActivo('fct');
    const diario = await C.DB.all('diario');
    const act = semanaActual();
    C.view.innerHTML = '<section class="intro"><p>Cada semana junta tus entradas del diario y tus observaciones con la forma de la ficha del centro, para copiarla en Word. No incluye fotos ni datos de la empresa.</p><div class="actions"><a class="btn ghost" href="#/semana/datos">Datos de la cabecera del Word</a></div></section><div class="list">' +
      SEMANAS.map(([s, a, b]) => {
        const j = rango(a, b).filter((f) => JORNADAS.has(f));
        const h = diario.filter((d) => d.fecha >= a && d.fecha <= b).reduce((n, d) => n + (parseFloat(String(d.horas || '').replace(',', '.')) || 0), 0);
        return '<a class="item" href="#/semana/' + s + '"><span class="item-t">' + s + ' · ' + C.fmtFecha(j[0]).slice(0, 5) + ' a ' + C.fmtFecha(j[j.length - 1]).slice(0, 5) + (s === act ? ' <span class="badge b-ok">esta semana</span>' : '') + '</span><span class="item-s">' + j.length + ' jornadas · ' + numES(h) + ' de ' + j.length * HORAS_JORNADA + ' h anotadas</span></a>';
      }).join('') + '</div>';
  }

  async function ver(sid) {
    const W = await construir(sid); if (!W) return C.V.noexiste();
    C.setTitle('Ficha semanal ' + sid, true); C.navActivo('fct');
    const i = SEMANAS.findIndex((s) => s[0] === sid), prev = SEMANAS[i - 1], next = SEMANAS[i + 1];
    const prevista = W.jornadas.length * HORAS_JORNADA;
    C.view.innerHTML =
      '<section class="card"><h2>' + sid + ': del ' + C.fmtFecha(W.desde) + ' al ' + C.fmtFecha(W.hasta) + '</h2>' +
      '<p>Semana: <b>' + numES(W.horasSemana) + ' h</b> de ' + prevista + ' previstas (' + W.jornadas.length + ' jornadas de ' + HORAS_JORNADA + ' h) · Acumuladas: <b>' + numES(W.horasHasta) + ' de ' + C.FCT.horas + ' h</b></p>' +
      '<p class="muted small">El horario puede cambiar según las necesidades de la empresa: cuentan las horas que anotas en el diario.</p>' +
      '<div class="actions"><button class="btn" id="s-docx">Descargar Word (.docx)</button><button class="btn ghost" id="s-copy">Copiar tabla</button><a class="btn ghost" href="#/semana/' + sid + '/retocar">Retocar textos</a><button class="btn ghost" id="s-md">Descargar .md</button><a class="btn ghost" href="#/semana/datos">Datos de la cabecera</a></div></section>' +
      (W.avisos.length ? '<div class="callout c-avi"><span class="ctag">Revisa</span>' + W.avisos.map((a) => esc(a)).join('<br>') + '</div>' : '') +
      W.filas.map((r, n) => (!r.jornada && !COLS.some(([k]) => r.val[k])) ? '<p class="muted small pad">' + esc(r.etiqueta) + ': sin jornada FCT en el Anexo II.</p>' : '<section class="card dia-ficha"><h3>' + esc(r.etiqueta) + (r.jornada ? '' : ' <span class="badge b-no">sin jornada FCT</span>') + '</h3>' +
        COLS.map(([k, t]) => '<div class="celda"><div class="celda-h"><span class="item-k">' + esc(t) + (r.retocada[k] ? ' · retocado' : '') + '</span>' + (r.val[k] ? '<button class="btn small ghost" data-c="' + n + '|' + k + '">Copiar</button>' : '') + '</div>' +
          '<p' + (r.val[k] ? '' : ' class="muted"') + '>' + (r.val[k] ? esc(r.val[k]) : '—') + '</p></div>').join('') +
        (r.nEnt ? '' : (r.jornada ? '<a class="btn small ghost" href="#/diario/nuevo" data-f="' + r.fecha + '">+ Entrada del diario</a>' : '')) + '</section>').join('') +
      '<p class="muted small pad">Pega cada casilla en la suya de la plantilla. «Copiar tabla» copia la tabla entera; si en Word se descuadra, usa los botones de cada casilla.' + (W.fuera.length ? ' No salen en la ficha, por decisión tuya: ' + esc(W.fuera.join(', ')) + '.' : '') + '</p>' +
      ((W.piSemana.length || W.ideas.length) ? '<section class="card"><h2>Para el PI</h2><p class="muted small">No va en la ficha semanal. Antes de usar nada en el PI, revisa el anonimato y tu aprobación.</p>' +
        W.piSemana.map((r) => '<a class="item" href="#/obs/pi/' + esc(r.id) + '"><span class="item-t">' + esc(r.id) + ' · ' + esc(r.titulo) + '</span><span class="item-s">' + esc(r.apartado || 'Sin apartado') + ' · ' + esc(r.marca) + ' · ' + esc(r.estado) + '</span></a>').join('') +
        W.ideas.map((d) => '<div class="item"><span class="item-t">Idea del ' + C.fmtFecha(d.fecha) + '</span><span class="item-s">' + esc(d.ideasPI) + '</span></div>').join('') + '</section>' : '') +
      '<nav class="pager">' + (prev ? '<a class="btn ghost" href="#/semana/' + prev[0] + '">‹ ' + prev[0] + '</a>' : '<span></span>') + '<a class="btn ghost" href="#/semana">Todas</a>' + (next ? '<a class="btn ghost" href="#/semana/' + next[0] + '">' + next[0] + ' ›</a>' : '<span></span>') + '</nav>';
    $('#s-copy').addEventListener('click', () => copiar(tablaTexto(W), tablaHTML(W)));
    $('#s-docx').addEventListener('click', () => word(W).catch((e) => C.toast('No se pudo crear el Word: ' + e.message)));
    $('#s-md').addEventListener('click', () => C.descargar('ficha_semanal_' + sid + '_' + C.sello() + '.md', semanaMD(W), 'text/markdown;charset=utf-8'));
    C.view.querySelectorAll('[data-c]').forEach((b) => b.addEventListener('click', () => { const [n, k] = b.dataset.c.split('|'); copiar(W.filas[Number(n)].val[k]); }));
    C.view.querySelectorAll('[data-f]').forEach((a) => a.addEventListener('click', () => { sessionStorage.setItem('prl-prefill-diario', JSON.stringify({ fecha: a.dataset.f })); }));
  }

  async function retocar(sid) {
    const W = await construir(sid); if (!W) return C.V.noexiste();
    C.setTitle('Retocar ' + sid, true); C.navActivo('fct');
    C.view.innerHTML = '<form id="fs" class="ficha"><p class="muted">Cambia el texto que irá a la ficha. El diario y las observaciones no se tocan. Si dejas una casilla igual que el texto automático, se quita el retoque.</p>' +
      W.filas.map((r, n) => '<fieldset class="fld"><legend>' + esc(r.etiqueta) + '</legend>' +
        COLS.map(([k, t]) => '<label class="fld"><span>' + esc(t) + (r.retocada[k] ? ' (retocado)' : '') + '</span>' +
          (k === 'tiempo' ? '<input name="' + n + '|' + k + '" value="' + esc(r.val[k]) + '">' : '<textarea name="' + n + '|' + k + '" rows="3">' + esc(r.val[k]) + '</textarea>') + '</label>' +
          (r.retocada[k] ? '<p class="muted small">Automático: ' + (r.auto[k] ? esc(r.auto[k]) : '(vacío)') + ' <button type="button" class="btn small ghost" data-auto="' + n + '|' + k + '">Usar el automático</button></p>' : '')).join('') + '</fieldset>').join('') +
      '<div class="actions"><button class="btn" type="submit">Guardar</button><a class="btn ghost" href="#/semana/' + sid + '">Cancelar</a></div></form>';
    C.view.querySelectorAll('[data-auto]').forEach((b) => b.addEventListener('click', () => { const [n, k] = b.dataset.auto.split('|'); C.view.querySelector('[name="' + b.dataset.auto + '"]').value = W.filas[Number(n)].auto[k]; }));
    $('#fs').addEventListener('submit', async (e) => {
      e.preventDefault(); const fd = new FormData(e.target);
      for (const [n, r] of W.filas.entries()) for (const [k] of COLS) {
        const v = String(fd.get(n + '|' + k) || '').trim().slice(0, 2000), id = r.fecha + '|' + k;
        if (v === String(r.auto[k] || '').trim()) { if (r.retocada[k]) await SDB.del(id); } else await SDB.put({ id, texto: v, ts: Date.now() });
      }
      C.toast('Retoques guardados'); location.hash = '#/semana/' + sid;
    });
  }

  /* ---------- Copia de seguridad ---------- */
  async function exportar() { return { formato: 1, celdas: await SDB.all() }; }
  function validar(x) {
    if (x == null) return null;
    if (typeof x !== 'object' || x.formato !== 1 || !Array.isArray(x.celdas)) throw new Error('La ficha semanal de la copia está dañada');
    return x.celdas.slice(0, 5000).map((c) => {
      if (!c || typeof c.id !== 'string' || !(c.id === CAB_ID || /^\d{4}-\d{2}-\d{2}\|(act|tiempo|obs)$/.test(c.id))) throw new Error('Retoque de la ficha semanal no válido');
      if (typeof c.texto !== 'string') throw new Error('Retoque de la ficha semanal no válido');
      if (c.id === CAB_ID) { let d; try { d = JSON.parse(c.texto); } catch (e) { throw new Error('Datos de la cabecera dañados'); } const o = {}; CAB_CAMPOS.forEach(([k]) => { o[k] = typeof d[k] === 'string' ? d[k].slice(0, 200) : ''; }); return { id: CAB_ID, texto: JSON.stringify(o), ts: Number(c.ts) || 0 }; }
      return { id: c.id, texto: c.texto.slice(0, 2000), ts: Number(c.ts) || 0 };
    });
  }
  async function importar(celdas, reemplazar) {
    if (!celdas) return 0;
    if (reemplazar) await SDB.clear();
    const act = Object.fromEntries((await SDB.all()).map((c) => [c.id, c]));
    let n = 0;
    for (const c of celdas) { if (act[c.id] && act[c.id].ts >= c.ts) continue; await SDB.put(c); n++; }
    return n;
  }
  async function contar() { return (await SDB.all()).length; }
  const borrarTodo = () => SDB.clear();

  /* Rutas: #/semana, #/semana/actual, #/semana/S01, #/semana/S01/retocar */
  async function ruta(b) {
    const p = String(b || '').split('/').filter(Boolean);
    if (!p.length) return lista();
    if (p[0] === 'datos') return datos();
    if (p[0] === 'actual') { location.replace('#/semana/' + semanaActual()); return; }
    if (p[1] === 'retocar') return retocar(p[0]);
    return ver(p[0]);
  }

  window.SEMANA = { init(ctx) { C = ctx; }, ruta, exportar, validar, importar, contar, borrarTodo, semanaActual, _construir: construir, _semanaTexto: semanaTexto, _semanaMD: semanaMD };
})();
