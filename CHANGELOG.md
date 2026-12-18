## V0.7.72b — Referencia Messi, Westminster Bridge (2026-12-18)
- Nuevo Photo Spot PS-D03-P27-06 en Día 03: publicación de Instagram aportada por Charlie, vista incrustada y enlace directo de contingencia, GPS orientativo y guía de encuadre. No se almacenan imágenes de terceros.
- Catálogos de Photo Spots y Panorámica sincronizados (167 aprobadas; 132 referencias Día 03). Posición y autenticidad de la fotografía sin certificar; si Instagram impide la incrustación se conserva el acceso directo.

## V0.7.68a — Panorámica Explorer, producción (2026-12-13)
- Diseño revisión 3 aprobado por Charlie: selector de jornadas, tarjetas contraíbles, Galería original (Google Imágenes), Photo Spots y Cine dentro de cada tarjeta, imágenes de ancho completo sin recortes y sin controles de aprobación en Panorámica.
- Integración con routeRead, panoramaActivities, panoramaCinema, decisiones Photo Spots y navegación existentes. Sin cambios al módulo Firebase, claves de selección, expedientes originales ni catálogos de investigación.
- Auditoría 49082729446: integridad 8/8; navegador 390 y 1280 px, diez jornadas, ambos hoteles de Londres y ausencia de selección, galerías internas, persistencia local y regresión general aprobadas. Pruebas con imágenes simuladas y Firebase bloqueado; sesión real y accesibilidad externa no certificadas por esta auditoría.
- Excepciones fotográficas autorizadas: conservar cuarentena y ocultar fallos de carga; no bloquear publicación por recuperación pendiente. Auditoría externa r3: 240/281 imágenes accesibles en esa ejecución; disponibilidad variable.
- Respaldo: backup/production-before-v0768a, commit 545461be88b5e7fffc8eef2074ede25987ebc600.

## V0.7.68 — Laboratorio Panorámica Explorer (2026-12-12)
- Publicación exclusivamente experimental. Producción V0.7.67 sin cambios funcionales.
- Auditoría 04 (49058291510): aprobada en 390 y 1280 px; 10/10 jornadas, 162/162 registros, detalle individual, subpuntos sintéticos y aislamiento del almacenamiento real.
- Las imágenes externas se simularon en QA; hoteles de ejemplo, decisiones temporales y enlaces generales a Cine/Photo Spots. Pendiente aprobación visual e integración real.

# Europa 2026 — Historial de cambios

## V0.7.67 — Candidato de producción aprobado visualmente
- Integra galería aprobada en #photo-spots. Mantiene navegación general, selección hotelera de routeRead y misma clave/formato de decisiones locales; no altera Firebase ni expedientes.
- Catálogo por jornada compartido con el Laboratorio; CSS separado. No hay nuevos duplicados de datos ni copias de imágenes externas.
- Auditoría 17: integridad 8/8; la prueba de decisiones eligió Día 03, que no contiene preselecciones. Se verifica explícitamente el estado vacío y se prueba la aprobación de PS-D04-P03-03 en el Día 04, identificado en el catálogo. Nueva auditoría pendiente. Disponibilidad externa y sesión real no certificadas automáticamente.

## V0.7.67 — 2026-12-12 — Photo Spots en Laboratorio (QA)
- Galería experimental estilo Instagram; catálogo por jornada, carga diferida de hasta 24 referencias iniciales, filtros, ampliación con instrucciones y GPS cuando consta en la fuente.
- Inventario original intacto: 150 locaciones, 166 aprobadas, 72 preseleccionadas y 18 rechazadas en los expedientes; 7 duplicados exactos identificados. No se certifica disponibilidad de imágenes externas ni duplicados visuales con URL diferente.
- Auditoría 49051579292 aprobada: fidelidad de expedientes, navegación móvil/escritorio, paginación, caché de jornada y aislamiento. Imágenes simuladas durante QA.
- Decisiones temporales exportables, sin almacenamiento local ni Firebase. Producción V0.7.66a y sus módulos funcionales sin cambios. Publicación exclusiva del Laboratorio, pendiente revisión visual del usuario.


