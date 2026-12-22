# Cambios y pendientes

Complementa a `product-definition.md` (v1.1). Cuando un punto se resuelva, pasalo a la definición y borralo de acá.

## Decisiones que la definición todavía no recoge

- **Alcance:** nacional. La cartelera no se limita a la ciudad del usuario. La ubicación se elige a mano o se comparte de forma opcional.
- **Procedencia:** `origin` distingue `organizer` y `entrea`; `created_by` identifica al creador original; `organizer_space_id` puede ser nulo. Un evento puede tener varias fuentes.
- **Distinción pública:** los eventos recopilados por Entrea deben diferenciarse de los publicados por organizadores. La fuente se guarda, pero no se muestra: la ficha dice cuándo se actualizó la información.
- **Ingresos:** la primera alternativa elegida es la promoción individual de eventos por un período. Se identifica como promoción, no altera el orden orgánico y no garantiza aprobación editorial. No se implementa en esta etapa.
- **Recopilación:** manual. Sin scraping ni automatizaciones.

## Orden de trabajo

El alcance del MVP sigue siendo el de la sección 18 de la definición. Este es el orden para construirlo.

**Núcleo**
1. Consulta pública de eventos.
2. Búsqueda, ubicación y filtros.
3. Ficha de evento.
4. Carga, edición y publicación manual de eventos recopilados.
5. Autenticación y cuentas para quienes administran o publican.
6. Espacios organizadores.
7. Publicación y gestión de eventos por organizadores.

**Después del núcleo**
8. Inscripciones y control de cupos.
9. Administración editorial avanzada.
10. Reclamos de eventos recopilados.
11. Historial visible y notificaciones.

La procedencia y la trazabilidad se registran desde el núcleo, aunque su interfaz llegue después.

## Contradicciones por resolver

1. **Estado `suspended`.** Las decisiones recientes incluyen eventos suspendidos. La definición tiene solo `draft`, `published`, `cancelled` y `completed`.
2. **Aprobación editorial.** La regla de promociones la menciona, pero la definición no contempla revisión previa de los eventos de organizadores ni un estado que la represente.

## Decisiones pendientes que condicionan el modelo de datos

- **Cupo por fecha.** Un evento puede tener varias fechas. Falta definir si el cupo, la inscripción y la cancelación son por fecha.
- **Proceso que finaliza eventos.** Falta el proceso programado que pasa los eventos a `completed` después de su última fecha. Hasta entonces, la web los saca de la cartelera según la fecha.

## Otras decisiones pendientes

- Qué se muestra al entrar al link de un evento cancelado o suspendido. Por ahora la base no los muestra y la ficha da "No encontramos esta página". Los finalizados conservan su ficha, con un aviso.
- Qué se considera gratuito: a la gorra, consumición mínima, bono contribución.
- Qué cambia en la ficha pública cuando un evento es reclamado.
- Los puntos de la sección 21 de la definición.
