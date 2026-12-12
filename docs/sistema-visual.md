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
