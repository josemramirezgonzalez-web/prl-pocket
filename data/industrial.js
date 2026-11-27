/* MÓDULO: PRL INDUSTRIAL */
PRL.modulo({
  id: 'industrial',
  titulo: 'PRL industrial',
  icono: '⚙',
  descripcion: 'Evaluación de riesgos, peligros, medidas, EPI, permisos de trabajo, altura, electricidad, riesgos mecánicos, cargas, químicos, ruido, incendios y señalización.',
  listas: ['inspeccion', 'observacion', 'medidas'],
  fichas: [
    {
      id: 'ind-evaluacion',
      titulo: 'Evaluación de riesgos',
      resumen: 'Obligación, contenido, método general del INSST y cuándo revisar.',
      tipos: ['ley', 'tecnica'],
      texto: `
> LEY: Art. 16 LPRL: plan de prevención, evaluación de riesgos y planificación de la actividad preventiva. RD 39/1997, arts. 3 a 7: concepto, contenido, procedimiento, revisión y documentación.

## Fases
1. Identificación del puesto, tareas y trabajadores (incluidos los especialmente sensibles, art. 25 LPRL; maternidad, art. 26; menores, art. 27).
2. Identificación de peligros.
3. Estimación del riesgo: probabilidad y severidad.
4. Valoración: ¿es tolerable?
5. Si no lo es: medidas en la planificación.

## Método general del INSST (orientativo)
| Probabilidad \\ Consecuencias | Ligeramente dañino | Dañino | Extremadamente dañino |
|---|---|---|---|
| Baja | Trivial | Tolerable | Moderado |
| Media | Tolerable | Moderado | Importante |
| Alta | Moderado | Importante | Intolerable |

> TÉCNICA: Es un método simplificado de amplio uso. Para riesgos higiénicos (ruido, químicos, estrés térmico) y ergonómicos se necesitan métodos específicos o mediciones. NTP 330 trata un sistema simplificado de evaluación de riesgos de accidente.

## Cuándo revisar (RD 39/1997, art. 6)
- Cambios en equipos, sustancias, tecnologías o lugares de trabajo.
- Incorporación de trabajadores especialmente sensibles.
- Daños a la salud detectados.
- Controles periódicos que revelen medidas inadecuadas.
- Periodicidad acordada con los representantes de los trabajadores.

> AVISO: Una evaluación la firma personal con la cualificación del RD 39/1997 (nivel básico, intermedio o superior según la tarea). En prácticas, colaboras.
`,
      normas: ['LPRL', 'RSP']
    },
    {
      id: 'ind-peligros',
      titulo: 'Identificación de peligros',
      resumen: 'Lista guía de peligros por familias para no dejarse ninguno en una visita.',
      tipos: ['tecnica'],
      texto: `
## Seguridad
- Caídas al mismo y a distinto nivel; caída de objetos.
- Golpes, cortes, atrapamientos, proyecciones.
- Contactos eléctricos y arco.
- Incendio y explosión (ATEX).
- Atropellos, vuelcos, choques de vehículos.
- Contactos térmicos.

## Higiene
- Agentes químicos (inhalación, contacto, ingestión).
- Agentes físicos: ruido, vibraciones, ambiente térmico, radiaciones, iluminación.
- Agentes biológicos.

## Ergonomía y psicosociología
- Manipulación de cargas, posturas forzadas, movimientos repetitivos.
- Pantallas de visualización.
- Carga mental, turnos, trabajo aislado, organización del trabajo.

## Fuentes de información
- Observación directa y conversación con los trabajadores.
- Fichas de seguridad de productos y manuales de equipos.
- Registro de accidentes e incidentes.
- Evaluaciones anteriores y planificación pendiente.

> TÉCNICA: Pregunta siempre «¿qué tarea poco frecuente se hace aquí?»: mantenimiento, limpieza y averías concentran gran parte de los accidentes graves.
`,
      normas: ['LPRL'],
      listas: ['observacion']
    },
    {
      id: 'ind-medidas',
      titulo: 'Medidas preventivas y planificación',
      resumen: 'Jerarquía de control y contenido mínimo de la planificación preventiva.',
      tipos: ['ley', 'tecnica'],
      texto: `
## Jerarquía de control
1. Eliminar el peligro.
2. Sustituir por algo menos peligroso.
3. Controles de ingeniería y protección colectiva.
4. Medidas organizativas: procedimientos, permisos, formación, señalización, rotación.
5. EPI como último recurso o complemento.

> LEY: Art. 15 LPRL: principios de la acción preventiva. Art. 17.2: los EPI se usan cuando los riesgos no se puedan evitar o limitar suficientemente por medios técnicos de protección colectiva o por organización del trabajo.

> LEY: RD 39/1997, arts. 8 y 9: la planificación incluye medios humanos y materiales, recursos económicos, plazos, responsables, prioridades según magnitud del riesgo, y su seguimiento.

## Formato de una medida bien escrita
| Campo | Ejemplo genérico |
|---|---|
| Riesgo | Caída a distinto nivel por hueco de trampilla abierta |
| Medida | Instalar cierre automático o barandilla perimetral en la trampilla |
| Tipo | Protección colectiva |
| Responsable | Responsable de mantenimiento (cargo) |
| Plazo | Fecha concreta |
| Prioridad | Según nivel de riesgo |
| Comprobación de eficacia | Verificación en la siguiente inspección |
`,
      normas: ['LPRL', 'RSP'],
      listas: ['medidas']
    },
    {
      id: 'ind-epi',
      titulo: 'Equipos de protección individual',
      resumen: 'Selección, categorías, marcado, entrega y registro de EPI.',
      tipos: ['ley', 'tecnica', 'empresa'],
      texto: `
> LEY: RD 773/1997: el empresario determina los puestos que requieren EPI, los elige, los entrega gratuitamente, vela por su uso y mantenimiento e informa y forma. Anexos con listas orientativas de EPI por actividad.

> LEY: Reglamento (UE) 2016/425: requisitos de comercialización. Categorías I (riesgos mínimos), II (intermedia) y III (riesgos que pueden causar consecuencias muy graves, como caídas de altura, agentes químicos peligrosos o arco eléctrico).

## Selección
1. Riesgo que hay que cubrir y su nivel.
2. Norma técnica que debe cumplir (por ejemplo, UNE-EN 397 cascos, UNE-EN ISO 20345 calzado, UNE-EN 166 ojos, UNE-EN 352 protectores auditivos, UNE-EN 388 guantes frente a riesgos mecánicos).
3. Compatibilidad entre EPI y con la tarea.
4. Ajuste y comodidad del usuario.
5. Folleto informativo del fabricante.

## Comprobaciones
- Marcado CE y declaración UE de conformidad.
- Registro de entrega firmado.
- Instrucciones de uso disponibles.
- Fecha de caducidad o vida útil (cascos, arneses).
- Revisión periódica cuando lo exija el fabricante.

> EMPRESA: Catálogo de EPI homologado por la empresa y formato del registro de entrega.
`,
      normas: ['EPI', 'EPI_UE'],
      listas: ['inspeccion']
    },
    {
      id: 'ind-permisos',
      titulo: 'Permisos de trabajo',
      resumen: 'Qué es un permiso de trabajo, cuándo se usa y qué contiene.',
      tipos: ['tecnica', 'empresa'],
      texto: `
## Concepto
Documento que autoriza por escrito un trabajo no rutinario o de alto riesgo, después de comprobar que se han adoptado las medidas necesarias.

## Trabajos que suelen requerirlo
- Trabajos en caliente (soldadura, corte, esmerilado) fuera de zonas preparadas.
- Entrada en espacios confinados.
- Trabajos eléctricos y descargos.
- Trabajos en altura especiales o fuera de protecciones.
- Trabajos en atmósferas explosivas.
- Excavaciones, izados críticos, trabajos con consignación compleja.

## Contenido típico
- Descripción del trabajo, lugar, fecha y periodo de validez.
- Riesgos identificados y medidas previas (aislamientos, mediciones, EPI).
- Equipos y personal que intervienen, recurso preventivo si procede.
- Firmas de quien autoriza, de quien ejecuta y, al final, de cierre y devolución de la instalación.

> LEY: No hay un real decreto único de permisos de trabajo, pero deriva de la evaluación y de la planificación (art. 16 LPRL), del RD 614/2001 en trabajos eléctricos y de la CAE cuando intervienen contratas.

> AVISO: El permiso de trabajo de la empresa y el del titular de la instalación son obligatorios cuando los exigen sus procedimientos. Ninguna ficha de esta app los sustituye.

> EMPRESA: Formatos, quién firma y circuito de autorización: procedimiento interno.
`,
      normas: ['LPRL', 'ELEC', 'CAE']
    },
    {
      id: 'ind-altura',
      titulo: 'Trabajos en altura en la industria',
      resumen: 'Escaleras de mano, andamios, plataformas elevadoras y protección colectiva.',
      tipos: ['ley', 'tecnica'],
      texto: `
> LEY: RD 1215/1997, anexo II, apartado 4: trabajos temporales en altura. RD 486/1997, anexo I: aberturas y desniveles con riesgo de caída de altura superior a 2 m protegidos con barandillas u otro sistema equivalente.

## Escaleras de mano
- Uso para trabajos de corta duración y bajo riesgo cuando no se justifique otro equipo más seguro.
- Apoyo estable, inclinación adecuada, sobrepasar el punto de apoyo superior lo indicado por la norma o el fabricante.
- Subir y bajar de frente, con las manos libres.

## Andamios
- Montaje, desmontaje y modificación dirigidos por persona con formación adecuada; plan de montaje cuando lo exija el RD 1215/1997.
- Barandillas, plataformas completas, accesos seguros, revisión antes de uso.

## Plataformas elevadoras móviles de personal (PEMP)
- Operadores formados y autorizados.
- Arnés con cabo corto anclado al punto de la cesta cuando lo indique el fabricante.
- Terreno estable y nivelado; atención a líneas eléctricas.

> TÉCNICA: Guía técnica del INSST sobre el RD 1215/1997 (incluye trabajos en altura) y NTP sobre escaleras de mano, andamios y PEMP. Ver también [[ficha:eol-altura|Altura en aerogeneradores]].
`,
      normas: ['EQUIPOS', 'LUGARES', 'EPI', 'EN365']
    },
    {
      id: 'ind-electrico',
      titulo: 'Riesgo eléctrico',
      resumen: 'Tipos de contacto, efectos y medidas. Remite a la ficha de parques para las cinco reglas de oro.',
      tipos: ['ley', 'tecnica'],
      texto: `
## Tipos de contacto
- **Directo:** con partes activas en tensión.
- **Indirecto:** con masas puestas accidentalmente en tensión por un defecto de aislamiento.
- **Arco eléctrico:** quemaduras, proyecciones y radiación sin contacto.

## Protecciones habituales
- Contra contactos directos: aislamiento, envolventes, barreras, distancia.
- Contra contactos indirectos: puesta a tierra con interruptor diferencial, doble aislamiento, separación de circuitos.

> LEY: RD 614/2001 y su guía técnica del INSST. Las instalaciones deben cumplir el REBT o el RAT y pasar sus inspecciones.

> LEY: Solo trabajadores autorizados o cualificados (RD 614/2001, art. 2 y anexos) pueden hacer trabajos eléctricos según el tipo de trabajo.

## En una visita
- Cuadros cerrados, señalizados y sin elementos ajenos.
- Cables sin daños, sin empalmes improvisados.
- Diferenciales y su prueba periódica (botón de test).
- Herramientas portátiles en buen estado.

Ver [[ficha:eol-electrico|Riesgo eléctrico en parques]] y [[ficha:eol-loto|Consignación y bloqueo]].
`,
      normas: ['ELEC', 'REBT', 'RAT'],
      listas: ['inspeccion']
    },
    {
      id: 'ind-mecanicos',
      titulo: 'Riesgos mecánicos y equipos de trabajo',
      resumen: 'Atrapamientos, cortes y proyecciones: resguardos, dispositivos de protección y adecuación de equipos.',
      tipos: ['ley', 'tecnica'],
      texto: `
## Peligros mecánicos
Aplastamiento, cizallamiento, corte, enganche, arrastre, impacto, perforación, fricción, proyección de fluidos o partículas.

## Medidas
- Resguardos fijos (solo se retiran con herramienta) y móviles con enclavamiento.
- Dispositivos de protección: barreras inmateriales, mandos sensitivos, parada de emergencia.
- Consignación antes de intervenir.
- No anular nunca un dispositivo de seguridad.

> LEY: RD 1215/1997: equipos adecuados, mantenidos y conformes al anexo I. Los equipos anteriores al marcado CE deben adecuarse al anexo I.

> LEY: RD 1644/2008: máquinas nuevas con marcado CE, declaración de conformidad y manual en castellano. A partir de su aplicación, el Reglamento (UE) 2023/1230 de máquinas sustituirá a la Directiva 2006/42/CE (comprobar fechas de aplicación).

> TÉCNICA: Comprueba en una visita: resguardos colocados, paradas de emergencia accesibles y probadas, manual disponible, registros de mantenimiento.
`,
      normas: ['EQUIPOS', 'MAQUINAS'],
      listas: ['inspeccion']
    },
    {
      id: 'ind-cargas',
      titulo: 'Manipulación manual de cargas',
      resumen: 'Cuándo aplica el RD 487/1997, factores de riesgo y medidas.',
      tipos: ['ley', 'tecnica'],
      texto: `
> LEY: RD 487/1997: se aplica a la manipulación de cargas que entrañe riesgos, en particular dorsolumbares. El empresario adopta medidas para evitarla y, si no es posible, evalúa y reduce el riesgo.

## Factores de riesgo (anexo del RD 487/1997)
- Características de la carga: peso, tamaño, agarre, estabilidad.
- Esfuerzo físico: torsión, flexión, distancia al cuerpo.
- Entorno: espacio, suelo, desniveles, temperatura.
- Exigencias de la actividad: frecuencia, distancia, pausas.
- Factores individuales: formación, aptitud, EPI que dificultan el movimiento.

> TÉCNICA: La Guía técnica del INSST considera como referencia general un peso máximo en condiciones ideales de 25 kg, con valores inferiores para proteger a la mayoría de la población o a personas sensibles, y aplica factores de corrección. Comprueba los valores y el método en la versión vigente de la guía. Para tareas complejas se usan métodos como la ecuación NIOSH o la ISO 11228.

## Medidas típicas
- Ayudas mecánicas (polipastos, carros, grúa de servicio en la góndola).
- Reducir el peso unitario o manipular entre dos.
- Mejorar agarres y alturas de trabajo.
- Formación práctica.
`,
      normas: ['CARGAS'],
      listas: ['observacion']
    },
    {
      id: 'ind-quimicos',
      titulo: 'Productos químicos',
      resumen: 'Etiqueta CLP, ficha de datos de seguridad, almacenamiento y evaluación.',
      tipos: ['ley', 'tecnica'],
      texto: `
> LEY: RD 374/2001: evaluación del riesgo químico, medidas, vigilancia de la salud y formación. RD 665/1997 para cancerígenos, mutágenos y reprotóxicos. Reglamento CLP (etiquetado) y REACH (ficha de datos de seguridad).

## Etiqueta CLP
- Identificador del producto y proveedor.
- Pictogramas (rombo con borde rojo).
- Palabra de advertencia: «Peligro» o «Atención».
- Indicaciones de peligro (frases H) y consejos de prudencia (frases P).

## Ficha de datos de seguridad (16 secciones)
Las más útiles en PRL: 2 (identificación de peligros), 7 (manipulación y almacenamiento), 8 (controles de exposición y EPI), 4 (primeros auxilios), 5 (incendios), 6 (vertidos) y 11 (información toxicológica).

## En un parque o taller
- Aceites, grasas, disolventes, pinturas, resinas y adhesivos de reparación de palas.
- Almacén con cubeto de retención, ventilación, separación de incompatibles.
- Kits antiderrame.

> TÉCNICA: Los valores límite de exposición profesional los publica el INSST cada año («Límites de exposición profesional para agentes químicos en España»). Usa siempre la edición vigente.
`,
      normas: ['QUIMICOS', 'CANCER', 'CLP', 'REACH'],
      listas: ['inspeccion']
    },
    {
      id: 'ind-ruido',
      titulo: 'Ruido',
      resumen: 'Valores del RD 286/2006 y medidas por nivel.',
      tipos: ['ley', 'tecnica'],
      texto: `
> LEY: RD 286/2006, art. 5: valores de exposición.

| Valor | Exposición diaria L(Aeq,d) | Pico L(pico) |
|---|---|---|
| Inferior que da lugar a una acción | 80 dB(A) | 135 dB(C) |
| Superior que da lugar a una acción | 85 dB(A) | 137 dB(C) |
| Valor límite (con atenuación del protector) | 87 dB(A) | 140 dB(C) |

## Medidas por nivel
- **Más de 80 dB(A):** protectores auditivos a disposición, información y formación, vigilancia de la salud (audiometría) según el RD.
- **Más de 85 dB(A):** uso obligatorio de protectores, señalización de zona, programa de medidas técnicas u organizativas.
- **Valor límite:** no puede superarse teniendo en cuenta la atenuación del protector.

> TÉCNICA: Los niveles solo se conocen midiendo (sonómetro o dosímetro) con la metodología del RD y la guía técnica del INSST. No se estiman «a oído».

> EMPRESA: Si hay mediciones de ruido en góndolas o subestaciones, las tiene la empresa o el titular.
`,
      normas: ['RUIDO']
    },
    {
      id: 'ind-incendios',
      titulo: 'Incendios',
      resumen: 'Triángulo del fuego, prevención, protección y normativa de instalaciones.',
      tipos: ['ley', 'tecnica'],
      texto: `
## Prevención
- Combustible: orden y limpieza, almacenamiento separado de inflamables.
- Foco de ignición: control de trabajos en caliente (permiso), instalaciones eléctricas en buen estado, prohibición de fumar.
- Comburente: control en atmósferas enriquecidas en oxígeno.

## Protección
- Pasiva: sectorización, resistencia al fuego, recorridos de evacuación.
- Activa: detección, alarma, extinción manual y automática.

> LEY: RD 513/2017 (RIPCI): instalaciones y su mantenimiento. RD 164/2025: seguridad contra incendios en establecimientos industriales (comprobar el texto vigente y su entrada en vigor). CTE DB-SI en edificios no industriales.

> LEY: RD 681/2003 cuando pueda haber atmósferas explosivas: clasificación de zonas y documento de protección contra explosiones.

Ver [[ficha:emg-intervencion|Intervención en conatos]] y [[ficha:emg-medios|Equipos y medios]].
`,
      normas: ['RIPCI', 'RSCIEI', 'ATEX']
    },
    {
      id: 'ind-senal',
      titulo: 'Señalización de seguridad',
      resumen: 'Colores, formas y uso de la señalización del RD 485/1997.',
      tipos: ['ley', 'tecnica'],
      texto: `
> LEY: RD 485/1997: la señalización se usa cuando el análisis de riesgos muestre que es necesaria. No sustituye a las medidas técnicas ni organizativas ni a la formación.

| Tipo | Forma | Color |
|---|---|---|
| Prohibición | Redonda | Pictograma negro sobre blanco, borde y banda rojos |
| Advertencia | Triangular | Pictograma negro sobre amarillo, borde negro |
| Obligación | Redonda | Pictograma blanco sobre azul |
| Salvamento o socorro | Rectangular o cuadrada | Pictograma blanco sobre verde |
| Equipos de lucha contra incendios | Rectangular o cuadrada | Pictograma blanco sobre rojo |

## Otras formas de señalización
- Señales luminosas y acústicas.
- Comunicación verbal y gestual (maniobras de grúa: anexo VI).
- Señalización de obstáculos con franjas amarillas y negras o rojas y blancas.
- Señalización de recipientes y tuberías con productos peligrosos.

> TÉCNICA: Guía técnica del INSST sobre el RD 485/1997.
`,
      normas: ['SENAL']
    }
  ]
});