## V0.7.66a — 2026-12-12 — Menú hamburguesa de cuenta
- Cabecera: se sustituye la franja de sincronización por un menú desplegable con indicador de estado, controles de sesión originales y opciones de publicación inicial conservadas.
- Accesibilidad: área táctil 44px, aria-expanded, cierre exterior/Escape/navegación, foco al cerrar por Escape y panel adaptado a pantalla móvil.
- Firebase: sin cambios en SDK, rutas, reglas, transacciones, autenticación, claves locales ni selección de hoteles. Funciones desde markSeen hasta final del archivo idénticas al candidato V0.7.66.
- QA: run 49047350231: integridad aprobada; en móvil el título de portada quedó detrás del panel desplegable y Playwright no pudo pulsarlo. Se corrige la prueba para efectuar un clic real en una región no interactiva y visible fuera del panel; se exige retorno de foco al cerrar por Escape. Se limita la altura del panel y se habilita scroll interno. No se omite ni fuerza la interacción. Autenticación real no se ejecuta en pruebas aisladas; nueva auditoría pendiente.

## V0.7.66 — 2026-12-12 — Candidato de publicación autorizado
- Inicio: opción 01 aprobada por Charlie; menú visual y cinco accesos fijos. Se conserva el Laboratorio como enlace separado.
- Integración de la estandarización V0.7.65 y el diseño V0.7.66-dev2 (auditoría 10 aprobada). Se evita hidratar dos veces el mismo menú.
- 366 archivos de investigación idénticos; Firebase idéntico, mismas claves locales. Respaldo backup/v0.7.64a (2727146753a54ace382bcc4b8051153384f1cf39).
- No se rediseñan los demás módulos; barra inferior transversal con accesos directos existentes.
- Verificación de servicios externos reales y sincronización con cuentas autorizadas pendiente de prueba de humo posterior al despliegue. Sin datos reales modificados por QA.

## V0.7.64a — 2026-12-12 — Acceso a laboratorio visual
- Producción: se añade únicamente el acceso Laboratorio de desarrollo al inicio y se actualiza la etiqueta visible.
- Laboratorio: vista independiente del menú V0.7.66-dev2, proveniente del commit 0120571db0d33d849550e3b2017f744ce4823b32. Recursos JS/CSS/JSON en carpeta propia, sin cargar Firebase, sin leer ni escribir almacenamiento local. Enlaces de módulos y días llevan a producción; no se presentan módulos experimentales adicionales.
- No se fusiona la rama de estandarización ni la rama de diseño. No se cambian datos, rutas, investigaciones ni lógica de producción.
- Auditoría del candidato original: run 49041323804 aprobado. Publicación y verificación del nuevo acceso pendientes.



## V0.7.66-dev2 — 2026-12-12 — Opción 01, menú fotográfico
- Inicio: portada Nuestro viaje, tarjetas fotográficas y barra inferior fija con cinco accesos funcionales; fuentes en JSON, carga segura y fondo de respaldo.
- QA: controles de barra fija, calendario, carrusel, navegación y desbordamiento. Pendiente ejecución y revisión de imágenes reales. No publicado.

## V0.7.66-dev — 2026-12-12 — Rediseño en rama independiente, no publicado
- Sistema visual v1: tokens de color, contraste, radios, tipografía y foco; estilos acotados al menú para proteger los módulos existentes.
- Inicio: portada, resumen dinámico, calendario de 13 días, 17 accesos agrupados en cuatro categorías. Catálogo de menú separado; sin modificar los destinos originales.
- QA: se conserva la batería de V0.7.65 y se añaden controles de navegación, cobertura y desbordamiento horizontal del menú. Pendiente ejecución y revisión visual.
- V0.7.65 se conserva como base independiente. Producción y Firebase no modificados.

## V0.7.65-dev — 2026-12-12 — Rama de desarrollo, no publicada
- Arquitectura: extracción de 22 bloques JS y 62 bloques CSS del HTML, catálogos JSON y arranque coordinado.
- Hoteles, Alimentación, Panorámica, Rutas: referencias comunes y eliminación de galerías duplicadas; Firebase sin modificaciones.
- Itinerario, Vuelos, Mi viaje confirmado: cronogramas y seis vuelos compartidos; 10 excursiones externalizadas.
- Actividades: 32 IDs estables con compatibilidad de índices anteriores; 14 vinculadas a excursiones.
- Photo Spots y Cine: adaptadores visuales e integridad de fuentes, 34 escenas V4.2 conservadas; expedientes originales intactos.
- Aeropuertos, Alertas y Presupuesto: catálogos operativos externalizados sin cambiar claves de estado.
- QA: auditorías 06 y 07 aprobadas. Candidato técnico certificado en entorno aislado: `288bd6e418fcec4f9b2de8940514556c1f1be82d` (run 49037823726). 5 pruebas de integridad, 38 comprobaciones de navegación, 2 entradas directas, 2 persistencias locales y recuperación/reintento de catálogo; cero fallos. Validación de servicios externos y aprobación de publicación pendientes.
- Detalle de lotes: `docs/estandarizacion-portal.md`.

