# Sistema visual Europa 2026 — V1.0

Objetivo: rediseño de arriba hacia abajo, con prioridad de uso en teléfono. V0.7.66-dev en rama redesign/sistema-visual desde 51a731fc4d48aeb24d4486a48eb4529feabad0a0 (cierre V0.7.65). No publicar sin decisión del director y validación externa.

## Identidad
- Azul noche para fondo y superficies; menta para navegación y acciones principales; dorado suave para exploración; verde para estado positivo, ámbar para atención y rojo para incidencias. No depender solo del color para estados.
- Tipografía nativa del dispositivo, sin fuentes externas; tarjetas 18px, controles 12px; objetivos táctiles de al menos 44px; foco visible. CSS variables --eu-* en css/design-system.css.
- Las clases del menú se acotan a .eu-home. No se modifican estilos ni componentes de otros módulos todavía.

## Menú principal
- Portada editorial con motivo gráfico abstracto (no mapa geográfico) y próximo día/hoy. Conteo de días y vuelos desde catálogos; fecha local del dispositivo.
- Calendario horizontal de 13 días; acceso al itinerario y días individuales.
- Cuatro familias: Descubrí Europa (Panorámica, Photo Spots, Cine y gaming, Cine de Acción), En ruta (Itinerario, Rutas y mapas, Hoteles, Vuelos, Clima), Organizá tu viaje (Mi viaje confirmado, Actividades, Alimentación, Presupuesto, Pendientes), Asistencia y control (Alertas, Documentación, Emergencias).
- Se mantienen los 17 destinos y la navegación hash existente. Los enlaces de portada/calendario son accesos directos adicionales. No se cambian datos de investigación, reservas o claves locales.
- Se sustituye la vista esquemática del menú por el acceso directo a Rutas y mapas y la portada gráfica. Sin imágenes de terceros nuevas, sin búsqueda de fotos.

## Siguientes módulos
Photo Spots: imagen protagonista, lugar, instrucciones breves y mapa, detalle desplegable; aprobaciones de investigación separadas de fotos realizadas. Panorámica: por día, galerías visuales, navegación y contexto mínimo. Cine/Discovery: aprovechar tarjeta visual y mantener fotograma, ubicación y minuto. Los estados personales sincronizados pertenecen a una fase Firebase independiente.

## Criterios QA
Mantener todas las pruebas de regresión existentes. Nuevo control de 17 destinos únicos, cuatro grupos, 13 enlaces de días y ausencia de desbordamiento horizontal del documento en 390/1280px. Validación visual y servicios externos pendientes. La rama de estandarización permanece intacta.

## Revisión 02 — Opción 01 aprobada por Charlie
Se sustituye el menú administrativo por portada fotográfica, cuatro categorías con tarjetas visuales y navegación inferior fija de cinco accesos. Catálogo menu.json conserva 17 módulos, 13 días desde itinerario, seis vuelos desde vuelos. Portada con cuatro referencias a destinos reales; los recursos Wikipedia se resuelven en ejecución, no son fotos verificadas ni se garantiza su composición al atardecer. Cine utiliza referencias de locaciones reales previamente documentadas. Los recursos no disponibles desaparecen sin mostrar icono roto; el fondo y texto conservan acceso. La barra es el único componente de interfaz transversal; no se rediseñan las demás secciones. Se conserva Firebase intacto. QA debe verificar ausencia de desbordamiento (fallo de auditoría 09), barra fija, navegación, calendario y carrusel. No hay URL QA pública todavía; no se cambia configuración Pages ni servicios de producción.
