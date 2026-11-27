/* Conversor sencillo de texto con formato (tipo Markdown) a HTML.
   Formatos admitidos en los archivos de data/:
     ## Título          ### Subtítulo
     - elemento de lista   1. lista numerada
     **negrita**        *cursiva*
     | tabla | con | barras |   (la primera fila es la cabecera)
     > LEY: texto        -> recuadro azul (obligación legal)
     > TÉCNICA: texto    -> recuadro verde (recomendación técnica, NTP, guías)
     > EMPRESA: texto    -> recuadro naranja (verificar con la empresa / procedimiento interno)
     > AVISO: texto      -> recuadro rojo (atención)
     > texto             -> nota gris
     [[glosario:EPI]]    -> enlace al término del glosario
     [[ficha:id]]        -> enlace a otra ficha
*/
(function () {
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function inline(s) {
    s = esc(s);
    s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/(^|[^*])\*(?!\s)(.+?)\*/g, '$1<em>$2</em>');
    s = s.replace(/\[\[glosario:(.+?)\]\]/g, (m, t) => '<a href="#/glosario/' + encodeURIComponent(t) + '">' + t + '</a>');
    s = s.replace(/\[\[ficha:([\w-]+)(?:\|(.+?))?\]\]/g, (m, id, txt) => '<a href="#/f/' + id + '">' + (txt || 'ver ficha') + '</a>');
    return s;
  }
  const CALLOUT = {
    'LEY': ['c-ley', 'Legislación'],
    'TÉCNICA': ['c-tec', 'Recomendación técnica'],
    'TECNICA': ['c-tec', 'Recomendación técnica'],
    'EMPRESA': ['c-emp', 'Verificar con la empresa'],
    'AVISO': ['c-avi', 'Atención']
  };
  function render(md) {
    const lines = String(md || '').replace(/\r/g, '').split('\n');
    let html = '', list = null, para = [], table = null;
    const flushPara = () => { if (para.length) { html += '<p>' + inline(para.join(' ')) + '</p>'; para = []; } };
    const flushList = () => { if (list) { html += '</' + list + '>'; list = null; } };
    const flushTable = () => {
      if (!table) return;
      const rows = table.filter((r) => !/^\s*\|?\s*:?-{2,}/.test(r));
      html += '<div class="tbl"><table>';
      rows.forEach((r, i) => {
        const cells = r.replace(/^\s*\|/, '').replace(/\|\s*$/, '').split('|');
        const tag = i === 0 ? 'th' : 'td';
        html += '<tr>' + cells.map((c) => '<' + tag + '>' + inline(c.trim()) + '</' + tag + '>').join('') + '</tr>';
      });
      html += '</table></div>';
      table = null;
    };
    const flushAll = () => { flushPara(); flushList(); flushTable(); };
    for (const raw of lines) {
      const l = raw.trim();
      if (!l) { flushAll(); continue; }
      if (l.startsWith('|')) { flushPara(); flushList(); (table = table || []).push(l); continue; }
      flushTable();
      let m;
      if ((m = l.match(/^(#{2,4})\s+(.*)$/))) { flushAll(); const n = m[1].length; html += '<h' + (n + 1) + '>' + inline(m[2]) + '</h' + (n + 1) + '>'; continue; }
      if ((m = l.match(/^>\s*(?:([A-ZÉ]+):\s*)?(.*)$/))) {
        flushAll();
        const c = m[1] && CALLOUT[m[1]];
        if (c) html += '<div class="callout ' + c[0] + '"><span class="ctag">' + c[1] + '</span>' + inline(m[2]) + '</div>';
        else html += '<div class="callout c-nota">' + inline((m[1] ? m[1] + ': ' : '') + m[2]) + '</div>';
        continue;
      }
      if ((m = l.match(/^[-•]\s+(.*)$/))) { flushPara(); if (list !== 'ul') { flushList(); html += '<ul>'; list = 'ul'; } html += '<li>' + inline(m[1]) + '</li>'; continue; }
      if ((m = l.match(/^\d+[.)]\s+(.*)$/))) { flushPara(); if (list !== 'ol') { flushList(); html += '<ol>'; list = 'ol'; } html += '<li>' + inline(m[1]) + '</li>'; continue; }
      flushList();
      para.push(l);
    }
    flushAll();
    return html;
  }
  function plain(md) {
    return String(md || '').replace(/\[\[\w+:([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, a, b) => b || a)
      .replace(/[#*>|]/g, ' ').replace(/\b(LEY|TÉCNICA|EMPRESA|AVISO):/g, ' ').replace(/\s+/g, ' ').trim();
  }
  window.MD = { render, plain, esc };
})();
