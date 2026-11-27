/* MÓDULO: CAE Y GESTIÓN DOCUMENTAL */
PRL.modulo({
  id: 'cae',
  titulo: 'CAE y gestión documental',
  icono: '⇄',
  descripcion: 'Coordinación de actividades empresariales: conceptos, documentación habitual, procedimientos, registros, control y revisión documental.',
  listas: ['documentacion', 'visita'],
  fichas: [
    {
      id: 'cae-conceptos',
      titulo: 'CAE: conceptos esenciales',
      resumen: 'Supuestos de concurrencia, figuras y obligaciones del art. 24 LPRL y el RD 171/2004.',
      tipos: ['ley'],
      texto: `
> LEY: Art. 24 LPRL y RD 171/2004: obligaciones de coordinación cuando en un mismo centro de trabajo desarrollan actividades trabajadores de dos o más empresas.

## Figuras
- **Empresario titular del centro:** tiene la capacidad de poner a disposición y gestionar el centro (por ejemplo, el titular del parque).
- **Empresario principal:** contrata o subcontrata obras o servicios de su propia actividad y que se desarrollan en su centro.
- **Empresas concurrentes:** contratas, subcontratas y autónomos.

## Supuestos y obligaciones
| Supuesto | Obligaciones principales |
|---|---|
| Concurrencia de empresas en un centro | Cooperar, informarse recíprocamente de los riesgos específicos que puedan afectar a los demás, establecer medios de coordinación |
| Además hay un empresario titular | Informar e instruir a las concurrentes sobre los riesgos del centro, las medidas y las medidas de emergencia |
| Además hay un empresario principal de la propia actividad | Vigilar el cumplimiento de la normativa de PRL por contratas y subcontratas |

## Medios de coordinación (RD 171/2004, art. 11)
Intercambio de información, reuniones conjuntas, impartición de instrucciones, presencia de recursos preventivos, designación de una o más personas encargadas de la coordinación, entre otros.

> LEY: La persona encargada de la coordinación es el medio preferente en ciertos casos (art. 13 RD 171/2004), por ejemplo cuando concurren actividades peligrosas del anexo I o hay especial dificultad para controlar interacciones.

> LEY: En obras de construcción se aplican además el RD 1627/1997 y la Ley 32/2006 (disposición adicional primera del RD 171/2004).
`,
      normas: ['LPRL', 'CAE', 'OBRAS', 'SUBCONT']
    },
    {
      id: 'cae-documentacion',
      titulo: 'Documentación habitual',
      resumen: 'Lo que se suele pedir a empresas y trabajadores en una plataforma CAE.',
      tipos: ['ley', 'tecnica', 'empresa'],
      texto: `
## Documentación de empresa (habitual)
- Modalidad preventiva (servicio de prevención ajeno o propio, concierto vigente).
- Evaluación de riesgos y planificación de las tareas contratadas.
- Procedimientos de trabajo de las tareas de riesgo.
- Seguro de responsabilidad civil y justificante de pago.
- Certificado de estar al corriente con la Seguridad Social y Hacienda (cuando lo pida el cliente).
- Inscripción en el REA en obras de construcción.
- Relación de trabajadores y de subcontratas.

## Documentación de trabajador (habitual)
- Alta en la Seguridad Social (TC2/RNT o documento equivalente).
- Formación en PRL del puesto (art. 19 LPRL) y formación específica (GWO, eléctrica, PEMP, carretilla…).
- Aptitud médica o certificado de vigilancia de la salud (sin datos clínicos).
- Entrega de EPI e información de riesgos.
- Autorizaciones (eléctrica del RD 614/2001, manejo de equipos).

## Documentación de equipos (habitual)
- Marcado CE o adecuación al RD 1215/1997.
- Revisiones e inspecciones reglamentarias al día.
- Seguro e ITV en vehículos.

> AVISO: La lista concreta la fija cada cliente según su procedimiento CAE. No todos estos documentos son exigibles por ley en todos los casos.

> LEY: Protección de datos: pedir solo lo necesario. La aptitud médica se comunica como apto/no apto, nunca con datos de salud (art. 22 LPRL).
`,
      normas: ['LPRL', 'CAE', 'ELEC', 'EQUIPOS'],
      listas: ['documentacion']
    },
    {
      id: 'cae-procedimiento',
      titulo: 'Procedimiento de coordinación',
      resumen: 'Pasos típicos desde la contratación hasta el cierre del trabajo.',
      tipos: ['tecnica', 'empresa'],
      texto: `
1. **Antes de contratar:** definir el alcance, los riesgos del trabajo y la documentación requerida.
2. **Alta en la plataforma CAE:** la contrata sube la documentación de empresa, trabajadores y equipos.
3. **Validación:** el gestor revisa vigencia, coherencia y suficiencia.
4. **Intercambio de información:** el titular entrega riesgos del centro, normas de acceso y medidas de emergencia; la contrata entrega los riesgos de su actividad.
5. **Reunión de coordinación** cuando proceda; acta con acuerdos.
6. **Acceso:** solo trabajadores y equipos validados; control en puerta o parte de acceso.
7. **Durante el trabajo:** permisos de trabajo, vigilancia, recursos preventivos, comunicación de incidentes.
8. **Cambios:** nuevas tareas, nuevas subcontratas o nuevos trabajadores reinician la validación.
9. **Cierre:** fin de trabajos, devolución de la instalación, registro de incidencias.

> EMPRESA: Plataforma usada (Dokify, CTAIMA, Validate u otra), quién valida y qué bloquea el acceso: procedimiento del cliente.
`,
      normas: ['CAE']
    },
    {
      id: 'cae-registros',
      titulo: 'Registros',
      resumen: 'Qué registros deja la CAE y cuánto conservarlos.',
      tipos: ['tecnica', 'empresa'],
      texto: `
## Registros habituales
- Entrega de información del titular a las concurrentes (con acuse de recibo).
- Actas de reuniones de coordinación.
- Designación de la persona encargada de la coordinación.
- Permisos de trabajo emitidos y cerrados.
- Accesos (control de entrada y salida).
- Comunicación de accidentes e incidentes entre empresas.
- Comprobaciones e inspecciones a contratas.

> LEY: Art. 23 LPRL: documentación que el empresario conserva a disposición de la autoridad laboral (evaluación, planificación, medidas y material de protección, controles del estado de salud, relación de accidentes y enfermedades profesionales).

> TÉCNICA: Un registro sirve si tiene fecha, responsable y se puede encontrar. Mejor pocos registros bien hechos que muchos incompletos.
`,
      normas: ['LPRL', 'CAE']
    },
    {
      id: 'cae-control',
      titulo: 'Control documental',
      resumen: 'Versiones, caducidades y trazabilidad de la documentación preventiva.',
      tipos: ['tecnica'],
      texto: `
## Principios
- **Identificación:** código, título, versión, fecha, autor y aprobador.
- **Control de versiones:** la versión vigente es la única en uso; las anteriores se marcan como obsoletas y se archivan.
- **Distribución controlada:** quién tiene copia y cómo se le avisa de cambios.
- **Caducidades:** calendario de vencimientos (formación, aptitud, revisiones, seguros).
- **Conservación:** plazos y soporte.

## Ejemplo de nombre de archivo
CODIGO_Titulo-corto_vNN_AAAA-MM-DD (por ejemplo: PT-05_Trabajos-altura_v03_2026-11-27).

> TÉCNICA: ISO 45001 habla de «información documentada» que se mantiene y se conserva: cláusula 7.5.

> TÉCNICA: Regla práctica: nunca sobrescribir un documento firmado; cada cambio genera una versión nueva con su motivo.
`,
      normas: ['ISO45001']
    },
    {
      id: 'cae-revision',
      titulo: 'Revisión de documentación',
      resumen: 'Método para revisar un expediente CAE y redactar la subsanación.',
      tipos: ['tecnica', 'empresa'],
      texto: `
## Método rápido
1. **¿Está?** Comprobar que existe cada documento exigido.
2. **¿Es el correcto?** Tipo de documento, empresa y trabajador correctos.
3. **¿Está vigente?** Fechas de emisión y caducidad, también durante todo el trabajo previsto.
4. **¿Es coherente?** Nombres, DNI, puesto, tareas declaradas frente a formación y aptitud.
5. **¿Es suficiente?** La evaluación cubre las tareas reales contratadas; la formación cubre los riesgos.
6. **¿Está firmado** por quien debe?

## Resultado
| Estado | Significado |
|---|---|
| Validado | Correcto y vigente |
| Pendiente | Falta o caduca antes de terminar el trabajo |
| Rechazado | Incorrecto, ilegible o no corresponde |

## Mensaje de subsanación (modelo)
«Para validar el acceso falta: (1) …; (2) …. El documento … caduca el …, antes del fin previsto de los trabajos. Por favor, súbanlo a la plataforma. Gracias.»

> EMPRESA: Criterios de validación y plantillas de mensajes: los del cliente y de la empresa. En prácticas, propón; valida tu tutor.
`,
      normas: ['CAE'],
      listas: ['documentacion']
    }
  ]
});
