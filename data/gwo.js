/* MÓDULO: GWO
   Solo información pública general. No reproduce material de los estándares GWO.
   Fuente oficial para comprobar: globalwindsafety.org (estándares, WINDA, centros certificados). */
PRL.modulo({
  id: 'gwo',
  titulo: 'GWO',
  icono: 'G',
  descripcion: 'Formación GWO: qué es, módulos del Basic Safety Training, conceptos de rescate, WINDA y límites de lo que acredita. Basado solo en información pública: comprueba siempre el estándar vigente en la web oficial.',
  fichas: [
    {
      id: 'gwo-intro',
      titulo: 'Introducción a la formación GWO',
      resumen: 'Qué es la Global Wind Organisation, qué son sus estándares y qué relación tienen con la ley española.',
      tipos: ['tecnica', 'empresa'],
      texto: `
## Qué es
La Global Wind Organisation (GWO) es una organización sin ánimo de lucro creada por fabricantes y propietarios del sector eólico. Publica **estándares de formación** comunes para que la formación básica de seguridad sea reconocida entre empresas y países.

## Cómo funciona (información pública)
- GWO publica los estándares; **no imparte cursos**.
- Los cursos los imparten **centros de formación certificados** por organismos de certificación acreditados.
- Al superar un módulo, el centro registra la formación en **WINDA**, la base de datos de GWO. Cada persona tiene un identificador WINDA con el que las empresas comprueban su formación.
- Los registros tienen fecha de validez y se mantienen con cursos de reciclaje (refresher). Comprueba la vigencia exacta de cada módulo en el estándar oficial.

## Relación con la normativa española
> LEY: La formación GWO **no es una obligación legal** en España. La obligación legal es la del art. 19 LPRL: formación teórica y práctica suficiente y adecuada, centrada en el puesto, en el momento de la contratación y cuando cambien funciones o equipos, repetida periódicamente si es necesario.

> TÉCNICA: En la práctica, muchos titulares y fabricantes exigen GWO en sus contratos como requisito de acceso a los aerogeneradores. GWO es un estándar mínimo común: no sustituye a la formación específica del modelo, del puesto ni del procedimiento de la empresa.

> EMPRESA: Qué módulos exige cada cliente, quién organiza la formación y cómo se controla en la CAE: procedimiento de la empresa y del titular.

> AVISO: Fuente oficial para cualquier dato concreto (módulos, duración, validez, requisitos): globalwindsafety.org. No uses requisitos sacados de foros ni de folletos comerciales.
`,
      normas: ['LPRL', 'GWO']
    },
    {
      id: 'gwo-bst',
      titulo: 'BST y módulos asociados',
      resumen: 'Módulos del Basic Safety Training y otros estándares GWO más conocidos.',
      tipos: ['tecnica'],
      texto: `
## Basic Safety Training (BST)
Formación básica de seguridad para trabajar en aerogeneradores. Según la información pública de GWO, está formada por módulos que se pueden cursar por separado:

| Módulo | Ámbito general |
|---|---|
| First Aid (primeros auxilios) | Respuesta inicial ante lesiones y emergencias sanitarias en el entorno eólico |
| Manual Handling (manipulación manual) | Prevención de lesiones musculoesqueléticas en las tareas del sector |
| Fire Awareness (concienciación sobre incendios) | Prevención, actuación inicial y evacuación ante incendios |
| Working at Heights (trabajos en altura) | Uso de equipos de protección contra caídas, acceso y rescate básico |
| Sea Survival (supervivencia en el mar) | Solo para eólica marina: traslados, transferencias y supervivencia en el agua |

> TÉCNICA: En eólica terrestre lo habitual es pedir los cuatro primeros módulos. Sea Survival aplica cuando se trabaja en parques marinos.

## Otros estándares GWO conocidos (lista no exhaustiva)
- Advanced Rescue Training (ART): rescate avanzado en buje, góndola, torre y espacios reducidos.
- Basic Technical Training (BTT): conocimientos técnicos básicos (mecánica, electricidad, hidráulica).
- Enhanced First Aid: primeros auxilios ampliados.
- Otros estándares sobre reparación de palas, control de energías peligrosas o eslingado y señalización.

> AVISO: El catálogo cambia. Antes de citar un módulo, su contenido, duración o validez, compruébalo en globalwindsafety.org.
`,
      normas: ['GWO']
    },
    {
      id: 'gwo-altura',
      titulo: 'Seguridad en trabajos en altura (WAH)',
      resumen: 'Qué cubre en términos generales el módulo de altura y cómo encaja con la normativa española.',
      tipos: ['ley', 'tecnica', 'empresa'],
      texto: `
## Ámbito general (información pública)
- Riesgos de trabajar en altura en aerogeneradores.
- Uso, inspección y cuidado del equipo de protección individual contra caídas.
- Ascenso y descenso por escalera con sistema anticaídas.
- Evacuación y rescate básico desde altura.

## Encaje con la normativa española
> LEY: RD 1215/1997 (anexo II, apartado 4) y RD 773/1997 siguen aplicando: el curso GWO no exime al empresario de evaluar, planificar, entregar EPI adecuados e informar del procedimiento concreto.

> TÉCNICA: Repasa en la app [[ficha:eol-altura|Trabajos en altura en aerogeneradores]] y [[ficha:eol-evacuacion|Evacuación y rescate]].

> EMPRESA: Equipos y técnicas aprobados por la empresa: pueden diferir de los usados en el centro de formación.
`,
      normas: ['EQUIPOS', 'EPI', 'GWO']
    },
    {
      id: 'gwo-primeros-auxilios',
      titulo: 'Primeros auxilios',
      resumen: 'Ámbito general del módulo y obligaciones legales de primeros auxilios.',
      tipos: ['ley', 'tecnica'],
      texto: `
## Ámbito general (información pública)
- Actuación inicial ante una emergencia sanitaria en un entorno remoto y en altura.
- Valoración de la víctima y soporte vital básico.
- Atención inicial a lesiones habituales en el sector.

> LEY: Art. 20 LPRL (medidas de primeros auxilios) y RD 486/1997, anexo VI (material y locales de primeros auxilios: botiquines adecuados al riesgo, revisados y repuestos).

> TÉCNICA: Las recomendaciones de reanimación se actualizan periódicamente (Consejo Europeo de Resucitación y sociedades científicas). Sigue siempre la versión vigente que enseñe tu formación.

> AVISO: Esta ficha no enseña primeros auxilios. Solo un curso práctico capacita para actuar.
`,
      normas: ['LPRL', 'LUGARES', 'GWO']
    },
    {
      id: 'gwo-fuego',
      titulo: 'Fire Awareness',
      resumen: 'Concienciación sobre incendios en aerogeneradores.',
      tipos: ['tecnica'],
      texto: `
## Ámbito general (información pública)
- Causas habituales de incendio en aerogeneradores (fallo eléctrico, sobrecalentamiento, trabajos en caliente, rayo).
- Prevención y detección.
- Uso de medios de extinción en fase inicial.
- Prioridad de la evacuación en un entorno con salida limitada.

> TÉCNICA: Repasa [[ficha:emg-intervencion|Intervención en conatos]] y [[ficha:emg-eolico|Emergencias eólicas]].
`,
      normas: ['RIPCI', 'GWO']
    },
    {
      id: 'gwo-cargas',
      titulo: 'Manual Handling',
      resumen: 'Manipulación manual en el sector eólico y su relación con el RD 487/1997.',
      tipos: ['ley', 'tecnica'],
      texto: `
## Ámbito general (información pública)
- Lesiones musculoesqueléticas en tareas del sector (ascenso con material, trabajo en espacios reducidos, posturas forzadas).
- Planificación de la tarea y uso de ayudas mecánicas.
- Técnica de manipulación.

> LEY: RD 487/1997: el empresario evita la manipulación manual o, si no puede, evalúa el riesgo y reduce la carga, informa y forma.

> TÉCNICA: Guía técnica del INSST para la manipulación manual de cargas. Ver [[ficha:ind-cargas|Manipulación de cargas]].
`,
      normas: ['CARGAS', 'GWO']
    },
    {
      id: 'gwo-mar',
      titulo: 'Sea Survival (cuando procede)',
      resumen: 'Solo para eólica marina.',
      tipos: ['tecnica'],
      texto: `
## Cuándo procede
Solo cuando el trabajo implica eólica marina: traslado en embarcación, transferencia a la estructura y posible caída al agua.

## Ámbito general (información pública)
- Uso de chalecos y trajes de supervivencia.
- Transferencias entre embarcación y estructura.
- Supervivencia en el agua y rescate.

> TÉCNICA: En parques terrestres no es habitual. Si alguna vez trabajas en marina, revisa además la normativa marítima aplicable y los requisitos del titular.
`,
      normas: ['GWO']
    },
    {
      id: 'gwo-rescate',
      titulo: 'Conceptos de rescate',
      resumen: 'Ideas clave sobre rescate en aerogeneradores: autorrescate, rescate asistido y rescate avanzado.',
      tipos: ['tecnica', 'empresa'],
      texto: `
## Niveles
- **Autoevacuación:** la persona baja por sus medios usando el dispositivo de descenso.
- **Rescate asistido:** un compañero baja o sube al accidentado con un sistema de rescate.
- **Rescate avanzado:** extracción desde buje, palas o espacios reducidos con camilla y técnicas específicas (relacionado con el estándar ART).

## Principios
- Plan de rescate escrito antes de empezar.
- Equipo de rescate presente y probado en el lugar de trabajo.
- Mínimo dos personas formadas por equipo de trabajo (comprobar el criterio de la empresa).
- Rescatador protegido: no convertir un rescate en un segundo accidente.
- Comunicación con el 112 desde el primer momento.

> EMPRESA: Qué kits se usan, cómo se montan y cuántas personas se requieren: procedimiento interno y del fabricante.
`,
      normas: ['LPRL', 'GWO']
    },
    {
      id: 'gwo-limites',
      titulo: 'Referencias y limitaciones',
      resumen: 'Lo que un certificado GWO acredita y lo que no.',
      tipos: ['tecnica', 'empresa'],
      texto: `
## Lo que sí acredita
- Que la persona ha superado la formación de un módulo según el estándar GWO, en un centro certificado, en una fecha concreta.

## Lo que no acredita
- La formación específica del puesto que exige el art. 19 LPRL.
- La aptitud médica (vigilancia de la salud, art. 22 LPRL).
- El conocimiento del modelo de aerogenerador, de los procedimientos de la empresa o de los permisos de trabajo.
- La autorización o cualificación para trabajos eléctricos del RD 614/2001.

## Comprobaciones en la CAE
- Registro en WINDA vigente para cada módulo que exija el cliente.
- Coincidencia de identidad.
- Fecha de caducidad antes de que termine el trabajo.

## Fuentes oficiales
- globalwindsafety.org: estándares, lista de centros certificados y WINDA.
- No uses manuales de cursos ni materiales protegidos para redactar documentación.

> EMPRESA: Qué se pide a cada contrata y cómo se sube a la plataforma CAE: procedimiento interno.
`,
      normas: ['LPRL', 'ELEC', 'GWO'],
      listas: ['documentacion']
    }
  ]
});
