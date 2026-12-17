/* Almacenamiento local en el propio teléfono (IndexedDB).
   Nada sale del dispositivo. Almacenes:
     favoritos  { id, tipo, titulo, ts }
     historial  { id, tipo, titulo, ts }
     listas     { id, marcados: {itemId: true}, notas, ts }
     diario     { id (auto), fecha, actividad, conocimientos, aspectos, dudas, reflexion, ideasPI, horas, ra, ts }
     medidas    { id (auto), fecha, origen, descripcion, responsable, plazo, estado, notas, ts }
*/
(function () {
  const NOMBRE = 'prl-pocket';
  const VERSION_DB = 1;
  const STORES = {
    favoritos: { keyPath: 'id' },
    historial: { keyPath: 'id' },
    listas: { keyPath: 'id' },
    diario: { keyPath: 'id', autoIncrement: true },
    medidas: { keyPath: 'id', autoIncrement: true }
  };
  let dbp = null;
  function open() {
    if (dbp) return dbp;
    dbp = new Promise((resolve, reject) => {
      const r = indexedDB.open(NOMBRE, VERSION_DB);
      r.onupgradeneeded = () => {
        const db = r.result;
        for (const [n, o] of Object.entries(STORES)) if (!db.objectStoreNames.contains(n)) db.createObjectStore(n, o);
      };
      r.onsuccess = () => resolve(r.result);
      r.onerror = () => reject(r.error);
    });
    return dbp;
  }
  function tx(store, mode, fn) {
    return open().then((db) => new Promise((resolve, reject) => {
      const t = db.transaction(store, mode);
      const s = t.objectStore(store);
      let out;
      out = fn(s);
      t.oncomplete = () => resolve(out instanceof IDBRequest ? out.result : out);
      t.onerror = () => reject(t.error);
      t.onabort = () => reject(t.error);
    }));
  }
  const DB = {
    STORES: Object.keys(STORES),
    get: (st, id) => tx(st, 'readonly', (s) => s.get(id)),
    all: (st) => tx(st, 'readonly', (s) => s.getAll()),
    put: (st, v) => tx(st, 'readwrite', (s) => s.put(v)),
    del: (st, id) => tx(st, 'readwrite', (s) => s.delete(id)),
    clear: (st) => tx(st, 'readwrite', (s) => s.clear()),
    async exportAll() {
      const out = { app: 'PRL Pocket', formato: 1, exportado: new Date().toISOString(), datos: {} };
      for (const st of this.STORES) out.datos[st] = await this.all(st);
      // Observaciones (base de datos aparte, desde 1.4.0). Las fotos no van en la copia.
      if (window.OBS) out.observaciones = await window.OBS.exportar();
      // Retoques de la ficha semanal (base aparte, desde 1.5.0).
      if (window.SEMANA) out.fichaSemanal = await window.SEMANA.exportar();
      // Inventario de emergencias y altura (base aparte, desde 1.6.0).
      if (window.INV) out.inventario = await window.INV.exportar();
      return out;
    },
    /* Comprueba el archivo completo ANTES de tocar nada. Devuelve los datos limpios o lanza un error. */
    validar(obj) {
      if (!obj || typeof obj !== 'object' || !/PRL Pocket$/.test(obj.app || '') || !obj.datos || typeof obj.datos !== 'object') {
        throw new Error('El archivo no es una copia de PRL Pocket');
      }
      const txt = (v, max) => (v == null ? '' : (typeof v === 'string' || typeof v === 'number') ? String(v).slice(0, max || 20000) : null);
      const limpio = {};
      for (const st of this.STORES) {
        const filas = obj.datos[st];
        if (filas === undefined) continue;
        if (!Array.isArray(filas)) throw new Error('Datos dañados en «' + st + '»');
        limpio[st] = filas.map((f, i) => {
          if (!f || typeof f !== 'object' || Array.isArray(f)) throw new Error('Registro ' + (i + 1) + ' dañado en «' + st + '»');
          const o = {};
          if (st === 'diario' || st === 'medidas') {
            if (f.id != null && !(Number.isInteger(f.id) && f.id > 0)) throw new Error('Identificador no válido en «' + st + '»');
            if (f.id != null) o.id = f.id;
            for (const [k, v] of Object.entries(f)) {
              if (k === 'id') continue;
              if (k === 'ts') { o.ts = Number(v) || 0; continue; }
              const t = txt(v); if (t === null) throw new Error('Campo «' + k + '» no válido en «' + st + '»'); o[k] = t;
            }
            if (o.fecha && !/^\d{4}-\d{2}-\d{2}$/.test(o.fecha)) throw new Error('Fecha no válida en «' + st + '»: ' + o.fecha);
          } else {
            if (typeof f.id !== 'string' || !f.id) throw new Error('Identificador no válido en «' + st + '»');
            o.id = f.id.slice(0, 200); o.ts = Number(f.ts) || 0;
            if (st === 'listas') {
              o.marcados = {};
              if (f.marcados && typeof f.marcados === 'object') for (const [k, v] of Object.entries(f.marcados)) o.marcados[String(k).slice(0, 50)] = v === true;
              o.notas = txt(f.notas) || '';
            } else { o.tipo = txt(f.tipo, 30) || ''; o.titulo = txt(f.titulo, 300) || ''; }
          }
          return o;
        });
      }
      return limpio;
    },
    /* Importa en UNA sola transacción: si algo falla, no cambia nada. */
    async importAll(obj, reemplazar) {
      const datos = this.validar(obj);
      const actuales = reemplazar ? {} : { diario: await this.all('diario'), medidas: await this.all('medidas') };
      const db = await open();
      const stores = Object.keys(datos);
      if (!stores.length) throw new Error('La copia no contiene datos');
      const resumen = {};
      await new Promise((resolve, reject) => {
        const t = db.transaction(stores, 'readwrite');
        t.oncomplete = resolve; t.onerror = () => reject(t.error); t.onabort = () => reject(t.error || new Error('Importación cancelada'));
        for (const st of stores) {
          const s = t.objectStore(st);
          if (reemplazar) s.clear();
          let n = 0;
          for (const f of datos[st]) {
            if (!reemplazar && actuales[st]) {
              // Al combinar, no se pisan registros: si ya existe uno igual se omite; si no, entra como nuevo.
              const igual = actuales[st].some((x) => x.ts === f.ts && x.fecha === f.fecha);
              if (igual) continue;
              delete f.id;
            }
            s.put(f); n++;
          }
          resumen[st] = n;
        }
      });
      return resumen;
    }
  };
  window.DB = DB;
})();
