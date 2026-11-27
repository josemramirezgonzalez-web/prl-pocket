/* =========================================================
   CONFIGURACIÓN Y CATÁLOGO DE NORMAS
   Edita aquí: versión del contenido y estado de cada norma.
   ========================================================= */
window.PRL = {
  version: '1.0.0',
  fechaContenido: '27/11/2026',
  modulos: [],
  checklists: [],
  glosario: [],

  /* Añade un módulo desde los archivos de data/ */
  modulo(m) { this.modulos.push(m); },

  /* Catálogo de normas citadas en las fichas.
     estado: 'verificada' (comprobada en el BOE consolidado; indica la fecha en 'comprobada')
             'no verificada' (pendiente de comprobar su vigencia en el BOE consolidado)
     Cuando la compruebes en www.boe.es, cambia el estado y pon la fecha. */
  normas: {
    LPRL:      { cita: 'Ley 31/1995, de 8 de noviembre, de Prevención de Riesgos Laborales', estado: 'no verificada', comprobada: '' },
    RSP:       { cita: 'RD 39/1997, de 17 de enero, Reglamento de los Servicios de Prevención', estado: 'no verificada', comprobada: '' },
    CAE:       { cita: 'RD 171/2004, de 30 de enero, coordinación de actividades empresariales (desarrolla el art. 24 LPRL)', estado: 'no verificada', comprobada: '' },
    LUGARES:   { cita: 'RD 486/1997, de 14 de abril, lugares de trabajo', estado: 'no verificada', comprobada: '' },
    SENAL:     { cita: 'RD 485/1997, de 14 de abril, señalización de seguridad y salud en el trabajo', estado: 'no verificada', comprobada: '' },
    CARGAS:    { cita: 'RD 487/1997, de 14 de abril, manipulación manual de cargas', estado: 'no verificada', comprobada: '' },
    PVD:       { cita: 'RD 488/1997, de 14 de abril, equipos con pantallas de visualización', estado: 'no verificada', comprobada: '' },
    EPI:       { cita: 'RD 773/1997, de 30 de mayo, utilización de equipos de protección individual', estado: 'no verificada', comprobada: '' },
    EPI_UE:    { cita: 'Reglamento (UE) 2016/425, equipos de protección individual (comercialización)', estado: 'no verificada', comprobada: '' },
    EQUIPOS:   { cita: 'RD 1215/1997, de 18 de julio, utilización de equipos de trabajo (modificado por RD 2177/2004 en trabajos temporales en altura)', estado: 'no verificada', comprobada: '' },
    MAQUINAS:  { cita: 'RD 1644/2008, de 10 de octubre, comercialización y puesta en servicio de máquinas', estado: 'no verificada', comprobada: '' },
    ELEC:      { cita: 'RD 614/2001, de 8 de junio, protección frente al riesgo eléctrico', estado: 'no verificada', comprobada: '' },
    REBT:      { cita: 'RD 842/2002, de 2 de agosto, Reglamento electrotécnico para baja tensión', estado: 'no verificada', comprobada: '' },
    RAT:       { cita: 'RD 337/2014, de 9 de mayo, instalaciones eléctricas de alta tensión (RAT)', estado: 'no verificada', comprobada: '' },
    RUIDO:     { cita: 'RD 286/2006, de 10 de marzo, exposición al ruido', estado: 'no verificada', comprobada: '' },
    QUIMICOS:  { cita: 'RD 374/2001, de 6 de abril, agentes químicos', estado: 'no verificada', comprobada: '' },
    CANCER:    { cita: 'RD 665/1997, de 12 de mayo, agentes cancerígenos, mutágenos y reprotóxicos', estado: 'no verificada', comprobada: '' },
    CLP:       { cita: 'Reglamento (CE) 1272/2008 (CLP), clasificación, etiquetado y envasado', estado: 'no verificada', comprobada: '' },
    REACH:     { cita: 'Reglamento (CE) 1907/2006 (REACH), incluidas las fichas de datos de seguridad', estado: 'no verificada', comprobada: '' },
    ATEX:      { cita: 'RD 681/2003, de 12 de junio, atmósferas explosivas en el lugar de trabajo', estado: 'no verificada', comprobada: '' },
    OBRAS:     { cita: 'RD 1627/1997, de 24 de octubre, obras de construcción', estado: 'no verificada', comprobada: '' },
    SUBCONT:   { cita: 'Ley 32/2006, de 18 de octubre, subcontratación en el sector de la construcción', estado: 'no verificada', comprobada: '' },
    RIPCI:     { cita: 'RD 513/2017, de 22 de mayo, Reglamento de instalaciones de protección contra incendios', estado: 'no verificada', comprobada: '' },
    RSCIEI:    { cita: 'RD 164/2025, seguridad contra incendios en establecimientos industriales (sustituye al RD 2267/2004; comprobar texto y entrada en vigor)', estado: 'no verificada', comprobada: '' },
    PROTCIVIL: { cita: 'Ley 17/2015, de 9 de julio, Sistema Nacional de Protección Civil', estado: 'no verificada', comprobada: '' },
    NBPC:      { cita: 'RD 524/2023, Norma Básica de Protección Civil', estado: 'no verificada', comprobada: '' },
    DBA2026:   { cita: 'Orden INT/1068/2026, de 7 de octubre (BOE 10/10/2026), Directriz Básica de Planificación de Protección Civil de autoprotección. Sustituye al RD 393/2007 como marco estatal: comprobar en el BOE la disposición que fija el relevo y la normativa autonómica', estado: 'no verificada', comprobada: '' },
    NBA2007:   { cita: 'RD 393/2007, Norma Básica de Autoprotección (referencia histórica; ver Directriz Básica 2026)', estado: 'no verificada', comprobada: '' },
    MUTUAS:    { cita: 'RD 1299/2006, cuadro de enfermedades profesionales', estado: 'no verificada', comprobada: '' },
    ISO45001:  { cita: 'UNE-EN ISO 45001, sistemas de gestión de la seguridad y salud en el trabajo (norma voluntaria, certificable)', estado: 'no verificada', comprobada: '' },
    EN365:     { cita: 'UNE-EN 363 / 361 / 362 / 355 / 353 / 795 (sistemas y equipos de protección contra caídas; normas técnicas voluntarias)', estado: 'no verificada', comprobada: '' },
    EN50110:   { cita: 'UNE-EN 50110-1, explotación de instalaciones eléctricas (norma técnica voluntaria)', estado: 'no verificada', comprobada: '' },
    GWO:       { cita: 'Global Wind Organisation: estándares de formación publicados en globalwindsafety.org (estándar privado del sector, no es norma legal)', estado: 'no verificada', comprobada: '' }
  }
};
