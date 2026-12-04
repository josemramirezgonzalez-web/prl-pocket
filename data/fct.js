/* MI FCT: resultados de aprendizaje (RA), criterios y actividades del programa formativo (Anexo I).
   Texto de RA y criterios tomado del Anexo I, con las erratas de espaciado corregidas.
   El Anexo I no tiene RA 4 (salta del 3 al 5).
   Cada actividad: cod (código del Anexo I), texto, como (guía en formato de fichas), fichas (enlaces), listas (checklists).
   En el diario, escribe el código en el campo «Resultado de aprendizaje» (por ejemplo: RA 5, 5a) y la app lo contará. */
PRL.fct = {
  titulo: 'Mi FCT: resultados de aprendizaje',
  horas: 260,
  nota: 'Programa formativo del Anexo I (curso 2026/2027). Las actividades reales las decide la empresa: esta guía te ayuda a reconocer en qué RA encaja lo que haces y qué evidencia guardar, sin datos de clientes ni de personas.',
  /* Organización práctica de la FCT. La web es pública: aquí van cargos, no nombres de personas. */
  practico: `
### Primer día: miércoles 9/12/2026
- Llegada a las **9:30** (no a las 9:00).
- Preguntar en recepción por la persona de **Informática**, que entrega el equipo informático y presenta a la tutora.
- No hace falta llevar nada.

### Tutores
- **Tutora en el día a día:** técnica de PRL de la empresa, con la que se trabaja codo a codo.
- **Tutor de empresa en el acuerdo (Anexo II):** firma las fichas semanales.
- **Tutora del centro educativo:** hace el seguimiento en Moodle.

### Ficha semanal
1. Rellenarla en Word con la plantilla del centro.
2. Que la **revise la tutora** de la empresa.
3. Firma del alumno y **firma y sello de la empresa** (tutor del acuerdo).
4. Pasarla a **PDF**.
5. Subirla a **Moodle > módulo FCT > «Seguimiento de la FCT»** cada semana.

> AVISO: No hay visitas a instalaciones previstas. Si surge alguna, las condiciones de acceso, EPI y fotos las marca la empresa.

> EMPRESA: Horario de referencia del Anexo II: 9:00 a 14:00, modificable según las necesidades de la empresa. Anota en el diario las horas reales de cada jornada.
`,
  ras: [
    {
      id: 'RA1',
      corto: 'RA 1',
      tema: 'Programa preventivo: evaluación de riesgos y medidas',
      titulo: 'Participar en la implantación y desarrollo de la política de prevención de riesgos en la empresa.',
      criterios: [
        ['a', 'Realizar el proyecto del programa preventivo: explicación de los peligros involucrados en la realización del trabajo, medidas preventivas y medidas de protección, en función de los riesgos de la actividad.'],
        ['b', 'Analizar la información y medios disponibles para el desarrollo del programa preventivo, con objeto de aportar mejoras al mismo u optimizar el nuevo programa que se debe implantar.'],
        ['c', 'Realizar los controles adecuados que aseguren la correcta realización del programa preventivo implantado en la empresa.'],
        ['d', 'Realizar la evaluación del programa preventivo, determinando las modificaciones que deben introducirse en función de la eficacia de las medidas implantadas.']
      ],
      actividades: [
        { cod: '1a', texto: 'Participa en la elaboración del programa preventivo.',
          como: `
### Qué puedes hacer
- Colaborar en una evaluación de riesgos: tareas, peligros, personas expuestas, estimación y valoración.
- Proponer medidas preventivas y de protección siguiendo la jerarquía de control.
- Pasar a limpio una matriz de riesgos o una planificación.

### Evaluación de riesgos en 6 pasos
1. Puesto y tareas (también las poco frecuentes: mantenimiento, limpieza, averías).
2. Peligros por familias (seguridad, higiene, ergonomía, psicosociología).
3. Quién está expuesto (incluidos sensibles, art. 25 LPRL).
4. Probabilidad × consecuencias → nivel de riesgo.
5. Medidas existentes y medidas nuevas.
6. Planificación: qué, quién, cuándo, cómo se comprueba.

### Evidencia para el diario
«Colaboro en la identificación de peligros de una tarea de mantenimiento (método general del INSST). Propongo 3 medidas.» Sin nombres de cliente ni ubicación.`,
          fichas: ['ind-evaluacion', 'ind-peligros', 'ind-medidas', 'eol-riesgos'], listas: ['observacion'] },
        { cod: '1b', texto: 'Recopila información para la mejora del programa preventivo.',
          como: `
### Qué puedes hacer
- Reunir datos en una visita: equipos, productos, condiciones del lugar, número de trabajadores.
- Revisar evaluaciones anteriores, accidentes e incidentes, informes de inspección.
- Buscar NTP, guías del INSST o normas que mejoren una medida.

### Evidencia
Lista de la información recogida y la mejora que propones a partir de ella.`,
          fichas: ['ind-peligros', 'eol-estructura', 'eol-aerogenerador'], listas: ['visita'] },
        { cod: '1c', texto: 'Supervisa la correcta aplicación del programa preventivo.',
          como: `
### Qué puedes hacer
- Comprobar en campo que las medidas planificadas están aplicadas.
- Acompañar una inspección o una observación preventiva.
- Revisar registros: entrega de EPI, formación, mantenimiento de equipos.

### Evidencia
Checklist completada (exportada a .md) y las deficiencias pasadas al registro de medidas.`,
          fichas: ['ind-medidas', 'ind-epi', 'emg-medios'], listas: ['inspeccion', 'observacion'] },
        { cod: '1d', texto: 'Valora la eficacia del programa preventivo.',
          como: `
### Qué puedes hacer
- Revisar si una medida ha resuelto el problema (comprobación de eficacia).
- Calcular indicadores sencillos: medidas cerradas en plazo, índices de siniestralidad con datos facilitados por la empresa.
- Proponer cambios cuando una medida no funciona.

### Indicadores útiles
| Indicador | Fórmula |
|---|---|
| Cumplimiento de la planificación | medidas cerradas en plazo / medidas previstas × 100 |
| Índice de frecuencia | accidentes con baja × 1 000 000 / horas trabajadas |
| Índice de incidencia | accidentes con baja × 100 000 / trabajadores |

### Evidencia
Breve valoración con el dato y la propuesta de cambio.`,
          fichas: ['ind-medidas', 'sim-evaluacion'], listas: ['medidas'] }
      ]
    },
    {
      id: 'RA2',
      corto: 'RA 2',
      tema: 'Normativa de PRL',
      titulo: 'Realizar actividades destinadas a impulsar y promocionar el cumplimiento de la normativa general y específica de prevención de riesgos laborales.',
      criterios: [
        ['a', 'Seleccionar la normativa de aplicación a la empresa en función de su actividad.'],
        ['b', 'Cumplir y hacer cumplir en todo momento las normas de seguridad personales y colectivas en el desarrollo de las distintas actividades.'],
        ['c', 'Seleccionar los elementos necesarios para la información y difusión de las nuevas normas.'],
        ['d', 'Realizar las modificaciones de las normativas internas para adecuarlas a la nueva normativa.']
      ],
      actividades: [
        { cod: '2a', texto: 'Selecciona y actualiza la normativa adecuada.',
          como: `
### Qué puedes hacer
- Identificar qué normas aplican a una actividad (por ejemplo, trabajos en altura, riesgo eléctrico, CAE).
- Comprobar la vigencia en el BOE consolidado y anotar la fecha de consulta.
- Detectar cambios normativos recientes (por ejemplo, autoprotección 2026 o RD 164/2025).

### Cómo comprobar una norma
1. Buscar en www.boe.es y abrir el «texto consolidado».
2. Mirar la fecha de última actualización y las modificaciones.
3. Citar artículo y fecha de consulta.

### Evidencia
Tabla norma / artículo / para qué aplica / fecha de comprobación. En la app, marca la norma como verificada en Más > Catálogo de normas (se edita en data/config.js).`,
          fichas: ['emg-marco', 'eol-electrico', 'cae-conceptos'], listas: [] },
        { cod: '2b', texto: 'Contribuye a fomentar el cumplimiento de las normas de seguridad.',
          como: `
### Qué puedes hacer
- Cumplir tú mismo las normas de acceso, EPI y procedimientos (dar ejemplo).
- Revisar documentación CAE y detectar lo que falta o caduca.
- Comentar desviaciones de forma constructiva en una observación preventiva.

### Evidencia
Revisión de expediente CAE con lo detectado (sin nombres de empresas) o registro de observación.`,
          fichas: ['cae-revision', 'cae-documentacion', 'ind-permisos'], listas: ['documentacion', 'observacion'] },
        { cod: '2c', texto: 'Emplea las herramientas adecuadas para informar y difundir las normas preventivas.',
          como: `
### Qué puedes hacer
- Preparar un cartel, una ficha informativa o una comunicación breve sobre una norma.
- Resumir una norma nueva en una página para los técnicos.
- Adaptar la información al destinatario (trabajador, mando, contrata).

### Evidencia
Borrador genérico del material, con la norma citada y su fecha de consulta.`,
          fichas: ['ind-senal', 'cae-control'], listas: [] }
      ]
    },
    {
      id: 'RA3',
      corto: 'RA 3',
      tema: 'Información, formación y participación',
      titulo: 'Realizar actividades de información, formación y motivación destinadas a los trabajadores de la empresa.',
      criterios: [
        ['a', 'Realizar campañas informativas sobre los riesgos presentes en la actividad, las medidas de protección colectiva y los equipos de protección individual.'],
        ['b', 'Definir las necesidades de formación del personal sobre los riesgos presentes en la actividad, para conseguir la mejora de las condiciones de trabajo en la empresa.'],
        ['c', 'Participar en el desarrollo de acciones formativas.'],
        ['d', 'Establecer un sistema para recoger las opiniones de los trabajadores con respecto a sus condiciones de trabajo.'],
        ['e', 'Recoger las sugerencias sobre mejora de las condiciones de trabajo propuestas por los trabajadores, para su inclusión en el programa preventivo.']
      ],
      actividades: [
        { cod: '3a', texto: 'Participa en las campañas informativas sobre prevención.',
          como: `
### Qué puedes hacer
- Apoyar una charla de seguridad de 5 a 10 minutos (por ejemplo, rescate en altura o consignación).
- Preparar material: díptico, cartel, presentación breve.

> LEY: Art. 18 LPRL: información a los trabajadores sobre riesgos, medidas y emergencias.

### Evidencia
Tema, destinatarios (genérico), duración y material preparado.`,
          fichas: ['eol-altura', 'eol-loto', 'ind-epi'], listas: [] },
        { cod: '3b', texto: 'Identifica las necesidades formativas y participa en la formación.',
          como: `
### Qué puedes hacer
- Cruzar riesgos del puesto con la formación recibida y detectar huecos.
- Revisar caducidades de formaciones (GWO, eléctrica, PEMP) en la CAE.
- Colaborar en un curso: preparar test, registro de asistencia, material práctico.

> LEY: Art. 19 LPRL: formación teórica y práctica, suficiente y adecuada, centrada en el puesto, en horario laboral o descontando horas.

### Evidencia
Matriz puesto / riesgos / formación necesaria / formación acreditada.`,
          fichas: ['gwo-intro', 'gwo-limites', 'cae-documentacion'], listas: ['documentacion'] },
        { cod: '3c', texto: 'Actualiza las vías de retroalimentación sobre las condiciones laborales y analiza las propuestas.',
          como: `
### Qué puedes hacer
- Proponer un buzón o formulario sencillo de sugerencias y comunicados de riesgo.
- Clasificar las sugerencias recibidas por tipo de riesgo y prioridad.
- Pasar las viables al registro de medidas.

> LEY: Arts. 33 a 36 LPRL: consulta y participación de los trabajadores; delegados de prevención.

### Evidencia
Resumen anónimo de sugerencias y su tratamiento.`,
          fichas: ['ind-medidas'], listas: ['medidas'] }
      ]
    },
    {
      id: 'RA5',
      corto: 'RA 5',
      tema: 'Control de riesgos: inspecciones, químicos, EPI',
      titulo: 'Aplicar las medidas de identificación y control de los riesgos específicos y generales que afecten a los procesos productivos.',
      criterios: [
        ['a', 'Identificar las situaciones de riesgo más habituales, mediante la inspección de los locales, máquinas, equipos, sustancias y preparados utilizados y métodos de trabajo.'],
        ['b', 'Analizar las situaciones observadas, mediante la utilización de los registros de datos, el tratamiento estadístico de resultados y la justificación de los mismos, elaborando un informe de las actividades desarrolladas destinado al responsable de prevención de riesgos de la empresa.'],
        ['c', 'Informar del correcto etiquetado y manipulación de los agentes químicos contaminantes.'],
        ['d', 'Controlar los habitáculos destinados al almacenamiento de productos contaminantes.'],
        ['e', 'Proponer actuaciones preventivas y/o de protección correspondientes a los riesgos más habituales, que permitan eliminar o disminuir sus consecuencias.'],
        ['f', 'Informar de los medios de protección colectiva que hay instalados y su correcta utilización.'],
        ['g', 'Realizar la selección de los equipos de protección individual adecuados a cada riesgo, generando y/o actualizando el fichero de equipos, manejando cualquier tipo de soporte de información.'],
        ['h', 'Realizar el inventario del almacén de equipos de protección individual, teniendo en cuenta las distintas variables (usuario, caducidad, mantenimiento, reposición), aconsejando la realización de pedidos en el momento adecuado.'],
        ['i', 'Informar a los trabajadores de los equipos de protección individual adecuados a cada riesgo, la forma de utilizarlos y mantenerlos.']
      ],
      actividades: [
        { cod: '5a', texto: 'Participa en inspecciones de PRP y elabora informes sobre resultados.',
          como: `
### Informe de inspección: estructura
1. Objeto y alcance (instalación genérica, fecha).
2. Metodología (checklist, observación, entrevistas).
3. Deficiencias: descripción, riesgo, nivel, foto autorizada.
4. Medidas propuestas con prioridad.
5. Datos: n.º de deficiencias por tipo y nivel (tabla o gráfico).
6. Conclusiones.

### Evidencia
Checklist de inspección exportada e informe borrador sin datos identificativos.`,
          fichas: ['ind-peligros', 'emg-medios', 'eol-altura'], listas: ['inspeccion', 'visita'] },
        { cod: '5b', texto: 'Informa sobre el correcto etiquetado y manipulación de agentes químicos.',
          como: `
### Qué revisar
- Etiqueta CLP completa en envases originales y trasvasados.
- FDS disponible y actualizada (secciones 2, 7, 8 y 4).
- EPI y medidas de la sección 8 aplicados.

### Evidencia
Ficha resumen de un producto genérico (aceite, disolvente, resina) con pictogramas, frases H clave y EPI.`,
          fichas: ['ind-quimicos'], listas: ['inspeccion'] },
        { cod: '5c', texto: 'Supervisa los espacios de almacenamiento de productos contaminantes.',
          como: `
### Qué revisar
- Cubeto de retención y capacidad suficiente.
- Separación de incompatibles, ventilación, señalización.
- Kit antiderrame y extintor adecuado.
- Residuos peligrosos identificados y separados.

### Evidencia
Checklist de almacén y deficiencias pasadas al registro de medidas.`,
          fichas: ['ind-quimicos', 'emg-eolico'], listas: ['inspeccion', 'medidas'] },
        { cod: '5d', texto: 'Participa en la propuesta de acciones preventivas.',
          como: `
### Cómo escribir una medida
Riesgo → medida concreta → tipo (eliminación, colectiva, organizativa, EPI) → responsable (cargo) → plazo → cómo se comprobará.

### Evidencia
Entradas en el registro de medidas correctoras de la app, exportadas a CSV.`,
          fichas: ['ind-medidas', 'sim-informe'], listas: ['medidas'] },
        { cod: '5e', texto: 'Informa sobre la correcta adecuación de los equipos de protección colectiva.',
          como: `
### Ejemplos en un parque o una planta
Barandillas, trampillas, líneas de vida, redes, resguardos de máquinas, ventilación, señalización y balizamiento, sistemas de extinción.

### Qué revisar
Existe, está bien instalada, revisada (etiqueta o registro), se usa correctamente y no se ha anulado.

### Evidencia
Ficha de una protección colectiva con su estado y recomendación.`,
          fichas: ['eol-altura', 'ind-mecanicos', 'ind-altura'], listas: ['inspeccion'] },
        { cod: '5f', texto: 'Aplica criterios de selección para los EPI.',
          como: `
### Pasos
1. Riesgo que no se ha podido evitar con medidas colectivas.
2. Norma UNE-EN y nivel de prestación necesario.
3. Compatibilidad con otros EPI y con la tarea.
4. Ajuste al usuario y folleto del fabricante.

### Evidencia
Tabla tarea / riesgo / EPI / norma / categoría.`,
          fichas: ['ind-epi', 'eol-altura'], listas: [] },
        { cod: '5g', texto: 'Participa en la elaboración y actualización del inventario de EPI.',
          como: `
### Campos de un fichero de EPI
Tipo, modelo, norma, talla, usuario (código, no nombre en tus copias), fecha de entrega, caducidad o vida útil, revisiones, estado, reposición.

### Evidencia
Plantilla de inventario en CSV o Excel sin datos personales reales.`,
          fichas: ['ind-epi'], listas: [] },
        { cod: '5h', texto: 'Forma e informa a los trabajadores sobre el uso de los EPI.',
          como: `
### Contenido mínimo de la información
Para qué protege, cómo se pone y ajusta, inspección antes de uso, limpieza y almacenamiento, cuándo se sustituye, limitaciones.

> LEY: RD 773/1997, art. 8: información y formación sobre los EPI.

### Evidencia
Guion de una charla breve de un EPI (por ejemplo, el arnés anticaídas).`,
          fichas: ['ind-epi', 'eol-altura'], listas: [] }
      ]
    },
    {
      id: 'RA6',
      corto: 'RA 6',
      tema: 'Actitud profesional',
      titulo: 'Comportarse en todo momento de forma responsable en la empresa, colaborando con los servicios de prevención y entidades con competencias en prevención de riesgos.',
      criterios: [
        ['a', 'En todo momento mostrar una actitud de respeto a los procedimientos y normas de la empresa.'],
        ['b', 'Analizar las repercusiones de su actividad en el programa preventivo de la empresa.'],
        ['c', 'Coordinar su actividad con el personal de los servicios de prevención y los delegados de prevención, informando de cualquier cambio, necesidad relevante o contingencia no prevista.'],
        ['d', 'Incorporarse puntualmente al puesto de trabajo, disfrutando de los descansos permitidos y no abandonando el centro de trabajo antes de lo establecido sin motivos debidamente justificados.'],
        ['e', 'Cumplir con los requerimientos y normas de la empresa, demostrando un buen hacer profesional, cumpliendo las tareas en orden de prioridad y finalizando su trabajo en un tiempo razonable.'],
        ['f', 'Interpretar y ejecutar con diligencia las instrucciones que recibe y responsabilizarse del trabajo que desarrolla, comunicándose eficazmente con la persona adecuada en cada momento.']
      ],
      actividades: [
        { cod: '6a', texto: 'Actúa con respeto a las normas y procedimientos de la empresa.',
          como: `
- Confidencialidad: nada de clientes, parques, personas ni documentos internos fuera de la empresa.
- Fotos solo con autorización.
- Seguir procedimientos y permisos aunque parezcan lentos.

### Evidencia
Una línea en el diario cuando apliques una norma o procedimiento concreto.` , fichas: [], listas: [] },
        { cod: '6b', texto: 'Valora el impacto de su actuación en el programa preventivo de la empresa.',
          como: `
Reflexión semanal: qué has aportado, qué ha cambiado gracias a tu trabajo, qué harías distinto. Usa el campo «Reflexión personal» del diario.` , fichas: [], listas: [] },
        { cod: '6c', texto: 'Se coordina con los responsables de PRL.',
          como: `
- Reuniones con tu tutora o tutor de empresa: anota acuerdos y dudas.
- Informa de cualquier cambio o imprevisto.
- Lleva las dudas técnicas preparadas (campo «Dudas técnicas» del diario).` , fichas: [], listas: [] },
        { cod: '6d', texto: 'Asiste con puntualidad y cumple con las normas.',
          como: `
- Anota las horas reales de cada jornada en el diario: la app suma el total sobre 260.
- Avisa con antelación de cualquier ausencia y justifícala.` , fichas: [], listas: [] }
      ]
    }
  ]
};
