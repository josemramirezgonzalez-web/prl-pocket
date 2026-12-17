# PRL Pocket · versión 1.6.1 (17/12/2026)

## Cambios de la versión 1.6.1

- Inventario: botón **Hacer foto** y **Galería** en la ficha de cada equipo. Se pueden añadir varias fotos (para un extintor: equipo entero, etiqueta y tarjeta de revisión) y marcar qué muestra cada una.
- Las fotos se guardan solo en el teléfono, reducidas a 1600 px y sin datos EXIF ni GPS. La original no se guarda.
- El campo «Foto» se rellena solo con los nombres (EM-001_foto1.jpg...). «Descargar fotos» las baja con ese nombre para mandarlas al proyecto.
- Las fotos no van en la copia .json ni en el CSV. Al borrar un equipo se borran sus fotos.
- La app no lee ni clasifica las fotos (sin IA).

## Cambios de la versión 1.6.0

- Nueva sección **Inventario** (Inicio, Más y acceso rápido): material de emergencias y equipos de trabajo en altura, con los mismos campos que la plantilla Excel v2 del 17/12/2026.
- Hoja Emergencias: tipo, descripción, fabricante, n.º de serie, uso, ubicación (por defecto Aula Tecnología), cantidad, y en los extintores agente, estado de carga (lleno, vacío, manómetro fuera de verde...) y último retimbrado. Fechas de fabricación, caducidad y última revisión.
- Hoja Equipos de altura: tipo, norma EN, marca, n.º de serie, fabricación, puesta en servicio, vida útil, revisión periódica, persona competente, si ha detenido una caída y estado.
- Se calculan solos, con las mismas reglas que el Excel: próxima revisión, días que faltan, próximo retimbrado, fin de vida útil y alerta (RETIRAR, CADUCADO, VENCIDO, RECARGAR, PRÓXIMO 30 DÍAS, SIN DATOS, OK). Tabla resumen por alerta.
- «Duplicar» un equipo para dar de alta varios iguales (vacía n.º de serie, código, foto y observaciones).
- Historial de revisiones: al guardar una revisión se actualiza la «Última revisión» del equipo (o el retimbrado).
- Exportación a CSV por hoja (Emergencias, Equipos altura, Historial) con las columnas en el orden del Excel.
- El inventario entra en la copia .json (base aparte «prl-pocket-inv»). Volver a la 1.5.2 no pierde nada.
- Las fotos no se guardan en la app: solo el nombre del archivo. Sin IA ni conexiones externas.

## Cambios de la versión 1.5.2

- Ficha semanal en **Word (.docx)**: botón «Descargar Word (.docx)» en cada semana. Misma estructura que la plantilla del centro: A4 apaisado, «Hoja n de 12», cabecera, tabla de lunes a viernes y firmas. Se genera en el teléfono, sin conexión.
- «Datos de la cabecera» (alumno, ciclo, grado, centro docente, profesor/a de seguimiento, centro de trabajo y tutor/a): se escriben una vez, se guardan solo en este navegador y entran en la copia .json. La app publicada no los lleva.
- **Importar observación (.md)** en el Registro FCT. Desde la 1.5.2, el .md de cada observación lleva al final los datos exactos (sin la foto) y se recupera tal cual. Los .md de versiones anteriores se leen a partir del texto: respuestas, riesgos, medidas existentes, evaluación, medidas elegidas, plazo, comprobaciones y notas. Si el número ya está ocupado, entra con el siguiente libre. La foto nunca va en el .md.
- Espacio PI: exportación por envío (19/12/2026, 20/01/2027, 15/02/2027 y 01/03/2027), según la fecha de la observación.
- En la ficha semanal, cada observación va en su propia línea y las líneas de una entrada del diario se separan con punto y coma.

## Cambios de la versión 1.5.1

