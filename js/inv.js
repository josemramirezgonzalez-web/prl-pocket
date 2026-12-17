/* Inventario de material de emergencias y equipos de trabajo en altura (desde la versión 1.6.0).
   - Mismos campos y mismas alertas que la plantilla Excel v2 (17/12/2026): hojas «Emergencias»,
     «Equipos altura» e «Historial revisiones». Las columnas calculadas (próxima revisión, días,
     retimbrado, fin de vida útil y alerta) se calculan aquí con las mismas reglas.
   - Se guarda solo en este navegador, en la base aparte «prl-pocket-inv», y entra en la copia .json.
   - Fotos (desde 1.6.1): botón de cámara en la ficha de cada equipo. Se guardan solo en este
     teléfono, reducidas y sin EXIF ni GPS (la original no se guarda). No van en el .json ni en el CSV:
     se descargan con «Descargar fotos» (EM-001_foto1.jpg...) para mandarlas al proyecto.
     La app no lee ni clasifica las fotos: sin IA, sin conexiones externas.
   - Exporta un CSV por hoja, con las cabeceras en el mismo orden que el Excel, para pegarlo en él.
*/
(function () {
  'use strict';
  const NOMBRE = 'prl-pocket-inv';
  let dbp = null;
  function open() {
    if (dbp) return dbp;
    dbp = new Promise((resolve, reject) => {
      const r = indexedDB.open(NOMBRE, 2);
      r.onupgradeneeded = () => {
        const db = r.result;
        if (!db.objectStoreNames.contains('equipos')) db.createObjectStore('equipos', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('historial')) db.createObjectStore('historial', { keyPath: 'id', autoIncrement: true });
        if (!db.objectStoreNames.contains('fotos')) db.createObjectStore('fotos', { keyPath: 'id', autoIncrement: true });
      };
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
  const IDB = {
    all: (st) => tx(st, 'readonly', (s) => s.getAll()),
    get: (st, id) => tx(st, 'readonly', (s) => s.get(id)),
    put: (st, v) => tx(st, 'readwrite', (s) => s.put(v)),
    del: (st, id) => tx(st, 'readwrite', (s) => s.delete(id)),
    clear: (st) => tx(st, 'readwrite', (s) => s.clear())
  };

  let C = null;
  const esc = (s) => window.MD.esc(s == null ? '' : String(s));
  const $ = (s) => document.querySelector(s);

  /* ---------- Listas de la plantilla v2 ---------- */
  const L = {
    tipoEM: ['Extintor polvo ABC', 'Extintor CO2', 'Extintor agua/espuma', 'Extintor otro', 'Batea de fuego (formación)', 'Bombona de butano', 'Botiquín', 'Botiquín portátil', 'DEA (desfibrilador)', 'Maniquí RCP', 'Maniquí de rescate (dummy)', 'Lavaojos', 'Manta ignífuga', 'Linterna/luz emergencia', 'Camilla', 'Kit antiderrames', 'Señalización portátil', 'Chaleco alta visibilidad', 'Otro'],
    tipoAL: ['Arnés anticaídas', 'Arnés con cinturón de posicionamiento', 'Cabo de anclaje con absorbedor', 'Cabo de anclaje (sin absorbedor)', 'Absorbedor de energía', 'Anticaídas retráctil', 'Anticaídas deslizante sobre línea', 'Conector / mosquetón', 'Cuerda', 'Línea de vida portátil', 'Dispositivo de anclaje portátil (cinta, trípode)', 'Descensor / kit de rescate', 'Maniquí de rescate (dummy)', 'Cinturón de posicionamiento', 'Casco', 'Otro'],
    norma: ['EN 361', 'EN 358', 'EN 354', 'EN 355', 'EN 360', 'EN 353-1', 'EN 353-2', 'EN 362', 'EN 795', 'EN 1891', 'EN 341', 'EN 1496', 'EN 397', 'EN 12492', 'EN 813', 'Otra'],
    uso: ['Formación', 'Operativo', 'Ambos'],
    ubic: ['Aula Tecnología'],
    carga: ['Lleno (manómetro en verde)', 'Vacío / descargado', 'Manómetro fuera de verde', 'Sin manómetro (CO2: pesar)', 'Precinto roto', 'No aplica'],
    estadoEM: ['Correcto', 'Pendiente de revisar', 'Requiere reposición', 'Fuera de servicio', 'Dado de baja'],
    estadoAL: ['Apto', 'Pendiente de revisar', 'No apto - cuarentena', 'Dado de baja'],
    caida: ['No', 'Sí'],
    tipoRev: ['Inspección previa al uso', 'Revisión periódica (persona competente)', 'Mantenimiento RIPCI (trimestral)', 'Mantenimiento RIPCI (anual)', 'Retimbrado', 'Reposición', 'Tras caída o incidente'],
    resultado: ['Apto', 'Apto con observaciones', 'No apto', 'Repuesto']
  };

  /* Columnas en el orden exacto del Excel. [clave, cabecera, tipo, lista | null, soloExtintor]
     tipo: txt, num, date, sel (lista cerrada), dl (lista abierta), area, calc (no se escribe) */
  const HOJAS = {
    EM: {
      nombre: 'Emergencias', prefijo: 'EM', defPer: 3,
      cols: [['id', 'ID', 'calc'], ['codigo', 'Código interno', 'txt'], ['tipo', 'Tipo de equipo', 'sel', 'tipoEM'], ['descripcion', 'Descripción / modelo', 'txt'],
        ['fabricante', 'Fabricante', 'txt'], ['serie', 'N.º serie / lote', 'txt'], ['uso', 'Uso', 'sel', 'uso'], ['ubicacion', 'Ubicación', 'dl', 'ubic'], ['cantidad', 'Cantidad', 'num'],
        ['agente', 'Agente / eficacia (extintores)', 'txt', null, true], ['carga', 'Estado de carga', 'sel', 'carga', true], ['fFab', 'Fecha fabricación', 'date'],
        ['fCad', 'Fecha caducidad (etiqueta)', 'date'], ['fRev', 'Última revisión', 'date'], ['per', 'Periodicidad revisión (meses)', 'num'], ['proxRev', 'Próxima revisión', 'calc'],
        ['dias', 'Días hasta próxima revisión', 'calc'], ['fRetim', 'Último retimbrado / prueba de presión', 'date', null, true], ['proxRetim', 'Próximo retimbrado', 'calc'],
        ['finVida', 'Fin vida útil extintor (20 años)', 'calc'], ['estado', 'Estado', 'sel', 'estadoEM'], ['revisadoPor', 'Revisado por (empresa / persona)', 'txt'], ['alerta', 'Alerta', 'calc'],
        ['foto', 'Foto (nombre del archivo)', 'txt'], ['obs', 'Observaciones', 'area']]
    },
    AL: {
      nombre: 'Equipos altura', prefijo: 'AL', defPer: 12,
      cols: [['id', 'ID', 'calc'], ['codigo', 'Código interno', 'txt'], ['tipo', 'Tipo de equipo', 'sel', 'tipoAL'], ['norma', 'Norma EN (etiqueta)', 'sel', 'norma'],
        ['marca', 'Marca / modelo', 'txt'], ['serie', 'N.º serie / lote', 'txt'], ['fFab', 'Fecha fabricación', 'date'], ['fServ', 'Fecha primera puesta en servicio', 'date'],
        ['vida', 'Vida útil fabricante (años)', 'num'], ['finVida', 'Fin vida útil', 'calc'], ['asignado', 'Asignado a (puesto o código, sin nombres)', 'txt'],
        ['ubicacion', 'Ubicación / almacén', 'dl', 'ubic'], ['fRev', 'Última revisión periódica', 'date'], ['per', 'Periodicidad revisión (meses)', 'num'], ['proxRev', 'Próxima revisión', 'calc'],
        ['dias', 'Días hasta próxima revisión', 'calc'], ['revisadoPor', 'Revisado por (persona competente)', 'txt'], ['caida', '¿Ha detenido una caída?', 'sel', 'caida'],
        ['estado', 'Estado', 'sel', 'estadoAL'], ['alerta', 'Alerta', 'calc'], ['obs', 'Observaciones', 'area'], ['uso', 'Uso', 'sel', 'uso'], ['foto', 'Foto (nombre del archivo)', 'txt']]
    }
  };
  const HIST = [['fecha', 'Fecha', 'date'], ['equipo', 'ID equipo', 'equipo'], ['tipo', 'Tipo de revisión', 'sel', 'tipoRev'], ['resultado', 'Resultado', 'sel', 'resultado'],
    ['por', 'Revisado por', 'txt'], ['siguiente', 'Siguiente revisión prevista', 'date'], ['obs', 'Observaciones / defectos', 'area']];

  /* ---------- Cálculos (mismas reglas que las fórmulas del Excel) ---------- */
  const hoy = () => C.hoyISO();
  function edate(iso, meses) {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return '';
    const [y, m, d] = iso.split('-').map(Number);
    const tot = y * 12 + (m - 1) + Math.trunc(meses), ny = Math.floor(tot / 12), nm = tot % 12;
    const ult = new Date(Date.UTC(ny, nm + 1, 0)).getUTCDate();
    return ny + '-' + String(nm + 1).padStart(2, '0') + '-' + String(Math.min(d, ult)).padStart(2, '0');
  }
  const difDias = (a, b) => Math.round((Date.parse(a + 'T12:00:00Z') - Date.parse(b + 'T12:00:00Z')) / 86400000);
  const esExtintor = (r) => /^Extintor/.test(r.tipo || '');
  const num = (v) => (v === '' || v == null || isNaN(Number(v)) ? null : Number(v));
  function calcular(r) {
    const c = {}, t = hoy();
    const per = num(r.per);
    c.proxRev = r.fRev && per != null ? edate(r.fRev, per) : '';
    c.dias = c.proxRev ? difDias(c.proxRev, t) : '';
    if (r.hoja === 'EM') {
      c.proxRetim = !esExtintor(r) ? '' : r.fRetim ? edate(r.fRetim, 60) : r.fFab ? edate(r.fFab, 60) : '';
      c.finVida = esExtintor(r) && r.fFab ? edate(r.fFab, 240) : '';
      const pasa = (f) => f && f < t, en30 = (f) => f && difDias(f, t) <= 30;
      c.alerta = ['Fuera de servicio', 'Dado de baja'].includes(r.estado) ? 'RETIRAR'
        : ['Vacío / descargado', 'Manómetro fuera de verde', 'Precinto roto'].includes(r.carga) ? 'RECARGAR'
        : pasa(r.fCad) || pasa(c.finVida) ? 'CADUCADO'
        : (c.dias !== '' && c.dias < 0) || pasa(c.proxRetim) ? 'VENCIDO'
        : (c.dias !== '' && c.dias <= 30) || en30(r.fCad) || en30(c.proxRetim) ? 'PRÓXIMO 30 DÍAS'
        : !r.fRev ? 'SIN DATOS' : 'OK';
    } else {
      const vida = num(r.vida), base = r.fServ || r.fFab;
      c.finVida = vida != null && base ? edate(base, vida * 12) : '';
      c.alerta = r.caida === 'Sí' || ['No apto - cuarentena', 'Dado de baja'].includes(r.estado) ? 'RETIRAR'
        : c.finVida && c.finVida < t ? 'CADUCADO'
        : c.dias !== '' && c.dias < 0 ? 'VENCIDO'
        : (c.dias !== '' && c.dias <= 30) || (c.finVida && difDias(c.finVida, t) <= 30) ? 'PRÓXIMO 30 DÍAS'
        : !r.fRev ? 'SIN DATOS' : 'OK';
    }
    return c;
  }
  const ORDEN_AL = ['RETIRAR', 'CADUCADO', 'VENCIDO', 'RECARGAR', 'PRÓXIMO 30 DÍAS', 'SIN DATOS', 'OK'];
  const claseAl = (a) => (a === 'OK' ? 'b-ok' : 'b-no');
  const fmt = (iso) => (iso && /^\d{4}-\d{2}-\d{2}$/.test(iso) ? C.fmtFecha(iso) : iso || '');

  async function equipos() {
    return (await IDB.all('equipos')).map((r) => Object.assign({}, r, { _c: calcular(r) }));
  }
  function siguienteId(lista, pref) {
    const n = lista.filter((r) => r.id.startsWith(pref + '-')).map((r) => Number(r.id.slice(3)) || 0);
    return pref + '-' + String((n.length ? Math.max.apply(null, n) : 0) + 1).padStart(3, '0');
  }

  /* ---------- Fotos (1.6.1) ---------- */
  async function reducir(file) {
    let src;
    try { src = await createImageBitmap(file, { imageOrientation: 'from-image' }); } catch (e) {
      src = await new Promise((res, rej) => { const im = new Image(); const u = URL.createObjectURL(file); im.onload = () => { URL.revokeObjectURL(u); res(im); }; im.onerror = () => { URL.revokeObjectURL(u); rej(new Error('No se pudo leer la imagen')); }; im.src = u; });
    }
    const w0 = src.width || src.naturalWidth, h0 = src.height || src.naturalHeight, s = Math.min(1, 1600 / Math.max(w0, h0));
    const c = document.createElement('canvas'); c.width = Math.round(w0 * s); c.height = Math.round(h0 * s);
    c.getContext('2d').drawImage(src, 0, 0, c.width, c.height); if (src.close) src.close();
    // Al volver a codificar desde el canvas se pierden EXIF y GPS.
    return new Promise((res) => c.toBlob(res, 'image/jpeg', 0.85));
  }
  const fotosDe = async (eqId) => (await IDB.all('fotos')).filter((f) => f.equipo === eqId).sort((a, b) => a.n - b.n);
  const nombreFoto = (eqId, n) => eqId + '_foto' + n + '.jpg';
  const ETQ = ['Equipo entero', 'Etiqueta / placa', 'Revisión (tarjeta, precinto)', 'Manómetro', 'Otra'];

  /* ---------- Vistas ---------- */
  async function lista(filtro) {
    C.setTitle('Inventario', true); C.navActivo('mas');
    const todos = await equipos();
    const hoja = filtro === 'EM' || filtro === 'AL' ? filtro : '';
    const filas = todos.filter((r) => !hoja || r.hoja === hoja)
      .sort((a, b) => ORDEN_AL.indexOf(a._c.alerta) - ORDEN_AL.indexOf(b._c.alerta) || a.id.localeCompare(b.id));
    const cuenta = (h) => { const o = {}; todos.filter((r) => !h || r.hoja === h).forEach((r) => { o[r._c.alerta] = (o[r._c.alerta] || 0) + 1; }); return o; };
    const tot = cuenta(''), em = cuenta('EM'), al = cuenta('AL');
    const nHist = (await IDB.all('historial')).length;
    const nFot = {}; (await IDB.all('fotos')).forEach((f) => { nFot[f.equipo] = (nFot[f.equipo] || 0) + 1; });
    const resumen = '<table class="tabla-inv"><thead><tr><th>Alerta</th><th>Emerg.</th><th>Altura</th><th>Total</th></tr></thead><tbody>' +
      ORDEN_AL.map((a) => '<tr><td><span class="badge ' + claseAl(a) + '">' + a + '</span></td><td>' + (em[a] || 0) + '</td><td>' + (al[a] || 0) + '</td><td><b>' + (tot[a] || 0) + '</b></td></tr>').join('') +
      '<tr><td>Total equipos</td><td>' + todos.filter((r) => r.hoja === 'EM').length + '</td><td>' + todos.filter((r) => r.hoja === 'AL').length + '</td><td><b>' + todos.length + '</b></td></tr></tbody></table>';
    C.view.innerHTML =
      '<section class="card"><h2>Material de emergencias y altura</h2>' +
      '<p class="muted small">Mismos campos y alertas que la plantilla Excel v2. Las fotos se hacen con la cámara del móvil y se mandan aparte: aquí solo se apunta el nombre del archivo. Fecha de consulta: ' + fmt(hoy()) + '.</p>' +
      '<div class="actions"><a class="btn" href="#/inv/nuevo/EM">+ Emergencias</a><a class="btn" href="#/inv/nuevo/AL">+ Equipo de altura</a><a class="btn ghost" href="#/inv/hist">Historial (' + nHist + ')</a></div>' +
      resumen + '</section>' +
      '<nav class="tabs" role="tablist"><a role="tab" href="#/inv" class="' + (!hoja ? 'on' : '') + '">Todo</a><a role="tab" href="#/inv/ver/EM" class="' + (hoja === 'EM' ? 'on' : '') + '">Emergencias</a><a role="tab" href="#/inv/ver/AL" class="' + (hoja === 'AL' ? 'on' : '') + '">Altura</a></nav>' +
      '<div class="list">' + (filas.length ? filas.map((r) => {
        const sub = [r.descripcion || r.marca, r.serie ? 'n.º ' + r.serie : '', r._c.proxRev ? 'próx. revisión ' + fmt(r._c.proxRev) : '', nFot[r.id] ? '📷 ' + nFot[r.id] : '', r.carga && r.carga !== 'No aplica' ? r.carga : ''].filter(Boolean).join(' · ');
        return '<a class="item" href="#/inv/e/' + encodeURIComponent(r.id) + '"><span class="item-t">' + esc(r.id) + ' · ' + esc(r.tipo || 'Sin tipo') + (num(r.cantidad) > 1 ? ' (x' + esc(r.cantidad) + ')' : '') + '</span><span class="item-s">' + esc(sub) + '</span><span class="chips"><span class="badge ' + claseAl(r._c.alerta) + '">' + esc(r._c.alerta) + '</span></span></a>';
      }).join('') : '<p class="muted pad">Todavía no hay equipos. Empieza con «+ Emergencias» o «+ Equipo de altura».</p>') + '</div>' +
      '<section class="card"><h2>Exportar para el Excel</h2><p class="muted small">Un CSV por hoja, con las columnas en el mismo orden que la plantilla. Se abre en Excel o se manda al proyecto para volcarlo en una versión nueva del inventario.</p><div class="stack">' +
      '<button class="btn ghost" id="x-em">Emergencias (.csv)</button><button class="btn ghost" id="x-al">Equipos altura (.csv)</button><button class="btn ghost" id="x-hi">Historial revisiones (.csv)</button></div></section>';
    $('#x-em').addEventListener('click', () => csv('EM'));
    $('#x-al').addEventListener('click', () => csv('AL'));
    $('#x-hi').addEventListener('click', () => csv('HI'));
  }

  function campo(k, lab, tipo, lst, v, extra) {
    const at = extra || '';
    if (tipo === 'area') return '<label class="fld"' + at + '><span>' + lab + '</span><textarea name="' + k + '" rows="3">' + esc(v) + '</textarea></label>';
    if (tipo === 'sel') return '<label class="fld"' + at + '><span>' + lab + '</span><select name="' + k + '"><option value=""></option>' + L[lst].map((o) => '<option' + (o === v ? ' selected' : '') + '>' + esc(o) + '</option>').join('') + (v && !L[lst].includes(v) ? '<option selected>' + esc(v) + '</option>' : '') + '</select></label>';
    if (tipo === 'dl') return '<label class="fld"' + at + '><span>' + lab + '</span><input name="' + k + '" list="dl-' + k + '" value="' + esc(v) + '"><datalist id="dl-' + k + '">' + L[lst].map((o) => '<option value="' + esc(o) + '">').join('') + '</datalist></label>';
    if (tipo === 'num') return '<label class="fld"' + at + '><span>' + lab + '</span><input name="' + k + '" type="number" min="0" step="1" inputmode="numeric" value="' + esc(v) + '"></label>';
    if (tipo === 'date') return '<label class="fld"' + at + '><span>' + lab + '</span><input name="' + k + '" type="date" value="' + esc(v) + '"></label>';
    return '<label class="fld"' + at + '><span>' + lab + '</span><input name="' + k + '" value="' + esc(v) + '"></label>';
  }

  async function editar(id, hojaNueva, duplicarDe) {
    const todos = await IDB.all('equipos');
    let reg, nuevo = false;
    if (id) { reg = todos.find((r) => r.id === id); if (!reg) return C.V.noexiste(); }
    else {
      nuevo = true;
      const base = duplicarDe ? todos.find((r) => r.id === duplicarDe) : null;
      const hoja = base ? base.hoja : hojaNueva;
      if (!HOJAS[hoja]) return C.V.noexiste();
      reg = base ? Object.assign({}, base, { serie: '', codigo: '', foto: '', obs: '' }) : { hoja, uso: 'Formación', ubicacion: 'Aula Tecnología', cantidad: '1', per: String(HOJAS[hoja].defPer), caida: hoja === 'AL' ? 'No' : '' };
      reg.id = siguienteId(todos, hoja);
    }
    const H = HOJAS[reg.hoja];
    C.setTitle((nuevo ? 'Nuevo · ' : '') + reg.id, true); C.navActivo('mas');
    const c = calcular(reg);
    const calc = (k) => (k === 'dias' ? (c.dias === '' ? '' : c.dias + ' días') : k === 'id' ? reg.id : fmt(c[k]));
    C.view.innerHTML = '<form id="frm" class="ficha">' +
      (duplicarDe ? '<p class="muted small">Copia de ' + esc(duplicarDe) + ': revisa el n.º de serie, las fechas y la foto.</p>' : '') +
      H.cols.map(([k, lab, tipo, lst, ext]) => {
        if (tipo === 'calc') return '<div class="fld" data-calc="' + k + '"' + (ext ? ' data-ext="1"' : '') + '><span>' + lab + ' <small class="muted">(se calcula)</small></span><b class="calc-v">' + esc(k === 'alerta' ? c.alerta : calc(k)) + '</b></div>';
        return campo(k, lab, tipo, lst, reg[k] == null ? '' : reg[k], ext ? ' data-ext="1"' : '');
      }).join('') +
      '<fieldset class="fld"><legend>Fotos del equipo</legend>' +
      '<div class="callout c-avi"><span class="ctag">Autorización</span>Fotografía solo con el visto bueno de la tutora de la empresa. Sin personas, rótulos ni documentos.</div>' +
      '<div class="inv-fotos" id="inv-fotos"></div>' +
      '<div class="actions"><button class="btn ghost" type="button" id="f-cam">📷 Hacer foto</button><button class="btn ghost" type="button" id="f-gal">Galería</button><button class="btn ghost" type="button" id="f-dl" hidden>Descargar fotos</button></div>' +
      '<input type="file" id="f-cam-in" accept="image/*" capture="environment" hidden><input type="file" id="f-gal-in" accept="image/*" multiple hidden>' +
      '<p class="muted small">Para un extintor: equipo entero, etiqueta y tarjeta de revisión. Las fotos se quedan en el teléfono, reducidas y sin datos GPS. La app no las lee: los datos se escriben arriba, o me mandas las fotos descargadas para que los lea yo.</p></fieldset>' +
      '<p class="muted small">Periodicidades y vidas útiles orientativas: manda lo que diga el fabricante y la norma aplicable. Fechas desconocidas en blanco, con la nota en Observaciones («sin etiqueta», «ilegible»).</p>' +
      '<div class="actions"><button class="btn" type="submit">Guardar</button>' +
      (nuevo ? '' : '<a class="btn ghost" href="#/inv/hist/nuevo/' + encodeURIComponent(reg.id) + '">+ Revisión</a><a class="btn ghost" href="#/inv/dup/' + encodeURIComponent(reg.id) + '">Duplicar</a><button class="btn ghost danger" type="button" id="b-del">Borrar</button>') +
      '<a class="btn ghost" href="#/inv">Cancelar</a></div></form>';
    const frm = $('#frm');
    const leer = () => { const fd = new FormData(frm), o = Object.assign({}, reg); H.cols.forEach(([k, , tipo]) => { if (tipo !== 'calc') o[k] = String(fd.get(k) || '').trim(); }); return o; };
    const refrescar = () => {
      const o = leer(), cc = calcular(o), ext = esExtintor(o);
      frm.querySelectorAll('[data-ext]').forEach((el) => { el.hidden = !ext; });
      frm.querySelectorAll('[data-calc]').forEach((el) => {
        const k = el.dataset.calc;
        el.querySelector('.calc-v').textContent = k === 'id' ? o.id : k === 'alerta' ? cc.alerta : k === 'dias' ? (cc.dias === '' ? '' : cc.dias + ' días') : fmt(cc[k]);
      });
    };
    frm.addEventListener('input', refrescar); frm.addEventListener('change', refrescar); refrescar();
    // Fotos: se trabaja en memoria y se guardan al pulsar «Guardar».
    const fotos = (nuevo ? [] : await fotosDe(reg.id)).map((f) => Object.assign({}, f));
    const borradas = [];
    const urls = [];
    const pintarFotos = () => {
      urls.splice(0).forEach((u) => URL.revokeObjectURL(u));
      $('#inv-fotos').innerHTML = fotos.length ? fotos.map((f, i) => { const u = URL.createObjectURL(f.blob); urls.push(u); return '<figure class="inv-foto"><img src="' + u + '" alt="Foto ' + (i + 1) + '"><figcaption><select data-i="' + i + '">' + ETQ.map((e) => '<option' + (e === f.etiqueta ? ' selected' : '') + '>' + e + '</option>').join('') + '</select><button type="button" class="btn small ghost danger" data-del="' + i + '">Quitar</button></figcaption></figure>'; }).join('') : '<p class="muted small">Sin fotos.</p>';
      $('#f-dl').hidden = !fotos.length;
    };
    pintarFotos();
    const anadir = async (files) => {
      for (const file of files) {
        try { const blob = await reducir(file); const n = fotos.reduce((m, f) => Math.max(m, f.n || 0), 0) + 1; fotos.push({ equipo: reg.id, n, blob, etiqueta: ETQ[Math.min(fotos.length, 2)], ts: Date.now() }); } catch (e) { C.toast(e.message); }
      }
      pintarFotos(); C.toast('Foto añadida. Pulsa «Guardar» para conservarla');
    };
    $('#f-cam').addEventListener('click', () => $('#f-cam-in').click());
    $('#f-gal').addEventListener('click', () => $('#f-gal-in').click());
    ['#f-cam-in', '#f-gal-in'].forEach((s) => $(s).addEventListener('change', (e) => { anadir(Array.from(e.target.files)); e.target.value = ''; }));
    $('#inv-fotos').addEventListener('change', (e) => { if (e.target.dataset.i != null) fotos[Number(e.target.dataset.i)].etiqueta = e.target.value; e.stopPropagation(); });
    $('#inv-fotos').addEventListener('click', (e) => { const i = e.target.dataset.del; if (i == null) return; const [f] = fotos.splice(Number(i), 1); if (f.id) borradas.push(f.id); pintarFotos(); });
    $('#f-dl').addEventListener('click', () => fotos.forEach((f, i) => setTimeout(() => C.descargar(nombreFoto(reg.id, f.n), f.blob, 'image/jpeg'), i * 400)));
    frm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const o = leer(); delete o._c;
      if (!o.tipo) return C.toast('Elige el tipo de equipo');
      if (!esExtintor(o) && o.hoja === 'EM') { o.agente = ''; o.carga = o.carga === 'No aplica' ? o.carga : ''; o.fRetim = ''; }
      if (fotos.length) o.foto = fotos.map((f) => nombreFoto(o.id, f.n) + ' (' + f.etiqueta.toLowerCase() + ')').join('; ');
      else if (borradas.length) o.foto = '';
      o.ts = Date.now();
      await IDB.put('equipos', o);
      for (const id of borradas) await IDB.del('fotos', id);
      for (const f of fotos) { const g = Object.assign({}, f, { equipo: o.id }); const k = await IDB.put('fotos', g); if (!f.id) f.id = k; }
      C.toast('Guardado ' + o.id + ' · ' + calcular(o).alerta + (fotos.length ? ' · ' + fotos.length + ' foto' + (fotos.length > 1 ? 's' : '') : ''));
      location.hash = '#/inv';
    });
    if (!nuevo) $('#b-del').addEventListener('click', async () => {
      if (!confirm('¿Borrar ' + reg.id + ' y sus fotos del inventario? Su historial de revisiones se conserva.')) return;
      await IDB.del('equipos', reg.id); for (const f of await fotosDe(reg.id)) await IDB.del('fotos', f.id);
      C.toast('Borrado'); location.hash = '#/inv';
    });
  }

  async function historial() {
    C.setTitle('Historial de revisiones', true); C.navActivo('mas');
    const filas = (await IDB.all('historial')).sort((a, b) => (b.fecha || '').localeCompare(a.fecha || ''));
    C.view.innerHTML = '<div class="actions"><a class="btn" href="#/inv/hist/nuevo">+ Revisión</a><a class="btn ghost" href="#/inv">Inventario</a></div>' +
      '<p class="muted small pad">Cada revisión hecha se apunta aquí. Al guardarla, la «Última revisión» del equipo se actualiza si la fecha es más reciente.</p>' +
      '<div class="list">' + (filas.length ? filas.map((f) => '<a class="item" href="#/inv/hist/' + f.id + '"><span class="item-t">' + fmt(f.fecha) + ' · ' + esc(f.equipo) + ' · ' + esc(f.tipo) + '</span><span class="item-s">' + esc([f.resultado, f.por, f.obs].filter(Boolean).join(' · ').slice(0, 140)) + '</span></a>').join('') : '<p class="muted pad">Sin revisiones anotadas.</p>') + '</div>';
  }

  async function editarRev(id, equipoPre) {
    const nuevo = id === 'nuevo';
    const reg = nuevo ? { fecha: hoy(), equipo: equipoPre || '' } : await IDB.get('historial', Number(id));
    if (!reg) return C.V.noexiste();
    const eqs = (await IDB.all('equipos')).sort((a, b) => a.id.localeCompare(b.id));
    C.setTitle(nuevo ? 'Nueva revisión' : 'Revisión', true); C.navActivo('mas');
    C.view.innerHTML = '<form id="frm" class="ficha">' + HIST.map(([k, lab, tipo, lst]) => {
      const v = reg[k] == null ? '' : reg[k];
      if (tipo === 'equipo') return '<label class="fld"><span>' + lab + '</span><select name="equipo"><option value=""></option>' + eqs.map((r) => '<option value="' + esc(r.id) + '"' + (r.id === v ? ' selected' : '') + '>' + esc(r.id + ' · ' + (r.tipo || '') + (r.serie ? ' · ' + r.serie : '')) + '</option>').join('') + (v && !eqs.some((r) => r.id === v) ? '<option selected>' + esc(v) + '</option>' : '') + '</select></label>';
      return campo(k, lab, tipo, lst, v);
    }).join('') +
      '<div class="actions"><button class="btn" type="submit">Guardar</button>' + (nuevo ? '' : '<button class="btn ghost danger" type="button" id="b-del">Borrar</button>') + '<a class="btn ghost" href="#/inv/hist">Cancelar</a></div></form>';
    $('#frm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target), o = nuevo ? {} : reg;
      HIST.forEach(([k]) => { o[k] = String(fd.get(k) || '').trim(); });
      if (!o.equipo || !o.fecha) return C.toast('Indica el equipo y la fecha');
      o.ts = Date.now();
      await IDB.put('historial', o);
      // La revisión actualiza la «Última revisión» del equipo (salvo la inspección previa al uso)
      const eq = await IDB.get('equipos', o.equipo);
      let cambia = false;
      if (eq && o.tipo === 'Retimbrado') { if (!eq.fRetim || o.fecha > eq.fRetim) { eq.fRetim = o.fecha; cambia = true; } }
      else if (eq && o.tipo && o.tipo !== 'Inspección previa al uso' && o.tipo !== 'Reposición' && (!eq.fRev || o.fecha > eq.fRev)) { eq.fRev = o.fecha; if (o.por) eq.revisadoPor = o.por; cambia = true; }
      if (cambia) { eq.ts = Date.now(); await IDB.put('equipos', eq); C.toast('Revisión guardada y ' + eq.id + ' actualizado'); }
      else C.toast('Revisión guardada');
      location.hash = '#/inv/hist';
    });
    if (!nuevo) $('#b-del').addEventListener('click', async () => {
      if (!confirm('¿Borrar esta revisión? La fecha del equipo no se cambia.')) return;
      await IDB.del('historial', reg.id); C.toast('Borrada'); location.hash = '#/inv/hist';
    });
  }

  /* ---------- CSV con las columnas del Excel ---------- */
  const celda = (v) => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
  async function csv(cual) {
    let cab, filas, nombre;
    if (cual === 'HI') {
      cab = HIST.map((c) => c[1]);
      filas = (await IDB.all('historial')).sort((a, b) => (a.fecha || '').localeCompare(b.fecha || '')).map((f) => HIST.map(([k, , t]) => (t === 'date' ? fmt(f[k]) : f[k])));
      nombre = 'inventario_historial_';
    } else {
      const H = HOJAS[cual];
      cab = H.cols.map((c) => c[1]);
      filas = (await equipos()).filter((r) => r.hoja === cual).sort((a, b) => a.id.localeCompare(b.id))
        .map((r) => H.cols.map(([k, , t]) => (k === 'id' ? r.id : t === 'calc' ? (k === 'dias' || k === 'alerta' ? r._c[k] : fmt(r._c[k])) : t === 'date' ? fmt(r[k]) : r[k])));
      nombre = 'inventario_' + (cual === 'EM' ? 'emergencias' : 'altura') + '_';
    }
    if (!filas.length) return C.toast('No hay datos que exportar');
    C.descargar(nombre + C.sello() + '.csv', '\ufeff' + [cab].concat(filas).map((f) => f.map(celda).join(';')).join('\r\n'), 'text/csv;charset=utf-8');
  }

  /* ---------- Copia .json ---------- */
  async function exportar() { return { formato: 1, equipos: await IDB.all('equipos'), historial: await IDB.all('historial') }; }
  function validar(x) {
    if (x == null) return null;
    if (typeof x !== 'object' || !Array.isArray(x.equipos) || !Array.isArray(x.historial)) throw new Error('Datos del inventario dañados');
    const txt = (v) => (v == null ? '' : (typeof v === 'string' || typeof v === 'number') ? String(v).slice(0, 5000) : '');
    const eqs = x.equipos.map((f, i) => {
      if (!f || typeof f.id !== 'string' || !/^(EM|AL)-\d{1,5}$/.test(f.id) || !HOJAS[f.hoja]) throw new Error('Equipo ' + (i + 1) + ' del inventario dañado');
      const o = { id: f.id, hoja: f.hoja, ts: Number(f.ts) || 0 };
      HOJAS[f.hoja].cols.forEach(([k, , t]) => { if (t !== 'calc') o[k] = txt(f[k]); });
      return o;
    });
    const his = x.historial.map((f, i) => {
      if (!f || typeof f !== 'object') throw new Error('Revisión ' + (i + 1) + ' dañada');
      const o = { ts: Number(f.ts) || 0 }; HIST.forEach(([k]) => { o[k] = txt(f[k]); }); return o;
    });
    return { equipos: eqs, historial: his };
  }
  async function importar(d, reemplazar) {
    if (!d) return { equipos: 0, historial: 0 };
    if (reemplazar) { await IDB.clear('equipos'); await IDB.clear('historial'); } // las fotos no van en la copia: se conservan
    const act = await IDB.all('equipos'), actH = await IDB.all('historial');
    let ne = 0, nh = 0;
    for (const e of d.equipos) { const ya = act.find((r) => r.id === e.id); if (ya && ya.ts >= e.ts) continue; await IDB.put('equipos', e); ne++; }
    for (const h of d.historial) { if (actH.some((r) => r.ts === h.ts && r.equipo === h.equipo && r.fecha === h.fecha)) continue; await IDB.put('historial', h); nh++; }
    return { equipos: ne, historial: nh };
  }
  async function contar() { return { equipos: (await IDB.all('equipos')).length, historial: (await IDB.all('historial')).length, fotos: (await IDB.all('fotos')).length }; }
  async function borrarTodo() { await IDB.clear('equipos'); await IDB.clear('historial'); await IDB.clear('fotos'); }

  async function ruta(b) {
    const p = (b || '').split('/').map(decodeURIComponent);
    if (!p[0]) return lista('');
    if (p[0] === 'ver') return lista(p[1]);
    if (p[0] === 'nuevo') return editar(null, p[1]);
    if (p[0] === 'dup') return editar(null, null, p[1]);
    if (p[0] === 'e') return editar(p[1]);
    if (p[0] === 'hist') return !p[1] ? historial() : editarRev(p[1], p[1] === 'nuevo' ? p[2] : '');
    return C.V.noexiste();
  }

  window.INV = { init(ctx) { C = ctx; }, ruta, exportar, validar, importar, contar, borrarTodo, _calcular: calcular, _edate: edate };
})();