## V0.7.54i — 2026-12-04
- Módulo: Cine y gaming. Fotografías 04 (Royal Albert Hall) y 06 (Albert Memorial) sustituidas y aprobadas por el usuario.
- Commits de fotografías: `59640eea27a016d5a7ad40dc4a416fa67b0e0872` y `406739783390b41869c2db83444ad20002fa423a`.
- Versión general sincronizada en encabezado y exportación JSON.
- Pendiente: fotografía 03, estreno No Time to Die; no sustituir por otra sin autorización.
- Publicación de la etiqueta i pendiente de verificación; validación visual de las fotos 04 y 06 confirmada por el usuario.
- Los demás módulos permanecen intactos.

## V0.7.54h — Base heredada
- Commit `97ebb2b2d0ac4ca1bb2f9708e37089c01d8b7613`: alternativas de estreno y referencias de lugares para revisión.
- Historial anterior: consultar commits de GitHub; no se asignan retrospectivamente versiones por módulo sin evidencia.

## Reglas de control
- Cada entrega debe indicar versión global, módulos afectados, cambios autorizados, commits, pendientes y estado de publicación y validación.
- Conservar funcionalidades aprobadas y sincronizar encabezado y exportación JSON.
- Distinguir cambios aplicados en repositorio, publicación efectiva y aprobación del usuario.
- Mantener la última versión de cambio de cada módulo sin modificar la de los demás; reconstruir las versiones históricas únicamente con evidencia.

## Investigación — 2026-12-04 (sin nueva versión del portal)
- Inventario común: `research/inventory.json` (116 puntos de rutas y 41 referencias adicionales diferenciadas).
- Espacio de Alfred Photo Spots: `research/photo-spots/`, con reglas y maestro incremental.
- El investigador solo escribe en su espacio; el coordinador audita e integra. No se modificó `index.html` ni el itinerario operativo. Versión del portal: V0.7.54i.

- Alcance Photo Spots aprobado: excluir Guatemala y Colombia en ida y regreso; días 01 y 13 excluidos, día 12 solo Europa. Inventario y reglas actualizados. Sin nueva versión del portal.

- Investigación Cine: creado `research/cinema/` con reglas y maestro incremental. Primer filtro por títulos; segundo por escenas e imágenes. Mismo inventario común y exclusiones geográficas. Sin cambios en portal ni Photo Spots; versión visible sin incremento.

## V0.7.54j — 2026-12-04 — Photo Spots (piloto)
- Nuevo acceso principal Photo Spots, versión del módulo V0.7.54j. Vista preliminar limitada a D02 y D03; Cine y gaming y otros módulos sin cambios funcionales.
- Auditoría: 31 JSON individuales leídos; IDs y cantidades de aprobaciones coinciden con master.json. D02: 3 puntos, 9 aprobadas, 10 rechazadas. D03: 28 puntos, 131 aprobadas, 2 rechazadas. Total 140 aprobadas, 12 rechazadas; 112 con URL directa registrada, 28 sin ella; 0 con coordenadas de cámara registradas. No se ha certificado recuperación de imágenes ni derechos de reutilización.
- Presentación por día y punto, secciones contraíbles, carga bajo demanda, sin sustituciones de imágenes, fuentes e instrucciones disponibles; filtro de hotel D02 mediante selección existente. Se muestran enlaces originales; carga externa puede fallar. No hay optimización de ruta ni mapa de cámara certificado.
- Commit del portal: `75358564d00d5188b4214db189c896371023f29b`. Pendiente verificación funcional/publicación y validación visual. Foto 03 de No Time to Die sigue pendiente; no fue modificada en esta versión.
- Se mantiene intacta la investigación original. Esta versión presenta resultados visualmente aprobados sin declararlos certificados.