- Espacio PI vacío: explica por qué no se puede exportar y lista las observaciones sin copia, con un botón «Crear copia PI» en cada una. Antes solo aparecía el botón de exportar en gris.
- Cada copia del espacio PI tiene su botón «Exportar esta copia (.md)».
- Registro FCT: si hay observaciones pero los filtros de arriba (semana, tipo, actividad o texto) las ocultan, lo dice y ofrece «Quitar filtros». Antes decía «Todavía no hay observaciones». Si de verdad no hay ninguna, recuerda que las del móvil y las del ordenador no se comparten solas.

## Cambios de la versión 1.5.0

- Nueva **Ficha semanal** (Mi FCT, Diario, Inicio y Más): para cada semana del Anexo II (S01 a S12), una tabla con las columnas de la ficha del centro: día, actividad desarrollada, tiempo empleado y observaciones.
- La actividad y las horas salen de las entradas del diario de cada día, con su código del Anexo I. Las observaciones salen de las observaciones de ese día, en una línea («Observación FF-001 (trabajos en altura): 2 peligros revisados, medidas propuestas.»). Nunca llevan la foto, el nombre del archivo ni datos de la empresa.
- Botones para copiar cada casilla o la tabla entera y pegarla en el Word de la plantilla, y para descargar la semana en .md.
- «Retocar textos»: cambia lo que irá a la ficha sin tocar el diario ni las observaciones. Se puede volver al texto automático.
- Avisos: jornada sin entrada en el diario, entrada sin horas, entrada en un día sin jornada y observación sin entrada del diario ese día. Horas de la semana, previstas y acumuladas sobre 260.
- Bloque «Para el PI» en cada semana: copias del espacio PI de las observaciones de esa semana e «Ideas para el PI» del diario. No va en la ficha.
- Al guardar una observación: «Añadir a la ficha semanal» (marcada), «Crear también la entrada del diario» y «Crear copia para el espacio PI» (desmarcadas). Desde la observación se puede quitar o volver a añadir a la ficha.
- Los retoques van en una base de datos aparte (`prl-pocket-semana`) y entran en la copia .json. Se puede volver a la 1.4.1 sin perder nada: simplemente no muestra la ficha semanal.
- La ficha de una observación en .md incluye ahora la respuesta a cada pregunta del asistente (sí, no o no se puede saber) y si sale en la ficha semanal.
- Sin conexiones externas, sin API y sin IA.

## Cambios de la versión 1.4.1

- Observaciones: dos botones para la foto, «Hacer foto con la cámara» y «Elegir de la galería». En Android 14 o posterior, Chrome solo ofrecía la galería y no dejaba abrir la cámara.

## Cambios de la versión 1.4.0

- Nueva sección **Observaciones** (Inicio, Mi FCT y Más): observación con foto opcional y análisis guiado en ocho pantallas (foto y datos, escena, peligros, riesgos y consecuencias, medidas existentes, evaluación orientativa, medidas propuestas y revisión).
- Foto: recorte, giro, difuminado y tapado a mano. La app vuelve a generar la imagen a 1.600 px como máximo y sin datos EXIF ni GPS. La original nunca se guarda. Al guardar eliges entre solo la ficha o la ficha con la foto anonimizada. Hay que confirmar que no queda nada identificativo antes de seguir.
- Autorización de la foto: «pendiente» por defecto. Con ese valor la foto no entra en el PDF ni en el espacio PI.
- Registro FCT con filtros por semana (S01 a S12), tipo de escena, actividad del Anexo I y texto. Cada edición crea una versión nueva y las anteriores se pueden consultar.
- Desde una observación: crear la entrada del diario de ese día, pasar medidas al registro de medidas correctoras y pasar una copia anonimizada al espacio PI.
- Espacio PI separado: apartado de destino, relación con evaluación, planificación o plan de emergencia, estado y marca de trazabilidad. Exportación .md por apartado.
- Exportación: ficha en .md y en PDF (impresión de Chrome), registro FCT en .csv y espacio PI en .md.
- Las observaciones van en una base de datos aparte (`prl-pocket-obs`). Los datos de antes no se tocan, y si se vuelve a una versión anterior siguen funcionando.
- La copia .json incluye observaciones y espacio PI, pero no las fotos. Una copia de la 1.4.0 se puede importar en la 1.3.4: se cargan los datos de siempre y se ignoran las observaciones.
- Sin conexiones externas, sin API y sin IA. La política de seguridad (CSP) no cambia.
- Las horas siguen siendo 260 (Anexo II).

