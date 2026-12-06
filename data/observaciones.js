/* =========================================================
   OBSERVACIONES CON FOTO (desde la versión 1.4.0)
   Preguntas del asistente, formas de riesgo, consecuencias y
   medidas tipo por escena. Contenido genérico de estudio: no
   contiene datos de ninguna empresa, cliente ni instalación.
   Las normas se citan por su clave del catálogo (data/config.js);
   el estado y la fecha de comprobación salen de allí.
   «det» es la parte de la norma orientativa: comprueba el texto
   consolidado antes de citarla en un informe.
   Niveles de medida: elim (eliminar o sustituir), col (protección
   colectiva), tec (técnica u organizativa), proc (procedimiento de
   trabajo), senal (señalización), epi (EPI).
   ========================================================= */
window.PRL.obs = {
  formas: [
    'Caída de personas a distinto nivel', 'Caída de personas al mismo nivel', 'Caída de objetos por desplome o derrumbamiento',
    'Caída de objetos en manipulación', 'Caída de objetos desprendidos', 'Pisadas sobre objetos', 'Choques contra objetos inmóviles',
    'Choques contra objetos móviles', 'Golpes o cortes por objetos o herramientas', 'Proyección de fragmentos o partículas',
    'Atrapamiento por o entre objetos', 'Atrapamiento por vuelco de máquinas o vehículos', 'Sobreesfuerzos', 'Contactos térmicos',
    'Contactos eléctricos', 'Exposición a sustancias nocivas o tóxicas', 'Contacto con sustancias cáusticas o corrosivas',
    'Exposición a radiaciones', 'Explosiones', 'Incendios', 'Atropellos o golpes con vehículos', 'Exposición a ruido',
    'Exposición a vibraciones', 'Exposición a temperaturas ambientales extremas', 'Iluminación inadecuada', 'Otro'
  ],
  expuestos: ['Personal propio', 'Personal de contratas', 'Visitas u otras personas'],
  medidasNiveles: [
    ['elim', 'Eliminar o sustituir el peligro'], ['col', 'Protección colectiva'], ['tec', 'Medidas técnicas u organizativas'],
    ['proc', 'Procedimiento de trabajo'], ['senal', 'Señalización'], ['epi', 'EPI (cuando lo anterior no baste)']
  ],
  /* Método general de evaluación de riesgos del INSST: probabilidad x consecuencias */
  gravedad: [
    ['LD', 'Ligeramente dañino', 'Daños superficiales, molestias, irritación'],
    ['D', 'Dañino', 'Quemaduras, conmociones, esguinces, fracturas menores, dermatitis, sordera'],
    ['ED', 'Extremadamente dañino', 'Amputaciones, fracturas mayores, intoxicaciones, lesiones múltiples o mortales']
  ],
  probabilidad: [
    ['ND', 'No se puede determinar con la foto'], ['B', 'Baja: el daño ocurrirá raras veces'],
    ['M', 'Media: el daño ocurrirá en algunas ocasiones'], ['A', 'Alta: el daño ocurrirá siempre o casi siempre']
  ],
  matriz: {
    B: { LD: 'Trivial', D: 'Tolerable', ED: 'Moderado' },
    M: { LD: 'Tolerable', D: 'Moderado', ED: 'Importante' },
    A: { LD: 'Moderado', D: 'Importante', ED: 'Intolerable' }
  },
  acciones: {
    Trivial: 'No requiere acción específica.',
    Tolerable: 'No hace falta mejorar la acción preventiva, pero conviene estudiar mejoras sin coste importante y hacer comprobaciones periódicas.',
    Moderado: 'Hay que reducir el riesgo, con medidas implantadas en un plazo determinado.',
    Importante: 'No debería empezarse el trabajo hasta reducir el riesgo. Si el trabajo ya se está haciendo, hay que actuar con urgencia.',
    Intolerable: 'No debe empezarse ni continuar el trabajo hasta reducir el riesgo.'
  },
  comprobarBase: [
    'Estado de mantenimiento y revisiones de equipos e instalaciones',
    'Evaluación de riesgos y planificación preventiva vigentes para esta tarea',
    'Formación e información de los trabajadores implicados',
    'Procedimientos de trabajo, permisos y autorizaciones aplicables',
    'Coordinación de actividades empresariales si intervienen contratas'
  ],
  escenas: [
    {
      id: 'electrico', titulo: 'Cuadro eléctrico o instalación eléctrica', fichas: ['ind-electrico'], listas: ['inspeccion'],
      peligros: [
        { id: 'e1', q: '¿Se ve el cuadro abierto, sin tapa o con partes activas accesibles?', p: 'Partes activas accesibles', forma: 'Contactos eléctricos', cons: 'Electrocución, quemaduras por arco eléctrico', g: 'ED',
          refs: [['ELEC', 'art. 3 y anexo II (trabajos sin tensión)'], ['REBT', '']],
          m: { col: ['Mantener el cuadro cerrado con tapas y envolventes completas', 'Cerradura o llave en poder de personal autorizado'], tec: ['Revisión de la instalación por empresa instaladora autorizada'], proc: ['Trabajar sin tensión aplicando las cinco reglas del RD 614/2001', 'Acceso al cuadro solo por trabajadores autorizados o cualificados'], senal: ['Señal de advertencia de riesgo eléctrico en la puerta'], epi: ['Guantes y pantalla facial aislantes si se trabaja en tensión, según el procedimiento'] },
          comprobar: ['Si el cuadro estaba en tensión', 'Quién tiene autorización para abrirlo'] },
        { id: 'e2', q: '¿Hay cables dañados, empalmes improvisados o conexiones sueltas?', p: 'Cables o conexiones en mal estado', forma: 'Contactos eléctricos', cons: 'Contacto eléctrico indirecto, incendio', g: 'ED',
          refs: [['ELEC', ''], ['REBT', '']],
          m: { elim: ['Retirar de uso el cable o la conexión dañada'], tec: ['Sustituir por material adecuado mediante instalador autorizado', 'Revisiones periódicas de prolongadores y conexiones'], proc: ['Comprobación visual antes de cada uso'] },
          comprobar: ['Existencia y prueba de diferenciales'] },
        { id: 'e3', q: '¿Está obstruido el acceso al cuadro (materiales, cajas, equipos delante)?', p: 'Acceso al cuadro obstruido', forma: 'Contactos eléctricos', cons: 'Retraso en un corte de emergencia, golpes', g: 'D',
          refs: [['LUGARES', 'anexo II (orden, limpieza y mantenimiento)']],
          m: { tec: ['Despejar y delimitar la zona frente al cuadro'], senal: ['Marcar en el suelo la zona que debe quedar libre'] } },
        { id: 'e4', q: '¿Faltan rótulos de circuitos o señal de riesgo eléctrico?', p: 'Falta de identificación y señalización', forma: 'Contactos eléctricos', cons: 'Maniobras erróneas, contacto eléctrico', g: 'D',
          refs: [['SENAL', ''], ['ELEC', '']],
          m: { tec: ['Identificar circuitos y esquema actualizado'], senal: ['Señal de advertencia de riesgo eléctrico'] } },
        { id: 'e5', q: '¿Se ve humedad, agua o polvo acumulado en el cuadro o junto a él?', p: 'Humedad o suciedad en la instalación', forma: 'Contactos eléctricos', cons: 'Derivaciones, contacto eléctrico, incendio', g: 'ED',
          refs: [['REBT', ''], ['ELEC', '']],
          m: { elim: ['Eliminar la entrada de agua'], tec: ['Envolvente con grado de protección adecuado al local', 'Limpieza y mantenimiento por personal cualificado'] },
          comprobar: ['Grado de protección de la envolvente'] }
      ]
    },
    {
      id: 'altura', titulo: 'Trabajos en altura', fichas: ['ind-altura', 'eol-altura'], listas: ['inspeccion'],
      peligros: [
        { id: 'a1', q: '¿Hay bordes, plataformas o huecos sin barandilla ni otra protección?', p: 'Bordes o huecos desprotegidos', forma: 'Caída de personas a distinto nivel', cons: 'Fracturas, lesiones graves o mortales', g: 'ED',
          refs: [['LUGARES', 'anexo I (suelos, aberturas, desniveles y barandillas)'], ['EQUIPOS', 'anexo II, apdo. 4 (trabajos temporales en altura)']],
          m: { elim: ['Hacer la tarea desde el suelo o con medios que eviten subir'], col: ['Barandilla con listón intermedio y rodapié', 'Tapar huecos con protección resistente y fijada'], proc: ['Acceso solo con la protección colocada'], senal: ['Delimitar y señalizar la zona'], epi: ['Arnés con sistema anticaídas a un anclaje adecuado si no cabe protección colectiva'] },
          comprobar: ['Altura del desnivel', 'Resistencia de la barandilla o de la tapa'] },
        { id: 'a2', q: '¿Se usa una escalera de mano? ¿Parece en mal estado, mal apoyada o usada para un trabajo largo?', p: 'Uso inadecuado de escalera de mano', forma: 'Caída de personas a distinto nivel', cons: 'Fracturas, contusiones', g: 'D',
          refs: [['EQUIPOS', 'anexo II, apdo. 4 (escaleras de mano)']],
          m: { elim: ['Sustituir por plataforma elevadora o andamio en trabajos largos o con esfuerzo'], tec: ['Retirar escaleras dañadas', 'Revisión periódica de escaleras'], proc: ['Apoyo estable, inclinación correcta y tres puntos de apoyo'] } },
        { id: 'a3', q: '¿Hay personas trabajando en altura sin arnés o sin anclaje visible?', p: 'Trabajo en altura sin protección individual visible', forma: 'Caída de personas a distinto nivel', cons: 'Lesiones graves o mortales', g: 'ED',
          refs: [['EPI', ''], ['EQUIPOS', 'anexo II, apdo. 4']],
          m: { col: ['Priorizar barandillas, redes o plataformas'], proc: ['Permiso de trabajo en altura y plan de rescate'], epi: ['Arnés y sistema anticaídas certificados, revisados y anclados'] },
          comprobar: ['Formación en trabajos en altura y en rescate', 'Puntos de anclaje certificados y revisados'] },
        { id: 'a4', q: '¿Hay herramientas o materiales sueltos en altura sobre una zona de paso?', p: 'Objetos sueltos en altura', forma: 'Caída de objetos desprendidos', cons: 'Golpes en la cabeza, contusiones', g: 'D',
          refs: [['LUGARES', 'anexo I']],
          m: { col: ['Rodapiés y redes o lonas de recogida'], tec: ['Atar las herramientas', 'Delimitar la zona inferior'], senal: ['Señal de caída de objetos'], epi: ['Casco de protección en la zona inferior'] } },
        { id: 'a5', q: '¿Se ve un andamio o plataforma elevadora? ¿Falta alguna protección o parece mal montado?', p: 'Andamio o plataforma con deficiencias', forma: 'Caída de personas a distinto nivel', cons: 'Caída de altura, vuelco', g: 'ED',
          refs: [['EQUIPOS', 'anexo II, apdo. 4 (andamios)']],
          m: { tec: ['Montaje y revisión por personal formado según su plan o instrucciones'], proc: ['No usarlo hasta corregir la deficiencia'] },
          comprobar: ['Plan de montaje o instrucciones del fabricante', 'Revisión del andamio antes de su uso'] }
      ]
    },
    {
      id: 'almacen', titulo: 'Zona de almacenamiento', fichas: ['ind-cargas'], listas: ['inspeccion'],
      peligros: [
        { id: 's1', q: '¿Hay estanterías sobrecargadas, dañadas, inclinadas o sin anclar?', p: 'Estanterías en mal estado o sobrecargadas', forma: 'Caída de objetos por desplome o derrumbamiento', cons: 'Aplastamiento, golpes', g: 'ED',
          refs: [['LUGARES', 'anexo I'], ['EQUIPOS', '']],
          m: { tec: ['Anclar estanterías y respetar la carga máxima', 'Revisión periódica de estanterías'], proc: ['Retirar de uso los tramos dañados'], senal: ['Placa de carga máxima visible'] },
          comprobar: ['Carga máxima de diseño', 'Registro de inspecciones de las estanterías'] },
        { id: 's2', q: '¿Hay materiales apilados en altura de forma inestable?', p: 'Apilamiento inestable', forma: 'Caída de objetos por desplome o derrumbamiento', cons: 'Golpes, aplastamiento', g: 'D',
          refs: [['LUGARES', 'anexo II']],
          m: { tec: ['Limitar la altura de apilado', 'Usar estanterías o contenedores'], proc: ['Normas de apilado'] } },
        { id: 's3', q: '¿Se manipulan a mano cargas pesadas o voluminosas?', p: 'Manipulación manual de cargas', forma: 'Sobreesfuerzos', cons: 'Lesiones dorsolumbares', g: 'D',
          refs: [['CARGAS', '']],
          m: { elim: ['Medios mecánicos de manipulación'], tec: ['Reducir el peso o el tamaño de las cargas', 'Colocar lo pesado a la altura de la cintura'], proc: ['Formación en manipulación de cargas'] },
          comprobar: ['Peso real de las cargas y frecuencia de manipulación'] },
        { id: 's4', q: '¿Comparten espacio carretillas o vehículos y peatones sin separación?', p: 'Tránsito mixto de vehículos y peatones', forma: 'Atropellos o golpes con vehículos', cons: 'Atropello, golpes', g: 'ED',
          refs: [['LUGARES', 'anexo I (vías de circulación)'], ['EQUIPOS', 'anexo II']],
          m: { col: ['Separar físicamente vías de peatones y de vehículos'], tec: ['Espejos y limitación de velocidad'], senal: ['Marcar en el suelo las vías de peatones', 'Señales de circulación'] },
          comprobar: ['Autorización y formación de los conductores de carretilla'] }
      ]
    },
    {
      id: 'maquinas', titulo: 'Equipos de trabajo y máquinas', fichas: ['ind-mecanicos'], listas: ['inspeccion'],
      peligros: [
        { id: 'q1', q: '¿Faltan resguardos o protecciones en partes móviles (transmisiones, rodillos, poleas, ejes)?', p: 'Partes móviles sin resguardo', forma: 'Atrapamiento por o entre objetos', cons: 'Atrapamiento, amputación', g: 'ED',
          refs: [['EQUIPOS', 'anexo I (disposiciones mínimas de los equipos)'], ['MAQUINAS', '']],
          m: { col: ['Instalar resguardos fijos o con enclavamiento'], tec: ['Adecuación del equipo al anexo I del RD 1215/1997'], proc: ['Consignación antes de intervenir'], senal: ['Señal de riesgo de atrapamiento'] },
          comprobar: ['Marcado CE o puesta en conformidad del equipo', 'Funcionamiento de los enclavamientos'] },
        { id: 'q2', q: '¿La parada de emergencia no se ve, está tapada o es difícil de alcanzar?', p: 'Parada de emergencia inaccesible', forma: 'Atrapamiento por o entre objetos', cons: 'Agravamiento de un accidente', g: 'ED',
          refs: [['EQUIPOS', 'anexo I']],
          m: { tec: ['Dejar accesibles las paradas de emergencia', 'Probarlas periódicamente'] },
          comprobar: ['Que la parada de emergencia funciona'] },
        { id: 'q3', q: '¿Se ve alguna herramienta dañada o usada para algo distinto de su función?', p: 'Herramientas en mal estado o mal usadas', forma: 'Golpes o cortes por objetos o herramientas', cons: 'Cortes, golpes', g: 'D',
          refs: [['EQUIPOS', 'anexo II']],
          m: { elim: ['Retirar las herramientas dañadas'], tec: ['Revisión periódica de herramientas'], proc: ['Usar cada herramienta para su función'], epi: ['Guantes adecuados al riesgo'] } },
        { id: 'q4', q: '¿Hay riesgo de proyección de partículas (amoladora, esmeril, taladro) sin pantalla?', p: 'Proyección de partículas', forma: 'Proyección de fragmentos o partículas', cons: 'Lesiones oculares', g: 'D',
          refs: [['EQUIPOS', 'anexo I'], ['EPI', '']],
          m: { col: ['Pantallas o mamparas de protección'], epi: ['Gafas o pantalla facial'] } },
        { id: 'q5', q: '¿Hay equipos de elevación (puente grúa, polipasto, eslingas) que parezcan en mal estado o sin carga máxima indicada?', p: 'Equipos de elevación con deficiencias', forma: 'Caída de objetos en manipulación', cons: 'Aplastamiento, golpes', g: 'ED',
          refs: [['EQUIPOS', 'anexo I y anexo II']],
          m: { elim: ['Retirar eslingas o accesorios dañados'], tec: ['Revisiones periódicas registradas'], proc: ['No situarse bajo cargas suspendidas'], senal: ['Carga máxima visible'] },
          comprobar: ['Revisiones e inspecciones reglamentarias de los equipos de elevación'] }
      ]
    },
    {
      id: 'orden', titulo: 'Orden y limpieza', fichas: ['ind-peligros'], listas: ['inspeccion'],
      peligros: [
        { id: 'o1', q: '¿Hay objetos, cables o materiales en el suelo de las zonas de paso?', p: 'Objetos en zonas de paso', forma: 'Caída de personas al mismo nivel', cons: 'Torceduras, contusiones, fracturas', g: 'D',
          refs: [['LUGARES', 'anexo II (orden, limpieza y mantenimiento)']],
          m: { tec: ['Retirar materiales y canalizar cables', 'Zonas definidas de almacenamiento'], proc: ['Limpieza al terminar cada tarea'] } },
        { id: 'o2', q: '¿Se ven derrames de aceite, agua u otros líquidos en el suelo?', p: 'Suelo resbaladizo', forma: 'Caída de personas al mismo nivel', cons: 'Contusiones, fracturas', g: 'D',
          refs: [['LUGARES', 'anexo I y anexo II']],
          m: { elim: ['Eliminar la fuga en origen'], tec: ['Absorbentes y limpieza inmediata'], senal: ['Señalizar suelo mojado mientras dure'] } },
        { id: 'o3', q: '¿Hay residuos acumulados o mezclados fuera de sus contenedores?', p: 'Residuos acumulados', forma: 'Incendios', cons: 'Incendio, cortes, exposición a sustancias', g: 'D',
          refs: [['LUGARES', 'anexo II']],
          m: { tec: ['Contenedores identificados y retirada periódica'], proc: ['Separación de residuos peligrosos'] } },
        { id: 'o4', q: '¿La iluminación parece insuficiente para la tarea o la zona?', p: 'Iluminación insuficiente', forma: 'Iluminación inadecuada', cons: 'Caídas, golpes, fatiga visual', g: 'LD',
          refs: [['LUGARES', 'anexo IV (iluminación)']],
          m: { tec: ['Mejorar o reparar la iluminación'] },
          comprobar: ['Medición del nivel de iluminación con luxómetro'] }
      ]
    },
    {
      id: 'senalizacion', titulo: 'Señalización de seguridad', fichas: ['ind-senal'], listas: ['inspeccion'],
      peligros: [
        { id: 'g1', q: '¿Falta señalización en un riesgo que no se ha podido evitar (desnivel, obstáculo, riesgo eléctrico, uso obligatorio de EPI)?', p: 'Riesgo sin señalizar', forma: 'Otro', cons: 'Accidentes por desconocimiento del riesgo', g: 'D',
          refs: [['SENAL', '']],
          m: { senal: ['Colocar la señal adecuada al riesgo'], proc: ['Informar a los trabajadores del significado de las señales'] } },
        { id: 'g2', q: '¿Hay señales deterioradas, tapadas, mal situadas o que no se ven bien?', p: 'Señales deterioradas o poco visibles', forma: 'Otro', cons: 'Señalización ineficaz', g: 'LD',
          refs: [['SENAL', '']],
          m: { tec: ['Sustituir o recolocar las señales', 'Revisión periódica de la señalización'] } },
        { id: 'g3', q: '¿Faltan señales de evacuación o de equipos contra incendios?', p: 'Evacuación o medios de extinción sin señalizar', forma: 'Incendios', cons: 'Retraso en la evacuación o en la intervención', g: 'ED',
          refs: [['SENAL', ''], ['RIPCI', '']],
          m: { senal: ['Señalizar recorridos, salidas y equipos contra incendios'] },
          comprobar: ['Si las señales son fotoluminiscentes y si hay alumbrado de emergencia'] }
      ]
    },
    {
      id: 'protecciones', titulo: 'EPI y protección colectiva', fichas: ['ind-epi'], listas: ['inspeccion'],
      peligros: [
        { id: 'p1', q: '¿Hay trabajadores sin el EPI que parece necesario (casco, gafas, guantes, calzado, protección auditiva)?', p: 'EPI no utilizado', forma: 'Otro', cons: 'Depende del riesgo que el EPI debía cubrir', g: 'D',
          refs: [['EPI', ''], ['LPRL', 'art. 17 (equipos de trabajo y medios de protección)']],
          m: { col: ['Comprobar primero si se puede proteger de forma colectiva'], proc: ['Informar sobre el uso obligatorio y vigilarlo'], senal: ['Señal de obligación de uso del EPI'], epi: ['Entregar el EPI adecuado, con registro de entrega'] },
          comprobar: ['Qué EPI exige la evaluación de riesgos para esa tarea', 'Registro de entrega de EPI'] },
        { id: 'p2', q: '¿Se ve algún EPI deteriorado o mal ajustado?', p: 'EPI en mal estado', forma: 'Otro', cons: 'Protección ineficaz', g: 'D',
          refs: [['EPI', '']],
          m: { tec: ['Sustituir el EPI y revisar su caducidad'], proc: ['Instrucciones de uso, mantenimiento y almacenamiento'] } },
        { id: 'p3', q: '¿Falta o está retirada una protección colectiva (barandilla, resguardo, red, tapa de hueco)?', p: 'Protección colectiva retirada', forma: 'Otro', cons: 'Exposición directa al riesgo', g: 'ED',
          refs: [['LPRL', 'art. 15 (principios de la acción preventiva)'], ['LUGARES', 'anexo I']],
          m: { col: ['Reponer la protección antes de seguir trabajando'], proc: ['Autorizar y controlar las retiradas temporales'] } }
      ]
    },
    {
      id: 'vias', titulo: 'Vías de circulación y evacuación', fichas: ['emg-evacuacion'], listas: ['inspeccion'],
      peligros: [
        { id: 'v1', q: '¿Hay salidas o recorridos de evacuación bloqueados o cerrados con llave?', p: 'Evacuación obstruida', forma: 'Otro', cons: 'Atrapamiento en una emergencia', g: 'ED',
          refs: [['LUGARES', 'anexo I (vías y salidas de evacuación)'], ['LPRL', 'art. 20 (medidas de emergencia)']],
          m: { tec: ['Despejar y mantener libres los recorridos', 'Puertas de evacuación que se abran fácilmente desde dentro'], senal: ['Señalizar recorridos y salidas'] } },
        { id: 'v2', q: '¿Las vías de paso son estrechas, irregulares o tienen desniveles sin señalizar?', p: 'Vías de paso inadecuadas', forma: 'Caída de personas al mismo nivel', cons: 'Caídas, golpes', g: 'D',
          refs: [['LUGARES', 'anexo I']],
          m: { tec: ['Reparar el pavimento y eliminar desniveles'], senal: ['Señalizar obstáculos y desniveles'] } },
        { id: 'v3', q: '¿Hay obstáculos a la altura de la cabeza o elementos que sobresalen?', p: 'Obstáculos en las vías', forma: 'Choques contra objetos inmóviles', cons: 'Golpes', g: 'LD',
          refs: [['LUGARES', 'anexo I'], ['SENAL', '']],
          m: { elim: ['Retirar o reubicar el obstáculo'], senal: ['Señalizar con franjas amarillas y negras'] } }
      ]
    },
    {
      id: 'emergencias', titulo: 'Emergencias y protección contra incendios', fichas: ['emg-medios', 'ind-incendios'], listas: ['inspeccion'],
      peligros: [
        { id: 'x1', q: '¿Hay extintores tapados, sin señalizar, fuera de su soporte o con aspecto de no estar revisados?', p: 'Medios de extinción no operativos o inaccesibles', forma: 'Incendios', cons: 'Propagación de un incendio', g: 'ED',
          refs: [['RIPCI', ''], ['LPRL', 'art. 20']],
          m: { tec: ['Despejar y señalizar los extintores', 'Mantenimiento por empresa habilitada'] },
          comprobar: ['Etiqueta de revisión y fecha del último mantenimiento'] },
        { id: 'x2', q: '¿Hay materiales combustibles junto a fuentes de calor o de ignición?', p: 'Combustibles cerca de fuentes de ignición', forma: 'Incendios', cons: 'Incendio, quemaduras', g: 'ED',
          refs: [['LPRL', 'art. 20'], ['RSCIEI', '']],
          m: { elim: ['Separar o retirar los combustibles'], proc: ['Permiso de trabajos en caliente cuando proceda'] } },
        { id: 'x3', q: '¿Falta botiquín, lavaojos o ducha de emergencia donde parecería necesario?', p: 'Primeros auxilios no disponibles', forma: 'Otro', cons: 'Agravamiento de lesiones', g: 'D',
          refs: [['LUGARES', 'anexo VI (material y locales de primeros auxilios)']],
          m: { tec: ['Disponer del material de primeros auxilios y revisarlo'] },
          comprobar: ['Contenido y revisión del botiquín'] },
        { id: 'x4', q: '¿No se ve alumbrado de emergencia en recorridos o salidas?', p: 'Falta de alumbrado de emergencia', forma: 'Caída de personas al mismo nivel', cons: 'Caídas o retrasos durante la evacuación', g: 'D',
          refs: [['LUGARES', 'anexo I']],
          m: { tec: ['Instalar o reparar el alumbrado de emergencia y probarlo periódicamente'] } }
      ]
    },
    {
      id: 'quimicos', titulo: 'Productos químicos', fichas: ['ind-quimicos'], listas: ['inspeccion'],
      peligros: [
        { id: 'c1', q: '¿Hay envases sin etiqueta, con la etiqueta ilegible o productos trasvasados a envases de bebida?', p: 'Productos sin etiquetar', forma: 'Exposición a sustancias nocivas o tóxicas', cons: 'Intoxicación, quemaduras químicas', g: 'ED',
          refs: [['CLP', ''], ['QUIMICOS', '']],
          m: { elim: ['Retirar los envases no identificados'], tec: ['Etiquetar todos los envases, también los de trasvase'], proc: ['Prohibir envases de alimentos o bebidas'] },
          comprobar: ['Fichas de datos de seguridad disponibles'] },
        { id: 'c2', q: '¿Hay productos almacenados sin cubeto, mezclando incompatibles o en cantidad excesiva en el puesto?', p: 'Almacenamiento inadecuado de productos químicos', forma: 'Incendios', cons: 'Derrames, reacciones peligrosas, incendio', g: 'ED',
          refs: [['QUIMICOS', ''], ['CLP', '']],
          m: { tec: ['Cubetos de retención', 'Separar incompatibles', 'Limitar la cantidad en el puesto'] } },
        { id: 'c3', q: '¿Se trasvasan o usan productos sin ventilación o extracción visible?', p: 'Exposición por inhalación', forma: 'Exposición a sustancias nocivas o tóxicas', cons: 'Intoxicación, irritación respiratoria', g: 'D',
          refs: [['QUIMICOS', '']],
          m: { elim: ['Sustituir por un producto menos peligroso'], col: ['Extracción localizada o ventilación'], epi: ['Protección respiratoria adecuada al contaminante'] },
          comprobar: ['Evaluación higiénica y, si procede, mediciones'] },
        { id: 'c4', q: '¿Falta kit antiderrame o lavaojos cerca de donde se manipulan los productos?', p: 'Sin medios ante derrames o salpicaduras', forma: 'Contacto con sustancias cáusticas o corrosivas', cons: 'Quemaduras químicas, contaminación', g: 'D',
          refs: [['QUIMICOS', '']],
          m: { tec: ['Kit antiderrame y lavaojos accesibles'] } }
      ]
    },
    {
      id: 'otra', titulo: 'Otra situación', fichas: ['ind-peligros'], listas: ['inspeccion', 'observacion'],
      peligros: []
    }
  ]
};
