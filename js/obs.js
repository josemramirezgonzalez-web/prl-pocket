/* Observaciones con foto (desde la versión 1.4.0).
   - Base de datos propia «prl-pocket-obs», separada de la del resto de la app:
     si algún día se vuelve a una versión anterior, sus datos siguen funcionando.
   - Almacenes: obs (observaciones FCT, id «FF-001»), pi (espacio PI, id «PI-001»),
     versiones (copias anteriores de cada observación o ficha PI) y fotos (solo las
     anonimizadas que el usuario decide guardar).
   - La foto original nunca se guarda: se dibuja en memoria, se anonimiza y se descarta.
   - Nada sale del teléfono salvo los archivos que el usuario exporta.
*/
(function () {
  'use strict';
  const NOMBRE = 'prl-pocket-obs';
  const STORES = { obs: { keyPath: 'id' }, pi: { keyPath: 'id' }, versiones: { keyPath: 'id', autoIncrement: true }, fotos: { keyPath: 'id' } };
  let dbp = null;
  function open() {
    if (dbp) return dbp;
    dbp = new Promise((resolve, reject) => {
      const r = indexedDB.open(NOMBRE, 1);
      r.onupgradeneeded = () => { const db = r.result; for (const [n, o] of Object.entries(STORES)) if (!db.objectStoreNames.contains(n)) db.createObjectStore(n, o); };
      r.onsuccess = () => resolve(r.result);
      r.onerror = () => reject(r.error);
    });
    return dbp;
  }
  function tx(store, mode, fn) {
    return open().then((db) => new Promise((resolve, reject) => {
      const t = db.transaction(store, mode); const out = fn(t.objectStore(store));
      t.oncomplete = () => resolve(out instanceof IDBRequest ? out.result : out);
      t.onerror = () => reject(t.error); t.onabort = () => reject(t.error);
    }));
  }
  const ODB = {
    get: (st, id) => tx(st, 'readonly', (s) => s.get(id)),
    all: (st) => tx(st, 'readonly', (s) => s.getAll()),
    put: (st, v) => tx(st, 'readwrite', (s) => s.put(v)),
    del: (st, id) => tx(st, 'readwrite', (s) => s.delete(id)),
    clear: (st) => tx(st, 'readwrite', (s) => s.clear())
  };

  let C = null; // utilidades que pasa app.js
  const D = () => window.PRL.obs;
  const esc = (s) => window.MD.esc(s == null ? '' : s);
  const $ = (s) => document.querySelector(s);

  /* ---------- Calendario del Anexo II (S01 a S12) ---------- */
  const SEMANAS = [['S01', '2026-12-07', '2026-12-13'], ['S02', '2026-12-14', '2026-12-20'], ['S03', '2026-12-21', '2026-12-27'], ['S04', '2026-12-28', '2027-01-03'],
    ['S05', '2027-01-04', '2027-01-10'], ['S06', '2027-01-11', '2027-01-17'], ['S07', '2027-01-18', '2027-01-24'], ['S08', '2027-01-25', '2027-01-31'],
    ['S09', '2027-02-01', '2027-02-07'], ['S10', '2027-02-08', '2027-02-14'], ['S11', '2027-02-15', '2027-02-21'], ['S12', '2027-02-22', '2027-02-28']];
  const semanaDe = (f) => { const s = SEMANAS.find(([, a, b]) => f >= a && f <= b); return s ? s[0] : ''; };

  const ESCENA = () => Object.fromEntries(D().escenas.map((e) => [e.id, e]));
  const AUT = { pendiente: 'pendiente', autorizada: 'autorizada por el tutor de la empresa' };
  const NIV = () => Object.fromEntries(D().medidasNiveles);
  const GRAV = () => Object.fromEntries(D().gravedad.map((g) => [g[0], g[1]]));
  const PROB = () => Object.fromEntries(D().probabilidad.map((p) => [p[0], p[1]]));
  function nivelDe(ev) {
    if (!ev || !ev.g) return '';
    if (!ev.pr || ev.pr === 'ND') return 'No determinable sin probabilidad';
    return (D().matriz[ev.pr] || {})[ev.g] || '';
  }
  const celda = (s) => String(s == null ? '' : s).replace(/\|/g, '/').replace(/\s*\n\s*/g, ' ').trim();
  const lineas = (s) => String(s || '').split('\n').map((x) => x.trim()).filter(Boolean);

  async function siguienteId(st, pref) {
    const ids = (await ODB.all(st)).map((x) => x.id).concat((await ODB.all('versiones')).map((v) => v.num));
    const n = ids.filter((i) => String(i).startsWith(pref)).map((i) => parseInt(String(i).slice(pref.length), 10) || 0);
    return pref + String((n.length ? Math.max(...n) : 0) + 1).padStart(3, '0');
  }
  async function guardarVersion(st, nuevo) {
    const ant = await ODB.get(st, nuevo.id);
    if (ant) { await ODB.put('versiones', { num: ant.id, ver: ant.ver || 1, datos: JSON.stringify(ant), ts: ant.ts || Date.now() }); nuevo.ver = (ant.ver || 1) + 1; } else nuevo.ver = 1;
    nuevo.ts = Date.now();
    await ODB.put(st, nuevo);
  }

  /* ---------- Ficha en texto (.md) ---------- */
  function fuente(k) { return /^(EPI_UE|CLP|REACH)$/.test(k) ? 'EUR-Lex' : /^(ISO45001|EN365|EN50110)$/.test(k) ? 'catálogo AENOR' : k === 'GWO' ? 'globalwindsafety.org' : 'BOE consolidado'; }
  function normasDe(o) {
    const P = window.PRL, out = [], vistos = {};
    const add = (k, det, motivo) => { const key = k + '|' + det; if (vistos[key]) { if (!vistos[key].motivo.includes(motivo)) vistos[key].motivo += '; ' + motivo; return; } vistos[key] = { k, det, motivo }; out.push(vistos[key]); };
    add('LPRL', 'art. 16 (evaluación de riesgos y planificación)', 'Marco general de la observación');
    (o.peligros || []).filter((p) => p.r === 'si').forEach((p) => {
      const base = (ESCENA()[o.escena] || { peligros: [] }).peligros.find((x) => x.id === p.id);
      ((base && base.refs) || []).forEach(([k, det]) => add(k, det, p.p));
    });
    return out.map((x) => {
      const n = P.normas[x.k];
      const estado = !n ? 'no verificada' : n.estado === 'verificada' ? 'verificada (' + fuente(x.k) + ', ' + n.comprobada + ')' : n.estado === 'derogada' ? 'derogada (comprobado ' + n.comprobada + ')' : 'no verificada';
      return { cita: n ? n.cita.replace(/\s*\(.*$/, '') : x.k, det: x.det || '—', motivo: x.motivo, estado };
    });
  }
  const AVISO_TEC = {
    electrico: 'Cualquier intervención o comprobación en la instalación eléctrica corresponde a personal autorizado o cualificado según el RD 614/2001.',
    quimicos: 'La exposición a agentes químicos puede requerir una evaluación higiénica con mediciones por un técnico competente.',
    altura: 'El montaje, la revisión de andamios y los puntos de anclaje requieren personal formado y la documentación del fabricante o del montador.',
    maquinas: 'La adecuación de equipos de trabajo al RD 1215/1997 debe valorarla un técnico competente.',
    almacen: 'La capacidad de carga de las estanterías debe comprobarse con la documentación del fabricante.'
  };
  function comprobarDe(o) {
    const L = [], esc0 = ESCENA()[o.escena];
    (o.peligros || []).forEach((p) => {
      if (p.r === 'nose') L.push('No se puede saber con la foto: ' + p.p.toLowerCase());
      if (p.r === 'si') { const b = esc0 && esc0.peligros.find((x) => x.id === p.id); ((b && b.comprobar) || []).forEach((c) => L.push(c)); }
    });
    if (o.eval && o.eval.g && (!o.eval.pr || o.eval.pr === 'ND')) L.push('Probabilidad del daño: no se puede determinar con la foto');
    D().comprobarBase.forEach((c) => L.push(c));
    lineas(o.comprobar).forEach((c) => L.push(c));
    return L.filter((x, i, a) => a.indexOf(x) === i);
  }
  function fichaMD(o, pi) {
    const E = ESCENA()[o.escena], G = GRAV(), PR = PROB(), N = NIV();
    let md = '';
    if (!pi) {
      md += '# Observación ' + o.id + ' (versión ' + (o.ver || 1) + ')\n\n| Campo | Valor |\n|---|---|\n' +
        '| Fecha | ' + C.fmtFecha(o.fecha) + ' |\n| Semana | ' + (o.semana || 'fuera del calendario') + ' |\n' +
        '| Actividad | ' + celda(o.actividad || '—') + ' |\n| Actividad del Anexo I | ' + (o.act && C.ACTS[o.act] ? celda(C.raTexto(o.act)) : '—') + ' |\n' +
        '| Escena | ' + celda(E ? E.titulo : '—') + ' |\n| Foto | ' + (o.archivo ? celda(o.archivo) + (o.conFoto ? ' (anonimizada, guardada en el teléfono)' : ' (no guardada en la app)') : 'sin foto') + ' |\n' +
        '| Autorización de la foto | ' + (AUT[o.autorizacion] || 'pendiente') + ' |\n| En la ficha semanal | ' + (o.enFicha === false ? 'no' : 'sí') + ' |\n\n';
    } else {
      md += '| Campo | Valor |\n|---|---|\n| Instalación | Instalación industrial genérica |\n| Escena | ' + celda(E ? E.titulo : '—') + ' |\n| Origen | Observación de prácticas (fecha y lugar omitidos) |\n\n';
    }
    md += '## 1. Lo que se ve\n\n' + (o.vista && o.vista.ve ? o.vista.ve.trim() + '\n\n' : 'Sin descripción.\n\n') +
      (o.vista && o.vista.personas ? '**Personas y tareas:** ' + o.vista.personas.trim() + '\n\n' : '') +
      (o.vista && o.vista.cond ? '**Condiciones observables:** ' + o.vista.cond.trim() + '\n\n' : '');
    const si = (o.peligros || []).filter((p) => p.r === 'si');
    md += '## 2. Peligros observados\n\n' + (si.length ? si.map((p) => '- ' + p.p).join('\n') : 'Ninguno marcado.') + '\n\n';
    if (!pi && (o.peligros || []).length) {
      const RESP = { si: 'Sí, se ve', no: 'No', nose: 'No se puede saber con la foto' };
      md += '**Respuestas a todas las preguntas del asistente**\n\n| Pregunta | Respuesta |\n|---|---|\n' +
        o.peligros.map((p) => '| ' + celda(p.q || p.p) + (p.extra ? ' (añadido por mí)' : '') + ' | ' + (RESP[p.r] || 'sin responder') + ' |').join('\n') + '\n\n';
    }
    md += '## 3. Posibles riesgos y consecuencias\n\n' + (si.length ? '| Peligro | Posible riesgo | Posible consecuencia | Personas que podrían estar expuestas |\n|---|---|---|---|\n' +
      si.map((p) => '| ' + celda(p.p) + ' | ' + celda(p.forma) + ' | ' + celda(p.cons) + ' | ' + celda((p.exp || []).join(', ') || 'Por determinar') + ' |').join('\n') : 'Sin riesgos señalados.') + '\n\n';
    const ex = o.existentes || {};
    md += '## 4. Medidas existentes observadas\n\n' + [['col', 'Protección colectiva'], ['senal', 'Señalización'], ['org', 'Medidas organizativas'], ['epi', 'EPI']]
      .map(([k, l]) => '- **' + l + ':** ' + (ex[k] ? ex[k].trim().replace(/\n+/g, '; ') : 'no se observa o no se puede saber')).join('\n') + '\n\n';
    const ev = o.eval || {};
    const niv = nivelDe(ev);
    md += '## 5. Evaluación preliminar (orientativa)\n\n- **Gravedad potencial:** ' + (G[ev.g] || 'sin valorar') + '\n- **Probabilidad:** ' + (PR[ev.pr || 'ND'] || '') + (ev.motivo ? ' (' + ev.motivo.trim() + ')' : '') + '\n' +
      '- **Nivel de riesgo orientativo:** ' + (niv || 'sin valorar') + '\n' + (D().acciones[niv] ? '- **Prioridad orientativa:** ' + D().acciones[niv] + '\n' : '') +
      '\nMétodo de referencia: método general de evaluación del INSST (probabilidad por consecuencias). Es una estimación a partir de una foto, no una evaluación de riesgos.\n\n';
    const med = (o.medidas || []).filter((m) => m.sel && m.texto.trim());
    md += '## 6. Medidas preventivas y correctoras a estudiar\n\n';
    if (med.length) {
      D().medidasNiveles.forEach(([k]) => { const g = med.filter((m) => m.nivel === k); if (g.length) md += '**' + N[k] + '**\n\n' + g.map((m) => '- ' + m.texto.trim() + (m.p ? ' (' + m.p + ')' : '')).join('\n') + '\n\n'; });
      md += 'Responsable: a definir por la empresa.' + (o.plazo ? ' Plazo propuesto: ' + C.fmtFecha(o.plazo) + '.' : '') + ' Son propuestas de estudio, no medidas implantadas.\n\n';
    } else md += 'Sin medidas seleccionadas.\n\n';
    md += '## 7. Normativa que podría aplicar\n\n| Norma | Parte (orientativa) | Motivo | Estado |\n|---|---|---|---|\n' +
      normasDe(o).map((n) => '| ' + celda(n.cita) + ' | ' + celda(n.det) + ' | ' + celda(n.motivo) + ' | ' + celda(n.estado) + ' |').join('\n') +
      '\n\nLa parte de la norma es orientativa: comprueba el texto consolidado antes de citarla. Las NTP y guías del INSST son criterio técnico, no normativa obligatoria.\n\n';
    md += '## 8. Comprobar en persona\n\n' + comprobarDe(o).map((c) => '- ' + c).join('\n') + '\n\n';
    if (o.notas && !pi) md += '## Notas\n\n' + o.notas.trim() + '\n\n';
    if (AVISO_TEC[o.escena] && si.length) md += '> EMPRESA: ' + AVISO_TEC[o.escena] + '\n\n';
    md += '> AVISO: Análisis preliminar a partir de fotografías. No sustituye a una evaluación de riesgos ni a una visita técnica.\n';
    return md;
  }

  /* ---------- Editor de foto ---------- */
  const F = { cv: null, hist: [], modo: 'ver', revisada: '', guardar: 'ficha', sel: null, crop: null, cambiada: false };
  function resetFoto() { F.cv = null; F.hist = []; F.modo = 'ver'; F.revisada = ''; F.guardar = 'ficha'; F.crop = null; F.cambiada = false; }
  function nuevoCanvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  async function cargarImagen(blob) {
    let src;
    try { src = await createImageBitmap(blob, { imageOrientation: 'from-image' }); } catch (e) {
      src = await new Promise((res, rej) => { const im = new Image(); const u = URL.createObjectURL(blob); im.onload = () => { URL.revokeObjectURL(u); res(im); }; im.onerror = () => { URL.revokeObjectURL(u); rej(new Error('No se pudo leer la imagen')); }; im.src = u; });
    }
    const w0 = src.width || src.naturalWidth, h0 = src.height || src.naturalHeight;
    const s = Math.min(1, 1600 / Math.max(w0, h0));
    const c = nuevoCanvas(Math.round(w0 * s), Math.round(h0 * s));
    c.getContext('2d').drawImage(src, 0, 0, c.width, c.height);
    if (src.close) src.close();
    return c;
  }
  function copiaCanvas(c) { const n = nuevoCanvas(c.width, c.height); n.getContext('2d').drawImage(c, 0, 0); return n; }
  function guardarHist() { F.hist.push(copiaCanvas(F.cv)); if (F.hist.length > 10) F.hist.shift(); }
  function pixelar(c, x, y, w, h) {
    const ctx = c.getContext('2d');
    const b = Math.max(12, Math.round(Math.min(c.width, c.height) / 28));
    const tw = Math.max(1, Math.round(w / b)), th = Math.max(1, Math.round(h / b));
    const t = nuevoCanvas(tw, th); const tc = t.getContext('2d');
    tc.imageSmoothingEnabled = true; tc.drawImage(c, x, y, w, h, 0, 0, tw, th);
    ctx.save(); ctx.imageSmoothingEnabled = false; ctx.drawImage(t, 0, 0, tw, th, x, y, w, h); ctx.restore();
  }
  function rotar() { guardarHist(); const c = nuevoCanvas(F.cv.height, F.cv.width); const x = c.getContext('2d'); x.translate(c.width, 0); x.rotate(Math.PI / 2); x.drawImage(F.cv, 0, 0); F.cv = c; F.cambiada = true; }
  function recortar(r) { guardarHist(); const c = nuevoCanvas(r.w, r.h); c.getContext('2d').drawImage(F.cv, r.x, r.y, r.w, r.h, 0, 0, r.w, r.h); F.cv = c; F.cambiada = true; }
  const blobFoto = () => new Promise((res) => F.cv.toBlob(res, 'image/jpeg', 0.85));

  function editorHTML() {
    // Dos entradas separadas: en Android 14 o posterior, Chrome abre solo la galería si el campo no lleva «capture».
    if (!F.cv) return '<div class="stack"><button type="button" class="btn" id="ph-cam">Hacer foto con la cámara</button><button type="button" class="btn ghost" id="ph-pick">Elegir de la galería</button></div>' +
      '<input type="file" id="ph-cam-in" accept="image/*" capture="environment" hidden><input type="file" id="ph-file" accept="image/*" hidden>' +
      '<p class="muted small">La foto se queda en el teléfono. La original no se guarda nunca: la app trabaja con una copia reducida y sin datos ocultos (EXIF, GPS).</p>';
    const b = (m, t) => '<button type="button" class="btn small ' + (F.modo === m ? '' : 'ghost') + '" data-modo="' + m + '">' + t + '</button>';
    return '<div class="ph-tools">' + b('ver', 'Mover') + b('difuminar', 'Difuminar') + b('tapar', 'Tapar') + b('recorte', 'Recortar') +
      '<button type="button" class="btn small ghost" id="ph-rot">Girar</button><button type="button" class="btn small ghost" id="ph-undo"' + (F.hist.length ? '' : ' disabled') + '>Deshacer</button></div>' +
      '<p class="muted small" id="ph-help">' + ({ ver: 'Elige una herramienta y arrastra el dedo sobre la zona.', difuminar: 'Arrastra sobre caras, matrículas, acreditaciones, logotipos, carteles, pantallas o documentos. El difuminado no se puede revertir en la imagen guardada.', tapar: 'Arrastra para tapar la zona con un rectángulo negro.', recorte: 'Arrastra para marcar la parte que quieres conservar y pulsa «Aplicar recorte».' })[F.modo] + '</p>' +
      '<div class="ph-wrap"><canvas id="ph-cv" class="ph-cv' + (F.modo === 'ver' ? '' : ' drawing') + '"></canvas><div class="ph-sel" id="ph-sel" hidden></div></div>' +
      (F.crop ? '<div class="actions"><button type="button" class="btn small" id="ph-crop">Aplicar recorte</button><button type="button" class="btn small ghost" id="ph-nocrop">Cancelar</button></div>' : '') +
      '<p class="muted small">' + F.cv.width + ' × ' + F.cv.height + ' px · sin metadatos EXIF</p>' +
      '<fieldset class="fld"><legend>¿Queda algo que identifique a personas, a la empresa, al cliente o a la instalación? (caras, nombres, matrículas, acreditaciones, logotipos, carteles, planos, pantallas, documentos)</legend>' +
      '<label class="chk"><input type="radio" name="ph-rev" value="si"' + (F.revisada === 'si' ? ' checked' : '') + '> Sí, todavía queda algo</label>' +
      '<label class="chk"><input type="radio" name="ph-rev" value="no"' + (F.revisada === 'no' ? ' checked' : '') + '> No, la he revisado y no queda nada</label></fieldset>' +
      (F.revisada === 'si' ? '<div class="callout c-avi"><span class="ctag">Atención</span>Difumina o tapa lo que quede antes de seguir. Si no puedes, quita la foto y guarda solo la ficha.</div>' : '') +
      '<fieldset class="fld"><legend>Al guardar la observación</legend>' +
      '<label class="chk"><input type="radio" name="ph-g" value="ficha"' + (F.guardar !== 'foto' ? ' checked' : '') + '> Guardar solo la ficha (la foto se descarta)</label>' +
      '<label class="chk"><input type="radio" name="ph-g" value="foto"' + (F.guardar === 'foto' ? ' checked' : '') + (F.revisada === 'no' ? '' : ' disabled') + '> Guardar la ficha y la foto anonimizada en este teléfono</label></fieldset>' +
      '<div class="actions"><button type="button" class="btn small ghost" id="ph-dl"' + (F.revisada === 'no' ? '' : ' disabled') + '>Descargar foto anonimizada</button><button type="button" class="btn small ghost danger" id="ph-quitar">Quitar la foto</button></div>';
  }
  function pintarCanvas() {
    const cv = $('#ph-cv'); if (!cv || !F.cv) return;
    cv.width = F.cv.width; cv.height = F.cv.height; cv.getContext('2d').drawImage(F.cv, 0, 0);
  }
  function montarEditor(cont, nombreDescarga, alCambiar) {
    const pintar = () => { cont.innerHTML = editorHTML(); pintarCanvas(); enlazar(); if (alCambiar) alCambiar(); };
    function enlazar() {
      const pick = $('#ph-pick');
      if (pick) {
        [['#ph-cam', '#ph-cam-in'], ['#ph-pick', '#ph-file']].forEach(([btn, sel]) => {
          const inp = $(sel);
          $(btn).addEventListener('click', () => inp.click());
          inp.addEventListener('change', async () => {
            const f = inp.files[0]; inp.value = '';
            if (!f) return;
            try { F.cv = await cargarImagen(f); F.hist = []; F.revisada = ''; F.guardar = 'ficha'; F.cambiada = true; pintar(); } catch (e) { C.toast('No se pudo abrir la imagen'); }
          });
        });
        return;
      }
      cont.querySelectorAll('[data-modo]').forEach((b) => b.addEventListener('click', () => { F.modo = b.dataset.modo; F.crop = null; pintar(); }));
      $('#ph-rot').addEventListener('click', () => { rotar(); F.revisada = ''; pintar(); });
      $('#ph-undo').addEventListener('click', () => { if (F.hist.length) { F.cv = F.hist.pop(); F.revisada = ''; pintar(); } });
      cont.querySelectorAll('input[name=ph-rev]').forEach((r) => r.addEventListener('change', () => { F.revisada = r.value; if (F.revisada !== 'no') F.guardar = 'ficha'; pintar(); }));
      cont.querySelectorAll('input[name=ph-g]').forEach((r) => r.addEventListener('change', () => { F.guardar = r.value; }));
      $('#ph-dl').addEventListener('click', async () => { if (F.revisada !== 'no') return; const b = await blobFoto(); const u = URL.createObjectURL(b); const a = document.createElement('a'); a.href = u; a.download = nombreDescarga(); document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); });
      $('#ph-quitar').addEventListener('click', () => { if (!confirm('¿Quitar la foto de esta observación?')) return; resetFoto(); F.cambiada = true; pintar(); });
      if (F.crop) {
        $('#ph-crop').addEventListener('click', () => { recortar(F.crop); F.crop = null; F.revisada = ''; pintar(); });
        $('#ph-nocrop').addEventListener('click', () => { F.crop = null; pintar(); });
      }
      const cv = $('#ph-cv'), sel = $('#ph-sel');
      let ini = null;
      const pto = (e) => { const r = cv.getBoundingClientRect(); return { x: Math.max(0, Math.min(F.cv.width, (e.clientX - r.left) * F.cv.width / r.width)), y: Math.max(0, Math.min(F.cv.height, (e.clientY - r.top) * F.cv.height / r.height)), cx: e.clientX - r.left, cy: e.clientY - r.top }; };
      cv.addEventListener('pointerdown', (e) => { if (F.modo === 'ver') return; e.preventDefault(); cv.setPointerCapture(e.pointerId); ini = pto(e); });
      cv.addEventListener('pointermove', (e) => {
        if (!ini) return; const p = pto(e);
        Object.assign(sel.style, { left: Math.min(ini.cx, p.cx) + 'px', top: Math.min(ini.cy, p.cy) + 'px', width: Math.abs(p.cx - ini.cx) + 'px', height: Math.abs(p.cy - ini.cy) + 'px' }); sel.hidden = false;
      });
      const fin = (e) => {
        if (!ini) return; const p = pto(e); sel.hidden = true;
        const r = { x: Math.round(Math.min(ini.x, p.x)), y: Math.round(Math.min(ini.y, p.y)), w: Math.round(Math.abs(p.x - ini.x)), h: Math.round(Math.abs(p.y - ini.y)) };
        ini = null;
        if (r.w < 8 || r.h < 8) return;
        if (F.modo === 'recorte') { F.crop = r; pintar(); return; }
        guardarHist();
        if (F.modo === 'difuminar') { pixelar(F.cv, r.x, r.y, r.w, r.h); pixelar(F.cv, r.x, r.y, r.w, r.h); }
        else { const x = F.cv.getContext('2d'); x.fillStyle = '#000'; x.fillRect(r.x, r.y, r.w, r.h); }
        F.revisada = ''; F.cambiada = true; pintar();
      };
      cv.addEventListener('pointerup', fin); cv.addEventListener('pointercancel', () => { ini = null; sel.hidden = true; });
    }
    pintar();
  }

  /* ---------- Asistente ---------- */
  const PASOS = ['Foto y datos', 'Escena: lo que se ve', 'Peligros', 'Riesgos y consecuencias', 'Medidas existentes', 'Evaluación orientativa', 'Medidas propuestas', 'Revisión y guardado'];
  let W = null; // observación en edición
  const BORRADOR = 'prl-obs-borrador';
  function nuevaObs() {
    return { id: '', ver: 0, fecha: C.hoyISO(), semana: '', actividad: '', act: '', autorizacion: 'pendiente', archivo: '', conFoto: false, escena: '',
      vista: { ve: '', personas: '', cond: '' }, peligros: [], existentes: { col: '', senal: '', org: '', epi: '' }, eval: { g: '', pr: 'ND', motivo: '' },
      medidas: [], plazo: '', comprobar: '', notas: '', enFicha: true, paso: 0 };
  }
  function guardarBorrador() { try { sessionStorage.setItem(BORRADOR, JSON.stringify(W)); } catch (e) { /* sin espacio */ } }

  function sincronizarPeligros() {
    const E = ESCENA()[W.escena]; if (!E) return;
    const prev = Object.fromEntries(W.peligros.map((p) => [p.id, p]));
    const base = E.peligros.map((b) => prev[b.id] || { id: b.id, p: b.p, q: b.q, r: '', forma: b.forma, cons: b.cons, exp: [] });
    W.peligros = base.concat(W.peligros.filter((p) => p.extra));
  }
  function sincronizarMedidas() {
    const E = ESCENA()[W.escena] || { peligros: [] };
    const si = W.peligros.filter((p) => p.r === 'si');
    const prev = {}; W.medidas.forEach((m) => { prev[m.pid + '|' + m.nivel + '|' + m.texto] = m; });
    const out = [];
    si.forEach((p) => {
      const b = E.peligros.find((x) => x.id === p.id);
      if (b && b.m) D().medidasNiveles.forEach(([k]) => (b.m[k] || []).forEach((t) => { const key = p.id + '|' + k + '|' + t; out.push(prev[key] || { pid: p.id, p: p.p, nivel: k, texto: t, sel: false, sug: true }); }));
    });
    W.medidas.filter((m) => !m.sug && (m.pid === '' || si.some((p) => p.id === m.pid))).forEach((m) => out.push(m));
    W.medidas = out;
  }

  function leerPaso() {
    const f = $('#wz'); if (!f) return;
    const fd = new FormData(f);
    const v = (k) => String(fd.get(k) || '').trim();
    switch (W.paso) {
      case 0: W.fecha = v('fecha') || C.hoyISO(); W.actividad = v('actividad'); W.act = v('act'); W.autorizacion = v('autorizacion') === 'autorizada' ? 'autorizada' : 'pendiente'; break;
      case 1: { const ant = W.escena; W.escena = v('escena'); W.vista = { ve: v('ve'), personas: v('personas'), cond: v('cond') }; if (ant && ant !== W.escena) { W.peligros = W.peligros.filter((p) => p.extra); W.medidas = W.medidas.filter((m) => !m.sug); } sincronizarPeligros(); break; }
      case 2: W.peligros.forEach((p, i) => { p.r = v('r' + i) || p.r; }); break;
      case 3: W.peligros.forEach((p, i) => { if (p.r !== 'si') return; p.forma = v('forma' + i) || p.forma; p.cons = v('cons' + i); p.exp = fd.getAll('exp' + i).map(String); }); break;
      case 4: W.existentes = { col: v('col'), senal: v('senal'), org: v('org'), epi: v('epi') }; break;
      case 5: W.eval = { g: v('g'), pr: v('pr') || 'ND', motivo: v('motivo') }; break;
      case 6: W.medidas.forEach((m, i) => { m.sel = fd.get('m' + i) === 'on'; if (!m.sug) m.texto = v('mt' + i); }); W.plazo = v('plazo'); break;
      case 7: W.comprobar = v('comprobar'); W.notas = v('notas'); W.enFicha = fd.get('enFicha') === 'on'; W._dia = fd.get('_dia') === 'on'; W._pi = fd.get('_pi') === 'on'; break;
    }
    guardarBorrador();
  }
  function validarPaso() {
    if (W.paso === 0 && F.cv && F.revisada !== 'no') return 'Revisa la foto y confirma que no queda nada identificativo, o quítala.';
    if (W.paso === 1 && !W.escena) return 'Elige el tipo de escena.';
    if (W.paso === 2 && W.peligros.some((p) => !p.r)) return 'Responde a todas las preguntas (vale «No se puede saber»).';
    if (W.paso === 5 && W.eval.pr !== 'ND' && !W.eval.motivo) return 'Si das una probabilidad, explica en qué te basas.';
    return '';
  }
  const radio = (name, val, cur, txt) => '<label class="chk"><input type="radio" name="' + name + '" value="' + esc(val) + '"' + (cur === val ? ' checked' : '') + '> ' + txt + '</label>';
  const area = (name, lab, val, rows, ph) => '<label class="fld"><span>' + lab + '</span><textarea name="' + name + '" rows="' + (rows || 3) + '"' + (ph ? ' placeholder="' + esc(ph) + '"' : '') + '>' + esc(val || '') + '</textarea></label>';

  function htmlPaso() {
    const E = ESCENA()[W.escena];
    switch (W.paso) {
      case 0: return (W.autorizacion !== 'autorizada' ? '<div class="callout c-avi"><span class="ctag">Autorización pendiente</span>Mientras no tengas autorización expresa del tutor de la empresa, usa solo fotos de prueba propias. No uses fotos reales de la empresa, de sus clientes ni de sus instalaciones, equipos o actividades.</div>' : '') +
        '<label class="fld"><span>Fecha</span><input type="date" name="fecha" value="' + esc(W.fecha) + '"></label>' +
        '<label class="fld"><span>Actividad (genérica: sin cliente, instalación ni ubicación)</span><input name="actividad" value="' + esc(W.actividad) + '" placeholder="Ej.: visita de seguridad a una nave de mantenimiento"></label>' +
        '<label class="fld"><span>Actividad del programa formativo (Anexo I)</span><select name="act"><option value="">Sin vincular</option>' +
        C.FCT.ras.map((r) => '<optgroup label="' + esc(r.corto + ' · ' + r.tema) + '">' + r.actividades.map((a) => '<option value="' + a.cod + '"' + (a.cod === W.act ? ' selected' : '') + '>' + a.cod + ' · ' + esc(a.texto) + '</option>').join('') + '</optgroup>').join('') + '</select></label>' +
        '<label class="fld"><span>Autorización de la foto</span><select name="autorizacion"><option value="pendiente"' + (W.autorizacion !== 'autorizada' ? ' selected' : '') + '>Pendiente</option><option value="autorizada"' + (W.autorizacion === 'autorizada' ? ' selected' : '') + '>Autorizada expresamente por el tutor de la empresa</option></select></label>' +
        '<h3 class="grp">Foto (opcional)</h3>' + (W.archivo && !F.cv ? '<p class="muted small">Esta observación cita la foto ' + esc(W.archivo) + ', que no se guardó en la app. Si añades otra, sustituirá a esa referencia.</p>' : '') + '<div id="ph"></div>';
      case 1: return '<fieldset class="fld"><legend>¿Qué tipo de escena es?</legend>' + D().escenas.map((e) => radio('escena', e.id, W.escena, esc(e.titulo))).join('') + '</fieldset>' +
        area('ve', '¿Qué instalaciones, equipos y tareas se ven? Describe solo lo observable.', W.vista.ve, 4, 'Ej.: cuadro eléctrico de pared con la puerta abierta; a la izquierda, palés apilados…') +
        area('personas', '¿Hay personas? ¿Cuántas y haciendo qué? (sin identificarlas)', W.vista.personas, 2) +
        area('cond', 'Condiciones observables (orden, iluminación, suelo, clima…)', W.vista.cond, 2);
      case 2: return '<p class="muted">Para cada pregunta, responde lo que se ve en la foto o en el lugar. «No se puede saber» pasa a la lista de comprobaciones en persona.</p>' +
        W.peligros.map((p, i) => '<fieldset class="fld q"><legend>' + esc(p.q || p.p) + '</legend><div class="seg">' +
          radio('r' + i, 'si', p.r, 'Sí, se ve') + radio('r' + i, 'no', p.r, 'No') + radio('r' + i, 'nose', p.r, 'No se puede saber') + '</div></fieldset>').join('') +
        '<div class="card"><h3>Otro peligro que no está en la lista</h3><label class="fld"><span>Peligro observado</span><input id="np" placeholder="Ej.: tapa de arqueta suelta"></label><button type="button" class="btn small ghost" id="b-np">Añadir peligro</button></div>' +
        (E && E.fichas ? '<p class="muted small">Ayuda: ' + E.fichas.filter((f) => C.FICHAS[f]).map((f) => '<a href="#/f/' + f + '" target="_blank" rel="noopener">' + esc(C.FICHAS[f].titulo) + '</a>').join(' · ') + '</p>' : '');
      case 3: {
        const si = W.peligros.map((p, i) => [p, i]).filter(([p]) => p.r === 'si');
        if (!si.length) return '<p class="pad">No has marcado ningún peligro como visible. Puedes seguir: la ficha recogerá las comprobaciones pendientes.</p>';
        return si.map(([p, i]) => '<section class="card"><h3>' + esc(p.p) + '</h3>' +
          '<label class="fld"><span>¿Qué podría pasar? (forma del riesgo)</span><select name="forma' + i + '">' + D().formas.map((f) => '<option' + (f === p.forma ? ' selected' : '') + '>' + esc(f) + '</option>').join('') + '</select></label>' +
          '<label class="fld"><span>¿Qué consecuencias podría tener para quien trabaja ahí?</span><input name="cons' + i + '" value="' + esc(p.cons) + '"></label>' +
          '<fieldset class="fld"><legend>¿Quién podría estar expuesto?</legend>' + D().expuestos.map((x) => '<label class="chk"><input type="checkbox" name="exp' + i + '" value="' + esc(x) + '"' + ((p.exp || []).includes(x) ? ' checked' : '') + '> ' + esc(x) + '</label>').join('') + '</fieldset></section>').join('');
      }
      case 4: return '<p class="muted">¿Qué medidas se ven ya aplicadas? Si no se ve ninguna o no se puede saber, déjalo en blanco.</p>' +
        area('col', '¿Hay protección colectiva? (barandillas, resguardos, tapas, extracción…)', W.existentes.col) +
        area('senal', '¿Hay señalización o delimitación?', W.existentes.senal) +
        area('org', '¿Se ven medidas organizativas? (zona acotada, permiso a la vista, recurso preventivo, orden…)', W.existentes.org) +
        area('epi', '¿Qué EPI llevan las personas?', W.existentes.epi);
      case 5: {
        const niv = nivelDe(W.eval);
        return '<fieldset class="fld"><legend>Gravedad potencial del daño más probable</legend>' + D().gravedad.map(([k, t, d]) => radio('g', k, W.eval.g, '<b>' + esc(t) + '</b> <span class="muted small">' + esc(d) + '</span>')).join('') + '</fieldset>' +
          '<fieldset class="fld"><legend>Probabilidad</legend>' + D().probabilidad.map(([k, t]) => radio('pr', k, W.eval.pr || 'ND', esc(t))).join('') + '</fieldset>' +
          '<label class="fld"><span>Si das una probabilidad, ¿en qué te basas? (frecuencia de la tarea, medidas existentes, datos que conoces)</span><input name="motivo" value="' + esc(W.eval.motivo) + '"></label>' +
          '<div class="callout c-nota"><b>Nivel orientativo:</b> <span id="niv">' + esc(niv || 'sin valorar') + '</span><br><span class="small" id="acc">' + esc(D().acciones[niv] || '') + '</span><br><span class="small muted">Método general del INSST. Es una estimación a partir de una foto, no una evaluación de riesgos.</span></div>';
      }
      case 6: {
        const N = NIV(); let h = '<p class="muted">Marca las medidas que propones estudiar. Van ordenadas de más a menos eficaces: primero eliminar el peligro y la protección colectiva, y el EPI al final.</p>';
        const grupos = {}; W.medidas.forEach((m, i) => { (grupos[m.pid] = grupos[m.pid] || []).push([m, i]); });
        W.peligros.filter((p) => p.r === 'si').forEach((p) => {
          const g = (grupos[p.id] || []).slice().sort((a, b) => D().medidasNiveles.findIndex((x) => x[0] === a[0].nivel) - D().medidasNiveles.findIndex((x) => x[0] === b[0].nivel));
          h += '<section class="card"><h3>' + esc(p.p) + '</h3>' + (g.length ? g.map(([m, i]) => '<label class="chk"><input type="checkbox" name="m' + i + '"' + (m.sel ? ' checked' : '') + '> <span><span class="item-k">' + esc(N[m.nivel]) + '</span><br>' +
            (m.sug ? esc(m.texto) : '<input name="mt' + i + '" value="' + esc(m.texto) + '">') + '</span></label>').join('') : '<p class="muted small">Sin medidas tipo para este peligro. Añade las tuyas.</p>') +
            '<div class="row-add"><select data-niv="' + esc(p.id) + '">' + D().medidasNiveles.map(([k, t]) => '<option value="' + k + '">' + esc(t) + '</option>').join('') + '</select><button type="button" class="btn small ghost" data-add="' + esc(p.id) + '">Añadir medida propia</button></div></section>';
        });
        if (!W.peligros.some((p) => p.r === 'si')) h += '<p class="pad">No hay peligros marcados como visibles.</p>';
        return h + '<label class="fld"><span>Plazo propuesto (opcional)</span><input type="date" name="plazo" value="' + esc(W.plazo) + '"></label><p class="muted small">Responsable: a definir por la empresa.</p>';
      }
      case 7: return '<p class="muted">Revisa la ficha. Puedes volver a cualquier paso antes de guardar.</p>' +
        area('comprobar', 'Otras cosas que habría que comprobar en persona (una por línea)', W.comprobar, 3) +
        area('notas', 'Notas (sin nombres de clientes, instalaciones ni personas)', W.notas, 2) +
        '<fieldset class="fld"><legend>Después de guardar</legend>' +
        '<label class="chk"><input type="checkbox" name="enFicha"' + (W.enFicha !== false ? ' checked' : '') + '> Añadir a la ficha semanal (sale en «Observaciones» de ese día, sin foto)</label>' +
        '<label class="chk"><input type="checkbox" name="_dia"' + (W._dia ? ' checked' : '') + '> Crear también la entrada del diario de ese día (la revisas antes de guardarla)</label>' +
        '<label class="chk"><input type="checkbox" name="_pi"' + (W._pi ? ' checked' : '') + '> Crear copia para el espacio PI (anonimizada, sin foto, queda «En revisión»)</label></fieldset>' +
        '<article class="ficha md" id="prev">' + window.MD.render(fichaMD(Object.assign({}, W, { id: W.id || 'FF-nueva', ver: W.id ? W.ver + 1 : 1, semana: semanaDe(W.fecha), archivo: F.cv ? (W.archivo || 'pendiente de asignar') : '', conFoto: !!F.cv && F.guardar === 'foto' }))) + '</article>';
    }
    return '';
  }

  async function asistente(idEditar) {
    C.setTitle(idEditar ? 'Editar ' + idEditar : 'Nueva observación', true); C.navActivo('fct');
    if (!W || W._para !== (idEditar || 'nueva')) {
      resetFoto();
      if (idEditar) {
        const o = await ODB.get('obs', idEditar); if (!o) return C.V.noexiste();
        W = JSON.parse(JSON.stringify(o)); W.paso = 0;
        if (o.conFoto) { const ft = await ODB.get('fotos', o.id); if (ft && ft.blob) { F.cv = await cargarImagen(ft.blob); F.revisada = 'no'; F.guardar = 'foto'; } }
        F.cambiada = false;
      } else {
        let b = null; try { b = JSON.parse(sessionStorage.getItem(BORRADOR) || 'null'); } catch (e) { b = null; }
        W = b && !b.id && b._para === 'nueva' ? b : nuevaObs();
        if (b && b === W && b.archivo) W.archivo = '';
      }
      W._para = idEditar || 'nueva';
    }
    pintarAsistente();
  }
  function pintarAsistente() {
    const v = C.view;
    v.innerHTML = '<div class="steps"><span class="item-k">Paso ' + (W.paso + 1) + ' de ' + PASOS.length + '</span><h2>' + esc(PASOS[W.paso]) + '</h2><span class="bar"><i data-w="' + Math.round(100 * (W.paso + 1) / PASOS.length) + '"></i></span></div>' +
      '<form id="wz" class="ficha" autocomplete="off">' + htmlPaso() + '<p class="callout c-avi" id="wz-err" hidden></p><div class="actions wz-nav">' +
      (W.paso ? '<button type="button" class="btn ghost" id="wz-prev">Anterior</button>' : '<a class="btn ghost" href="#/obs" id="wz-cancel">Cancelar</a>') +
      (W.paso < PASOS.length - 1 ? '<button type="submit" class="btn">Siguiente</button>' : '<button type="submit" class="btn">Guardar observación</button>') + '</div></form>';
    v.querySelectorAll('.steps i[data-w]').forEach((i) => { i.style.width = i.dataset.w + '%'; });
    if (W.paso === 0) montarEditor($('#ph'), () => (W.id || 'FF-nueva') + '_' + W.fecha + '_a.jpg', () => { const e = $('#wz-err'); if (e) e.hidden = true; });
    if (W.paso === 2) $('#b-np').addEventListener('click', () => { const t = $('#np').value.trim(); if (!t) return; leerPaso(); W.peligros.push({ id: 'x' + Date.now(), p: t, q: t, r: 'si', forma: 'Otro', cons: '', exp: [], extra: true }); pintarAsistente(); });
    if (W.paso === 5) {
      const upd = () => { const fd = new FormData($('#wz')); const n = nivelDe({ g: fd.get('g'), pr: fd.get('pr') }); $('#niv').textContent = n || 'sin valorar'; $('#acc').textContent = D().acciones[n] || ''; };
      $('#wz').addEventListener('change', upd);
    }
    if (W.paso === 6) C.view.querySelectorAll('[data-add]').forEach((b) => b.addEventListener('click', () => {
      leerPaso(); const nivel = C.view.querySelector('select[data-niv="' + b.dataset.add + '"]').value; const p = W.peligros.find((x) => x.id === b.dataset.add);
      W.medidas.push({ pid: p.id, p: p.p, nivel, texto: '', sel: true, sug: false }); pintarAsistente();
    }));
    const prev = $('#wz-prev'); if (prev) prev.addEventListener('click', () => { leerPaso(); W.paso--; pintarAsistente(); window.scrollTo(0, 0); });
    const canc = $('#wz-cancel'); if (canc) canc.addEventListener('click', (e) => { if (!confirm('¿Salir sin guardar? El texto se conserva como borrador; la foto se descarta.')) e.preventDefault(); else { resetFoto(); W = null; } });
    $('#wz').addEventListener('submit', async (e) => {
      e.preventDefault(); leerPaso();
      const err = validarPaso(); if (err) { const el = $('#wz-err'); el.textContent = err; el.hidden = false; el.scrollIntoView({ block: 'center' }); return; }
      if (W.paso === 2) sincronizarMedidas();
      if (W.paso < PASOS.length - 1) { W.paso++; if (W.paso === 6) sincronizarMedidas(); guardarBorrador(); pintarAsistente(); window.scrollTo(0, 0); return; }
      await guardarObs();
    });
  }
  async function guardarObs() {
    const o = JSON.parse(JSON.stringify(W)); const hacerDia = !!o._dia, hacerPI = !!o._pi; delete o.paso; delete o._para; delete o._dia; delete o._pi;
    o.enFicha = o.enFicha !== false;
    const nueva = !o.id;
    if (nueva) o.id = await siguienteId('obs', 'FF-');
    o.semana = semanaDe(o.fecha);
    const conFoto = !!F.cv && F.guardar === 'foto' && F.revisada === 'no';
    if (F.cv && F.revisada === 'no') { if (!o.archivo || F.cambiada) o.archivo = o.id + '_' + o.fecha + '_a.jpg'; } else if (!F.cv && F.cambiada) o.archivo = '';
    o.conFoto = conFoto;
    if (conFoto && (F.cambiada || nueva)) { const b = await blobFoto(); await ODB.put('fotos', { id: o.id, blob: b, ts: Date.now() }); }
    if (!conFoto) await ODB.del('fotos', o.id);
    await guardarVersion('obs', o);
    sessionStorage.removeItem(BORRADOR); resetFoto(); W = null;
    let msg = 'Observación ' + o.id + ' guardada';
    if (hacerPI) { const pid = await crearPI(o); msg += ' · copia ' + pid + ' en el espacio PI'; }
    C.toast(msg);
    if (hacerDia) irAlDiario(o); else location.hash = '#/obs/' + o.id;
  }
  async function crearPI(o) {
    const pid = await siguienteId('pi', 'PI-');
    const r = { id: pid, origen: o.id, titulo: (ESCENA()[o.escena] || { titulo: 'Observación' }).titulo, apartado: '', relacion: [], estado: 'En revisión', marca: 'Actividades del alumno', texto: fichaMD(o, true), creado: Date.now() };
    await guardarVersion('pi', r);
    return pid;
  }
  function irAlDiario(o) {
    const si = o.peligros.filter((p) => p.r === 'si').map((p) => p.p);
    sessionStorage.setItem('prl-prefill-diario', JSON.stringify({ fecha: o.fecha, act: o.act, aspectos: 'Observación ' + o.id + ' (' + (ESCENA()[o.escena] || { titulo: '' }).titulo.toLowerCase() + '): ' + (si.length ? si.join('; ') : 'sin peligros visibles marcados') + '.', evidencia: 'Ficha de observación ' + o.id }));
    location.hash = '#/diario/nuevo' + (o.act && C.ACTS[o.act] ? '/' + o.act : '');
  }
  /* Línea para la columna «Observaciones» de la ficha semanal: nunca lleva foto, archivo ni datos de la empresa. */
  function lineaFicha(o) {
    const n = (o.peligros || []).filter((p) => p.r === 'si').length;
    const med = (o.medidas || []).some((m) => m.sel && String(m.texto || '').trim());
    const esc0 = ESCENA()[o.escena];
    return 'Observación ' + o.id + (esc0 ? ' (' + esc0.titulo.toLowerCase() + ')' : '') + ': ' + (n ? n + ' peligro' + (n === 1 ? '' : 's') + ' revisado' + (n === 1 ? '' : 's') : 'sin peligros visibles marcados') + (med ? ', medidas propuestas' : '') + '.';
  }

  /* ---------- Vistas ---------- */
  const tabs = (on) => '<nav class="tabs"><a href="#/obs" class="' + (on === 'fct' ? 'on' : '') + '">Registro FCT</a><a href="#/obs/pi" class="' + (on === 'pi' ? 'on' : '') + '">Espacio PI</a></nav>';
  async function lista() {
    C.setTitle('Observaciones', true); C.navActivo('fct');
    const filas = (await ODB.all('obs')).sort((a, b) => (b.fecha || '').localeCompare(a.fecha || '') || b.id.localeCompare(a.id));
    let borr = null; try { borr = JSON.parse(sessionStorage.getItem(BORRADOR) || 'null'); } catch (e) { borr = null; }
    const E = ESCENA();
    const opts = (arr, cur) => arr.map(([v, t]) => '<option value="' + esc(v) + '"' + (v === cur ? ' selected' : '') + '>' + esc(t) + '</option>').join('');
    const q = Object.fromEntries(new URLSearchParams(sessionStorage.getItem('prl-obs-filtro') || ''));
    C.view.innerHTML = tabs('fct') +
      '<div class="actions"><a class="btn" href="#/obs/nueva">+ Nueva observación</a><button class="btn ghost" id="b-imd">Importar observación (.md)</button><a class="btn ghost" href="#/copia">Exportar</a></div><input type="file" id="i-md" accept=".md,text/markdown,text/plain" hidden>' +
      (borr && borr._para === 'nueva' ? '<div class="callout c-emp"><span class="ctag">Borrador</span>Tienes una observación sin guardar (' + esc(PASOS[borr.paso || 0]) + '). <a href="#/obs/nueva">Continuar</a> · <a href="#/obs" id="b-desc">Descartar</a></div>' : '') +
      '<div class="callout c-avi"><span class="ctag">Confidencialidad</span>Sin nombres de clientes, instalaciones, ubicaciones ni personas. Hasta tener autorización expresa del tutor de la empresa, solo fotos de prueba propias.</div>' +
      '<form class="filtros" id="flt"><select name="semana"><option value="">Todas las semanas</option>' + opts(SEMANAS.map((s) => [s[0], s[0]]), q.semana) + '</select>' +
      '<select name="escena"><option value="">Todos los tipos</option>' + opts(D().escenas.map((e) => [e.id, e.titulo]), q.escena) + '</select>' +
      '<select name="act"><option value="">Todas las actividades</option>' + opts(Object.keys(C.ACTS).map((c) => [c, c + ' · ' + C.ACTS[c].texto.slice(0, 50)]), q.act) + '</select>' +
      '<input name="txt" type="search" placeholder="Buscar texto" value="' + esc(q.txt || '') + '"></form><div id="obs-l"></div>';
    const pintar = () => {
      const fd = new FormData($('#flt')); const f = Object.fromEntries(fd); sessionStorage.setItem('prl-obs-filtro', new URLSearchParams(f).toString());
      const t = (f.txt || '').toLowerCase();
      const r = filas.filter((o) => (!f.semana || o.semana === f.semana) && (!f.escena || o.escena === f.escena) && (!f.act || o.act === f.act) && (!t || JSON.stringify([o.actividad, o.vista, o.peligros.map((p) => p.p), o.notas]).toLowerCase().includes(t)));
      $('#obs-l').innerHTML = '<p class="muted pad">' + r.length + ' de ' + filas.length + ' observaciones</p><div class="list">' + (r.length ? r.map((o) => {
        const niv = nivelDe(o.eval); const n = o.peligros.filter((p) => p.r === 'si').length;
        return '<a class="item" href="#/obs/' + esc(o.id) + '"><span class="item-t">' + esc(o.id) + ' · ' + C.fmtFecha(o.fecha) + (o.semana ? ' · ' + esc(o.semana) : '') + (o.act ? ' · ' + esc(o.act) : '') + '</span><span class="item-k">' + esc(E[o.escena] ? E[o.escena].titulo : '') + '</span><span class="item-s">' + esc((o.actividad || '').slice(0, 100)) + ' · ' + n + ' peligro' + (n === 1 ? '' : 's') + (niv ? ' · ' + esc(niv) : '') + (o.conFoto ? ' · con foto' : '') + '</span></a>';
      }).join('') : (filas.length ? '<div class="callout c-emp"><span class="ctag">Filtros</span>Tienes ' + filas.length + ' observaci' + (filas.length === 1 ? 'ón' : 'ones') + ', pero ninguna coincide con los filtros de arriba. <button type="button" class="btn small ghost" id="b-nofil">Quitar filtros</button></div>' : '<p class="muted pad">Todavía no hay observaciones guardadas en este navegador. Las del móvil y las del ordenador no se comparten solas: se pasan con la copia .json.</p>')) + '</div>';
      const nf = $('#b-nofil'); if (nf) nf.addEventListener('click', () => { sessionStorage.removeItem('prl-obs-filtro'); lista(); });
    };
    $('#flt').addEventListener('input', pintar); $('#flt').addEventListener('submit', (e) => e.preventDefault());
    $('#b-imd').addEventListener('click', () => $('#i-md').click());
    $('#i-md').addEventListener('change', async (e) => {
      const f = e.target.files[0]; e.target.value = ''; if (!f) return;
      try { const o = await importarMD(f); if (o) { C.toast('Observación ' + o.id + ' recuperada'); location.hash = '#/obs/' + o.id; } }
      catch (err) { C.toast('No se pudo importar: ' + err.message + '. No se ha cambiado nada.'); }
    });
    const bd = $('#b-desc'); if (bd) bd.addEventListener('click', (e) => { e.preventDefault(); if (confirm('¿Descartar el borrador?')) { sessionStorage.removeItem(BORRADOR); W = null; lista(); } });
    pintar();
  }

  async function urlFoto(id) { const ft = await ODB.get('fotos', id); return ft && ft.blob ? URL.createObjectURL(ft.blob) : ''; }
  async function detalle(id) {
    const o = await ODB.get('obs', id); if (!o) return C.V.noexiste();
    C.setTitle(o.id, true); C.navActivo('fct');
    const url = o.conFoto ? await urlFoto(o.id) : '';
    const vers = (await ODB.all('versiones')).filter((v) => v.num === o.id).length;
    const med = (o.medidas || []).filter((m) => m.sel && m.texto.trim());
    C.view.innerHTML = '<div class="actions"><a class="btn" href="#/obs/' + esc(o.id) + '/editar">Editar</a><a class="btn ghost" href="#/obs/' + esc(o.id) + '/imprimir">PDF</a><button class="btn ghost" id="b-md">Exportar .md</button></div>' +
      (url ? '<figure class="ph-fig"><img src="' + url + '" alt="Foto anonimizada de la observación"><figcaption class="muted small">' + esc(o.archivo) + ' · anonimizada' + (o.autorizacion !== 'autorizada' ? ' · autorización pendiente: no se incluye en el PDF ni en el espacio PI' : '') + '</figcaption></figure>' : '') +
      '<article class="ficha md">' + window.MD.render(fichaMD(o)) + '</article>' +
      '<section class="card"><h2>Usar en el seguimiento</h2><div class="stack">' +
      '<button class="btn ghost" id="b-dia">Crear la entrada del diario de ese día</button>' +
      '<button class="btn ghost" id="b-pi">Pasar una copia anonimizada al espacio PI</button>' +
      '<button class="btn ghost" id="b-fs">' + (o.enFicha === false ? 'Añadir a la ficha semanal' : 'Quitar de la ficha semanal') + '</button>' +
      (o.semana ? '<a class="btn ghost" href="#/semana/' + esc(o.semana) + '">Ver la ficha semanal ' + esc(o.semana) + (o.enFicha === false ? ' (no sale)' : '') + '</a>' : '') + '</div>' +
      (med.length ? '<h3>Pasar medidas al registro de medidas correctoras</h3>' + med.map((m) => '<div class="row-add"><span>' + esc(m.texto) + '</span>' + (m.registrada ? '<span class="badge b-ok">en el registro</span>' : '<button class="btn small ghost" data-med="' + esc((o.medidas || []).indexOf(m)) + '">Pasar</button>') + '</div>').join('') : '') + '</section>' +
      '<section class="card"><h2>Historial</h2><p class="muted small">Versión actual: ' + (o.ver || 1) + ' · guardada el ' + new Date(o.ts).toLocaleString('es-ES') + '</p>' + (vers ? '<a class="btn ghost small" href="#/obs/' + esc(o.id) + '/versiones">Ver ' + vers + ' versión' + (vers === 1 ? '' : 'es') + ' anterior' + (vers === 1 ? '' : 'es') + '</a>' : '') +
      '<div class="actions"><button class="btn ghost danger" id="b-del">Borrar observación</button></div></section>';
    $('#b-md').addEventListener('click', () => C.descargar(o.id + '_' + o.fecha + '.md', mdExport(o), 'text/markdown;charset=utf-8'));
    $('#b-dia').addEventListener('click', () => irAlDiario(o));
    $('#b-pi').addEventListener('click', async () => { const pid = await crearPI(o); C.toast('Copia ' + pid + ' creada en el espacio PI. Revísala.'); location.hash = '#/obs/pi/' + pid; });
    $('#b-fs').addEventListener('click', async () => { o.enFicha = o.enFicha === false; await ODB.put('obs', o); C.toast(o.enFicha ? 'Sale en la ficha semanal' : 'Ya no sale en la ficha semanal'); detalle(id); });
    C.view.querySelectorAll('[data-med]').forEach((b) => b.addEventListener('click', async () => {
      const m = o.medidas[Number(b.dataset.med)];
      await DB.put('medidas', { fecha: o.fecha, origen: 'Observación ' + o.id, descripcion: m.p ? m.p + ': ' + m.texto : m.texto, responsable: 'A definir por la empresa', plazo: o.plazo || '', estado: 'Pendiente', notas: '', ts: Date.now() });
      m.registrada = true; await ODB.put('obs', o); C.toast('Medida pasada al registro'); detalle(id);
    }));
    $('#b-del').addEventListener('click', async () => {
      if (!confirm('¿Borrar ' + o.id + ', su foto y sus versiones anteriores? Las copias del espacio PI se conservan. No se puede deshacer si no tienes copia.')) return;
      await ODB.del('obs', o.id); await ODB.del('fotos', o.id);
      for (const v of (await ODB.all('versiones')).filter((x) => x.num === o.id)) await ODB.del('versiones', v.id);
      C.toast('Observación borrada'); location.hash = '#/obs';
    });
  }
  async function imprimir(id) {
    const o = await ODB.get('obs', id); if (!o) return C.V.noexiste();
    C.setTitle(o.id + ' · PDF', true); C.navActivo('fct');
    const url = o.conFoto && o.autorizacion === 'autorizada' ? await urlFoto(o.id) : '';
    C.view.innerHTML = '<div class="actions no-print"><button class="btn" id="b-print">Imprimir o guardar como PDF</button></div><p class="muted small no-print">En Chrome, elige «Guardar como PDF» como impresora.' + (o.conFoto && !url ? ' La foto no se incluye porque la autorización está pendiente.' : '') + '</p>' +
      '<article class="ficha md print-ficha">' + (url ? '<figure class="ph-fig"><img src="' + url + '" alt="Foto anonimizada"><figcaption class="small">' + esc(o.archivo) + '</figcaption></figure>' : '') + window.MD.render(fichaMD(o)) + '</article>';
    $('#b-print').addEventListener('click', () => window.print());
  }
  async function versiones(id, ver) {
    const vs = (await ODB.all('versiones')).filter((v) => v.num === id).sort((a, b) => b.ver - a.ver);
    const esPI = id.startsWith('PI-');
    C.setTitle(id + ' · versiones', true); C.navActivo('fct');
    if (ver) {
      const v = vs.find((x) => String(x.ver) === String(ver)); if (!v) return C.V.noexiste();
      const o = JSON.parse(v.datos);
      C.view.innerHTML = '<div class="callout c-nota">Versión ' + v.ver + ' de ' + esc(id) + ', guardada el ' + new Date(v.ts).toLocaleString('es-ES') + '. Solo lectura.</div><article class="ficha md">' + window.MD.render(esPI ? o.texto || '' : fichaMD(o)) + '</article>';
      return;
    }
    C.view.innerHTML = '<div class="list">' + (vs.length ? vs.map((v) => '<a class="item" href="#/obs/' + esc(id) + '/v/' + v.ver + '"><span class="item-t">Versión ' + v.ver + '</span><span class="item-s">' + new Date(v.ts).toLocaleString('es-ES') + '</span></a>').join('') : '<p class="muted pad">No hay versiones anteriores.</p>') + '</div>';
  }

  /* ---------- Espacio PI ---------- */
  const APARTADOS = ['Evaluación de riesgos', 'Planificación de la actividad preventiva', 'Plan de emergencia', 'Fichas de riesgos', 'Descripción de la instalación y de las actividades', 'Otro'];
  const MARCAS = ['Actividades del alumno', 'Datos reales – confirmados por la empresa'];
  async function listaPI() {
    C.setTitle('Espacio PI', true); C.navActivo('fct');
    const filas = (await ODB.all('pi')).sort((a, b) => a.id.localeCompare(b.id));
    const conCopia = new Set(filas.map((r) => r.origen));
    const sinCopia = (await ODB.all('obs')).filter((o) => !conCopia.has(o.id)).sort((a, b) => a.id.localeCompare(b.id));
    C.view.innerHTML = tabs('pi') +
      '<section class="intro"><p>Copias anonimizadas de tus observaciones para trabajarlas en el Proyecto Integrado. Cambiar una copia no cambia la observación original. La app no escribe nada en el PI: exportas el texto y decides tú qué usar.</p></section>' +
      (filas.length ? '<div class="actions"><select id="pi-env">' + ENVIOS.map((e, i) => '<option value="' + i + '">' + esc(e[0]) + '</option>').join('') + '</select><button class="btn ghost" id="b-pimd">Exportar espacio PI (.md)</button></div>' : '<div class="callout c-emp"><span class="ctag">Vacío</span>Aún no hay copias en el espacio PI, así que no hay nada que exportar. Crea una copia desde una observación (abajo) y después exporta. Para exportar la ficha completa de una observación, ábrela y pulsa «Exportar .md».</div>') +
      '<div class="list">' + (filas.length ? filas.map((r) => '<a class="item" href="#/obs/pi/' + esc(r.id) + '"><span class="item-t">' + esc(r.id) + ' · ' + esc(r.titulo) + '</span><span class="item-k">' + esc(r.apartado || 'Apartado sin asignar') + '</span><span class="item-s">' + esc(r.estado) + ' · ' + esc(r.marca) + '</span></a>').join('') : '<p class="muted pad">Todavía no hay copias.</p>') + '</div>' +
      (sinCopia.length ? '<section class="card"><h2>Observaciones sin copia PI</h2><p class="muted small">La copia es anonimizada (sin fecha, lugar ni foto) y queda «En revisión». Crearla es tu decisión: nada pasa al PI solo.</p>' +
        sinCopia.map((o) => '<div class="row-add"><span>' + esc(o.id) + ' · ' + esc(C.fmtFecha(o.fecha)) + ' · ' + esc((ESCENA()[o.escena] || { titulo: '' }).titulo) + '</span><button class="btn small ghost" data-copia="' + esc(o.id) + '">Crear copia PI</button></div>').join('') + '</section>' : '');
    const bmd = $('#b-pimd'); if (bmd) bmd.addEventListener('click', () => exportarPI(Number($('#pi-env').value) || 0));
    C.view.querySelectorAll('[data-copia]').forEach((b) => b.addEventListener('click', async () => {
      const o = await ODB.get('obs', b.dataset.copia); if (!o) return;
      const pid = await crearPI(o); C.toast('Copia ' + pid + ' creada. Revísala antes de exportar.'); location.hash = '#/obs/pi/' + pid;
    }));
  }
  /* Envíos del PI (correo de la tutora del centro): cada copia va al envío según la fecha de su observación. */
  const ENVIOS = [['Todas las copias', '', ''], ['1.er envío (19/12/2026)', '', '2026-12-19'], ['2.º envío (20/01/2027)', '2026-12-20', '2027-01-20'], ['3.er envío (15/02/2027)', '2027-01-21', '2027-02-15'], ['4.º envío (01/03/2027)', '2027-02-16', '2027-03-01']];
  async function exportarPI(envio) {
    const e = ENVIOS[envio || 0];
    const fechas = Object.fromEntries((await ODB.all('obs')).map((o) => [o.id, o.fecha]));
    const filas = (await ODB.all('pi')).filter((r) => { if (!envio) return true; const f = fechas[r.origen]; return !!f && (!e[1] || f >= e[1]) && f <= e[2]; }).sort((a, b) => a.id.localeCompare(b.id));
    if (!filas.length) { C.toast('No hay copias PI de observaciones de ese periodo'); return; }
    let md = '# Espacio PI: observaciones anonimizadas' + (envio ? ' · ' + e[0] : '') + '\n\nExportado el ' + C.fmtFecha(C.hoyISO()) + '. Texto de trabajo: revisar antes de usarlo en el Proyecto Integrado.' + (envio ? ' Incluye las copias de observaciones ' + (e[1] ? 'del ' + C.fmtFecha(e[1]) + ' ' : 'hasta el ') + (e[1] ? 'al ' : '') + C.fmtFecha(e[2]) + '.' : '') + '\n\n';
    const grupos = {}; filas.forEach((r) => { (grupos[r.apartado || 'Sin apartado asignado'] = grupos[r.apartado || 'Sin apartado asignado'] || []).push(r); });
    Object.entries(grupos).forEach(([ap, rs]) => {
      md += '## ' + ap + '\n\n';
      rs.forEach((r) => { md += '### ' + r.id + ' · ' + r.titulo + '\n\n- Marca de trazabilidad: «' + r.marca + '»\n- Estado: ' + r.estado + '\n' + (r.relacion && r.relacion.length ? '- Relación: ' + r.relacion.join(', ') + '\n' : '') + '\n' + String(r.texto || '').replace(/^## /gm, '#### ') + '\n\n'; });
    });
    C.descargar('espacio_PI_' + (envio ? 'envio' + envio + '_' : '') + C.sello() + '.md', md, 'text/markdown;charset=utf-8');
  }
  async function editarPI(id) {
    const r = await ODB.get('pi', id); if (!r) return C.V.noexiste();
    C.setTitle(r.id, true); C.navActivo('fct');
    const vers = (await ODB.all('versiones')).filter((v) => v.num === r.id).length;
    const REL = ['Evaluación de riesgos', 'Planificación preventiva', 'Plan de emergencia'];
    C.view.innerHTML = '<form id="fpi" class="ficha"><div class="callout c-avi"><span class="ctag">Anonimato</span>Revisa que el texto no permita identificar la instalación, el cliente ni a ninguna persona. Esta copia nunca lleva la foto.</div>' +
      '<label class="fld"><span>Título</span><input name="titulo" value="' + esc(r.titulo) + '"></label>' +
      '<label class="fld"><span>Apartado de destino del PI</span><select name="apartado"><option value="">Sin asignar</option>' + APARTADOS.map((a) => '<option' + (a === r.apartado ? ' selected' : '') + '>' + esc(a) + '</option>').join('') + '</select></label>' +
      '<fieldset class="fld"><legend>Relación</legend>' + REL.map((x) => '<label class="chk"><input type="checkbox" name="relacion" value="' + esc(x) + '"' + ((r.relacion || []).includes(x) ? ' checked' : '') + '> ' + esc(x) + '</label>').join('') + '</fieldset>' +
      '<label class="fld"><span>Estado</span><select name="estado">' + ['En revisión', 'Lista'].map((x) => '<option' + (x === r.estado ? ' selected' : '') + '>' + x + '</option>').join('') + '</select></label>' +
      '<label class="fld"><span>Marca de trazabilidad</span><select name="marca">' + MARCAS.map((x) => '<option' + (x === r.marca ? ' selected' : '') + '>' + esc(x) + '</option>').join('') + '</select></label>' +
      '<label class="fld"><span>Texto de trabajo (formato con ## para títulos y | para tablas)</span><textarea name="texto" rows="16">' + esc(r.texto) + '</textarea></label>' +
      '<div class="actions"><button class="btn" type="submit">Guardar</button><button class="btn ghost" type="button" id="b-prev">Vista previa</button><button class="btn ghost" type="button" id="b-pi1">Exportar esta copia (.md)</button></div></form>' +
      '<article class="ficha md" id="pi-prev" hidden></article>' +
      '<section class="card"><p class="muted small">Copia de ' + esc(r.origen) + ' · versión ' + (r.ver || 1) + '</p>' + (vers ? '<a class="btn ghost small" href="#/obs/' + esc(r.id) + '/versiones">Ver versiones anteriores (' + vers + ')</a>' : '') +
      '<div class="actions"><button class="btn ghost danger" id="b-del">Borrar esta copia</button></div></section>';
    $('#b-pi1').addEventListener('click', () => {
      const fd = new FormData($('#fpi')); const marca = String(fd.get('marca')), ap = String(fd.get('apartado') || ''), rel = fd.getAll('relacion').map(String);
      const md = '# ' + r.id + ' · ' + (String(fd.get('titulo') || '').trim() || r.titulo) + '\n\n- Apartado de destino: ' + (ap || 'sin asignar') + '\n- Marca de trazabilidad: «' + marca + '»\n- Estado: ' + fd.get('estado') + '\n' + (rel.length ? '- Relación: ' + rel.join(', ') + '\n' : '') +
        '\nTexto de trabajo anonimizado: revisar antes de usarlo en el Proyecto Integrado. Si has cambiado algo, guárdalo también en la app.\n\n' + String(fd.get('texto') || '').replace(/^## /gm, '### ') + '\n';
      C.descargar(r.id + '_PI_' + C.sello() + '.md', md, 'text/markdown;charset=utf-8');
    });
    $('#b-prev').addEventListener('click', () => { const el = $('#pi-prev'); el.innerHTML = window.MD.render(new FormData($('#fpi')).get('texto')); el.hidden = false; el.scrollIntoView(); });
    $('#fpi').addEventListener('submit', async (e) => {
      e.preventDefault(); const fd = new FormData(e.target);
      const n = Object.assign({}, r, { titulo: String(fd.get('titulo') || '').trim() || r.titulo, apartado: String(fd.get('apartado') || ''), relacion: fd.getAll('relacion').map(String), estado: String(fd.get('estado')), marca: String(fd.get('marca')), texto: String(fd.get('texto') || '') });
      await guardarVersion('pi', n); C.toast('Guardado (versión ' + n.ver + ')'); editarPI(id);
    });
    $('#b-del').addEventListener('click', async () => {
      if (!confirm('¿Borrar ' + r.id + ' y sus versiones? La observación original no se toca.')) return;
      await ODB.del('pi', r.id); for (const v of (await ODB.all('versiones')).filter((x) => x.num === r.id)) await ODB.del('versiones', v.id);
      C.toast('Copia borrada'); location.hash = '#/obs/pi';
    });
  }

  /* ---------- Exportación del registro FCT (.csv) ---------- */
  async function csvFCT() {
    const filas = (await ODB.all('obs')).sort((a, b) => (a.fecha || '').localeCompare(b.fecha || ''));
    const cel = (v) => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
    const E = ESCENA(), G = GRAV(), PR = PROB();
    const cab = ['Número', 'Versión', 'Fecha', 'Semana', 'Actividad', 'Actividad Anexo I', 'Tipo de escena', 'Peligros observados', 'Posibles riesgos', 'Gravedad', 'Probabilidad', 'Nivel orientativo', 'Medidas propuestas', 'Comprobar en persona', 'Foto', 'Autorización de la foto'];
    const csv = '﻿' + cab.map(cel).join(';') + '\r\n' + filas.map((o) => {
      const si = o.peligros.filter((p) => p.r === 'si');
      return [o.id, o.ver, C.fmtFecha(o.fecha), o.semana, o.actividad, o.act, E[o.escena] ? E[o.escena].titulo : '', si.map((p) => p.p).join('; '),
        si.map((p) => p.forma).filter((x, i, a) => a.indexOf(x) === i).join('; '), G[o.eval.g] || '', PR[o.eval.pr || 'ND'] || '', nivelDe(o.eval),
        o.medidas.filter((m) => m.sel && m.texto.trim()).map((m) => m.texto).join('; '), comprobarDe(o).length + ' puntos', o.archivo || 'sin foto', AUT[o.autorizacion] || 'pendiente'].map(cel).join(';');
    }).join('\r\n');
    C.descargar('observaciones_fct_' + C.sello() + '.csv', csv, 'text/csv;charset=utf-8');
  }

  /* ---------- Copia de seguridad ---------- */
  async function exportar() { return { formato: 1, obs: await ODB.all('obs'), pi: await ODB.all('pi'), versiones: await ODB.all('versiones') }; }
  const txt = (v, max) => (v == null ? '' : String(v).slice(0, max || 20000));
  const arr = (v, max) => (Array.isArray(v) ? v.slice(0, max || 200) : []);
  function limpiarObs(o) {
    if (!o || typeof o !== 'object' || !/^FF-\d{1,5}$/.test(o.id || '')) throw new Error('Observación con identificador no válido');
    const f = txt(o.fecha, 10); if (f && !/^\d{4}-\d{2}-\d{2}$/.test(f)) throw new Error('Fecha no válida en ' + o.id);
    const ev = o.eval || {};
    return {
      id: o.id, ver: Number(o.ver) || 1, ts: Number(o.ts) || 0, fecha: f, semana: txt(o.semana, 5), actividad: txt(o.actividad, 500), act: txt(o.act, 5),
      autorizacion: o.autorizacion === 'autorizada' ? 'autorizada' : 'pendiente', archivo: txt(o.archivo, 80), conFoto: false, escena: txt(o.escena, 30),
      vista: { ve: txt((o.vista || {}).ve), personas: txt((o.vista || {}).personas), cond: txt((o.vista || {}).cond) },
      peligros: arr(o.peligros).map((p) => ({ id: txt(p && p.id, 30), p: txt(p && p.p, 300), q: txt(p && p.q, 400), r: ['si', 'no', 'nose'].includes(p && p.r) ? p.r : '', forma: txt(p && p.forma, 100), cons: txt(p && p.cons, 500), exp: arr(p && p.exp, 5).map((x) => txt(x, 60)), extra: !!(p && p.extra) })),
      existentes: Object.fromEntries(['col', 'senal', 'org', 'epi'].map((k) => [k, txt((o.existentes || {})[k])])),
      eval: { g: ['LD', 'D', 'ED'].includes(ev.g) ? ev.g : '', pr: ['ND', 'B', 'M', 'A'].includes(ev.pr) ? ev.pr : 'ND', motivo: txt(ev.motivo, 500) },
      medidas: arr(o.medidas, 300).map((m) => ({ pid: txt(m && m.pid, 30), p: txt(m && m.p, 300), nivel: txt(m && m.nivel, 10), texto: txt(m && m.texto, 1000), sel: !!(m && m.sel), sug: !!(m && m.sug), registrada: !!(m && m.registrada) })),
      plazo: /^\d{4}-\d{2}-\d{2}$/.test(o.plazo || '') ? o.plazo : '', comprobar: txt(o.comprobar), notas: txt(o.notas), enFicha: o.enFicha !== false
    };
  }
  function limpiarPI(r) {
    if (!r || typeof r !== 'object' || !/^PI-\d{1,5}$/.test(r.id || '')) throw new Error('Copia PI con identificador no válido');
    return { id: r.id, ver: Number(r.ver) || 1, ts: Number(r.ts) || 0, creado: Number(r.creado) || 0, origen: txt(r.origen, 20), titulo: txt(r.titulo, 200), apartado: txt(r.apartado, 100), relacion: arr(r.relacion, 5).map((x) => txt(x, 60)), estado: txt(r.estado, 20) || 'En revisión', marca: MARCAS.includes(r.marca) ? r.marca : MARCAS[0], texto: txt(r.texto, 60000) };
  }
  function validar(x) {
    if (x == null) return null;
    if (typeof x !== 'object' || x.formato !== 1) throw new Error('Las observaciones de la copia están dañadas');
    const out = { obs: arr(x.obs, 5000).map(limpiarObs), pi: arr(x.pi, 5000).map(limpiarPI), versiones: [] };
    out.versiones = arr(x.versiones, 20000).map((v) => {
      if (!v || !/^(FF|PI)-\d{1,5}$/.test(v.num || '')) throw new Error('Versión anterior dañada');
      const d = JSON.parse(String(v.datos || '{}'));
      const limpio = v.num.startsWith('FF') ? limpiarObs(d) : limpiarPI(d);
      return { num: v.num, ver: Number(v.ver) || 1, ts: Number(v.ts) || 0, datos: JSON.stringify(limpio) };
    });
    return out;
  }
  async function importar(datos, reemplazar) {
    if (!datos) return { obs: 0, pi: 0 };
    if (reemplazar) { for (const s of ['obs', 'pi', 'versiones']) await ODB.clear(s); await ODB.clear('fotos'); }
    const res = { obs: 0, pi: 0, renumeradas: 0 };
    const mapa = {};
    for (const [st, pref] of [['obs', 'FF-'], ['pi', 'PI-']]) {
      for (const r of datos[st]) {
        const ya = await ODB.get(st, r.id);
        if (ya && ya.ts === r.ts) continue;
        if (ya) { const nid = await siguienteId(st, pref); mapa[r.id] = nid; r.id = nid; if (r.archivo) r.archivo = r.archivo.replace(/^(FF|PI)-\d+/, nid); res.renumeradas++; }
        await ODB.put(st, r); res[st]++;
      }
    }
    const existentes = await ODB.all('versiones');
    for (const v of datos.versiones) {
      const num = mapa[v.num] || v.num;
      if (existentes.some((x) => x.num === num && x.ver === v.ver && x.ts === v.ts)) continue;
      await ODB.put('versiones', { num, ver: v.ver, ts: v.ts, datos: v.datos });
    }
    return res;
  }
  async function contar() {
    const [o, p, f] = await Promise.all([ODB.all('obs'), ODB.all('pi'), ODB.all('fotos')]);
    return { obs: o.length, pi: p.length, fotos: f.length };
  }
  async function borrarTodo() { for (const s of Object.keys(STORES)) await ODB.clear(s); sessionStorage.removeItem(BORRADOR); W = null; resetFoto(); }

  /* ---------- Exportar e importar una observación en .md (desde 1.5.2) ----------
     El .md lleva al final un comentario oculto con los datos exactos de la ficha (sin la foto),
     para poder recuperarla. Los .md exportados antes de la 1.5.2 se leen a partir del texto. */
  const MARCA_MD = 'prl-pocket-obs v1';
  function b64(s) { const u = new TextEncoder().encode(s); let t = ''; for (let i = 0; i < u.length; i += 0x8000) t += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(t); }
  function deb64(s) { const t = atob(s); const u = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) u[i] = t.charCodeAt(i); return new TextDecoder().decode(u); }
  function mdExport(o) {
    const datos = Object.assign({}, o); delete datos.conFoto;
    return fichaMD(o) + '\n<!-- ' + MARCA_MD + ' ' + b64(JSON.stringify(datos)) + ' -->\n';
  }
  const isoDe = (dmy) => { const m = /(\d{2})\/(\d{2})\/(\d{4})/.exec(dmy || ''); return m ? m[3] + '-' + m[2] + '-' + m[1] : ''; };
  const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim();
  function seccion(md, titulo) {
    const i = md.search(new RegExp('^## ' + titulo, 'm')); if (i < 0) return '';
    const resto = md.slice(i).split('\n').slice(1).join('\n');
    const j = resto.search(/^(## |> )/m);
    return (j < 0 ? resto : resto.slice(0, j)).trim();
  }
  const filasTabla = (txt) => txt.split('\n').filter((l) => /^\|/.test(l) && !/^\|\s*-+/.test(l)).map((l) => l.replace(/^\|\s*|\s*\|\s*$/g, '').split(/\s*\|\s*/));
  /* Lee el texto de un .md antiguo (sin datos ocultos). Recupera lo que el texto permite. */
  function leerTextoMD(md) {
    const o = nuevaObs(); delete o.paso;
    const cab = /^# Observación (FF-\d+)/m.exec(md); if (!cab) throw new Error('el archivo no es una ficha de observación de PRL Pocket');
    o.id = cab[1];
    const campos = {}; filasTabla(md.split(/^## /m)[0]).forEach((f) => { if (f.length >= 2) campos[f[0]] = f[1]; });
    o.fecha = isoDe(campos.Fecha) || C.hoyISO();
    o.actividad = campos.Actividad && campos.Actividad !== '—' ? campos.Actividad : '';
    const cod = /(\d[a-z])\s*$/.exec(campos['Actividad del Anexo I'] || ''); o.act = cod && C.ACTS[cod[1]] ? cod[1] : '';
    const esc0 = D().escenas.find((e) => norm(e.titulo) === norm(campos.Escena)); o.escena = esc0 ? esc0.id : 'otra';
    o.autorizacion = /autorizada/.test(campos['Autorización de la foto'] || '') ? 'autorizada' : 'pendiente';
    o.enFicha = !/^no$/i.test(campos['En la ficha semanal'] || 'sí');
    const fo = campos.Foto || ''; o.archivo = /^sin foto/.test(fo) ? '' : fo.replace(/\s*\(.*$/, '');
    // 1. Lo que se ve
    const s1 = seccion(md, '1\\. Lo que se ve');
    const per = /\*\*Personas y tareas:\*\*\s*(.*)/.exec(s1), cond = /\*\*Condiciones observables:\*\*\s*(.*)/.exec(s1);
    const ve = s1.split(/\n\*\*(Personas y tareas|Condiciones observables):/)[0].trim();
    o.vista = { ve: ve === 'Sin descripción.' ? '' : ve, personas: per ? per[1].trim() : '', cond: cond ? cond[1].trim() : '' };
    // 2. Peligros y respuestas
    const base = esc0 ? esc0.peligros : [];
    o.peligros = base.map((b) => ({ id: b.id, p: b.p, q: b.q, r: '', forma: b.forma, cons: b.cons, exp: [] }));
    const s2 = seccion(md, '2\\. Peligros observados');
    const RESP = { 'si, se ve': 'si', 'no': 'no', 'no se puede saber con la foto': 'nose' };
    const resp = filasTabla(s2.split('**Respuestas a todas las preguntas del asistente**')[1] || '').slice(1);
    if (resp.length) {
      resp.forEach(([q, r]) => {
        const extra = / \(añadido por mí\)$/.test(q); const qq = q.replace(/ \(añadido por mí\)$/, '');
        const p = o.peligros.find((x) => norm(x.q) === norm(qq) || norm(x.p) === norm(qq));
        const rr = RESP[norm(r)] || '';
        if (p && !extra) p.r = rr; else o.peligros.push({ id: 'x' + Date.now() + o.peligros.length, p: qq, q: qq, r: rr, forma: 'Otro', cons: '', exp: [], extra: true });
      });
    } else {
      (s2.match(/^- .+$/gm) || []).forEach((l) => { const t = l.slice(2).trim(); const p = o.peligros.find((x) => norm(x.p) === norm(t)); if (p) p.r = 'si'; else o.peligros.push({ id: 'x' + Date.now() + o.peligros.length, p: t, q: t, r: 'si', forma: 'Otro', cons: '', exp: [], extra: true }); });
      (seccion(md, '8\\. Comprobar en persona').match(/^- No se puede saber con la foto: .+$/gm) || []).forEach((l) => { const t = l.replace(/^- No se puede saber con la foto: /, ''); const p = o.peligros.find((x) => norm(x.p) === norm(t)); if (p && !p.r) p.r = 'nose'; });
    }
    // 3. Riesgos
    filasTabla(seccion(md, '3\\. Posibles riesgos')).slice(1).forEach(([p, forma, cons, exp]) => {
      const x = o.peligros.find((y) => norm(y.p) === norm(p)); if (!x) return;
      x.forma = forma || x.forma; x.cons = cons || ''; x.exp = exp && exp !== 'Por determinar' ? exp.split(/,\s*/) : [];
    });
    // 4. Medidas existentes
    const s4 = seccion(md, '4\\. Medidas existentes');
    [['col', 'Protección colectiva'], ['senal', 'Señalización'], ['org', 'Medidas organizativas'], ['epi', 'EPI']].forEach(([k, l]) => {
      const m = new RegExp('^- \\*\\*' + l + ':\\*\\* (.*)$', 'm').exec(s4); o.existentes[k] = m && m[1] !== 'no se observa o no se puede saber' ? m[1].trim() : '';
    });
    // 5. Evaluación
    const s5 = seccion(md, '5\\. Evaluación');
    const g = /\*\*Gravedad potencial:\*\* (.*)$/m.exec(s5), pr = /\*\*Probabilidad:\*\* (.*)$/m.exec(s5);
    const gk = g && D().gravedad.find((x) => x[1] === g[1].trim()); o.eval.g = gk ? gk[0] : '';
    if (pr) { const pk = D().probabilidad.find((x) => pr[1].startsWith(x[1])); o.eval.pr = pk ? pk[0] : 'ND'; const mot = pk ? pr[1].slice(pk[1].length).trim() : ''; o.eval.motivo = mot.replace(/^\(|\)$/g, ''); }
    // 6. Medidas propuestas
    const s6 = seccion(md, '6\\. Medidas preventivas'); let nivel = '';
    const NV = Object.fromEntries(D().medidasNiveles.map(([k, t]) => [t, k]));
    s6.split('\n').forEach((l) => {
      const h = /^\*\*(.+)\*\*$/.exec(l.trim()); if (h && NV[h[1]]) { nivel = NV[h[1]]; return; }
      const it = /^- (.+?)(?: \(([^()]*)\))?$/.exec(l.trim()); if (!it || !nivel) return;
      const texto = it[1], pp = it[2] || '';
      const pel = o.peligros.find((x) => norm(x.p) === norm(pp));
      const b = pel && base.find((x) => x.id === pel.id);
      const sug = !!(b && b.m && (b.m[nivel] || []).includes(texto));
      o.medidas.push({ pid: pel ? pel.id : '', p: pel ? pel.p : pp, nivel, texto, sel: true, sug });
    });
    const pl = /Plazo propuesto: (\d{2}\/\d{2}\/\d{4})/.exec(s6); o.plazo = pl ? isoDe(pl[1]) : '';
    // 8. Comprobar (solo las líneas que no salen solas) y notas
    const auto = comprobarDe(Object.assign({}, o, { comprobar: '' }));
    o.comprobar = (seccion(md, '8\\. Comprobar en persona').match(/^- .+$/gm) || []).map((l) => l.slice(2).trim()).filter((l) => !auto.includes(l)).join('\n');
    o.notas = seccion(md, 'Notas');
    o.ver = Number((/\(versión (\d+)\)/.exec(md) || [])[1]) || 1; o.ts = Date.now();
    return o;
  }
  function leerMD(md) {
    const m = new RegExp('<!-- ' + MARCA_MD + ' ([A-Za-z0-9+/=]+) -->').exec(md);
    if (m) { let d; try { d = JSON.parse(deb64(m[1])); } catch (e) { throw new Error('los datos ocultos del archivo están dañados'); } return { o: limpiarObs(d), exacta: true }; }
    return { o: limpiarObs(leerTextoMD(md)), exacta: false };
  }
  async function importarMD(file) {
    if (file.size > 2 * 1024 * 1024) throw new Error('el archivo es demasiado grande');
    const { o, exacta } = leerMD(await file.text());
    o.semana = semanaDe(o.fecha); o.conFoto = false;
    const ya = await ODB.get('obs', o.id);
    if (ya && ya.ts === o.ts && JSON.stringify(limpiarObs(ya)) === JSON.stringify(o)) throw new Error(o.id + ' ya está en la app y es igual');
    const idOrig = o.id;
    if (ya) { o.id = await siguienteId('obs', 'FF-'); if (o.archivo) o.archivo = o.archivo.replace(/^FF-\d+/, o.id); }
    const msg = (exacta ? 'Se recuperará ' : 'Archivo anterior a la 1.5.2: se recuperará lo que dice el texto de ') + idOrig + (ya ? ' como ' + o.id + ' (el número ' + idOrig + ' ya está ocupado)' : '') + ', del ' + C.fmtFecha(o.fecha) + '. La foto no va en el .md. ¿Continuar?';
    if (!confirm(msg)) return null;
    o.ts = o.ts || Date.now();
    await ODB.put('obs', o);
    return o;
  }

  /* ---------- Rutas: #/obs, #/obs/nueva, #/obs/FF-001[/editar|/imprimir|/versiones|/v/n], #/obs/pi[/PI-001] ---------- */
  async function ruta(b) {
    const p = String(b || '').split('/').filter(Boolean);
    if (W && !(p[0] === 'nueva' || p[1] === 'editar')) { /* se sale del asistente: la foto en memoria se descarta */ resetFoto(); W = null; }
    if (!p.length) return lista();
    if (p[0] === 'nueva') return asistente(null);
    if (p[0] === 'pi') return p[1] ? editarPI(p[1]) : listaPI();
    if (/^(FF|PI)-\d+$/.test(p[0])) {
      if (p[1] === 'editar') return asistente(p[0]);
      if (p[1] === 'imprimir') return imprimir(p[0]);
      if (p[1] === 'versiones') return versiones(p[0]);
      if (p[1] === 'v') return versiones(p[0], p[2]);
      return detalle(p[0]);
    }
    return C.V.noexiste();
  }

  window.OBS = { init(ctx) { C = ctx; }, salir() { if (W) { resetFoto(); W = null; } }, ruta, exportar, validar, importar, contar, borrarTodo, csvFCT, exportarPI, _fichaMD: fichaMD,
    obsTodas: () => ODB.all('obs'), _leerMD: leerMD, _mdExport: mdExport, piTodas: () => ODB.all('pi'), lineaFicha, SEMANAS };
})();
