/* =========================================================
   CONFIGURACIÓN Y CATÁLOGO DE NORMAS
   Edita aquí: versión del contenido y estado de cada norma.
   ========================================================= */
window.PRL = {
  version: '1.5.2',
  fechaContenido: '06/12/2026',
  modulos: [],
  checklists: [],
  glosario: [],

  /* Añade un módulo desde los archivos de data/ */
  modulo(m) { this.modulos.push(m); },

  /* Catálogo de normas citadas en las fichas.
     estado: 'verificada' (comprobada en el BOE consolidado; indica la fecha en 'comprobada')
             'derogada'   (el BOE consolidado la marca como «Disposición derogada»)
             'no verificada' (pendiente de comprobar su vigencia en el BOE consolidado)
     Comprobación del 05/12/2026 en www.boe.es (versión consolidada). Los reglamentos
     europeos se comprobaron el mismo día en EUR-Lex, las normas UNE en el catálogo de AENOR
     (edición en vigor) y GWO en globalwindsafety.org (versión vigente del estándar). */
  /* La fecha entre paréntesis es la de la última actualización consolidada que muestra el BOE.
     Cuando la compruebes en www.boe.es, cambia el estado y pon la fecha. */
  normas: {
    LPRL:      { cita: 'Ley 31/1995, de 8 de noviembre, de Prevención de Riesgos Laborales (última actualización consolidada 09/04/2026)', estado: 'verificada', comprobada: '05/12/2026' },
    RSP:       { cita: 'RD 39/1997, de 17 de enero, Reglamento de los Servicios de Prevención (última actualización consolidada 17/10/2025)', estado: 'verificada', comprobada: '05/12/2026' },
    CAE:       { cita: 'RD 171/2004, de 30 de enero, coordinación de actividades empresariales (desarrolla el art. 24 LPRL; sin modificaciones: texto inicial de 31/01/2004)', estado: 'verificada', comprobada: '05/12/2026' },
    LUGARES:   { cita: 'RD 486/1997, de 14 de abril, lugares de trabajo (última actualización consolidada 12/05/2023)', estado: 'verificada', comprobada: '05/12/2026' },
    SENAL:     { cita: 'RD 485/1997, de 14 de abril, señalización de seguridad y salud en el trabajo (última actualización consolidada 04/07/2015)', estado: 'verificada', comprobada: '05/12/2026' },
    CARGAS:    { cita: 'RD 487/1997, de 14 de abril, manipulación manual de cargas (sin modificaciones: texto inicial)', estado: 'verificada', comprobada: '05/12/2026' },
    PVD:       { cita: 'RD 488/1997, de 14 de abril, equipos con pantallas de visualización (sin modificaciones: texto inicial)', estado: 'verificada', comprobada: '05/12/2026' },
    EPI:       { cita: 'RD 773/1997, de 30 de mayo, utilización de equipos de protección individual (última actualización consolidada 08/12/2021)', estado: 'verificada', comprobada: '05/12/2026' },
    EPI_UE:    { cita: 'Reglamento (UE) 2016/425, equipos de protección individual (comercialización). En vigor según EUR-Lex; versión consolidada de 29/05/2026', estado: 'verificada', comprobada: '05/12/2026' },
    EQUIPOS:   { cita: 'RD 1215/1997, de 18 de julio, utilización de equipos de trabajo (modificado por RD 2177/2004 en trabajos temporales en altura; última actualización consolidada 13/11/2004)', estado: 'verificada', comprobada: '05/12/2026' },
    MAQUINAS:  { cita: 'RD 1644/2008, de 10 de octubre, comercialización y puesta en servicio de máquinas (última actualización consolidada 10/04/2026)', estado: 'verificada', comprobada: '05/12/2026' },
    ELEC:      { cita: 'RD 614/2001, de 8 de junio, protección frente al riesgo eléctrico (sin modificaciones: texto inicial)', estado: 'verificada', comprobada: '05/12/2026' },
    REBT:      { cita: 'RD 842/2002, de 2 de agosto, Reglamento electrotécnico para baja tensión (última actualización consolidada 03/09/2025)', estado: 'verificada', comprobada: '05/12/2026' },
    RAT:       { cita: 'RD 337/2014, de 9 de mayo, instalaciones eléctricas de alta tensión, RAT (última actualización consolidada 01/10/2025)', estado: 'verificada', comprobada: '05/12/2026' },
    RUIDO:     { cita: 'RD 286/2006, de 10 de marzo, exposición al ruido (sin modificaciones: texto inicial)', estado: 'verificada', comprobada: '05/12/2026' },
    QUIMICOS:  { cita: 'RD 374/2001, de 6 de abril, agentes químicos (última actualización consolidada 23/10/2026)', estado: 'verificada', comprobada: '05/12/2026' },
    CANCER:    { cita: 'RD 665/1997, de 12 de mayo, agentes cancerígenos, mutágenos y reprotóxicos (última actualización consolidada 23/10/2026)', estado: 'verificada', comprobada: '05/12/2026' },
    CLP:       { cita: 'Reglamento (CE) 1272/2008 (CLP), clasificación, etiquetado y envasado. En vigor según EUR-Lex; versión consolidada de 01/07/2026', estado: 'verificada', comprobada: '05/12/2026' },
    REACH:     { cita: 'Reglamento (CE) 1907/2006 (REACH), incluidas las fichas de datos de seguridad. En vigor según EUR-Lex; versión consolidada de 22/06/2026', estado: 'verificada', comprobada: '05/12/2026' },
    ATEX:      { cita: 'RD 681/2003, de 12 de junio, atmósferas explosivas en el lugar de trabajo (sin modificaciones: texto inicial)', estado: 'verificada', comprobada: '05/12/2026' },
    OBRAS:     { cita: 'RD 1627/1997, de 24 de octubre, obras de construcción (última actualización consolidada 23/03/2010)', estado: 'verificada', comprobada: '05/12/2026' },
    SUBCONT:   { cita: 'Ley 32/2006, de 18 de octubre, subcontratación en el sector de la construcción (última actualización consolidada 30/12/2021)', estado: 'verificada', comprobada: '05/12/2026' },
    RIPCI:     { cita: 'RD 513/2017, de 22 de mayo, Reglamento de instalaciones de protección contra incendios (última actualización consolidada 03/09/2025)', estado: 'verificada', comprobada: '05/12/2026' },
    RSCIEI:    { cita: 'RD 164/2025, de 4 de marzo, Reglamento de seguridad contra incendios en los establecimientos industriales (BOE 10/04/2025, en vigor desde el 10/05/2025; deroga y sustituye al RD 2267/2004; sin modificaciones)', estado: 'verificada', comprobada: '05/12/2026' },
    PROTCIVIL: { cita: 'Ley 17/2015, de 9 de julio, Sistema Nacional de Protección Civil (última actualización consolidada 29/10/2025)', estado: 'verificada', comprobada: '05/12/2026' },
    NBPC:      { cita: 'RD 524/2023, Norma Básica de Protección Civil (sin modificaciones: texto inicial)', estado: 'verificada', comprobada: '05/12/2026' },
    DBA2026:   { cita: 'Orden INT/1068/2026, de 7 de octubre (BOE núm. 252, de 10/10/2026), que publica la Directriz Básica de Planificación de Protección Civil de autoprotección. Es el marco estatal que sustituye al RD 393/2007. Comprobar la normativa autonómica', estado: 'verificada', comprobada: '05/12/2026' },
    NBA2007:   { cita: 'RD 393/2007, Norma Básica de Autoprotección. El BOE consolidado la marca como «Disposición derogada» (actualización de 10/10/2026). Solo como referencia histórica: ver Directriz Básica 2026', estado: 'derogada', comprobada: '05/12/2026' },
    MUTUAS:    { cita: 'RD 1299/2006, cuadro de enfermedades profesionales (última actualización consolidada 05/05/2018)', estado: 'verificada', comprobada: '05/12/2026' },
    ISO45001:  { cita: 'UNE-EN ISO 45001:2023 y su modificación A1:2024, sistemas de gestión de la seguridad y salud en el trabajo (norma voluntaria, certificable). En vigor según el catálogo de AENOR', estado: 'verificada', comprobada: '05/12/2026' },
    EN365:     { cita: 'Protección contra caídas (normas técnicas voluntarias). Ediciones en vigor según el catálogo de AENOR: UNE-EN 363:2018 (sistemas), UNE-EN 361:2002 (arneses), UNE-EN 362:2005 (conectores), UNE-EN 355:2002 (absorbedores), UNE-EN 353-1:2014+A1:2017 (línea rígida), UNE-EN 353-2:2024 (línea flexible) y UNE-EN 795:2012 (dispositivos de anclaje)', estado: 'verificada', comprobada: '05/12/2026' },
    EN50110:   { cita: 'UNE-EN 50110-1:2024, explotación de instalaciones eléctricas, parte 1 (norma técnica voluntaria; anula la edición de 2014). En vigor según el catálogo de AENOR', estado: 'verificada', comprobada: '05/12/2026' },
    GWO:       { cita: 'Global Wind Organisation: estándares de formación (estándar privado del sector, no es norma legal). Versiones vigentes en globalwindsafety.org desde el 10/03/2026: BST V20 y BTT V11', estado: 'verificada', comprobada: '05/12/2026' }
  }
};