## Cambios de la versión 1.3.3

- Normas UNE comprobadas el 05/12/2026 en el catálogo de AENOR, con su edición en vigor: UNE-EN ISO 45001:2023 (+A1:2024), UNE-EN 50110-1:2024 y las de protección contra caídas (363:2018, 361:2002, 362:2005, 355:2002, 353-1:2014+A1:2017, 353-2:2024 y 795:2012).
- GWO comprobado en globalwindsafety.org: BST V20 y BTT V11, vigentes desde el 10/03/2026.
- Ya no queda ninguna norma «no verificada».

## Cambios de la versión 1.3.4

- Corrige la actualización: al instalar una versión nueva, la app descarga cada archivo del servidor en vez de reutilizar copias antiguas del navegador (antes podía seguir mostrando la versión anterior). También busca actualizaciones cada vez que vuelves a abrirla.

## Cambios de la versión 1.3.2

- Reglamentos europeos comprobados el 05/12/2026 en EUR-Lex: EPI (UE) 2016/425, CLP 1272/2008 y REACH 1907/2006 están en vigor y pasan a «verificada», con la fecha de su versión consolidada.
- Solo siguen «no verificadas» las normas UNE y los estándares GWO, que no tienen texto consolidado público.

## Cambios de la versión 1.3.1

- Normas: comprobadas el 05/12/2026 en la versión consolidada de www.boe.es. 25 normas españolas pasan a «verificada» con su fecha y la de su última actualización consolidada. El RD 393/2007 aparece como «derogada», porque el BOE lo marca como «Disposición derogada».
- Siguen «no verificadas» las que no están en el BOE consolidado: reglamentos europeos (EPI, CLP y REACH), normas UNE y estándares GWO. Se comprueban en EUR-Lex o en su fuente.
- La app muestra el nuevo estado «derogada» en las fichas y en el catálogo de normas.
- Emergencias: el aviso sobre la Directriz Básica 2026 indica que el BOE ya marca el RD 393/2007 como derogado.

Aplicación web progresiva (PWA) personal de consulta de PRL para la FCT. Funciona sin conexión, sin cuentas, sin servidores y sin IA. No es una aplicación oficial de ninguna empresa y no contiene información de empresas ni de clientes.

## Cambios de la versión 1.3.0

- Mi FCT > Resumen: nuevo bloque «Organización de mi FCT» con el primer día (9/12 a las 9:30, preguntar por Informática), los tutores por su función y los pasos de la ficha semanal (Word, revisión de la tutora, firmas y sello, PDF, Moodle > «Seguimiento de la FCT»). Se edita en `data/fct.js`, campo `practico`.
- Como la web es pública, aparecen cargos y no nombres de personas.

## Cambios de la versión 1.2.0

