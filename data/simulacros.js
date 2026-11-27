/* MÓDULO: SIMULACROS */
PRL.modulo({
  id: 'simulacros',
  titulo: 'Simulacros',
  icono: '⏱',
  descripcion: 'Tipos, planificación, escenario, objetivos, participantes, cronología, observación, evaluación, indicadores, informe final y acciones correctoras.',
  listas: ['simulacro', 'medidas'],
  fichas: [
    {
      id: 'sim-tipos',
      titulo: 'Tipos de simulacro',
      resumen: 'Clasificación por alcance, aviso previo, participación externa y escenario.',
      tipos: ['ley', 'tecnica'],
      texto: `
## Conceptos
- **Simulacro:** activación real del plan ante un escenario ficticio, con movilización de personas y medios.
- **Ejercicio:** práctica de una parte concreta (uso de extintores, rescate desde góndola, comunicaciones).
- **Ejercicio de mesa o de gabinete:** el equipo de dirección resuelve el escenario sobre el papel, sin movilizar medios.

## Clasificación
| Criterio | Tipos |
|---|---|
| Alcance | Parcial (un sector o un equipo) / general (todo el centro) |
| Aviso previo | Anunciado (fecha y hora conocidas) / no anunciado (solo lo conocen los organizadores) |
| Respuesta | Evacuación / confinamiento / intervención / rescate |
| Participación externa | Solo medios propios / con servicios externos (bomberos, 112, sanitarios) |

> LEY: Art. 20 LPRL: el empresario debe comprobar periódicamente el correcto funcionamiento de las medidas de emergencia.

> AVISO: El RD 393/2007 exigía al menos un simulacro al año para los planes de autoprotección. Comprueba la periodicidad que fija la Directriz Básica 2026 (Orden INT/1068/2026) y la normativa autonómica antes de citarla.

> TÉCNICA: Conviene ir de menos a más: ejercicios por equipos, luego simulacros parciales y después generales sin aviso.
`,
      normas: ['LPRL', 'DBA2026', 'NBA2007']
    },
    {
      id: 'sim-planificacion',
      titulo: 'Planificación, escenario y objetivos',
      resumen: 'Cómo preparar un simulacro: objetivos medibles, escenario creíble y medidas de seguridad del propio simulacro.',
      tipos: ['tecnica', 'empresa'],
      texto: `
## Pasos de preparación
1. Definir **objetivos** concretos y medibles.
2. Diseñar el **escenario**: qué pasa, dónde, a qué hora, qué complicaciones se introducen.
3. Elegir **participantes** y roles (actores, víctimas simuladas, observadores, controlador).
4. Preparar el **guion o cronología prevista** (hora prevista de cada hito).
5. Prever la **seguridad del simulacro**: palabra clave para detenerlo ante una emergencia real, nadie se expone a riesgos reales.
6. Avisar a quien deba saberlo (112 si se va a llamar, vecinos, centro de control, titular).
7. Preparar formatos de observación y cronometraje.
8. Reunión previa con observadores.

## Ejemplos de objetivos
- Comprobar que la alarma se oye en todas las zonas.
- Medir el tiempo desde la detección hasta la llamada al 112.
- Verificar que el recuento en el punto de reunión se completa y se comunica.
- Comprobar que el equipo de rescate monta el sistema de descenso desde la góndola siguiendo el procedimiento.
- Verificar que el directorio de teléfonos está actualizado.

## Escenario: buenas prácticas
- Basado en los riesgos reales del análisis del plan.
- Con alguna complicación realista (persona que falta, vía bloqueada, herido).
- Señalizado con tarjetas o carteles («humo simulado») para no generar riesgos reales.

> AVISO: Un simulacro no debe crear riesgos: no se simula una caída real ni se usan víctimas reales suspendidas. En rescates en altura se usan maniquíes o técnicas de práctica según el procedimiento.

> EMPRESA: La aprobación, fecha y alcance los decide el titular del plan con su servicio de prevención.
`,
      normas: ['LPRL'],
      listas: ['simulacro']
    },
    {
      id: 'sim-participantes',
      titulo: 'Participantes y roles',
      resumen: 'Quién hace qué el día del simulacro.',
      tipos: ['tecnica'],
      texto: `
| Rol | Función |
|---|---|
| Director o coordinador del simulacro | Aprueba el guion, da la orden de inicio y de fin |
| Controlador | Introduce los mensajes del escenario («inyecciones») según el guion |
| Equipos de emergencia | Actúan según el plan como si fuera real |
| Personal del centro | Responde a la alarma (evacuación o confinamiento) |
| Víctimas simuladas | Representan heridos con tarjetas que describen su estado |
| Observadores | Registran tiempos y hechos en su zona, sin intervenir |
| Servicios externos | Si participan, actúan según su propio protocolo |

> TÉCNICA: Un observador por punto crítico (origen, vías de evacuación, punto de reunión, centro de comunicaciones). Cada observador con reloj sincronizado y formato propio.
`,
      normas: []
    },
    {
      id: 'sim-cronologia',
      titulo: 'Cronología y observaciones',
      resumen: 'Hitos que se cronometran y cómo anotar observaciones útiles.',
      tipos: ['tecnica'],
      texto: `
## Hitos que se registran (hora real)
| Hito | Hora prevista | Hora real | Observaciones |
|---|---|---|---|
| Inicio del escenario | | | |
| Detección | | | |
| Alerta a equipos | | | |
| Primera intervención | | | |
| Orden de evacuación o confinamiento | | | |
| Llamada al 112 (si se simula o realiza) | | | |
| Último ocupante en el punto de reunión | | | |
| Recuento completo comunicado | | | |
| Llegada de ayuda externa | | | |
| Fin del simulacro | | | |

## Cómo anotar observaciones
- Hechos, no opiniones: «la puerta X tardó 40 s en abrirse porque estaba cerrada con llave» mejor que «evacuación lenta».
- Hora de cada observación.
- Lo que salió bien también se anota.
- Sin nombres de personas: usar el rol («jefe de intervención», «trabajador de la zona norte»).

> TÉCNICA: Los tiempos no tienen valores «aprobados» universales. Se comparan con los objetivos que fijó el plan y con simulacros anteriores del mismo centro.
`,
      normas: []
    },
    {
      id: 'sim-evaluacion',
      titulo: 'Evaluación e indicadores',
      resumen: 'Indicadores para valorar el simulacro y comparar resultados entre ediciones.',
      tipos: ['tecnica'],
      texto: `
## Indicadores habituales
| Indicador | Cómo se mide |
|---|---|
| Tiempo de detección a alerta | Diferencia entre horas registradas |
| Tiempo de alerta a orden de evacuación | Idem |
| Tiempo total de evacuación | Desde la orden hasta el último ocupante en el punto de reunión |
| Tiempo de recuento | Desde la llegada del último ocupante hasta la comunicación del recuento |
| Porcentaje de personas evacuadas | Evacuados / presentes según registro |
| Alarma audible en todas las zonas | Sí / no por zona |
| Funciones cumplidas por los equipos | Número de funciones realizadas / previstas |
| Incidencias detectadas | Número y gravedad |
| Medios operativos | Extintores, alumbrado, comunicaciones que funcionaron |

## Valoración
- Por objetivo: conseguido, parcialmente conseguido, no conseguido.
- Por función: correcta, mejorable, incorrecta.
- Conclusión global y comparación con el simulacro anterior.

> AVISO: Un simulacro correcto no demuestra por sí solo que el plan sea eficaz. Solo comprueba lo que se ha ensayado.
`,
      normas: []
    },
    {
      id: 'sim-informe',
      titulo: 'Informe final y acciones correctoras',
      resumen: 'Estructura de informe del simulacro y seguimiento de medidas.',
      tipos: ['tecnica', 'empresa'],
      texto: `
## Estructura del informe
1. Datos generales: centro (genérico), fecha, hora, tipo de simulacro, escenario.
2. Objetivos planteados.
3. Participantes por rol y número de personas (sin nombres en copias de estudio).
4. Cronología real frente a la prevista.
5. Observaciones por zona y por equipo.
6. Evaluación de objetivos e indicadores.
7. Puntos fuertes.
8. Deficiencias detectadas.
9. Acciones correctoras: medida, responsable, plazo, prioridad.
10. Conclusión y propuesta del próximo simulacro.
11. Anexos: formatos de observación, fotografías (con autorización).

## Acciones correctoras
| Deficiencia | Medida | Responsable | Plazo | Seguimiento |
|---|---|---|---|---|
| Alarma no audible en almacén | Revisar y ampliar avisadores | Mantenimiento | | Comprobar en el siguiente simulacro |
| Recuento incompleto | Actualizar listados y formar al equipo de evacuación | Responsable del plan | | |

> TÉCNICA: Toda deficiencia debe acabar en una medida con responsable y plazo, y la eficacia se comprueba después. Para practicar, usa Listas > Registro de medidas correctoras.

> EMPRESA: El formato del informe y su circuito de aprobación son los de la empresa.
`,
      normas: ['LPRL', 'DBA2026'],
      listas: ['medidas']
    }
  ]
});
