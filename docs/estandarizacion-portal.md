# Estandarización técnica — Europa 2026
Fecha: 2026-12-12. Base estable: V0.7.64, commit 4d971e717a40557676d3beed18706b29541ca8fb.
Rama de desarrollo: refactor/estandarizacion-portal. No fusionar ni publicar antes de pruebas de regresión.

## Arquitectura objetivo
- index.html: estructura y entradas; sin catálogos de negocio incrustados.
- data/: JSON públicos, versionados mediante schemaVersion; identificadores estables, fuentes y precisión. No incluir datos privados.
- js/: módulos de presentación, lógica y adaptadores; mantener dependencias explícitas y orden de carga durante la transición.
- css/: estilos separados; posteriormente consolidar componentes visuales.
- research/: expedientes originales e historial; no reemplazarlos por vistas ni alterar aprobaciones.
- Firebase: estado compartido; únicamente hoteles públicos según configuración actual. Estados fotográficos, cinematográficos, finanzas y checklist privados cuando se autorice; no cambiar reglas en esta fase.
- localStorage: preferencias, caché y respaldo; no renombrar claves existentes sin migración.
- APIs externas: clima y otras consultas dinámicas; no convertir respuestas en datos estáticos ficticios.

## Inventario
| Módulo | Fuente actual | Pendiente |
|---|---|---|
| Mi viaje confirmado | data/viaje-confirmado.json + JS/CSS; tabla excursiones incrustada | extraer tabla, reconciliar con fuente |
| Vuelos | data/vuelos.json + renderer incrustado | separar renderer/CSS |
| Itinerario | data/itinerario.json + detailedPlans incrustado | catálogo de cronograma y conciliación |
| Rutas y mapas | data/rutas.json + renderer incrustado | separar código, preservar IDs |
| Hoteles | rutas + fichas y fotos incrustadas; data/hoteles.json vacío; Firebase | catálogo único; conservar selección y permisos |
| Actividades | experienceData incrustado; data/actividades.json vacío | extraer datos conservando índices de estado |
| Alimentación | foodDays/foodHotels/foodCandidates incrustados | extraer datos; preservar enlaces a presupuesto |
| Panorámica | rutas + detailedPlans + catálogos y adaptadores internos | separación inicial JS/CSS; falta catálogo y fuente canónica |
| Photo Spots | research/photo-spots/master.json + expedientes por punto | separación inicial JS/CSS; evaluar índice de publicación sin alterar aprobaciones |
| Cine V4.2 | 34 registros y 2 contextos antes incrustados | primera extracción a data/cine-gaming.json; pruebas pendientes |
| Cine histórico | research + renderer incrustado | separar código |
| Discovery | JSON + JS/CSS separados | conservar y auditar formato |
| Clima | API + datos locales | separar configuración y código |
| Documentación/Emergencias | catálogos internos | separar datos y lógica |
| Presupuesto/Alertas/Pendientes | lógica/estado local | separar catálogos y adaptadores; estado no publicar |

## Lote 1
Separación literal de los scripts de Panorámica (modelo y vista) y Photo Spots, y de sus estilos en posiciones originales. Cine V4.2: migración de las 34 referencias y 2 contextos al JSON existente, renderer separado con carga asíncrona, validación básica, reintento y guardia de navegación. No cambia el contenido de los expedientes, las reglas Firebase ni la versión estable. Verificación estática: conteos, IDs y preservación de cadenas; no equivale a prueba de navegador.
## Criterios para cerrar
Comparar datos antes/después; probar cada ruta de navegación, móvil/escritorio, carga lenta/fallida, hoteles y vistas dependientes, selección/anulación, estados locales, links, fotos y video. No fusionar sin aprobación. Rediseño visual solo después de consolidar datos y superar regresión.

## Lote 2 — separación completa de bloques incrustados
Se trasladaron literalmente los 18 bloques JavaScript restantes y los 53 bloques CSS restantes (agrupados solo cuando eran adyacentes) a archivos externos, manteniendo el orden de ejecución y cascada. Se mantienen scripts clásicos para no romper dependencias globales heredadas. No se considera aún una arquitectura modular independiente: queda migrar catálogos incrustados en JS, eliminar duplicidad y probar en navegador. No se cambia Firebase ni main. Índice: 304710 a 3369 caracteres. No se han cambiado textos de versión de producción.

