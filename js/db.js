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
      const out = { app: 'INERCO PRL Pocket', formato: 1, exportado: new Date().toISOString(), datos: {} };
      for (const st of this.STORES) out.datos[st] = await this.all(st);
      return out;
    },
    async importAll(obj, reemplazar) {
      if (!obj || obj.app !== 'INERCO PRL Pocket' || !obj.datos) throw new Error('El archivo no es una copia de PRL Pocket');
      for (const st of this.STORES) {
        const filas = obj.datos[st];
        if (!Array.isArray(filas)) continue;
        if (reemplazar) await this.clear(st);
        for (const f of filas) await this.put(st, f);
      }
    }
  };
  window.DB = DB;
})();
