/* CHECKLISTS
   Cada elemento es ['identificador', 'texto']. El identificador no se repite dentro de la lista.
   Si cambias el texto de un elemento, puedes mantener su identificador. */
PRL.checklists.push(
  {
    id: 'visita',
    titulo: 'Preparación de visitas',
    descripcion: 'Antes de acompañar a un técnico a una instalación o a un parque.',
    aviso: 'Las normas de acceso, EPI obligatorios y requisitos de formación los fija la empresa y el titular de la instalación.',
    grupos: [
      { titulo: 'Antes del día', items: [
        ['v1', 'Objetivo de la visita claro (inspección, toma de datos, simulacro, reunión)'],
        ['v2', 'Autorización de acceso tramitada por la empresa (CAE del cliente)'],
        ['v3', 'Información de riesgos del centro y normas de acceso recibidas'],
        ['v4', 'Documentación previa revisada (evaluación, informe anterior, medidas pendientes)'],
        ['v5', 'Formato de toma de datos o checklist preparado'],
        ['v6', 'Ruta, hora, punto de encuentro y persona de contacto confirmados'],
        ['v7', 'Previsión meteorológica consultada']
      ] },
      { titulo: 'Equipo personal', items: [
        ['v8', 'EPI exigidos (calzado, casco, chaleco, gafas, guantes, protección auditiva)'],
        ['v9', 'Ropa adecuada al tiempo'],
        ['v10', 'Móvil cargado, batería externa y teléfonos de emergencia'],
        ['v11', 'Libreta, bolígrafo y, si procede, cámara'],
        ['v12', 'Autorización de fotografías confirmada (si no, no se hacen fotos)']
      ] },
      { titulo: 'En la llegada', items: [
        ['v13', 'Registro de entrada y acogida o charla de seguridad'],
        ['v14', 'Punto de reunión y señal de alarma identificados'],
        ['v15', 'Zonas restringidas identificadas: no acceder sin acompañante autorizado']
      ] }
    ]
  },
  {
    id: 'inspeccion',
    titulo: 'Inspección de seguridad',
    descripcion: 'Guía general para una inspección o visita de seguridad. Elimina lo que no aplique.',
    aviso: 'Usa el formato de inspección de la empresa cuando exista. Esta lista es de apoyo.',
    grupos: [
      { titulo: 'Lugar de trabajo', items: [
        ['i1', 'Orden y limpieza; vías de circulación libres'],
        ['i2', 'Suelos sin deslizamientos ni desniveles sin proteger'],
        ['i3', 'Huecos, aberturas y bordes protegidos (barandillas, trampillas cerradas)'],
        ['i4', 'Iluminación suficiente'],
        ['i5', 'Señalización de seguridad adecuada y visible']
      ] },
      { titulo: 'Trabajos en altura', items: [
        ['i6', 'Líneas de vida y puntos de anclaje con revisión vigente'],
        ['i7', 'Arneses y equipos anticaídas revisados y en buen estado'],
        ['i8', 'Escaleras y plataformas en buen estado'],
        ['i9', 'Kit de rescate disponible y completo'],
        ['i10', 'Elevador de servicio con revisión vigente (si existe)']
      ] },
      { titulo: 'Electricidad y energías', items: [
        ['i11', 'Cuadros eléctricos cerrados y señalizados'],
        ['i12', 'Cables y conexiones sin daños'],
        ['i13', 'Medios de consignación disponibles (candados, tarjetas)'],
        ['i14', 'Dispositivo de bloqueo de rotor operativo (aerogeneradores)']
      ] },
      { titulo: 'Equipos y máquinas', items: [
        ['i15', 'Resguardos y protecciones colocados'],
        ['i16', 'Paradas de emergencia accesibles'],
        ['i17', 'Herramientas en buen estado'],
        ['i18', 'Equipos de elevación y accesorios con revisión vigente']
      ] },
      { titulo: 'Productos químicos y residuos', items: [
        ['i19', 'Envases etiquetados (CLP)'],
        ['i20', 'Fichas de datos de seguridad disponibles'],
        ['i21', 'Almacenamiento con cubeto y separación de incompatibles'],
        ['i22', 'Kit antiderrame disponible'],
        ['i23', 'Residuos peligrosos separados e identificados']
      ] },
      { titulo: 'Emergencias', items: [
        ['i24', 'Extintores accesibles, señalizados y con revisión vigente'],
        ['i25', 'Alumbrado de emergencia operativo'],
        ['i26', 'Vías de evacuación y salidas libres'],
        ['i27', 'Botiquín completo y en fecha'],
        ['i28', 'Teléfonos de emergencia visibles']
      ] },
      { titulo: 'EPI y personas', items: [
        ['i29', 'Trabajadores usan los EPI exigidos'],
        ['i30', 'EPI en buen estado y almacenados correctamente'],
        ['i31', 'Permisos de trabajo vigentes para las tareas que lo requieren']
      ] }
    ]
  },
  {
    id: 'observacion',
    titulo: 'Observación preventiva',
    descripcion: 'Observación de una tarea en curso, centrada en comportamientos y condiciones.',
    aviso: 'Las observaciones se hacen según el programa de la empresa y sin identificar a personas en tus notas.',
    grupos: [
      { titulo: 'Preparación', items: [
        ['o1', 'Tarea y procedimiento aplicable identificados'],
        ['o2', 'Permiso de observar a los trabajadores (presentarse y explicar el objetivo)']
      ] },
      { titulo: 'Qué observar', items: [
        ['o3', 'Se sigue el procedimiento o la instrucción de trabajo'],
        ['o4', 'Charla previa o análisis de riesgos de la tarea realizado'],
        ['o5', 'EPI correctos y bien usados'],
        ['o6', 'Posturas y manipulación de cargas adecuadas'],
        ['o7', 'Herramientas y equipos adecuados a la tarea'],
        ['o8', 'Orden en la zona de trabajo'],
        ['o9', 'Energías consignadas cuando procede'],
        ['o10', 'Comunicación entre los trabajadores y con el control'],
        ['o11', 'Atención a terceros y a la zona de influencia']
      ] },
      { titulo: 'Cierre', items: [
        ['o12', 'Reconocer lo que se hace bien'],
        ['o13', 'Comentar lo mejorable de forma constructiva'],
        ['o14', 'Anotar condiciones inseguras para el registro de medidas'],
        ['o15', 'Registrar la observación de forma anónima']
      ] }
    ]
  },
  {
    id: 'simulacro',
    titulo: 'Simulacro',
    descripcion: 'Preparación, ejecución y cierre de un simulacro o ejercicio.',
    aviso: 'El alcance, la fecha y el escenario los aprueba el titular del plan.',
    grupos: [
      { titulo: 'Preparación', items: [
        ['s1', 'Objetivos medibles definidos'],
        ['s2', 'Escenario basado en los riesgos del plan'],
        ['s3', 'Tipo decidido (parcial o general, anunciado o no)'],
        ['s4', 'Roles asignados: director, controlador, observadores, víctimas simuladas'],
        ['s5', 'Guion con cronología prevista'],
        ['s6', 'Formatos de observación y relojes sincronizados'],
        ['s7', 'Medidas de seguridad del propio simulacro y palabra clave de parada'],
        ['s8', 'Avisos previos (112 si se llama, centro de control, vecinos, titular)'],
        ['s9', 'Reunión previa con observadores']
      ] },
      { titulo: 'Ejecución', items: [
        ['s10', 'Inicio registrado'],
        ['s11', 'Hitos cronometrados (detección, alerta, alarma, 112, recuento)'],
        ['s12', 'Observaciones anotadas con hora'],
        ['s13', 'Recuento en el punto de reunión'],
        ['s14', 'Fin del simulacro comunicado a todos']
      ] },
      { titulo: 'Cierre', items: [
        ['s15', 'Reunión de valoración en caliente'],
        ['s16', 'Indicadores calculados'],
        ['s17', 'Informe redactado'],
        ['s18', 'Acciones correctoras con responsable y plazo'],
        ['s19', 'Actualización del plan si procede'],
        ['s20', 'Registro del simulacro archivado']
      ] }
    ]
  },
  {
    id: 'documentacion',
    titulo: 'Revisión de documentación (CAE)',
    descripcion: 'Revisión de un expediente de contrata en la plataforma CAE.',
    aviso: 'Los documentos exigidos y los criterios de validación los fija el procedimiento CAE del cliente.',
    grupos: [
      { titulo: 'Empresa', items: [
        ['d1', 'Modalidad preventiva y concierto vigentes'],
        ['d2', 'Evaluación de riesgos que cubre las tareas contratadas'],
        ['d3', 'Planificación preventiva'],
        ['d4', 'Procedimientos de trabajo de las tareas de riesgo'],
        ['d5', 'Seguro de responsabilidad civil vigente'],
        ['d6', 'Certificados de estar al corriente (si se exigen)'],
        ['d7', 'REA y libro de subcontratación (en obras)']
      ] },
      { titulo: 'Trabajadores', items: [
        ['d8', 'Alta en la Seguridad Social'],
        ['d9', 'Formación PRL del puesto'],
        ['d10', 'Formación específica exigida (GWO, eléctrica, equipos)'],
        ['d11', 'Aptitud médica vigente (sin datos clínicos)'],
        ['d12', 'Entrega de EPI e información de riesgos'],
        ['d13', 'Autorizaciones necesarias (RD 614/2001, equipos)']
      ] },
      { titulo: 'Equipos', items: [
        ['d14', 'Marcado CE o adecuación al RD 1215/1997'],
        ['d15', 'Revisiones e inspecciones al día'],
        ['d16', 'Seguro e ITV de vehículos']
      ] },
      { titulo: 'Resultado', items: [
        ['d17', 'Vigencias comprobadas para todo el periodo del trabajo'],
        ['d18', 'Coherencia entre tareas, formación y aptitud'],
        ['d19', 'Subsanación solicitada por escrito si falta algo'],
        ['d20', 'Estado final registrado']
      ] }
    ]
  },
  {
    id: 'medidas',
    titulo: 'Seguimiento de medidas correctoras',
    descripcion: 'Comprobaciones para cerrar bien una medida correctora.',
    aviso: 'La planificación oficial y su seguimiento los gestiona la empresa.',
    grupos: [
      { titulo: 'Definición', items: [
        ['m1', 'Deficiencia descrita de forma concreta y genérica (sin nombres)'],
        ['m2', 'Riesgo asociado y nivel o prioridad'],
        ['m3', 'Medida concreta (qué, dónde, cómo)'],
        ['m4', 'Tipo de medida según la jerarquía de control'],
        ['m5', 'Responsable (cargo) y plazo']
      ] },
      { titulo: 'Seguimiento', items: [
        ['m6', 'Revisión del estado en la fecha prevista'],
        ['m7', 'Evidencia de ejecución (foto autorizada, factura, registro)'],
        ['m8', 'Comprobación de eficacia en campo'],
        ['m9', 'Riesgos nuevos introducidos por la medida revisados'],
        ['m10', 'Actualización de la evaluación o del procedimiento si procede'],
        ['m11', 'Cierre registrado con fecha']
      ] }
    ]
  }
);