## Lote 3 — extracción de catálogos estáticos
11 catálogos de negocio extraídos de 12 scripts. El bootstrap carga JSON antes de los scripts clásicos en su orden original; conserva los nombres y formatos posicionales utilizados por los estados locales, sin cambiar claves. Los perfiles hoteleros usan pointId; se eliminó una duplicación de créditos idénticos. Los IDs de grupos referencian rutas.json, no duplican sus opciones. Se mantienen discrepancias de fuentes sin resolver automáticamente. Se añadió recuperación por recarga ante error de carga. Pendiente: validación funcional del bootstrap, dependencia de datos globales, catálogos restantes, conciliación de fuentes y fotos y esquema normalizado. No se modificó main ni hotel-cloud.js.

## Lote 4 — fuente única de hoteles
- Las 12 galerías duplicadas entre Panorámica y Hoteles eran idénticas. Eliminadas del catálogo panorámico; se conservan todas las URL en hoteles.json.
- Las dos selecciones de imágenes de Alimentación eran subconjuntos exactos de la galería (índices 0/1 y 0/2); se referencian sin repetir URLs ni cambiar el orden.
- 13 fichas de alimentación hotelera migradas a diningByPointId, con etiquetas alternativas solo cuando difieren del nombre de rutas.json. Adaptador de filas preserva los siete campos y el orden original; se verificó equivalencia completa.
- Los cinco grupos de alimentación se derivan de las alternativas de rutas.json filtradas por disponibilidad de ficha de alimentación. Se conserva la exclusión de Bruselas sin ficha, no se elimina su alternativa de rutas ni de Firebase.
- Los nombres de los hoteles de Londres usados por Rutas, Photo Spots y Cine histórico proceden del mismo catálogo de rutas.
- Verificación de integridad: 13 perfiles resuelven a puntos válidos, cinco grupos y opciones coinciden con la lista permitida del código Firebase; no se modifican hotel-cloud.js, reglas ni producción. El registro documental de viaje confirmado se mantiene como evidencia independiente, no se sobreescribe con alternativas operativas.
- Pendientes: revisión de otras fuentes duplicadas (itinerarios, vuelos, excursiones), datos restantes, pruebas de carga y regresión.

## Lote 5 — itinerario, vuelos y excursiones
- Comparados los 6 vuelos del documento confirmado y del catálogo operativo: todos los campos de la copia documental son idénticos. El documento usa flightNumbers para resolver la fuente data/vuelos.json, conservando su orden; no se cambian horarios.
- Los cronogramas de los días 02–13 eran idénticos (173 filas idénticas). Se conservan en itinerario-detalle.json. El día 01, previamente exclusivo del documento, se guarda como dayOnePlan para no modificar los consumidores del mapa y de alertas. Se conserva el orden y cada campo en los 13 días; viaje-confirmado usa planRef.
- La tabla de 10 excursiones deja de estar incrustada en JS. data/excursiones.json conserva las 4 inclusiones expresas, 6 sin inclusión expresa, notas y fuente; no se interpreta como compra ni se modifica el criterio del director. IDs estables nuevos para las filas; futuras relaciones con Actividades requieren cotejo.
- Se verificó equivalencia completa de planes y vuelos en memoria. El snapshot documental previo sigue disponible en Git, commit 002b13b88cf28a423b9dea77a3e882a2f3ff56b5. No se cambia main ni Firebase. Pendiente prueba de navegador y revisión de fuentes adicionales.

## Lote 6 — identificadores de actividades
32 actividades convertidas de filas posicionales a objetos con ID permanente ACT-001 a ACT-032, legacyIndex inmutable y campos nominados. 14 actividades vinculadas con las 10 excursiones documentadas mediante excursionId; relación semántica, no modifica clasificación ni contratación. Se conserva el orden, todos los campos y la longitud original de las filas a través del adaptador legacyRows; equivalencia exacta verificada. No se cambia ninguna clave local, ni el almacenamiento Firebase. No reutilizar ni reasignar legacyIndex ni ID de una actividad retirada; si se retira, conservar su registro hasta migrar todos los consumidores.