- **Restaurar copia segura:** se comprueba el archivo completo antes de tocar nada; si está dañado no cambia nada. Al sustituir, primero se descarga una copia automática de lo que había. La importación es de todo o nada. Al combinar no se duplican entradas.
- **Buscador:** sinónimos (`data/sinonimos.js`), prioridad a títulos y resúmenes, palabras cortas como «cae» o «epi» sin falsos positivos, resultados agrupados por tipo y, si ninguna ficha tiene todas las palabras, muestra las que tienen alguna.
- **Mi FCT y diario:** la actividad del Anexo I se elige en una lista (ya no se escribe a mano). Una actividad con anotaciones cuenta como trabajada automáticamente. Resumen con actividades trabajadas, con anotaciones, pendientes, entradas con evidencia y últimas anotaciones. Aviso de entradas sin vincular. Nuevo campo «Evidencia de aprendizaje». Las entradas de la v1.1.0 se leen sin perder nada.
- **Exportación para el PI:** diario agrupado por RA y actividad (.md). El CSV añade columnas de RA y actividad.
- **Interfaz:** barra inferior con Mi FCT (el diario se abre desde ahí y desde Más), accesos rápidos de trabajo en el inicio, inicio más compacto e índice de apartados en las fichas largas.
- Horas: se mantienen las 260 h del calendario del Anexo II.

Novedad 1.1.0: sección **Mi FCT** con pestañas por resultado de aprendizaje (RA 1, 2, 3, 5 y 6 del Anexo I): criterios, actividades, guía para trabajarlas, evidencia que guardar, marca de «trabajada» y recuento de entradas del diario por código. Se edita en `data/fct.js`.

## 1. Qué hay en la carpeta

| Archivo o carpeta | Para qué sirve | ¿Lo tocarás? |
|---|---|---|
| `index.html` | Página de la app | Casi nunca |
| `manifest.webmanifest` | Nombre, icono y colores al instalarla | Casi nunca |
| `sw.js` | Funcionamiento sin conexión | Sí: sube `VERSION` en cada cambio |
| `css/app.css` | Diseño | Opcional |
| `js/` | Motor (búsqueda, diario, listas, copias) | No hace falta |
| `data/config.js` | Versión del contenido y catálogo de normas | Sí |
| `data/eolico.js`, `emergencias.js`, `simulacros.js`, `gwo.js`, `industrial.js`, `cae.js` | Fichas de cada módulo | Sí |
| `data/checklists.js` | Listas de comprobación | Sí |
| `data/glosario.js` | Glosario | Sí |
| `data/fct.js` | Mi FCT: RA, criterios y actividades | Sí |
| `data/sinonimos.js` | Sinónimos del buscador (un grupo por línea) | Sí |
| `icons/` | Iconos de la app | No |

## 2. Instalarla en Android (gratis, recomendado: GitHub Pages)

Android solo instala una PWA si se abre desde una dirección `https://`. GitHub Pages la da gratis y no caduca.

1. Entra en github.com con tu cuenta.
2. Pulsa **New repository**. Nombre: `prl-pocket`. Marca **Public** (Pages gratis exige repositorio público: el contenido de la app es genérico; tu diario nunca sale del teléfono). Crea el repositorio.
3. En el repositorio, pulsa **Add file > Upload files** y arrastra **el contenido** de la carpeta `app_prl_pocket_v1.4.1` (index.html, sw.js, las carpetas css, js, data, icons…), no la carpeta en sí. Pulsa **Commit changes**.
4. Ve a **Settings > Pages**. En *Build and deployment*, Source: **Deploy from a branch**; Branch: **main** y carpeta **/(root)**. Guarda.
5. En uno o dos minutos aparecerá la dirección: `https://TU-USUARIO.github.io/prl-pocket/`.
6. En el móvil, abre esa dirección en **Chrome**. Navega un poco (inicio y alguna ficha) para que se descargue todo.
7. Menú **⋮ > Instalar aplicación** (o «Añadir a pantalla de inicio»). Acepta.
8. Prueba sin conexión: activa el modo avión y abre la app desde el icono.

Alternativa sin GitHub: **Netlify Drop** (app.netlify.com/drop), arrastrando la carpeta. Es más rápido, pero hay que crear cuenta para que el sitio no se borre y para actualizarlo.

## 3. Actualizar el contenido

