/* Genera la ficha semanal en Word (.docx) sin conexión y sin librerías (desde 1.5.2).
   Un .docx es un ZIP con XML dentro: aquí se escribe un ZIP sin compresión (método «store»).
   La estructura copia la de la plantilla del centro: A4 apaisado, cabecera, tabla de lunes a
   viernes y firmas. Los datos de la cabecera los escribe el alumno y solo están en su navegador. */
(function () {
  'use strict';
  /* ---------- ZIP (store) ---------- */
  const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  const crc32 = (u) => { let c = 0xFFFFFFFF; for (let i = 0; i < u.length; i++) c = CRC[(c ^ u[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  function zip(archivos) {
    const enc = new TextEncoder(), partes = [], central = []; let off = 0;
    const fecha = ((2026 - 1980) << 9) | (12 << 5) | 6, hora = 12 << 11;
    for (const [nombre, texto] of archivos) {
      const n = enc.encode(nombre), d = enc.encode(texto), crc = crc32(d);
      const h = new DataView(new ArrayBuffer(30));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true);
      h.setUint16(10, hora, true); h.setUint16(12, fecha, true); h.setUint32(14, crc, true); h.setUint32(18, d.length, true); h.setUint32(22, d.length, true);
      h.setUint16(26, n.length, true); h.setUint16(28, 0, true);
      partes.push(new Uint8Array(h.buffer), n, d);
      const c = new DataView(new ArrayBuffer(46));
      c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(10, 0, true);
      c.setUint16(12, hora, true); c.setUint16(14, fecha, true); c.setUint32(16, crc, true); c.setUint32(20, d.length, true); c.setUint32(24, d.length, true);
      c.setUint16(28, n.length, true); c.setUint32(42, off, true);
      central.push(new Uint8Array(c.buffer), n);
      off += 30 + n.length + d.length;
    }
    const tamCentral = central.reduce((s, u) => s + u.length, 0);
    const e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, archivos.length, true); e.setUint16(10, archivos.length, true); e.setUint32(12, tamCentral, true); e.setUint32(16, off, true);
    return new Blob(partes.concat(central, [new Uint8Array(e.buffer)]), { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
  }

  /* ---------- WordprocessingML ---------- */
  const x = (s) => String(s == null ? '' : s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const run = (t, o) => '<w:r><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/>' + (o && o.b ? '<w:b/>' : '') + '<w:sz w:val="' + ((o && o.sz) || 18) + '"/></w:rPr><w:t xml:space="preserve">' + x(t) + '</w:t></w:r>';
  const par = (runs, o) => '<w:p><w:pPr><w:spacing w:before="' + ((o && o.antes) || 0) + '" w:after="' + ((o && o.despues) || 40) + '"/>' + (o && o.centro ? '<w:jc w:val="center"/>' : '') + '</w:pPr>' + runs + '</w:p>';
  const lineas = (t, o) => String(t || '').split('\n').map((l) => par(run(l, o))).join('') || par('');
  const etiqueta = (et, val) => par(run(et + ': ', { b: true }) + run(val || '______________________'));
  function celda(ancho, contenido, o) {
    return '<w:tc><w:tcPr><w:tcW w:w="' + ancho + '" w:type="dxa"/>' + (o && o.fondo ? '<w:shd w:val="clear" w:color="auto" w:fill="' + o.fondo + '"/>' : '') + '<w:vAlign w:val="' + ((o && o.v) || 'top') + '"/></w:tcPr>' + contenido + '</w:tc>';
  }
  function tabla(anchos, filas, o) {
    const borde = o && o.sinBordes ? 'nil' : 'single';
    const b = ['top', 'left', 'bottom', 'right', 'insideH', 'insideV'].map((k) => '<w:' + k + ' w:val="' + borde + '" w:sz="6" w:space="0" w:color="000000"/>').join('');
    return '<w:tbl><w:tblPr><w:tblW w:w="' + anchos.reduce((a, c) => a + c, 0) + '" w:type="dxa"/><w:tblBorders>' + b + '</w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="80" w:type="dxa"/><w:right w:w="80" w:type="dxa"/></w:tblCellMar></w:tblPr>' +
      '<w:tblGrid>' + anchos.map((a) => '<w:gridCol w:w="' + a + '"/>').join('') + '</w:tblGrid>' +
      filas.map((f) => '<w:tr>' + (f.alto ? '<w:trPr><w:trHeight w:val="' + f.alto + '"/></w:trPr>' : '') + f.celdas.map((c, i) => celda(anchos[i], c.xml, c)).join('') + '</w:tr>').join('') + '</w:tbl>';
  }

  /* d = { hoja, semanaTexto, cab: {centro, profesor, empresa, tutor, alumno, ciclo, grado}, dias: [{nombre, act, tiempo, obs}] } */
  function fichaSemanal(d) {
    const c = d.cab || {};
    const ancho = 14400; // A4 apaisado con márgenes de 2 cm aprox.
    const cab = tabla([ancho / 2, ancho / 2], [
      { celdas: [{ xml: par(run(d.semanaTexto, { b: true, sz: 20 })) }, { xml: par('') }] },
      { celdas: [{ xml: etiqueta('CENTRO DOCENTE', c.centro) + etiqueta('PROFESOR/A RESPONSABLE DEL SEGUIMIENTO', c.profesor) }, { xml: etiqueta('CENTRO DE TRABAJO COLABORADOR', c.empresa) + etiqueta('TUTOR/A DEL CENTRO DE TRABAJO', c.tutor) }] },
      { celdas: [{ xml: etiqueta('ALUMNO/ALUMNA', c.alumno) }, { xml: etiqueta('CICLO FORMATIVO', c.ciclo) + etiqueta('GRADO', c.grado) }] }
    ]);
    const anchos = [1500, 7300, 1700, 3900];
    const cabT = { celdas: ['DÍA', 'ACTIVIDAD DESARROLLADA/PUESTO FORMATIVO', 'TIEMPO EMPLEADO', 'OBSERVACIONES'].map((t) => ({ xml: par(run(t, { b: true }), { centro: true }), fondo: 'D9D9D9', v: 'center' })) };
    const filas = [cabT].concat(d.dias.map((r) => ({ alto: 1050, celdas: [{ xml: par(run(r.nombre, { b: true })), v: 'center' }, { xml: lineas(r.act) }, { xml: lineas(r.tiempo) }, { xml: lineas(r.obs) }] })));
    const firmas = tabla([4800, 4800, 4800], [
      { celdas: ['EL/LA ALUMNO/A', 'Vº Bº EL/LA PROFESOR/A RESPONSABLE DEL SEGUIMIENTO', 'Vº Bº EL/LA TUTOR/A DEL CENTRO DE TRABAJO'].map((t) => ({ xml: par(run(t, { b: true, sz: 16 }), { centro: true }) })) },
      { alto: 900, celdas: [{ xml: par('') }, { xml: par('') }, { xml: par('') }] },
      { celdas: [c.alumno, c.profesor, c.tutor].map((n) => ({ xml: par(run('Fdo.: ' + (n || '____________________'), { sz: 16 }), { centro: true }) })) }
    ], { sinBordes: true });
    const cuerpo = par(run('(Hoja ' + d.hoja + ' de 12)', { sz: 16 })) +
      par(run('FORMACIÓN EN CENTROS DE TRABAJO. FICHA SEMANAL DEL ALUMNO/ALUMNA', { b: true, sz: 24 }), { centro: true, despues: 120 }) +
      cab + par('', { despues: 80 }) + tabla(anchos, filas) + par('', { despues: 120 }) + firmas;
    const doc = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>' + cuerpo +
      '<w:sectPr><w:pgSz w:w="16838" w:h="11906" w:orient="landscape"/><w:pgMar w:top="850" w:right="1134" w:bottom="850" w:left="1134" w:header="425" w:footer="425" w:gutter="0"/></w:sectPr></w:body></w:document>';
    return zip([
      ['[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'],
      ['_rels/.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>'],
      ['word/document.xml', doc]
    ]);
  }
  window.DOCX = { fichaSemanal, _zip: zip, _crc32: crc32 };
})();
