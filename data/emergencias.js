/* MÓDULO: EMERGENCIAS Y AUTOPROTECCIÓN */
PRL.modulo({
  id: 'emergencias',
  titulo: 'Emergencias y autoprotección',
  icono: '⚠',
  descripcion: 'Plan de emergencia del art. 20 LPRL y plan de autoprotección de protección civil: estructura, organización, evacuación, intervención, comunicaciones, ayuda externa y emergencias en instalaciones eólicas.',
  listas: ['simulacro', 'documentacion'],
  fichas: [
    {
      id: 'emg-marco',
      titulo: 'Marco normativo: plan de emergencia y autoprotección',
      resumen: 'Diferencia entre la obligación laboral (art. 20 LPRL) y la de protección civil (autoprotección). Novedad 2026.',
      tipos: ['ley', 'empresa'],
      texto: `
## Dos obligaciones distintas
| | Medidas de emergencia (laboral) | Plan de autoprotección (protección civil) |
|---|---|---|
| Base | Art. 20 LPRL | Ley 17/2015, RD 524/2023 y Directriz Básica de autoprotección 2026 |
| A quién protege | A los trabajadores | A las personas, bienes y entorno afectados por la actividad |
| Quién está obligado | Todo empresario | Titulares de actividades incluidas en el catálogo de la norma estatal o autonómica |
| Documento | Medidas de emergencia integradas en el sistema preventivo | Plan de autoprotección registrado ante la administración competente |

> LEY: Art. 20 LPRL: analizar las posibles situaciones de emergencia, adoptar medidas de primeros auxilios, lucha contra incendios y evacuación, designar al personal encargado, darle formación y medios, comprobar periódicamente su funcionamiento y organizar la relación con servicios externos.

> AVISO: Novedad de 2026. La Orden INT/1068/2026, de 7 de octubre (BOE de 10/10/2026), publica la Directriz Básica de Planificación de Protección Civil de autoprotección, en vigor desde el 11/10/2026, que sustituye al RD 393/2007 como marco estatal de referencia. El BOE consolidado ya marca el RD 393/2007 como «Disposición derogada» (comprobado el 05/12/2026). Comprueba el catálogo de actividades del anexo I y si tu comunidad autónoma ha adaptado su normativa. Muchos planes y libros aún citan el RD 393/2007.

> LEY: Para incendios: RIPCI (RD 513/2017) y reglamento de seguridad contra incendios en establecimientos industriales (RD 164/2025, que sustituye al RD 2267/2004; comprobar texto vigente), además del CTE DB-SI en edificios no industriales.

> EMPRESA: Si una instalación concreta está obligada a tener plan de autoprotección depende de su actividad, tamaño y de la normativa autonómica. Lo determina el titular con su técnico competente.
`,
      normas: ['LPRL', 'PROTCIVIL', 'NBPC', 'DBA2026', 'NBA2007', 'RIPCI', 'RSCIEI']
    },
    {
      id: 'emg-estructura',
      titulo: 'Estructura de un plan de autoprotección',
      resumen: 'Contenido típico de un plan, capítulo a capítulo, para revisarlo o colaborar en su redacción.',
      tipos: ['ley', 'tecnica'],
      texto: `
> AVISO: El índice de referencia que se usaba hasta ahora es el del anexo II del RD 393/2007. Comprueba en la Directriz Básica 2026 si el contenido mínimo y su orden han cambiado antes de usarlo en un trabajo.

## Contenido típico
1. **Identificación** del titular, de la actividad y de su emplazamiento; director del plan y de la actuación en emergencia.
2. **Descripción de la actividad y del medio físico:** instalaciones, procesos, ocupación, accesos, entorno.
3. **Inventario, análisis y evaluación de riesgos:** propios de la actividad y externos (incendio forestal, inundación, tormentas, actividades vecinas).
4. **Medidas y medios de autoprotección:** humanos y materiales (detección, alarma, extinción, alumbrado, señalización).
5. **Programa de mantenimiento** de instalaciones de riesgo y de protección.
6. **Plan de actuación ante emergencias:** clasificación, acciones, responsables, procedimientos.
7. **Integración** en planes de ámbito superior (municipales, territoriales, especiales).
8. **Implantación:** responsable, formación, información a usuarios y visitantes, simulacros.
9. **Mantenimiento de la eficacia y actualización:** revisiones, auditorías, registro de simulacros.

## Anexos habituales
- Directorio de comunicaciones (internas y externas).
- Formularios para la gestión de emergencias.
- Planos de situación, emplazamiento, medios de protección y vías de evacuación.

> TÉCNICA: Un plan útil es corto en la parte operativa: fichas de actuación por puesto y por escenario que se puedan leer en segundos.

> EMPRESA: El plan lo firma un técnico competente y lo aprueba el titular. En prácticas puedes colaborar en la revisión, nunca firmarlo.
`,
      normas: ['DBA2026', 'NBA2007', 'NBPC']
    },
    {
      id: 'emg-plan-actuacion',
      titulo: 'Plan de actuación ante emergencias',
      resumen: 'Clasificación de emergencias, secuencia de acciones y criterios de activación.',
      tipos: ['tecnica', 'empresa'],
      texto: `
## Clasificación habitual
| Nivel | Descripción | Quién actúa |
|---|---|---|
| Conato de emergencia | Controlable de forma rápida con medios de la zona | Personal de la zona y equipo de primera intervención |
| Emergencia parcial | Afecta a un sector; puede requerir evacuación parcial | Equipos de emergencia del centro |
| Emergencia general | Requiere medios externos y, a menudo, evacuación total | Todos los equipos y servicios externos |

## Secuencia de acciones
1. **Detección** (persona o sistema automático).
2. **Alerta:** aviso a los equipos de emergencia y al responsable.
3. **Intervención inicial** si es segura.
4. **Alarma:** orden de evacuación o confinamiento.
5. **Petición de ayuda externa** (112) con mensaje estructurado.
6. **Recepción** de servicios externos y transferencia del mando.
7. **Fin de la emergencia** y vuelta a la normalidad.
8. **Investigación** e informe.

## Escenarios que suele contemplar
Incendio, explosión, fuga o derrame, accidente con heridos, amenaza de bomba, fenómenos meteorológicos, incendio forestal en el entorno, fallo eléctrico, emergencia sanitaria.

> TÉCNICA: Cada escenario necesita criterios de activación claros («si ves X, haces Y») y límites de intervención («no intervenir si…»).

> EMPRESA: Niveles, nombres de los equipos y teléfonos: los del plan del centro, no los de este resumen.
`,
      normas: ['LPRL', 'DBA2026']
    },
    {
      id: 'emg-organizacion',
      titulo: 'Organización y funciones',
      resumen: 'Figuras habituales de la organización de emergencia y sus funciones.',
      tipos: ['tecnica', 'empresa'],
      texto: `
| Figura | Funciones principales |
|---|---|
| Director del plan de actuación | Declara la emergencia y su nivel, ordena la evacuación, pide ayuda externa y la recibe |
| Jefe de intervención | Dirige la actuación en el lugar del suceso, informa al director |
| Equipo de primera intervención (EPI) | Controla conatos con extintores y otros medios básicos |
| Equipo de segunda intervención (ESI) | Interviene en emergencias mayores con medios del centro, si los hay y está formado |
| Equipo de alarma y evacuación (EAE) | Guía la evacuación, revisa zonas, controla el punto de reunión |
| Equipo de primeros auxilios (EPA) | Atiende a heridos hasta la llegada de los servicios sanitarios |
| Centro de control o comunicaciones | Recibe avisos, comunica con 112 y con los equipos |

## Requisitos
- Nombramiento por escrito y suplentes para cada puesto y turno.
- Formación teórica y práctica adecuada a la función.
- Medios disponibles y en buen estado.
- Fichas de actuación personales.

> LEY: Art. 20 LPRL: el personal designado debe ser suficiente en número, disponer de formación y del material adecuado.

> TÉCNICA: En instalaciones con poco personal (como un parque eólico) la organización se adapta: el propio equipo de trabajo asume primera intervención, primeros auxilios y rescate, y el centro de control actúa como centro de comunicaciones.

> EMPRESA: Organigrama real y suplencias: plan del titular y de la empresa contratista. No se publican nombres en el diario.
`,
      normas: ['LPRL']
    },
    {
      id: 'emg-medios',
      titulo: 'Equipos y medios de protección',
      resumen: 'Medios materiales de emergencia, mantenimiento y qué revisar en una visita.',
      tipos: ['ley', 'tecnica'],
      texto: `
## Medios habituales
- Detección y alarma de incendios; pulsadores.
- Extintores portátiles (polvo ABC, CO2 en cuadros eléctricos).
- Bocas de incendio equipadas, hidrantes, columnas secas (según el edificio).
- Sistemas de extinción automática (en góndolas o salas eléctricas de algunos modelos).
- Alumbrado de emergencia y señalización de evacuación.
- Botiquín, desfibrilador cuando exista, kit de rescate en altura.
- Medios de comunicación: radio, teléfono, megafonía.

> LEY: RD 513/2017 (RIPCI): requisitos de diseño, instalación y mantenimiento de las instalaciones de protección contra incendios. El mantenimiento tiene operaciones a cargo del titular y otras a cargo de empresa mantenedora habilitada, con periodicidades fijadas en su anexo II.

> LEY: RD 485/1997: señalización de equipos de lucha contra incendios y de salvamento.

## Qué mirar en una visita
- Extintor visible, accesible, señalizado, con etiqueta de revisión al día y precinto intacto.
- Tipo de extintor adecuado al riesgo (por ejemplo, CO2 junto a cuadros eléctricos).
- Vías de evacuación libres y señalizadas; puertas que abren sin llave.
- Alumbrado de emergencia operativo.
- Botiquín completo y con productos en fecha.

> TÉCNICA: Anota la deficiencia y la ubicación de forma genérica («extintor de la sala de celdas sin etiqueta de revisión») y pásala al registro de medidas.
`,
      normas: ['RIPCI', 'SENAL', 'RSCIEI'],
      listas: ['inspeccion']
    },
    {
      id: 'emg-evacuacion',
      titulo: 'Evacuación y confinamiento',
      resumen: 'Cuándo evacuar y cuándo confinar, recorridos, punto de reunión y recuento.',
      tipos: ['tecnica', 'empresa'],
      texto: `
## Evacuar o confinar
- **Evacuar:** cuando el peligro está dentro (incendio, fuga interior, amenaza de colapso).
- **Confinar:** cuando el peligro está fuera y el interior protege (nube tóxica exterior, algunos fenómenos meteorológicos).

## Evacuación: puntos clave
- Orden de evacuación clara (sonora, por voz o radio).
- Recorridos alternativos; no usar ascensores salvo los diseñados para ello.
- Ayuda a personas con necesidades de asistencia (planificada de antemano, con discreción sobre sus datos).
- Barrido de zonas por el equipo de evacuación.
- Punto de reunión exterior seguro, alejado de la fachada y de los accesos de los bomberos.
- Recuento y comunicación de ausencias al director de la emergencia.
- No volver a entrar hasta que lo autorice el director o los servicios externos.

## En un parque eólico
- Desde la góndola, la vía normal es la escalera o el elevador; si no es posible (incendio, humo), evacuación por el exterior con dispositivo de descenso.
- El punto de reunión se fija fuera de la zona de caída de restos.
- Recuento con el centro de control mediante los partes de entrada y salida.

> EMPRESA: Recorridos, puntos de reunión y señales de alarma: los del plan concreto.
`,
      normas: ['LPRL', 'LUGARES'],
      listas: ['simulacro']
    },
    {
      id: 'emg-intervencion',
      titulo: 'Intervención: conatos de incendio',
      resumen: 'Clases de fuego, agentes extintores y pautas de primera intervención segura.',
      tipos: ['tecnica'],
      texto: `
## Clases de fuego (UNE-EN 2)
| Clase | Combustible | Agentes habituales |
|---|---|---|
| A | Sólidos (madera, papel, tejidos) | Agua, espuma, polvo ABC |
| B | Líquidos y sólidos licuables (aceites, gasolina) | Espuma, polvo, CO2 |
| C | Gases | Polvo (cerrando antes el suministro) |
| D | Metales | Polvos específicos |
| F | Aceites de cocina | Agentes específicos |

> TÉCNICA: Fuego con presencia de tensión eléctrica: CO2 o polvo, respetando la distancia de la etiqueta del extintor; mejor cortar antes la tensión si se puede hacer con seguridad.

## Pautas de primera intervención
1. Dar la alerta antes de intervenir.
2. Intervenir solo si es un conato, tienes formación y tienes salida a tu espalda.
3. Quitar el precinto, presionar la palanca para comprobar.
4. Atacar la base de las llamas, a favor del viento, avanzando poco a poco.
5. Si no se controla en segundos, retirarse, cerrar puertas y evacuar.

> AVISO: En una góndola un incendio puede bloquear la salida en muy poco tiempo. La prioridad es evacuar, no apagar.
`,
      normas: ['RIPCI']
    },
    {
      id: 'emg-comunicaciones',
      titulo: 'Comunicaciones en emergencia',
      resumen: 'Mensaje tipo al 112, cadena de avisos y directorio.',
      tipos: ['tecnica', 'empresa'],
      texto: `
## Mensaje tipo al 112
1. Quién llama: nombre, empresa y teléfono de contacto.
2. Qué pasa: tipo de emergencia (incendio, accidente, persona atrapada en altura…).
3. Dónde: dirección o coordenadas, acceso, punto de encuentro con los servicios.
4. Cuántos afectados y su estado aparente (consciente, respira, sangra).
5. Riesgos añadidos: altura, tensión eléctrica, productos químicos.
6. Qué se está haciendo y qué medios hay en el lugar.
7. No colgar hasta que lo indique el operador.

## Cadena de avisos
Persona que detecta → responsable o centro de control → director de la emergencia → 112 y servicios externos → titular, empresa y servicio de prevención.

## Recomendaciones
- Directorio actualizado y accesible sin conexión (papel y móvil).
- Comprobar cobertura en la zona; prever radio o teléfono satelital si no hay.
- Lenguaje claro, mensajes cortos, confirmación de recepción.

> EMPRESA: Coordenadas, códigos de acceso y teléfonos del parque: documentación del titular. No los guardes en esta app.
`,
      normas: ['LPRL']
    },
    {
      id: 'emg-externos',
      titulo: 'Coordinación con servicios externos',
      resumen: 'Cómo facilitar la llegada y actuación de bomberos, sanitarios y protección civil.',
      tipos: ['ley', 'tecnica', 'empresa'],
      texto: `
> LEY: Art. 20 LPRL: organizar las relaciones con servicios externos para garantizar la rapidez y eficacia de las actuaciones en primeros auxilios, asistencia médica de urgencia, salvamento y lucha contra incendios.

## Medidas prácticas
- Facilitar con antelación al 112 o a los servicios locales información del emplazamiento cuando el plan lo prevea.
- Designar quién recibe a los servicios y en qué punto.
- Accesos y viales practicables para vehículos pesados.
- Información disponible para el mando externo: planos, riesgos, personas desaparecidas, estado de la instalación.
- Invitar a los servicios externos a los simulacros cuando sea posible.

> TÉCNICA: En rescate en altura, los bomberos pueden no tener formación específica en el modelo de aerogenerador. Por eso el propio equipo debe estar preparado para bajar al herido hasta un punto accesible.

> EMPRESA: Protocolos firmados con servicios externos y su contenido: documentación del titular.
`,
      normas: ['LPRL', 'PROTCIVIL', 'DBA2026']
    },
    {
      id: 'emg-eolico',
      titulo: 'Emergencias específicas en instalaciones eólicas',
      resumen: 'Escenarios propios de parques eólicos y respuestas generales.',
      tipos: ['tecnica', 'empresa'],
      texto: `
| Escenario | Respuesta general |
|---|---|
| Accidentado suspendido en la escalera | Activar rescate con el kit del equipo, avisar al 112, minimizar tiempo de suspensión |
| Herido en góndola o buje | Primeros auxilios, inmovilización, evacuación con camilla o descenso por el exterior |
| Incendio en góndola | Evacuación inmediata, aviso al centro de control para parada y desconexión, zona de exclusión |
| Incendio en base o transformador | Evacuar, no intervenir en MT, desconexión desde la red, esperar a bomberos |
| Elevador detenido con personas | Procedimiento del fabricante, comunicación, rescate desde la escalera si procede |
| Tormenta eléctrica | Bajar y alejarse según el procedimiento, refugio en vehículo |
| Incendio forestal cercano | Evacuar el parque por la ruta segura, informar al 112 |
| Derrame de aceite | Contención con absorbentes, evitar que llegue a suelo y cauces, gestionar como residuo peligroso |
| Accidente de tráfico en viales | Proteger la zona, atender, avisar |
| Desprendimiento de hielo o pala | Zona de exclusión, parada del aerogenerador |

> TÉCNICA: Cada escenario debería tener una ficha de una página con quién hace qué en los primeros cinco minutos.

> EMPRESA: Las fichas reales de actuación son las del plan del titular y del contratista.
`,
      normas: ['LPRL', 'DBA2026'],
      listas: ['simulacro']
    }
  ]
});