## Lote 7 — contrato visual y auditoría automatizable
Se añade europaVisual v1 con adaptadores de Photo Spots y localización panorámica, enlaces HTTPS, validación de rango GPS y tarjeta visual reutilizable. Los renderizadores existentes usan los adaptadores de URL/coordenadas y búsqueda de punto; la tarjeta nueva queda disponible para la siguiente fase, todavía no reemplaza el diseño. No confundir referencia geográfica con GPS certificado ni aprobación visual con foto realizada. No se cambian decisiones ni expedientes. Se agrega prueba Node de integridad (catálogos, sintaxis, referencias, Photo Spots, adaptadores) y workflow limitado a la rama de desarrollo. No se hacen llamadas a Firebase desde las pruebas. Pendiente ejecutar y revisar resultados, regresión real de navegador y rendimiento de carga.

## Lote 8 — arranque controlado y pruebas de navegador
Auditoría anterior: GitHub Actions run 49034925525, 4 pruebas aprobadas, 0 fallidas, sobre commit 7fad4c463d0042f0dc98c6c9a1e58e1a3f4f955d. Se retiran las llamadas de render inicial de los scripts clásicos; cada módulo conserva sus escuchas de navegación. Bootstrap bloquea temporalmente hashchange mientras registra módulos, libera el evento y ejecuta una navegación única antes de cargar el módulo Firebase, cuyo archivo permanece intacto. Se añade marca portalReady. Se preserva la URL inicial. Se agrega prueba Chromium aislada con servidor local, Leaflet local y bloqueo de servicios externos (incluido Firebase); comprueba navegación directa, navegación entre módulos y carga fallida de catálogo. No equivale a certificación de login, fotografías externas ni clima real. No fusionar a main hasta revisar resultados.

### Corrección del entorno de auditoría
Run 49035303127: auditoría estática aprobada; Chromium no llegó a ejecutar las pruebas porque ubuntu-latest resolvió a Ubuntu 26.04, incompatible con Playwright 1.56.1. Se fija ubuntu-24.04 exclusivamente para browser-audit y se mejora el registro de errores. No se relajan los criterios de prueba ni se cambia el código funcional.

## Lote 10 — catálogos residuales de operación visual
Se externalizan ocho estructuras restantes: referencias visuales de fotografías antiguas/rechazadas y búsquedas de reemplazo, filas visuales del día 01 y metadatos de los días, y referencias operativas de salas VIP. Se preservan el contenido, orden y reglas existentes; los mapas de referencias que se modifican en ejecución se copian antes de su uso, para no alterar el catálogo compartido. No se altera investigación, selección local ni Firebase. No se revalidan horarios o condiciones de las salas VIP en este lote. Auditoría de navegador todavía pendiente.

## Lote 11 — corrección y ampliación de la regresión
Auditorías 03/04: catálogos aprobados; Chromium instalado y ejecutado. Run 49035962969 registró siete pasos PASS (incluye entrada directa y regreso al día 03), luego timeout en Hoteles. La prueba exigía .hotel-quick-card, que solo existe con selección; el contexto aislado no tiene selecciones y el código genera .hotel-quick-pending. Se comprueban ambos estados: cinco pendientes y 13 opciones, más recarga con cinco selecciones sintéticas exclusivamente locales, sin llamadas a Firebase. Se amplía verificación de conteos de cronograma, vuelos, excursiones, Cine y Panorámica; Photo Spots debe finalizar su procesamiento. Se registran fallos por ruta sin detener el resto y se conserva un fallo global si hay cualquier error. No se modifica código funcional ni producción; la causa del timeout se confirma definitivamente en la siguiente ejecución.