1. Edita el archivo de `data/` que corresponda (en el ordenador con el Bloc de notas o, mejor, con Visual Studio Code, que es gratis y marca los errores).
2. Abre `sw.js` y sube el número: `const VERSION = '1.0.1';`. En `data/config.js` cambia también `version` y `fechaContenido`.
3. Sube los archivos cambiados a GitHub (**Add file > Upload files**, sustituyen a los anteriores).
4. Abre la app en el móvil con conexión: aparecerá «Hay una versión nueva del contenido · Actualizar».

Tus datos (diario, listas, medidas, favoritos) no se pierden al actualizar.

### Añadir una ficha

Copia un bloque completo `{ id: ..., titulo: ..., texto: \`...\` }` dentro de la lista `fichas` del módulo y cambia el `id` (sin espacios ni tildes, único). Formatos que admite el texto:

```
## Título         ### Subtítulo
- lista           1. lista numerada
**negrita**
| tabla | con | barras |
|---|---|---|
> LEY: obligación legal (recuadro azul)
> TÉCNICA: recomendación técnica, NTP, guía (verde)
> EMPRESA: verificar con la empresa / procedimiento interno (naranja)
> AVISO: atención (rojo)
[[ficha:id-de-otra-ficha|texto del enlace]]
[[glosario:Término]]
```

Reglas: no uses el carácter \` dentro del texto; separa las fichas con coma. Si la app se queda en blanco tras un cambio, casi siempre falta una coma o una comilla: VS Code lo marca en rojo.

### Añadir una norma o marcarla como verificada

En `data/config.js`, dentro de `normas`, cada norma tiene `estado` y `comprobada`. Cuando compruebes la versión consolidada en www.boe.es, pon `estado: 'verificada', comprobada: '27/11/2026'`. En la ficha se cita por su clave: `normas: ['LPRL', 'ELEC']`.

### Añadir un módulo nuevo

Crea `data/nuevo.js` copiando la estructura de otro módulo, y añade su nombre en `index.html` (junto a los demás `<script src="data/...">`) y en la lista `ARCHIVOS` de `sw.js`.

## 4. Tus datos y copias de seguridad

- Se guardan solo en el navegador del teléfono (IndexedDB). Si borras los datos de Chrome o desinstalas la app, se pierden.
- **Más > Copia de seguridad**: copia completa `.json` (para restaurar), diario en `.csv` (Excel) y `.md`, y medidas en `.csv`.
- Recomendación: copia `.json` cada viernes, al preparar la ficha de Moodle, y guárdala en tu carpeta de prácticas.
- Para pasar los datos a otro móvil: exporta el `.json` y usa **Restaurar copia** en el nuevo.

## 5. Privacidad y confidencialidad

- La app no se conecta a ningún servicio externo: su política de seguridad (CSP) lo bloquea.
- No anotes nombres de clientes, parques, ubicaciones, trabajadores ni documentación interna. Usa descripciones genéricas.
- No guardes fotos en la app.

## 6. Límites del contenido

- Las fichas distinguen **Legislación**, **Recomendación técnica** y **Verificar con la empresa**.
- Cada norma indica si se comprobó en el BOE consolidado y en qué fecha (última comprobación: 05/12/2026). Antes de citarla en un informe, vuelve a mirar su versión consolidada.
- La Directriz Básica de autoprotección (Orden INT/1068/2026) sustituye al RD 393/2007 como marco estatal, y el RD 164/2025 sustituye al RD 2267/2004 en establecimientos industriales.
- GWO: solo información pública general; cualquier dato concreto se comprueba en globalwindsafety.org.
- Los procedimientos, permisos de trabajo e instrucciones de la empresa y del fabricante son siempre los que mandan.

## 7. Probarla en el ordenador

Abrir `index.html` con doble clic muestra el contenido, pero sin modo sin conexión. Para probarla completa en el ordenador hace falta un servidor local; lo más sencillo es subirla a GitHub Pages y abrirla en Chrome.