## V0.7.54k — 2026-12-04 — Photo Spots
- Autorización del director: quitar del portal fotografías sin carga y duplicadas; no recuperar ni sustituir.
- CF01: 140 URLs registradas; siete repeticiones exactas de URL detectadas entre los 140 registros (Hyde Park 1, Westminster Abbey 2, Soho 1, Tower Bridge 1, St Paul's Cathedral 1, City de Londres 1). Máximo 133 URL distintas antes de pruebas de carga y selección de hotel.
- El módulo comprueba carga real desde el navegador, en lotes ordenados; no crea tarjetas ni locaciones vacías; conserva primera referencia disponible de cada URL y descarta huellas de píxeles iguales cuando el servidor permite leerlas. Muestra conteos efectivos de visibles, sin carga y duplicadas. No modifica los JSON de investigación ni las aprobaciones históricas. Días 02 y 03 únicamente.
- Limitación: DNS externo no disponible desde entorno de ejecución; no se han obtenido resultados efectivos de carga. CORS puede impedir comparación de imágenes de URL distintas. El navegador aplica el filtro en cada visita; publicación y validación visual pendientes.
- Commit del portal: f192acc32c9a8a53012c3276a3dc6b8f2395f3cb. Otros módulos sin cambios funcionales.

## V0.7.54l — 2026-12-05 — Alfred Cine
- Auditoría de los 7 JSON de D02–D03: 21 escenas aprobadas, 31 imágenes individualmente aprobadas, 16 con URL directa y 15 sin ella; 5 candidatas B y 5 referencias A sin aprobación individual excluidas de la galería. 0 pares certificados. Conteos de títulos del maestro: 113 encontrados, 21 seleccionados, 92 rechazados.
- Nuevo acceso desde Cine y gaming a #cine-investigacion. Lectura dinámica de JSON, días/puntos contraíbles, filtro de hotel, tarjetas de escenas y fotos A/B, carga real desde navegador, omisión de URLs repetidas y de imágenes fallidas; escenas sin imagen conservadas en texto. No se usan alternativas protegidas ni candidatas sin aprobación. Argylle histórico puede aparecer también en el módulo original, que queda intacto. No Time to Die foto 03 pendiente.
- No se alteran documentos originales, Photo Spots (módulo V0.7.54k), ni referencias históricas. Versión global V0.7.54l. Commit portal c10ca423997aa73d0cb043e0b53fd3319d146a60. Sintaxis validada; publicación y carga efectiva en navegador pendientes. No hay certificación de identidad o derechos por el hecho de cargar.

## V0.7.54m — 2026-12-05 — Photo Spots
- Autorizado por el director: incorporar D04 y siguientes días documentados, permitir validar preselecciones y conservar D02–D03.
- D04: dos referencias aprobadas (Bridge of Sighs) y dos pendientes (Windsor Castle y Radcliffe Camera); lectura dinámica D02–D12 desde master.json y documentos individuales. No se muestran referencias rechazadas históricas, imágenes sin carga ni duplicados por URL/huella de píxeles cuando disponible.
- Controles Aprobar / Rechazar / Pendiente para nuevas preselecciones; filtros y exportación JSON de decisiones vinculadas a ID y URL exacta. Persistencia local por navegador; consolidación GitHub por coordinador requiere recibir el JSON, no hay escritura automática desde GitHub Pages. Aprobaciones históricas protegidas. Se conserva el filtro de hoteles londinenses D02.
- Commit portal a7a871edffefc15c747a1aa675b44202fa49d5f9. Sintaxis y lectura posterior verificadas. Publicación y comportamiento real en navegador pendientes de validación. Cine V0.7.54l intacto; investigación original no modificada.

## V0.7.54n — 2026-12-08
- Módulo Cine: piloto Oxford V4.1, cuatro escenas aprobadas por el director y OX-02 como contexto. Enlaces originales A/B, previsualización B con licencia libre registrada, GPS del fotógrafo B diferenciado, tiempos reportados/estimados y restricciones de acceso.
- Auditoría independiente: revisiones maestro/video/índice y fotograma principal 4/4; campos obligatorios completos en 4 registros y 10 candidatos; 6 aprobados, 4 rechazados, 0 clips autorizados y 0 certificados. Denominador 16→15 por absorción OX-02. Roles históricos primary rechazados en OX-01 y BS-03 pendientes de corrección; contrato pendiente de aprobación formal del director. Sin autorización de autonomía.
- Portal: `db5431a4fee9589d336b5b7d95913425aa3bcd96`. No se publican enlaces de clips de autorización desconocida. No se modifican expedientes originales ni Photo Spots (m). Publicación y validación visual pendientes de comprobación.

## V0.7.54o — 2026-12-08
- Cine Oxford: rediseño visual autorizado por el director. Comparación A/B simultánea con URLs exactas, selector de alternativas B, mapas y Street View de fotógrafo B, seis tarjetas audiovisuales con tiempos y estado, contexto y limitaciones contraíbles.
- Las imágenes externas se solicitan desde su URL original, sin copiar archivos; si falla la carga se conserva enlace. Derechos no certificados cuando corresponde. Cartel accesible mediante ficha externa, no imagen de cartel incorporada.
- Clips de autorización desconocida permanecen bloqueados, sin URLs de video en módulo. No se altera ninguna aprobación ni expediente de investigación.
- Implementación: `1deab126d72fcce8e469989d14c28aa56ff5204c`. Photo Spots permanece V0.7.54m. Validación visual y despliegue pendientes de comprobación.

## V0.7.54p — 2026-12-08
- Cine Oxford: accesos a las fichas de películas completas en Disney+, Apple TV/Paramount y Prime Video, con referencias temporales manuales no certificadas. Alternativas oficiales, no clips exactos ni sustituciones de los seis enlaces aprobados.
- Revisión de los seis candidatos: autorización aún desconocida; enlaces no publicados conforme al contrato V4.1. Diseño A/B V0.7.54o aprobado visualmente por el director; funcionalidad audiovisual aún pendiente de aceptación definitiva.
- Implementación: `9567fae533680f7dd33bd7edf122be12b678bdb0`. No se modifican expedientes, fotografías, GPS ni Photo Spots. Acceso, reproducción y despliegue requieren validación.

## V0.7.54q — 2026-12-08
- Corrección autorizada por el director: V0.7.54p rechazada íntegramente por incorporar Disney+, Apple TV y Prime Video ajenos a los enlaces aprobados. Restaurado diseño V0.7.54o, fotografías A/B y mapas sin cambios; seis referencias originales conservadas y bloqueadas por autorización pendiente; Sheldonian cerrado sin video, sin alternativas.
- Implementación: `f54b560dab229ab16cde4da738ed9117c61dc071`. Control de identidad exacta V4.2 del coordinador: `research/cinema/portal-integration-v4.2.json`, commit `25b896649f2392563be0a5bdaa54ca32519e785a`. Adopción formal interinvestigadores pendiente; no se altera contrato V4.1 ni registros originales. Alfred Cine Videos debe registrar rechazo de fallback Disney+ en su expediente.
- Photo Spots V0.7.54m y Cine histórico V0.7.54l intactos. Sin autorización de autonomía. Validación visual y despliegue pendientes.

## V0.7.54r — 2026-12-08
- Oxford: seis botones Ver video hacia las URLs originales aprobadas, cotejadas con cuatro expedientes e índice por revisión. Navegación externa exclusivamente, sin incrustar ni alojar. Director autorizó esta modalidad; derechos y reproducción no certificados. Sin sustituciones; Sheldonian conserva cierre sin video.
- Diseño V0.7.54o/q, fotografías, GPS, expedientes e índices intactos. Photo Spots V0.7.54m y Cine histórico V0.7.54l intactos. Sin autonomía autorizada.
- Portal `9da88aed74767683b79b435000c25b388bae606d`; excepción de enlace externo registrada en control V4.2. Validación visual y despliegue pendientes.

## V0.7.54s — 2026-12-09
- Cine V4.2 pasa a ser la presentación principal (#cine-gaming), con accesos equivalentes desde #cine-investigacion y #cine-oxford. D02: 11 referencias históricas vigentes; D03: 9 oportunidades V4 y 7 referencias históricas; D04: 7 oportunidades V4. Total 34 tarjetas, 16 independientes V4 y 18 históricas; 2 contextos de Londres absorbidos sin borrar IDs. Se mantiene planificación/gaming y archivo histórico en rutas secundarias.
- Se verifica la Orden 04 contra maestros, índice y handoff; 13 registros audiovisuales aprobados, 12 URLs únicas. Navegación específica Londres aún pendiente; no se publican esas URLs en presentación ni se hereda el permiso Oxford. Los seis enlaces de Oxford permanecen activos. No se incorporan sustituciones. D02 respeta selección V3.1 (Bend It Like Beckham descartada); filtro de hotel conservado. Preselecciones y faltantes claramente identificados.
- Commits portal `9930e6e85b43660ec295a741b84749a6d783de40` y `3b49b286302dccf5cc376f9941bdabcc0f8882bd`; paquete documental Londres `e71f3219840ce526df225c32e2cf73ef433f87ed`. Sintaxis de scripts y render simulado de las tres rutas verificados; reproducción y carga real de imágenes no certificadas. Sin cambios a maestros, índice, Photo Spots ni permisos.

## V0.7.54t — 2026-12-09
- Día 03: habilitados 13 botones hacia 12 URLs únicas exactas de Orden 04, con autorización expresa del director para navegación externa. Ocho expedientes cotejados contra maestros, índice y handoff. SP-01 y SP-02 independientes; BP-01 V02 alternativa; WB-01 sin clip por cierre autorizado. Sin sustituciones ni incrustación.
- Día 02, Día 04, fotografías, mapas, maestros e índice intactos. No se asigna investigación adicional. Certificación técnica, derechos y reproducción efectiva pendientes. Portal `c194741dea8869f8e7711d58450f58bfb7887405`.

## V0.7.54u — 2026-12-10
- Cine D02–04: 34 tarjetas actualizadas con Orden 05 y criterio GPS funcional del director; 23 enlaces de destino y 7 mapas de contexto. Puntos en conflicto no presentados como exactos. Enlace de director Westminster preservado; sala 40 y mapas interiores integrados. Todas las tarjetas disponibles para revisión familiar; dependencia de hotel visible.
- 21 botones de video en 12 oportunidades (19 anteriores intactos + 2 aprobados del museo); ningún candidato audiovisual pendiente publicado. Referencias visuales originales conservadas; 13 complementarias separadas y etiquetadas como no aprobadas individualmente. Cobertura documental 65/68 no equivale a certificación técnica. Render simulado 34 tarjetas/21 botones; no prueba de reproducción real. Portal `c9cf99152a9bbf7aa1a8b862263ebef8c40e0e61`.


## V0.7.54v — 2026-12-11 — Cine de Acción (fase 1)
- Autorización del director: añadir únicamente el acceso principal de Cine de Acción y una pantalla provisional para validar navegación; integración de expedientes diferida hasta aprobación visual del director.
- Nuevo módulo `#cine-accion`, versión V0.7.54v; encabezado global sincronizado. Se conserva Cine y gaming V0.7.54u, Photo Spots V0.7.54m, investigaciones JSON, datos y demás módulos sin modificación funcional.
- Punto de restauración: `1cb75dfb74c9a4308444b711f5818b5561dbacc7`. No se publican escenas ni multimedia de Discovery en esta fase. Validación visual y despliegue pendientes de comprobación.


## V0.7.54w — 2026-12-11 — Cine de Acción (fase 2)
- Autorización de continuidad del director: integrar preliminarmente las 19 referencias del lote 023 en el acceso Cine de Acción, conservando el módulo original V0.7.54u y Photo Spots V0.7.54m.
- Arquitectura dinámica: `js/cine-discovery.js` consume `data/cine-discovery-publicacion.json`, el índice Discovery y expedientes individuales; la lista de publicación controla altas y las disposiciones consolidadas prevalecen sobre los estados anteriores de expedientes. Sin copiar datos de escenas al HTML. 4 prioritarias, 9 reservas con evidencia esencial, 5 reservas no resueltas y 1 homenaje. Reservas contraíbles y mapas en conflicto etiquetados como contexto. Sin multimedia no aprobada ni sustituciones.
- Encabezado global y módulo nuevo V0.7.54w. Punto de restauración `c4893c028b1f0ae3c720adfc351d6728ddc209b8`. Render simulado de 19 IDs únicos con datos de prueba, no prueba de navegador ni despliegue real. No se alteran expedientes, decisiones históricas, itinerarios ni módulos existentes. Validación visual y técnica pendiente.


## V0.7.54x — 2026-12-11 — Cine de Acción (diseño V1 aprobado)
- Director aprueba maqueta visual y solicita mostrar el origen de cálculo de distancia en cada tarjeta. Catálogo de películas, filtros y tarjetas compactas, detalle técnico contraíble; origen visible con nombre, ID cuando coincide con inventario, estado de parada y distancia directa. Sin recalcular ni inventar orígenes; sin garantía de descenso. Sin cambios a expedientes JSON, aprobaciones ni módulos existentes.
- Se mantiene control de publicación de 19 referencias, medios únicamente aprobados y lectura dinámica de JSON. CSS/JS independientes, encabezado global y acceso actualizado a V0.7.54x. Punto de restauración `1ee33356f2bab0d5d06386c31c375c4a25d56b19`. Despliegue y validación visual pendientes.


## V0.7.54y — 2026-12-11 — Cine de Acción (Notting Hill visual)
- Integración de referencias candidatas para revisión: 13 A, 14 B, 15 complementarias y un cartel único. Control exacto de URL: 42 imágenes de escenas distintas y un cartel repetido en siete expedientes, mostrado una vez en catálogo. No equivale a deduplicación de píxeles ni aprobación visual.
- Lectura dinámica de photographicRecovery y lista de publicación por expediente; fuentes originales, carga diferida, enlace alternativo si falla vista previa, complementarias contraíbles. Sin alterar diseño compacto, orígenes, GPS, minutos, disposiciones, Cine y gaming ni Photo Spots. No se habilitan videos nuevos ni se alojan imágenes.
- Punto de restauración `6530976394ddce91a13700b3226e2bc3d1e4bfd2`. Verificación documental; carga en navegador, derechos y despliegue pendientes.


## V0.7.54z — 2026-12-11 — Vuelos confirmados
- 6/6 números, rutas y fechas cotejados con tres documentos de agencia. AV121 llega 03:35, duración 660 min, conexión 425 min. LX4605 operado por Air France; número operativo AF pendiente. Diez de doce terminales documentadas; GUA no indicado en ambos extremos. Puertas y equipaje pendientes. Datos personales, asientos y documentos excluidos del repositorio.
- data/vuelos.json schema 3 y render de Vuelos: terminal/puerta separadas por extremo, clase, operador, enlaces oficiales. Se conserva seguimiento automático explícitamente desconectado; enlace externo no equivale a integración. Se corrigen referencias horarias AV121 conocidas en cronología embebida. No se revisan hoteles ni itinerario general todavía. Punto de restauración af426e6d6bad86cf5c4bbff72019cc73ab459a37. Despliegue y prueba de navegador pendientes.


## V0.7.55 — 2026-12-11 — Vuelos: consultas externas gratuitas
- Director decide aplazar API automática para evitar cuentas, claves, cuotas y mantenimiento. Conserva seis vuelos y terminales de boleto, sin sobrescribirlos con información externa. Búsqueda Google por vuelo/ruta/fecha, enlaces de aerolínea y paneles oficiales de salida/llegada por aeropuerto; mapas de terminal programada cuando existe fuente específica. GUA enlace informativo DGAC, no panel directo certificado; BOG mapa interno conservado. CDG/GVA panel combinado. Sin alertas automáticas ni garantía de datos en tiempo real en Google. No se modifican hoteles, itinerario ni Discovery. Base 5ee8f28b9f1ab16a431575360c442838bda3218a. Despliegue y prueba en navegador pendientes.


## V0.7.56 — 2026-12-11 — Vuelos: visibilidad de consultas
- Director reporta que V0.7.55 aparece en encabezado pero no ve botones. Código anterior contiene enlaces; no se pudo verificar página pública desde herramienta. Bloque de consultas explícito por vuelo, botones de ancho completo, marcador de versión en módulo, caché de JSON versionada, fallback Google por vuelo/fecha. Sin alterar horarios, terminales ni otros módulos. Validación visual y despliegue pendientes. Base 98dba1410cc8bd2058eb319ba317bd3c428821c2.


## V0.7.57 — 2026-12-12 — Vuelos: punto de encuentro Heathrow
- Voucher Special Tours emitido 30/11/2026 cotejado con AV120 (21/12, 14:35, LHR T2). Punto frente a WHSmith; contingencia T3 WHSmith, T4 Costa Coffee, T5 Meeting Point North. Asistencia 24 h solo urgencias y correo del operador, mapa oficial y nota de verificar terminal real. Bloque visible únicamente en vuelo de llegada inicial; no se aplica a LX354 del regreso. Sin publicar identificadores, pasajeros, voucher ni QR. No se altera itinerario, hoteles ni demás módulos. Base 51850888dae2f3a60d6304f0b55221e5f0c89be6. Validación visual y despliegue pendientes.


## V0.7.58 — 2026-12-12 — Navegación punto de encuentro AV120
- Añadido enlace Google Maps a WHSmith T2 llegadas con origen actual del dispositivo y modo a pie; destino por búsqueda textual, ruta interior no certificada. Contraste con https://www.heathrow.com/es/arrivals/meeting-points. Se conserva mapa oficial y contingencias del voucher. Solo Vuelos; despliegue pendiente de validación. Base ba9dd8d1597a0691a7af53cdd894bdfc004d44f2.


## V0.7.59 — 2026-12-12 — Conciliación itinerario y Novotel París
- 11 días del circuito cotejados documentalmente; auditoría data/conciliacion-itinerario-2026.json. Se incorpora cuarta alternativa Novotel Paris La Défense con GPS oficial Accor, ficha, servicios, alimentación y grupo compartido; no se cambia selección local ni alternativas. Se ajustan cronograma de encuentro, desayuno temprano, Oxford/Windsor, crucero Boppard–St Goar, entrada Versalles y etiqueta vuelo de regreso. Se preservan horarios estimados y excursiones. Pendientes geográficos, seguro y validación visual detallados en auditoría. No se publica documento ni datos de pasajeros. Discovery intacto. Base 67f636e6515ce5812744c1aeb9eb1700e8b68445.


## V0.7.60 — 2026-12-12 — Mi viaje confirmado
- Nuevo acceso independiente con resumen documental de 13 días, cronogramas estimados, servicios, puntos turísticos, cinco hoteles, seis vuelos, seguro y contactos. Datos en JSON, JS y CSS separados. No sustituye Itinerario ni selección dinámica de hoteles. Diferencia servicios enumerados, excursiones según paquete indicado por director y estimaciones. No publica pasajeros, identificadores, boletos ni fotografías privadas. Base a7c4048e7312b7678b39469a882b03869a729fa5. Validación visual pendiente.


## V0.7.61 — 2026-12-12 — Comparación de excursiones en Itinerario
- Tabla de 10 excursiones opcionales, 4 incluidas expresamente en Clásico-Vi y 6 sin inclusión expresa, según PDF original pp. 3–6. Se incorpora antes de los días en Itinerario. No cambia horarios, reservas, selección de hoteles ni inventarios de cine/foto. Validación visual pendiente.


## V0.7.62 — 2026-12-12 — Traslado de comparación de excursiones
- Se retira la tabla PDF vs. Clásico-Vi de Itinerario y se traslada íntegra a Mi viaje confirmado, antes de los días. Se conservan los 10 registros, leyenda y fuente; sin cambios de cronograma ni otros módulos. Validación visual pendiente.


## V0.7.63 — 2026-12-12 — Consulta rápida de hoteles seleccionados
- Nueva sección Nuestros hoteles encima de Administración de hoteles. Reutiliza fichas renderizadas de la selección local, mantiene alternativas originales, enlaces, servicios y contacto. Actualización mediante hotelRender tras seleccionar/anular y eventos de almacenamiento. Estancias pendientes muestran acceso a selección; no se impone selección por defecto. Sin cambios en rutas, datos hoteleros ni otros módulos. Validación visual pendiente.

## V0.7.64 — 2026-12-12 — Sincronización de hoteles (Firebase)
- Fase de integración: lectura pública de /hotels, autenticación Google y permisos de escritura aplicados por las reglas de Realtime Database configuradas por el director; los correos autorizados no se incluyen en GitHub.
- Módulo `js/hotel-cloud.js` (SDK web 13.4.0); cinco grupos de hoteles, transacciones individuales, anulación por valor nulo, estado visible de conexión/sesión y confirmación de escritura. Las demás alternativas de rutas y datos personales permanecen locales.
- Respaldo de selecciones anteriores y última copia en localStorage. Sin escritura offline automática. Primera carga mediante acción explícita si la base compartida sigue vacía; opción de selecciones del dispositivo o de los cinco hoteles documentados en `data/viaje-confirmado.json`. La nube prevalece tras lectura; no se sobrescriben selecciones remotas mediante importación inicial.
- Conserva Nuestros hoteles, administración, datos, fichas y colores; actualiza las vistas dependientes mediante el mecanismo de selección existente. Versión global visible V0.7.64.
- Commits: módulo `056eeb4375e87a32e8c97f2edad2260494a69467`; integración `02dbc29674174604468084052ae05cccdeba0963`.
- Estado: integración en main; publicación de Pages, autenticación real, pruebas de permisos, sincronización entre dispositivos y validación visual pendientes. Reglas completas no auditadas desde la consola; el director confirmó su publicación mediante captura.

### Validación funcional — 2026-12-12
- El director confirmó mediante capturas la publicación V0.7.64, conexión activa, autenticación Google y escritura inicial confirmada por Firebase.
- El director confirmó posteriormente que al cambiar un hotel en un dispositivo se refleja en todos los dispositivos probados. Fase 7 aprobada por el director para sincronización funcional.
- Pendientes de certificación: prueba negativa de escritura sin autorización, acceso de Allan y comprobación de que quedaron seleccionados los cinco hoteles definitivos. No se certifica lo no probado.
- Sin cambios de código ni nueva versión del portal en este registro.