## Lote 12 — precisión de pruebas hoteleras
Run 49036842795: 19 rutas aprobadas en cada resolución, entrada directa adicional al día 03 en cada contexto, recuperación de catálogo aprobada; no se registraron errores JavaScript. Dos aserciones de hoteles fallaron 10 !== 5 después de comprobar la persistencia exacta de los cinco valores. El código clona deliberadamente la tarjeta seleccionada para la consulta rápida. Se separan los selectores de Administración y Consulta rápida, se exige cinco tarjetas en cada vista y los mismos nombres, y se añade recarga completa del documento. Se verifica también que Reintentar funciona al restaurar el JSON. Los servicios externos siguen aislados. No se modifica código funcional. Pendiente resultado de la nueva ejecución; no se declara certificación global aún.

## Lote 13 — cierre de catálogos operativos
Auditoría 06, run 49037252873: SUCCESS en ambos jobs (catálogos y Chromium). Punto de respaldo certificado en entorno aislado: 21b134eb62303218a8202af5bd44c423137a7ad1. Se migran las 12 alertas predefinidas, los cuatro catálogos auxiliares de alertas, las tres listas de presupuesto y los títulos diarios de Panorámica. Tres avisos de vuelos leen fecha y hora de AV35/AV120 desde vuelos.json, comprobadas idénticas a las anteriores. Se mantienen IDs de alertas, países orientativos, configuración financiera y claves de almacenamiento. Los siete avisos históricos del catálogo de alertas se conservan sin activarlos. Se actualiza la versión de desarrollo visible y se añade quinta prueba estática. Pendiente nueva regresión del lote 13; no se publica ni se certifican servicios externos. La separación es pragmática: quedan constantes de presentación y reglas del programa en JS, no se pretende eliminar todo literal del código.

## Lote 14 — dictamen de cierre técnico de estandarización
Fecha: 2026-12-12. Candidato funcional: commit 288bd6e418fcec4f9b2de8940514556c1f1be82d, árbol 0cdf6df601d583abb9d9432aed71cf6a9f7dc98d. Auditoría 07: https://github.com/charlie23Rcmi/europa2026/actions/runs/49037823726. Ambos jobs SUCCESS; logs verificados. Cinco pruebas estáticas aprobadas (0 fallos). Chromium: 19 destinos por resolución (1280x800 y 390x844), dos entradas directas adicionales al día 03, dos comprobaciones de persistencia local con recarga real, recuperación y reintento de catálogo fallido. Total: 43 pasos PASS de navegador y 5 pruebas estáticas. No se registraron errores de ejecución JavaScript en las comprobaciones. Se verificaron los conteos de 34 escenas, 176 filas de cronograma, seis vuelos, diez excursiones, 13 opciones de hotel, diez jornadas panorámicas, y finalización de procesamiento de Photo Spots, según la suite.

Comparación de árboles Git completos (no truncados) contra producción 4d971e717a40557676d3beed18706b29541ca8fb: 71 archivos añadidos o modificados (62 nuevos, 9 existentes modificados), cero eliminados. 366 archivos de research/ idénticos por SHA; hotel-cloud.js idéntico. index.html: 460643 a 2214 bytes (99.52% de reducción del HTML principal; no equivale a reducción de descarga total). Rama de desarrollo contiene 23 JSON en data/, 27 JS en js/ y 25 CSS en css/. Producción no modificada.

Dictamen: cierre técnico favorable para el alcance pragmático de estandarización y candidato a revisión QA de publicación. No se exige eliminar constantes de presentación o lógica de negocio de JavaScript ni fusionar documentos históricos independientes. No certifica paridad pixel a pixel, todos los flujos interactivos, velocidad real, disponibilidad de enlaces/imágenes externos, clima ni autenticación/sincronización real Firebase. No se publicará sin autorización del director. Validación final recomendada: prueba de humo de producción/QA controlada en celular y escritorio, verificar datos reales, login y sincronización de hoteles sin alterar selecciones confirmadas; conservar commit estable y procedimiento de reversión. El siguiente objetivo de desarrollo tras la decisión de publicación es la galería Photo Spots y Panorámica usando el contrato visual común, sin alterar expedientes originales. Este lote solo modifica documentación; no altera el candidato funcional.
