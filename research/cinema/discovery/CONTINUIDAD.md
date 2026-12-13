# Alfred Cine Discovery — punto de continuidad y pausa
**Fecha:** 2026-12-11 · **Estado:** PAUSADO por decisión expresa del director Charlie.
**Base congelada:** 08a7efeabb42fd510eb052cb52de337afd42281f (último cambio del portal V0.7.54y). No iniciar nuevas tareas, investigaciones, automatizaciones ni cambios de portal hasta autorización expresa. Este documento no sustituye los expedientes ni sus fuentes.

## 1. Cómo recuperar el proyecto
Repositorio `charlie23Rcmi/europa2026`, rama main. Portal https://charlie23rcmi.github.io/europa2026/#cine-accion
Leer en este orden: este documento, README.md, PROTOCOLO-V2.0.md, PROTOCOLO-V3.0.md, PROGRESS.json, MASTER-INDEX.json, CHANGELOG.md (todos en esta carpeta), luego expedientes y auditorías correspondientes. Revisar el HEAD real y comparar con la base antes de intervenir. El índice histórico recuperado de conversaciones no es prueba independiente.

## 2. Misión y reglas
- Investigación inversa: de películas/franquicias a puntos del itinerario europeo, días 02–12; excluir Guatemala, Colombia, Guadalupe y referencias privadas. Preferir puntos inmediatos, tiempo libre y mínimos desvíos; no asumir paradas de panorámica ni hoteles alternativos.
- Prioridades históricas: Batman; James Bond; DC (Superman, Justice League); Marvel (Avengers, Spider-Man, X-Men); Mission Impossible; Harry Potter/Fantastic Beasts; Kingsman/Bourne/John Wick/Fast Furious; Indiana Jones/Transformers/Jurassic Park/Star Wars; Navidad (especialmente Netflix); éxitos internacionales; series.
- V3.0: conservar estructura V4.2; minuto/segundo respaldado o intervalo aproximado explícito y GPS funcional con fuente; descripción, personajes, oportunidad, distancia y origen del itinerario, control de duplicidades. No exigir triangulación de cámara. No inventar tiempos. Película inédita: no aplica minuto; diferenciar rodaje corroborado, reportado, programado y rumor. Imágenes y video complementarios, no bloquean cierre investigativo. Separar aprobación del director, regularización documental, certificación técnica y revisión audiovisual.
- Pareja A/B: A fotograma exacto, B lugar real útil para reproducir encuadre; alternativas/contexto separados. Mantener fuentes originales, URLs exactas, créditos/licencias si constan; nunca sustituir aprobación ni declarar reproducción, coincidencia o derechos sin evidencia. Retratos individuales masculinos o hermanos; respetar acceso público y seguridad. No copiar material protegido al repositorio público ni publicar datos privados.
- Investigador escribe exclusivamente en research/cinema/discovery/. Coordinador puede intervenir en portal solo con autorización específica y separada; autonomía Discovery no equivale a autorización de publicar. No modificar expedientes de otros investigadores. Conservar historia y verificar escritura. Controles 25/50/75/100 sobre regularizados, no borradores.

