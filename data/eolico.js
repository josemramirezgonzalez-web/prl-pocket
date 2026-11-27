/* MÓDULO: PARQUES EÓLICOS
   Para añadir una ficha, copia un bloque { id: ..., texto: `...` } y cambia el id (único). */
PRL.modulo({
  id: 'eolico',
  titulo: 'Parques eólicos',
  icono: '✣',
  descripcion: 'Componentes de un parque y de un aerogenerador, riesgos por actividad, altura, electricidad, espacios confinados, consignación, mantenimiento, evacuación y rescate.',
  listas: ['visita', 'inspeccion', 'observacion'],
  fichas: [
    {
      id: 'eol-estructura',
      titulo: 'Estructura de un parque eólico',
      resumen: 'Elementos de un parque en tierra y su función. Sirve para ubicar riesgos y actividades.',
      tipos: ['tecnica'],
      texto: `
## Elementos principales
| Elemento | Función | Actividades habituales |
|---|---|---|
| Aerogeneradores | Transforman la energía del viento en electricidad | Mantenimiento preventivo y correctivo, inspecciones, grandes correctivos |
| Red colectora de media tensión | Une los aerogeneradores con la subestación, normalmente enterrada | Maniobras, ensayos, reparaciones |
| Subestación | Eleva la tensión y conecta con la red de transporte o distribución | Maniobras, mantenimiento de aparamenta, termografías |
| Edificio de control y almacén | Sistema SCADA, repuestos, taller, residuos | Supervisión, almacenamiento de aceites y grasas |
| Torre meteorológica | Mide viento y condiciones ambientales | Calibración, mantenimiento en altura |
| Viales y plataformas | Acceso y montaje con grúa | Circulación de vehículos, grandes correctivos |
| Línea de evacuación | Lleva la energía a la red | Revisiones, trabajos en proximidad |

## Quién trabaja en un parque
- Titular o promotor del parque.
- Empresa de operación y mantenimiento (a menudo el fabricante del aerogenerador o una contrata).
- Subcontratas especializadas: palas, grúas, alta tensión, limpieza, desbroce, vigilancia.
- Servicio de prevención o consultoría de PRL.

> LEY: Cuando coinciden trabajadores de varias empresas en el parque hay que aplicar la coordinación de actividades empresariales: art. 24 LPRL y RD 171/2004. Ver [[ficha:cae-conceptos|CAE: conceptos esenciales]].

> EMPRESA: Normas de acceso, horarios, vehículos permitidos, punto de reunión y comunicaciones del parque: siempre según el procedimiento del titular y la información que entregue en la CAE.
`,
      normas: ['LPRL', 'CAE']
    },
    {
      id: 'eol-aerogenerador',
      titulo: 'El aerogenerador: componentes',
      resumen: 'De la cimentación a la punta de pala. Dónde se trabaja y qué riesgos hay en cada zona.',
      tipos: ['tecnica'],
      texto: `
## Componentes
- **Cimentación y sótano o base de torre:** pernos, cableado, a veces celdas de media tensión y transformador.
- **Torre:** tubular de acero o de hormigón, por tramos. Escalera con sistema anticaídas, plataformas de descanso y, en muchos modelos, elevador de servicio.
- **Góndola (nacelle):** multiplicadora (si la tiene), generador, eje principal, frenos, sistema de orientación (yaw), grupo hidráulico, armarios de control, refrigeración, a veces transformador y convertidor.
- **Buje (hub):** une las palas, aloja el sistema de cambio de paso (pitch), con acumuladores hidráulicos o baterías.
- **Palas:** de material compuesto, con receptores del sistema de protección contra el rayo.
- **Sistemas auxiliares:** grúa de servicio de góndola, balizamiento aeronáutico, detección y, a veces, extinción de incendios.

## Riesgos por zona
| Zona | Riesgos principales |
|---|---|
| Base y sótano | Eléctrico (MT), arco, atmósferas pobres en oxígeno si es recinto cerrado, golpes |
| Torre | Caída de altura, caída de objetos, sobreesfuerzo en el ascenso, fallo del elevador |
| Góndola | Atrapamiento con partes giratorias, eléctrico, incendio, ruido, superficies calientes, aceites |
| Buje | Espacio de acceso restringido, atrapamiento por pitch, energía almacenada (hidráulica, baterías) |
| Exterior de góndola | Caída de altura, viento, rayo, hielo |

> TÉCNICA: Cada modelo de aerogenerador es distinto. Los datos fiables están en el manual del fabricante y en la evaluación de riesgos del puesto.

> EMPRESA: Para saber qué modelos hay y cómo se trabaja en ellos, pregunta a tu tutor. No anotes modelos asociados a un parque concreto en el diario.
`,
      normas: []
    },
    {
      id: 'eol-riesgos',
      titulo: 'Riesgos por actividad',
      resumen: 'Matriz orientativa de actividades típicas y riesgos asociados, para preparar visitas y evaluaciones.',
      tipos: ['tecnica', 'empresa'],
      texto: `
| Actividad | Riesgos principales | Controles típicos |
|---|---|---|
| Ascenso y descenso de torre | Caída de altura, sobreesfuerzo, objetos caídos | Línea de vida y arnés, elevador revisado, bolsas de herramientas, condición física |
| Mantenimiento mecánico en góndola | Atrapamiento, cortes, quemaduras, proyecciones | Rotor bloqueado, consignación, resguardos, EPI |
| Trabajos eléctricos BT/MT | Contacto eléctrico, arco | Cinco reglas de oro, trabajadores autorizados o cualificados, EPI frente a arco |
| Trabajos en buje | Espacio restringido, atrapamiento por pitch, energía hidráulica | Bloqueo de rotor y pitch, liberación de energía, vigilancia exterior |
| Uso de grúa de servicio | Caída de cargas, caída por trampilla abierta | Accesorios revisados, zona balizada en la base, protección del hueco |
| Revisión de palas (exterior) | Altura, viento, trabajos verticales | Procedimiento específico, personal formado en acceso por cuerda |
| Gran correctivo con grúa | Vuelco, caída de cargas, interferencias | Plan de izado, estudio de terreno, coordinación |
| Circulación por viales | Atropello, vuelco, salida de vía | Velocidad limitada, vehículos adecuados, comunicación |
| Trabajo en solitario | Retraso en la ayuda | Normalmente prohibido en torre; comprobar procedimiento |

## Factores que agravan
- Viento, tormenta eléctrica, hielo, calor o frío extremo.
- Distancia a centros sanitarios y cobertura de móvil limitada.
- Fatiga tras el ascenso.
- Varias empresas trabajando a la vez.

> EMPRESA: La evaluación de riesgos válida es la de la empresa y la del titular del parque. Esta tabla es para estudiar y preparar preguntas.
`,
      normas: ['LPRL', 'RSP']
    },
    {
      id: 'eol-altura',
      titulo: 'Trabajos en altura en aerogeneradores',
      resumen: 'Sistemas anticaídas, equipos, revisiones y requisitos clave del trabajo en altura en torre y góndola.',
      tipos: ['ley', 'tecnica', 'empresa'],
      texto: `
## Marco legal
> LEY: RD 1215/1997, anexo II, apartado 4 (añadido por el RD 2177/2004): disposiciones para trabajos temporales en altura, prioridad de la protección colectiva, uso de escaleras de mano y técnicas de acceso y posicionamiento mediante cuerdas.

> LEY: RD 773/1997: elección, uso y mantenimiento de EPI. El arnés anticaídas es un EPI de categoría III según el Reglamento (UE) 2016/425.

> LEY: RD 486/1997: los lugares de trabajo con riesgo de caída deben estar protegidos.

## Orden de preferencia de medidas
1. Evitar el trabajo en altura (bajar el componente, inspeccionar con medios remotos).
2. Protección colectiva: barandillas, trampillas cerradas, plataformas.
3. Sistemas de retención (impiden llegar al borde).
4. Sistemas anticaídas (detienen la caída).

## Sistema anticaídas: elementos
- Punto de anclaje o línea de anclaje (UNE-EN 795) o línea de vida vertical en la escalera de la torre (UNE-EN 353-1).
- Dispositivo anticaídas deslizante, compatible con la línea instalada.
- Arnés anticaídas (UNE-EN 361), conectores (UNE-EN 362), cabos de anclaje con absorbedor (UNE-EN 355).
- Cabo de posicionamiento para trabajar con las manos libres (UNE-EN 358).

> TÉCNICA: Antes de cada uso: inspección visual del arnés, costuras, hebillas, conectores y absorbedor. Revisión periódica por persona competente según el fabricante (habitualmente anual). Retirar el equipo que haya detenido una caída.

> TÉCNICA: La suspensión inerte tras una caída es peligrosa. El rescate tiene que ser rápido y estar planificado antes de empezar a trabajar. Ver [[ficha:eol-evacuacion|Evacuación y rescate]].

## Puntos clave en torre
- Ascenso siempre conectado a la línea de vida. No ascender dos personas en el mismo tramo si el sistema no lo admite.
- Herramientas en bolsas o atadas; trampillas cerradas tras pasar.
- Elevador de servicio: solo personal formado, revisiones al día y uso según el fabricante.
- Zona de caída de objetos balizada en la base cuando se usa la grúa de servicio.

> EMPRESA: Formación exigida (GWO u otra), equipos homologados por la empresa, límites meteorológicos y número mínimo de personas: según el procedimiento interno y el del titular del parque.
`,
      normas: ['EQUIPOS', 'EPI', 'EPI_UE', 'LUGARES', 'EN365'],
      listas: ['inspeccion']
    },
    {
      id: 'eol-electrico',
      titulo: 'Riesgo eléctrico en parques eólicos',
      resumen: 'Baja y media tensión, cinco reglas de oro, trabajadores autorizados y cualificados, arco eléctrico.',
      tipos: ['ley', 'tecnica', 'empresa'],
      texto: `
## Dónde está el riesgo
- Generador, convertidor y armarios de control en góndola y base (baja tensión, también corriente continua en convertidores y baterías).
- Transformador y celdas de media tensión (en góndola o en base, según el modelo).
- Red colectora y subestación.
- Condensadores y baterías: pueden mantener energía tras desconectar.

## Marco legal
> LEY: RD 614/2001: trabajos sin tensión, en tensión, maniobras, mediciones, ensayos y verificaciones, y trabajos en proximidad. Define trabajador autorizado y cualificado y exige que los trabajos se hagan según sus anexos.

> LEY: Cinco reglas de oro para trabajar sin tensión (RD 614/2001, anexo II): 1) desconectar; 2) prevenir cualquier posible realimentación (bloqueo y señalización); 3) verificar la ausencia de tensión; 4) poner a tierra y en cortocircuito; 5) proteger frente a elementos próximos en tensión y señalizar y delimitar la zona de trabajo.

> LEY: Las instalaciones se rigen además por el REBT (RD 842/2002) y el RAT (RD 337/2014).

## Arco eléctrico
- Puede producir quemaduras graves sin contacto directo.
- Medidas: trabajar sin tensión siempre que sea posible, maniobras a distancia, ropa y EPI frente a arco adecuados al nivel de energía estimado por la empresa.

> TÉCNICA: La Guía técnica del INSST sobre el RD 614/2001 desarrolla los requisitos de formación, distancias y procedimientos. La UNE-EN 50110-1 trata la explotación de instalaciones eléctricas.

> EMPRESA: Quién puede maniobrar en media tensión, el sistema de candados y tarjetas, el registro de descargos y la designación de jefes de trabajo dependen del procedimiento del titular y de la empresa mantenedora. Un alumno en prácticas no realiza maniobras.
`,
      normas: ['ELEC', 'REBT', 'RAT', 'EN50110']
    },
    {
      id: 'eol-confinados',
      titulo: 'Espacios confinados y de acceso restringido',
      resumen: 'Cuándo un espacio del aerogenerador puede considerarse confinado y qué controles se aplican.',
      tipos: ['tecnica', 'empresa'],
      texto: `
## Concepto
Espacio con aberturas limitadas de entrada y salida, ventilación natural desfavorable, no concebido para ocupación continuada, donde pueden acumularse contaminantes o faltar oxígeno.

## En un aerogenerador, cuándo procede
- Interior de palas y del buje: suelen tratarse como espacios de acceso restringido o confinados según el fabricante y la evaluación.
- Sótanos de cimentación o fosos cerrados.
- Depósitos o recintos con gases de extinción (si existen sistemas de extinción por gas).

> AVISO: No todo espacio pequeño es un espacio confinado. La clasificación la hace la evaluación de riesgos de la empresa.

## Controles típicos
- Permiso de trabajo específico.
- Medición previa y continua de la atmósfera (O2, inflamables y tóxicos que procedan) con detector calibrado.
- Ventilación cuando sea necesaria.
- Recurso de vigilancia en el exterior con comunicación permanente.
- Plan de rescate y medios preparados antes de entrar.
- Consignación de energías (rotor, pitch, hidráulica, eléctrica).

> TÉCNICA: NTP 223 del INSST, «Trabajos en recintos confinados». Comprueba en la web del INSST si hay NTP más recientes.

> LEY: No hay un real decreto específico de espacios confinados de alcance general. Se aplican la LPRL, el RD 39/1997 (art. 22 bis y anexo I sobre presencia de recurso preventivo, entre otros) y la normativa de agentes químicos cuando proceda.

> EMPRESA: Qué espacios están catalogados como confinados en cada modelo y el formato del permiso: procedimiento interno.
`,
      normas: ['LPRL', 'RSP', 'QUIMICOS'],
      listas: ['inspeccion']
    },
    {
      id: 'eol-loto',
      titulo: 'Consignación y bloqueo (LOTO)',
      resumen: 'Aislar y bloquear todas las energías antes de intervenir: eléctrica, mecánica, hidráulica, neumática y potencial.',
      tipos: ['ley', 'tecnica', 'empresa'],
      texto: `
## Energías a controlar en un aerogenerador
- **Mecánica de rotación:** rotor y tren de potencia. Se para con el freno y se inmoviliza con el bloqueo de rotor (pasadores o sistema mecánico del fabricante).
- **Eléctrica:** BT, MT, convertidor, baterías, condensadores.
- **Hidráulica:** acumuladores de pitch y frenos.
- **Potencial:** cargas suspendidas, palas que pueden girar por gravedad o viento.
- **Térmica:** aceites y componentes calientes.

## Secuencia general
1. Preparación: identificar todas las fuentes de energía (procedimiento del fabricante).
2. Aviso a los afectados y al centro de control.
3. Parada del equipo.
4. Aislamiento de cada energía.
5. Bloqueo con candado personal y tarjeta de señalización.
6. Liberación o disipación de energía almacenada.
7. Verificación de energía cero (intento de arranque, comprobación de ausencia de tensión y presión).
8. Ejecución del trabajo.
9. Retirada ordenada: comprobar zona despejada, retirar bloqueos solo quien los puso, avisar y restituir.

> LEY: RD 1215/1997, anexo I: los equipos deben tener dispositivos para aislarlos de sus fuentes de energía. Anexo II: el mantenimiento se hará con el equipo parado o desconectado, salvo que no sea posible y se adopten medidas.

> LEY: En lo eléctrico se aplica el RD 614/2001 y sus cinco reglas de oro.

> TÉCNICA: El rotor debe bloquearse con el dispositivo mecánico previsto antes de entrar en el buje o trabajar en el tren de potencia. El freno por sí solo no es un bloqueo.

> EMPRESA: Sistema de candados (personal, de grupo), cajas de bloqueo, registro y límites de viento para bloquear el rotor: procedimiento del fabricante y de la empresa. No se improvisa.
`,
      normas: ['EQUIPOS', 'ELEC', 'MAQUINAS'],
      listas: ['inspeccion']
    },
    {
      id: 'eol-mantenimiento',
      titulo: 'Mantenimiento de aerogeneradores',
      resumen: 'Tipos de mantenimiento, tareas típicas y puntos de control preventivo.',
      tipos: ['tecnica', 'empresa'],
      texto: `
## Tipos
- **Preventivo:** por calendario u horas (revisiones semestrales o anuales según fabricante): aprietes, engrases, cambios de filtros y aceite, revisión de frenos, de sistemas de seguridad y de equipos de altura.
- **Predictivo:** análisis de vibraciones, de aceite, termografías, inspección con dron de palas.
- **Correctivo:** averías. El correctivo urgente es el que más riesgo concentra por la presión de tiempo.
- **Gran correctivo:** cambio de componentes principales con grúa (multiplicadora, generador, palas).

## Tareas con riesgo destacado
- Apriete de pernos con herramientas hidráulicas (presión, atrapamiento, proyección).
- Cambio de aceite de multiplicadora (manipulación de cargas, derrames, superficies calientes).
- Trabajos en caliente (soldadura, corte) en góndola: riesgo de incendio en un lugar con evacuación difícil.
- Uso de productos químicos: grasas, disolventes, resinas de reparación de palas.

## Puntos que se revisan desde PRL
- Planificación de la tarea y evaluación específica.
- Permisos de trabajo.
- Equipos de trabajo y herramientas con revisiones al día.
- Gestión de residuos y derrames.
- Formación y aptitud de los trabajadores.

> LEY: RD 1215/1997, art. 3 y 4: el empresario garantiza equipos adecuados y su mantenimiento, con comprobaciones cuando lo exija la norma.

> EMPRESA: Frecuencias, listas de tareas y registros: plan de mantenimiento del fabricante y de la empresa mantenedora.
`,
      normas: ['EQUIPOS', 'QUIMICOS'],
      listas: ['inspeccion', 'observacion']
    },
    {
      id: 'eol-evacuacion',
      titulo: 'Evacuación y rescate en aerogeneradores',
      resumen: 'Escenarios de rescate, dispositivos de descenso, tiempos y coordinación con servicios externos.',
      tipos: ['ley', 'tecnica', 'empresa'],
      texto: `
## Escenarios típicos
- Trabajador suspendido del arnés tras una caída en la escalera.
- Trabajador herido o indispuesto en la góndola o en el buje.
- Incendio en la góndola o en la base que obliga a evacuar por el exterior.
- Elevador detenido con personas dentro.

## Medios habituales
- Kit de rescate y evacuación (dispositivo de descenso controlado, cuerda, conectores, cinta de anclaje).
- Puntos de anclaje para evacuación desde la góndola.
- Camilla o sistemas de inmovilización compatibles con espacios reducidos.
- Botiquín y, según la instalación, desfibrilador.
- Medios de comunicación con el exterior.

## Principios
- El plan de rescate se prepara antes del trabajo, no cuando ocurre la emergencia.
- Los equipos de trabajo deben ser capaces de iniciar el rescate por sí mismos: los servicios externos pueden tardar y no siempre pueden acceder a la góndola.
- Practicar el rescate con regularidad (simulacros).

> LEY: Art. 20 LPRL: el empresario analiza las posibles emergencias y adopta medidas de primeros auxilios, lucha contra incendios y evacuación, con personal formado y medios adecuados, y organiza las relaciones con servicios externos.

> TÉCNICA: La suspensión prolongada en el arnés puede causar el síndrome del arnés (trauma por suspensión). Minimizar el tiempo de suspensión y seguir los protocolos sanitarios vigentes en la atención posterior.

> EMPRESA: Composición mínima de los equipos, ubicación de los kits, coordenadas o códigos de acceso para el 112 y protocolos con los servicios de emergencia: procedimiento del titular y de la empresa.
`,
      normas: ['LPRL', 'EQUIPOS', 'GWO'],
      listas: ['simulacro']
    },
    {
      id: 'eol-medidas',
      titulo: 'Medidas preventivas y condiciones meteorológicas',
      resumen: 'Resumen de medidas preventivas generales y criterios meteorológicos para trabajar en un parque.',
      tipos: ['ley', 'tecnica', 'empresa'],
      texto: `
## Principios de la acción preventiva (art. 15 LPRL)
> LEY: Evitar los riesgos, evaluar los que no se puedan evitar, combatirlos en su origen, adaptar el trabajo a la persona, tener en cuenta la evolución de la técnica, sustituir lo peligroso, planificar la prevención, anteponer la protección colectiva a la individual y dar las debidas instrucciones.

## Antes de subir
- Charla previa a la tarea: riesgos, roles, plan de rescate, comunicaciones.
- Consulta de la previsión meteorológica y del aviso del centro de control.
- Revisión del equipo personal de altura y del kit de rescate.
- Aerogenerador en modo de mantenimiento o parado según el procedimiento.

## Meteorología
- **Viento:** limita el uso del elevador, el acceso al buje, el bloqueo del rotor, el trabajo en el exterior de la góndola y las operaciones de grúa. Los valores máximos los fija el fabricante y el procedimiento de la empresa.
- **Tormenta eléctrica:** abandonar el aerogenerador y alejarse según el procedimiento. No permanecer en la torre ni junto a ella.
- **Hielo:** riesgo de proyección de hielo desde las palas; zonas de exclusión alrededor de la torre.
- **Calor:** estrés térmico en la góndola en verano; hidratación, pausas y horarios.

> AVISO: No uses valores de velocidad de viento «de memoria» o de otro fabricante. Consulta siempre el manual del modelo y el procedimiento vigente.

> EMPRESA: Sistema de comunicación con el centro de control, partes de entrada y salida del aerogenerador y criterios de parada por meteorología: procedimiento interno.
`,
      normas: ['LPRL', 'LUGARES']
    }
  ]
});