## 3. Estado de investigaciones
110 registros indexados, 36 candidatas históricamente aprobadas, 55 borradores individuales, 19 regularizados por disposición (17.3%), 91 restantes; 0 certificaciones completas V4.2, 0 auditorías independientes certificadas. Lotes 002–020: avances Bond/DC y otros conservados en PROGRESS/CHANGELOG, no cerrar sin verificar.
- Notting Hill: 14 expedientes DISC-NH-001–014 en 10-International-Hits/. 13 GPS de referencia (homenaje sin GPS); minutos publicados/aproximados o pendientes. Cine Leicester Square: Odeon vs Empire en conflicto; Golborne: 105 vs 106; montaje cuatro estaciones sin minuto confirmado; librería inspiradora no es rodaje. Lancaster Road es referencia histórica no parada confirmada.
- The Batman Part II: DISC-BAT-005/006/007/013/019 en 01-Batman/. St Paul's y Bank Junction candidatas; Canary Wharf reserva (3.54 km desde Tower Bridge, sector corroborado, edificio exacto no certificado); Freemasons' Hall evidencia limitada; Central Hall Westminster rodaje programado sin ejecución suficientemente corroborada. Película inédita según expediente; fecha de estreno registrada sujeta a actualización; no minuto de película ni garantía de rodaje durante viaje.
- Auditoría 023: 4 prioritarias (St Paul's, Bank Junction, Ritz, Savoy), 9 reservas con evidencia esencial, 5 reservas insuficientes y 1 homenaje. Regularización incluye disposición justificada, no prueba completa de todas las escenas. Duplicidad revisada por títulos en 14 archivos, no exhaustiva por expediente.
- Fotos Notting Hill: NH-PHOTO-01/02/03: 13 A, 14 B, 15 complementarias, 1 cartel; 43 URLs únicas, 6 repeticiones de cartel colapsadas, cero aprobaciones individuales y cero pares exactos certificados. Las notas de recuperación previas reportan inspección de imágenes; auditoría 024 revisó URLs, no volvió a abrir píxeles. Carga en navegador y derechos pendientes; no presentar como imágenes aprobadas.
- Expedientes guardan photographicRecovery con A/B, complementarias, fuente, nota de correspondencia, estado. No reabrir investigación ya recuperada salvo evidencia nueva o fallo concreto.
- Archivos clave: audits/023-notting-hill-batman-part-ii-consolidated.json y audits/024-notting-hill-photo-review.json. MASTER-INDEX.json prevalece para disposición consolidada; no confundir estados antiguos del expediente.

## 4. Portal y decisiones de diseño
Coordinador anterior dejó V0.7.54u, Cine V4.2 34 tarjetas, 21 botones de video, 23 enlaces destino, 7 mapas contexto; Photo Spots V0.7.54m, 150/150 locaciones revisadas, 166 aprobadas, 72 preselecciones, 18 rechazadas; certificación técnica pendiente. No se migró Cine original a JSON dinámico: mejora secundaria aplazada. Inventario research/inventory.json (157 referencias, 150 aplicables); data/rutas.json e itinerario.json proporcionan contexto, no garantía de parada.
El director autorizó por separado transición de Coordinador y creación de Cine de Acción:
- V0.7.54v: botón principal y pantalla provisional (c4893c028b1f0ae3c720adfc351d6728ddc209b8).
- V0.7.54w: módulo dinámico, 19 referencias en revisión (1ee33356f2bab0d5d06386c31c375c4a25d56b19). Director rechazó saturación de información.
- V0.7.54x: diseño V1 aprobado, catálogo de películas, filtros, tarjetas compactas, detalles contraíbles; origen visible con nombre, ID cuando corresponde al inventario, estatus de parada, día/país y distancia directa. No recalcular distancias ni confundir con distancia a pie. (973ded97e32b8fa37387a768e89f3efd26ad39e2).
- V0.7.54y: fotos Notting Hill candidatas, cartel único, A/B dentro de detalle, complementarias contraíbles y enlace fuente/original si falla carga. Último commit portal 08a7efeabb42fd510eb052cb52de337afd42281f. Despliegue efectivo y revisión visual todavía no comprobados.
- Arquitectura: index.html solo acceso y versión; js/cine-discovery.js lógica; css/cine-discovery.css estilos; data/cine-discovery-publicacion.json controla IDs, candidatas permitidas y medios aprobados; lee MASTER-INDEX, expedientes e inventario dinámicamente. No duplicar datos de escenas en HTML. Nuevas altas requieren control de publicación. Mantener información técnica oculta por defecto. Mantener enlaces audiovisuales aprobados separados; no nuevas alternativas ni streaming sustituto.
- Preservar versionamiento global y por módulo, CHANGELOG.md raíz, commit base/punto de restauración, pruebas de regresión, lectura posterior, y distinguir guardado, despliegue, validación visual y certificación. Referencia de reglas de Coordinador: research/cinema/portal-integration-v4.2.json y CHANGELOG.md raíz. No modificar Cine y gaming ni Photo Spots sin autorización. No hay documento de continuidad exhaustivo del Coordinador completo; esta sección registra lo recuperado y las decisiones de esta conversación.

## 5. Pendientes al pausar
1. Validar despliegue V0.7.54y y render/carga efectiva de imágenes externas; aprobación o rechazo individual de fotos por director. No dar por aprobadas.
2. Si el director retoma Discovery, primero revisar alcance nuevo; la cola anterior era regularizar Bond/DC, luego Batman y Marvel y restantes prioridades. No ejecutar automáticamente.
3. Completar evidencia insuficiente solo cuando aporte valor al itinerario; no forzar visitas ni tiempos. Mantener conflictos y excepciones.
4. Certificación independiente de duplicidades por escena, fuentes, GPS, correspondencia de imágenes, permisos y reproducción donde aplique.
5. Migración futura de Cine original a arquitectura modular JSON: tarea secundaria aplazada, no autorizada para ejecución inmediata.
6. Posible vínculo futuro de Discovery con Panorámica mediante ID de origen; no implementado.

## 6. Historial de recuperación
Lotes 021/022: 218f52a444a8554f46507ab88dd8ee35b7361456 / 7585cd880fa496d85aaaef28c5f9a68a080b27f9.
Lote 023: 1cb75dfb74c9a4308444b711f5818b5561dbacc7.
Fotos 01/02: 49850a11bfa273e992c31fe596ba41a8e5c864cd / 6530976394ddce91a13700b3226e2bc3d1e4bfd2.
Fotos 03 + portal: 08a7efeabb42fd510eb052cb52de337afd42281f.
Los detalles históricos adicionales permanecen en los archivos originales; este punto de continuidad no garantiza que todo el contenido de conversaciones pasadas esté transcrito literalmente.


## Reanudación y corte del 13 de diciembre de 2026
Lotes 025–055: inventario histórico conciliado 110/110 (109 disposiciones de investigación/homenaje y 1 error retirado). No equivale a escenas completas. Pendientes: índice estratégico por día, verificación independiente de tiempos, GPS, duplicidades y accesibilidad, prioridades adicionales fuera del inventario base. No publicar sin coordinador. Respetar aprobaciones históricas.


## Entrega 075
Consultar HANDOFF-COORDINADOR.md y HANDOFF-COORDINADOR.json. Inventario conciliado, investigación no certificada; no publicar automáticamente. Las correcciones 074 prevalecen sobre índices preliminares.
