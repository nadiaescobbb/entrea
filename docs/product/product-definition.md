# Entrea — Definición del producto y del proyecto

**Estado:** Definición funcional consolidada y desarrollo inicial  
**Tipo de proyecto:** Aplicación web full-stack  
**Versión del documento:** 1.1  
**Nombre del repositorio:** `entrea`

---

## 1. ¿Qué es Entrea?

Entrea es una plataforma web para descubrir, publicar y gestionar eventos gratuitos.

Reúne actividades organizadas por personas, colectivos, comunidades e instituciones, y permite que cualquier persona encuentre propuestas de su interés y consulte cómo participar.

La cartelera combina dos tipos de publicaciones:

- Eventos publicados directamente por sus organizadores mediante un espacio organizador de Entrea.
- Eventos incorporados por el equipo de Entrea a partir de agendas culturales, redes sociales, sitios institucionales y otras fuentes públicas.

De esta manera, la cartelera no depende exclusivamente de que los organizadores tengan una cuenta en la plataforma.

Entrea permite explorar actividades, consultar información, gestionar publicaciones e inscripciones y mantener un registro organizado de los eventos.

En el MVP, todos los eventos deben ser gratuitos. Entrea no es una plataforma de venta de entradas ni gestiona pagos.

## 2. ¿Qué problema busca resolver?

La información sobre actividades y eventos suele encontrarse dispersa entre redes sociales, agendas culturales, sitios institucionales y publicaciones de distintos organizadores.

Esto dificulta encontrar propuestas, conocer sus condiciones y saber cómo participar.

Por otro lado, quienes organizan actividades suelen gestionar publicaciones, cupos e inscripciones mediante herramientas separadas.

Entrea busca resolver ambos problemas desde un mismo lugar.

### Desde la perspectiva del participante

- Encontrar actividades sin tener que consultar múltiples fuentes.
- Conocer cuándo y dónde se realizan.
- Identificar quién las organiza.
- Entender cómo participar.
- Inscribirse cuando sea necesario.
- Consultar sus actividades e inscripciones desde una cuenta.

### Desde la perspectiva del organizador

- Tener un espacio público propio.
- Publicar y mantener sus eventos.
- Administrar inscripciones y participantes.
- Controlar la capacidad de sus actividades.
- Conservar el historial de sus eventos.

### Desde la perspectiva de Entrea

- Reunir información de eventos que se publican fuera de la plataforma.
- Mantener una cartelera actualizada.
- Atribuir correctamente la información a sus fuentes.
- Verificar solicitudes de organizadores que quieran administrar eventos recopilados.
- Moderar publicaciones y proteger la integridad del catálogo.

## 3. Objetivo del producto

Construir una plataforma que permita descubrir actividades gratuitas y gestionar su publicación y participación, independientemente de dónde se haya originado la información del evento.

El producto debe priorizar:

- Facilidad de uso.
- Información clara y confiable.
- Reglas de negocio consistentes.
- Integridad de los datos.
- Protección de la información personal.
- Seguridad en las operaciones.
- Transparencia en los estados de eventos e inscripciones.
- Conservación del historial.
- Trazabilidad de las publicaciones y sus fuentes.

## 4. Objetivo personal y profesional del proyecto

Entrea también es un proyecto de portfolio técnico.

Su propósito es demostrar capacidad para analizar, diseñar, construir y mantener una aplicación full-stack con reglas de negocio reales.

No se trata de desarrollar solamente una interfaz visual o un CRUD básico.

El proyecto debe permitir demostrar conocimientos y criterios en:

- JavaScript y TypeScript.
- React y arquitectura de componentes.
- Desarrollo frontend y experiencia de usuario.
- Modelado relacional con PostgreSQL.
- Autenticación y autorización.
- Seguridad mediante Row Level Security (RLS).
- Diseño de APIs y operaciones transaccionales.
- Manejo de concurrencia.
- Validación de datos.
- Testing unitario, de integración y end-to-end.
- Arquitectura y organización de código.
- Control de versiones y despliegue.

**Objetivo profesional:** construir una pieza de portfolio que permita evaluar capacidades reales de desarrollo frontend y full-stack, con decisiones técnicas justificadas y evidencia verificable de funcionamiento.

## 5. Usuarios y responsabilidades

Entrea contempla cuatro espacios de uso: participantes, organizadores, equipo operativo y administración.

### Participante

Es una persona que utiliza la plataforma para descubrir actividades y participar en eventos.

Puede:

- Explorar la cartelera pública sin iniciar sesión.
- Buscar y filtrar eventos.
- Consultar detalles de eventos.
- Conocer a sus organizadores.
- Visitar los perfiles públicos de los organizadores.
- Crear una cuenta.
- Inscribirse en eventos cuya inscripción se gestione en Entrea.
- Consultar sus inscripciones.
- Cancelar sus propias inscripciones.
- Consultar su historial de actividades.

Una persona puede participar en eventos y organizar otros simultáneamente.

### Organizador

Es una persona autenticada que administra uno o varios espacios organizadores.

Puede:

- Crear espacios organizadores.
- Editar sus espacios.
- Desactivar y reactivar sus espacios.
- Crear y gestionar eventos.
- Consultar las inscripciones de sus eventos.
- Consultar los datos necesarios de sus participantes.
- Editar eventos publicados respetando las reglas de protección de inscripciones.

En el MVP, cada espacio tiene un único propietario.

No existen colaboradores ni transferencia de propiedad.

### Equipo de Entrea

Es el equipo responsable de mantener la cartelera y gestionar los eventos incorporados desde fuentes externas.

Puede:

- Buscar e incorporar eventos.
- Registrar sus fuentes originales.
- Publicar eventos en la cartelera.
- Actualizar información.
- Revisar vigencia y posibles duplicados.
- Gestionar solicitudes de administración de eventos recopilados.
- Realizar tareas editoriales y operativas.

Sus permisos no deben confundirse con los de los organizadores.

### Administrador de Entrea

Es un rol interno con permisos globales de administración y moderación.

Puede:

- Gestionar usuarios y espacios organizadores.
- Moderar eventos.
- Resolver solicitudes de administración.
- Suspender cuentas o espacios cuando corresponda.
- Revisar acciones administrativas.
- Intervenir ante problemas de seguridad o incumplimientos.

El usuario no puede asignarse este rol desde el registro público.

La separación exacta entre permisos editoriales y administrativos deberá definirse en el modelo de autorización.

## 6. Cuentas y espacios organizadores

La cuenta representa a una persona. El espacio organizador representa públicamente a quien organiza actividades.

No son la misma entidad.

Un espacio puede representar:

- Una persona que organiza individualmente.
- Un grupo informal.
- Un colectivo o comunidad.
- Una asociación.
- Una institución.
- Una empresa u organización.

Una misma cuenta puede administrar varios espacios organizadores independientes.

Cada espacio contiene:

- Nombre público.
- Descripción.
- Imagen.
- Información pública de contacto.
- Propietario.
- Estado.

Cualquier usuario con cuenta verificada puede crear espacios organizadores. No se requiere aprobación manual de Entrea para su creación.

### Estados

- `active`
- `inactive`

### Permisos

En el MVP, únicamente el propietario puede:

- Editar el espacio.
- Crear y gestionar sus eventos.
- Consultar las inscripciones de sus eventos.

La arquitectura deberá permitir incorporar membresías y diferentes permisos en futuras versiones sin tener que reemplazar el concepto de espacio organizador.

### Desactivación

Al desactivar un espacio:

1. Pasa a estado `inactive`.
2. Se bloquea la creación y publicación de nuevos eventos.
3. Los eventos futuros publicados vinculados a ese espacio se cancelan automáticamente.
4. Las inscripciones activas de esos eventos se cancelan.
5. Se conserva todo el historial.
6. Los eventos finalizados mantienen su estado e historial.

La operación debe ejecutarse de forma transaccional en PostgreSQL.

Un espacio con eventos o inscripciones asociadas no puede eliminarse definitivamente.

Si nunca tuvo eventos ni inscripciones asociadas, puede eliminarse definitivamente.

### Reactivación

Un espacio puede reactivarse si vuelve a cumplir las condiciones de acceso vigentes.

La reactivación no restaura eventos ni inscripciones cancelados anteriormente.

El organizador deberá crear y publicar nuevos eventos.

## 7. Modelo de eventos y origen de las publicaciones

La cartelera de Entrea reúne eventos que pueden tener distintos orígenes.

Es importante distinguir tres conceptos:

**Organizador real:** persona, grupo o institución responsable de realizar la actividad.

**Publicador en Entrea:** usuario o equipo que incorpora y publica la información en la plataforma.

**Responsable de gestión:** persona o espacio que tiene autorización para editar y administrar el evento dentro de Entrea.

Estos conceptos pueden coincidir, pero no necesariamente lo hacen.

### Eventos publicados por organizadores

Son creados desde un espacio organizador.

- Tienen un espacio organizador vinculado.
- Son gestionados por su propietario.
- Aparecen en la cartelera pública.
- Se muestran en el perfil del espacio correspondiente.

### Eventos recopilados por Entrea

Son incorporados manualmente por el equipo a partir de fuentes externas.

- No requieren que el organizador real tenga una cuenta.
- Pueden existir sin un espacio organizador registrado.
- Deben identificar al organizador real cuando se conozca.
- Deben registrar la fuente original de la información.
- Deben incluir un enlace a la publicación o fuente cuando exista.
- Pueden aparecer en la misma cartelera que los eventos publicados por organizadores.
- Son gestionados por el equipo de Entrea mientras no exista una vinculación aprobada.

La publicación de un evento no significa que su organizador real sea usuario de Entrea ni que haya autorizado a la plataforma a gestionar sus inscripciones.

### Estados de los eventos

- `draft`
- `published`
- `cancelled`
- `completed`

#### Draft

Es un borrador privado.

- No aparece en la cartelera.
- No acepta inscripciones.
- Puede editarse por quien tenga permisos de gestión.

#### Published

Es un evento publicado y disponible para los participantes.

- Aparece en la cartelera.
- Puede consultarse públicamente.
- Permite participar según su modalidad de inscripción.

#### Cancelled

Es un evento cancelado.

- Deja de aceptar inscripciones.
- Sus inscripciones activas gestionadas por Entrea pasan a estado cancelado.
- Se conserva el historial.
- Los participantes afectados deben ser informados.

#### Completed

El evento pasa automáticamente a `completed` cuando termina su última fecha.

La transición debe ejecutarse mediante un proceso programado en backend, nunca dependiendo de que alguien visite la página.

- Deja de aceptar inscripciones.
- Conserva sus inscripciones confirmadas.
- Permanece en el historial público del organizador cuando corresponde.
- Deja de aparecer entre los próximos eventos.
- No puede reactivarse.

Los eventos recopilados también deben poder pasar a finalizados sin depender de que exista un perfil organizador vinculado.

### Fechas

Un evento puede ser de un solo día, durar varios días corridos o tener varias fechas sueltas. En todos los casos es un único evento.

### Entrada sin confirmar

Un evento solo puede publicarse cuando se confirmó que es gratuito. Mientras tanto queda en `draft`.

## 8. Modalidades de participación e inscripción

Cada evento debe indicar claramente cómo puede participar una persona.

Entrea contempla tres modalidades.

### Inscripción gestionada por Entrea

La persona se inscribe desde la plataforma.

- Requiere una cuenta autenticada.
- Entrea controla la capacidad.
- Entrea registra las inscripciones.
- La persona puede consultar y cancelar su inscripción.
- El organizador autorizado puede consultar los participantes cuando corresponda.

### Inscripción externa

La persona debe inscribirse mediante un canal externo.

Puede ser:

- Un formulario.
- Un sitio web.
- WhatsApp.
- Otro canal indicado por el organizador.

Entrea presenta la información y dirige a la persona al canal correspondiente.

No requiere una cuenta de Entrea.

La plataforma no registra ni administra esa inscripción, salvo que en el futuro se defina una integración específica.

El botón debe comunicar claramente que la inscripción ocurre fuera de Entrea.

### Sin inscripción

La persona consulta la información del evento y asiste directamente.

No necesita crear una cuenta ni realizar una acción adicional dentro de Entrea.

### Información de participación

La ficha pública debe explicar:

- Si se necesita inscripción.
- Dónde se realiza.
- Si la inscripción ocurre dentro o fuera de Entrea.
- Si hay cupos cuando esa información está disponible.
- Qué condiciones debe conocer el participante.

La modalidad de inscripción y el origen de la publicación son conceptos independientes. Un evento recopilado puede tener inscripción externa, no requerir inscripción o utilizar la inscripción gestionada por Entrea.

## 9. Edición de eventos publicados

Los organizadores pueden editar eventos publicados sin comprometer las inscripciones existentes.

El equipo de Entrea también puede actualizar eventos recopilados mientras tenga permisos de gestión.

Reglas:

- Los cambios de fecha y hora están permitidos.
- Los cambios de ubicación y modalidad están permitidos.
- Los cambios relevantes deben registrarse en un historial.
- Los participantes afectados por cambios relevantes deben ser notificados.
- La descripción, imagen, categoría, información complementaria y contacto pueden editarse.
- No se puede cambiar arbitrariamente el espacio organizador propietario de un evento.
- Los cambios no deben cancelar ni modificar automáticamente inscripciones existentes, salvo las reglas explícitas de cancelación del evento.

### Capacidad

La capacidad corresponde a cada evento.

Para eventos con inscripción gestionada por Entrea:

- Puede aumentarse libremente.
- Solo puede reducirse si la nueva capacidad sigue siendo igual o superior a las inscripciones confirmadas.
- Nunca se cancelan inscripciones automáticamente por reducir la capacidad.
- No existe un límite global artificial de eventos publicados ni de participantes.
- Los eventos completos rechazan nuevas inscripciones.

Para eventos con inscripción externa o sin inscripción, Entrea no administra las reservas ni puede garantizar la disponibilidad real de lugares. La información de capacidad que se muestre deberá estar claramente identificada como información publicada por el organizador.

## 10. Inscripciones

Las inscripciones administradas por Entrea requieren autenticación.

Reglas:

1. Un usuario puede tener como máximo una inscripción activa por evento.
2. La inscripción se confirma automáticamente si existe disponibilidad.
3. Si no hay cupos, se rechaza la inscripción.
4. No existe lista de espera en el MVP.
5. El usuario puede cancelar su propia inscripción.
6. La cancelación libera el cupo.
7. Una inscripción cancelada conserva su historial.
8. El usuario puede volver a inscribirse si el evento sigue vigente y tiene disponibilidad.
9. Un usuario no puede cancelar la inscripción de otra persona.
10. No se puede inscribir a un evento en borrador, cancelado o finalizado.

La disponibilidad se determina a partir de las inscripciones activas.

### Concurrencia

La inscripción debe implementarse como una operación atómica en PostgreSQL.

No se debe depender de una consulta previa desde el frontend para determinar si hay cupos.

La solución debe evitar que dos solicitudes simultáneas ocupen el mismo último lugar.

### Confirmación

Cuando la inscripción se realiza correctamente, el participante debe recibir un correo de confirmación con:

- Nombre del evento.
- Fecha y horario.
- Ubicación o modalidad.
- Nombre del organizador.
- Estado de la inscripción.
- Enlace para consultar el evento.

El participante también puede consultar sus inscripciones desde su cuenta.

### Cancelación

Cuando cancela una inscripción:

- Se registra la cancelación.
- Se libera el cupo.
- Se conserva el historial.
- El participante recibe confirmación de la operación.

## 11. Marketplace y experiencia pública

La cartelera es el punto de entrada principal a Entrea.

Debe permitir descubrir actividades sin autenticación.

Incluye:

- Catálogo público de eventos.
- Detalle público de cada evento.
- Eventos publicados por organizadores.
- Eventos recopilados por Entrea.
- Perfiles públicos de organizadores activos.
- Acceso al proceso de participación o inscripción.

Solo deben aparecer eventos publicados y vigentes entre las próximas actividades.

Los eventos finalizados pueden conservarse en el historial público correspondiente.

### Filtros previstos

- Categoría.
- Ubicación.
- Fecha.
- Modalidad.

Los criterios específicos de cada filtro se definirán durante la implementación.

### Ficha de evento

La ficha debe permitir comprender rápidamente:

- Qué actividad se realiza.
- Quién la organiza.
- Cuándo y dónde.
- Si es gratuita.
- Cómo participar.
- Si requiere inscripción.
- Dónde se gestiona la inscripción.
- Cuándo se actualizó la información por última vez.

La fuente de los eventos recopilados se registra internamente y no se muestra al público.

La experiencia debe evitar que el usuario necesite registrarse solamente para consultar información pública.

## 12. Perfiles públicos de organizadores

Cada espacio organizador activo tiene una página pública.

Incluye:

- Nombre e imagen.
- Descripción.
- Información pública de contacto.
- Próximos eventos publicados.
- Historial de eventos finalizados.

Los eventos recopilados por Entrea no deben atribuirse automáticamente a un perfil organizador sin una vinculación válida.

Una vez aprobado un reclamo, el evento puede aparecer vinculado al espacio correspondiente.

## 13. Administración de eventos recopilados y solicitudes de gestión

Un evento recopilado por Entrea puede pasar a ser administrado por su organizador legítimo.

El objetivo es permitir que el organizador tome el control de su publicación sin crear otro evento ni perder su historial.

### Solicitud de administración

El recorrido es:

1. Entrea incorpora un evento desde una fuente externa.
2. El evento aparece en la cartelera bajo gestión del equipo de Entrea.
3. Una persona responsable crea una cuenta y un espacio organizador, si todavía no tiene uno.
4. Desde su cuenta solicita administrar el evento.
5. Indica su relación con la actividad y el organizador.
6. Presenta información que permita verificar su legitimidad.
7. El equipo de Entrea revisa la solicitud.
8. La solicitud se aprueba o rechaza manualmente.

Durante la revisión, el evento continúa publicado sin que la solicitud pendiente otorgue permisos de edición.

### Aprobación

Si la solicitud se aprueba:

- El evento queda vinculado al espacio organizador correspondiente.
- El organizador obtiene permisos de gestión sobre ese evento.
- Puede editar y administrar la publicación respetando las reglas generales.
- Se conserva la identidad del evento y su historial.
- Se registra la vinculación y quién la aprobó.

El reclamo no crea un evento nuevo ni elimina la trazabilidad de su origen.

### Rechazo

Si se rechaza:

- El evento permanece en la cartelera sin cambios.
- La persona solicitante no obtiene permisos de gestión.
- La decisión queda registrada.

Durante el MVP, todas las solicitudes requieren aprobación manual del equipo de Entrea.

Los permisos exactos sobre eventos con inscripciones preexistentes y la evidencia requerida para verificar la legitimidad deben especificarse antes de implementar este flujo.

## 14. Cuenta del participante y funcionalidades personales

Una persona autenticada puede acceder a su espacio personal.

Debe encontrar:

- Sus datos personales.
- Sus inscripciones próximas.
- Su historial de actividades.
- Acceso a la cartelera para seguir descubriendo eventos.

### Funciones posteriores al MVP

Se prevén dos funcionalidades complementarias:

**Favoritos:** permitir guardar eventos para consultarlos posteriormente.

**Seguir organizadores:** permitir seguir espacios organizadores y consultar sus novedades.

En una versión posterior, los usuarios podrán configurar si desean recibir novedades por correo, dentro de Entrea o por ambos medios.

Estas funciones no son necesarias para completar los recorridos centrales del MVP.

## 15. Paneles y administración interna

### Panel del organizador

Debe permitir:

- Consultar un resumen de su actividad.
- Cambiar entre los espacios que administra.
- Gestionar eventos.
- Crear y editar borradores.
- Publicar y cancelar eventos.
- Consultar inscripciones y participantes.
- Consultar el historial.
- Editar su perfil público.
- Configurar su espacio.

La información disponible debe depender de los permisos del usuario y del tipo de inscripción de cada evento.

### Panel del equipo de Entrea

Debe permitir:

- Incorporar eventos recopilados.
- Registrar fuentes.
- Editar publicaciones bajo gestión del equipo.
- Revisar vigencia.
- Detectar y resolver duplicados.
- Consultar solicitudes de administración.
- Aprobar o rechazar solicitudes.
- Consultar el historial de modificaciones.

### Panel de administración

Debe permitir:

- Gestionar usuarios.
- Gestionar espacios organizadores.
- Moderar eventos.
- Resolver solicitudes.
- Suspender cuentas o espacios.
- Consultar acciones administrativas.
- Intervenir ante problemas de seguridad.

La administración global y las tareas editoriales deben tener permisos diferenciados.

## 16. Notificaciones

Las notificaciones acompañan acontecimientos importantes del producto.

### Necesarias para el MVP

- Confirmación de inscripción gestionada por Entrea.
- Confirmación de cancelación de inscripción.
- Cancelación de eventos con participantes afectados.
- Cambios relevantes en eventos con participantes afectados.

Los mensajes deben incluir la información necesaria para entender qué ocurrió y acceder al evento correspondiente.

### Posteriores al MVP

- Notificaciones sobre nuevos eventos de organizadores seguidos.
- Preferencias personales de notificación.
- Centro de notificaciones con novedades y actividad.

Los eventos con inscripción externa no permiten notificar automáticamente a sus participantes, porque Entrea no administra sus registros.

## 17. Seguridad y privacidad

La seguridad es un requisito estructural, no una mejora posterior.

Principios:

- La identidad del usuario se obtiene desde `auth.uid()`.
- Los permisos se validan en backend y base de datos.
- Row Level Security debe estar habilitado en las tablas correspondientes.
- Los usuarios no pueden asignarse roles administrativos.
- Los organizadores solo gestionan sus propios espacios y eventos autorizados.
- Los participantes solo gestionan sus propias inscripciones.
- La información personal de los participantes no debe exponerse públicamente.
- El equipo de Entrea solo puede realizar las operaciones habilitadas para sus permisos.
- Las operaciones críticas deben proteger la integridad de los datos.
- Las relaciones históricas no deben eliminarse mediante cascadas destructivas.
- Las funciones privilegiadas deben implementar controles explícitos de seguridad.
- Las solicitudes de administración deben verificarse antes de otorgar permisos.
- La fuente de los eventos recopilados debe conservarse como información trazable.

Las protecciones del frontend nunca reemplazan las políticas de autorización de la base de datos.

## 18. Alcance del MVP y etapas posteriores

El MVP debe completar los recorridos centrales del producto sin incorporar complejidad que no sea necesaria para su funcionamiento.

### Incluido en el MVP

**Participantes**
- Explorar la cartelera sin registrarse.
- Consultar eventos y organizadores.
- Buscar y filtrar actividades.
- Registrarse e iniciar sesión.
- Inscribirse en eventos gestionados por Entrea.
- Acceder a inscripciones externas.
- Consultar eventos sin inscripción.
- Consultar sus inscripciones.
- Cancelar inscripciones.
- Recibir confirmaciones y notificaciones operativas necesarias.

**Organizadores**
- Crear varios espacios organizadores por cuenta.
- Administrar espacios propios.
- Editar perfiles públicos.
- Crear borradores.
- Publicar y editar eventos.
- Cancelar eventos.
- Administrar capacidad.
- Consultar inscripciones y participantes.
- Consultar historial.

**Equipo de Entrea**
- Incorporar eventos manualmente.
- Registrar fuentes originales.
- Publicar eventos recopilados.
- Actualizar información.
- Revisar solicitudes de administración.
- Aprobar y rechazar reclamos.
- Resolver duplicados manualmente.

**Administración**
- Gestionar usuarios y espacios.
- Moderar eventos.
- Resolver solicitudes.
- Suspender cuentas o espacios.
- Registrar acciones administrativas.

**Infraestructura y calidad**
- Autenticación y autorización.
- Seguridad con RLS.
- Validación de datos.
- Operaciones transaccionales.
- Control de concurrencia.
- Historial.
- Procesos automáticos.
- Testing.
- Despliegue.

### Posterior al MVP

- Favoritos.
- Seguimiento de organizadores.
- Notificaciones de novedades.
- Preferencias de notificación.
- Reportes de usuarios.
- Panel avanzado de auditoría.
- Estadísticas de actividad.
- Herramientas de análisis.

### Futuras versiones

- Colaboradores y permisos por equipo.
- Transferencia de propiedad.
- Automatización de recopilación de eventos.
- Integraciones con fuentes externas.
- Funcionalidades de monetización.
- Pagos y eventos pagos.
- Lista de espera.

Las exclusiones no impiden que la arquitectura permita incorporar nuevas funcionalidades posteriormente.

## 19. Stack tecnológico

### Frontend

- React 19.
- TypeScript 5.9 en modo estricto.
- Vite 7.
- React Router 7.
- Tailwind CSS 4.
- TanStack Query 5.
- Zod.

### Backend y datos

- Supabase.
- PostgreSQL.
- Supabase Auth.
- Row Level Security.
- Funciones y operaciones transaccionales en PostgreSQL.
- Supabase Edge Functions cuando corresponda.

### Calidad y testing

- Vitest.
- Playwright.
- TypeScript strict.
- Validación de datos con Zod.

### Infraestructura

- Git y GitHub.
- Vercel para despliegue frontend.
- Supabase para backend y base de datos.

Las versiones definitivas de las dependencias se registran en `package-lock.json`.

## 20. Criterios de arquitectura

La aplicación se organizará por funcionalidades y responsabilidades.

La estructura contempla:

- `app/`: configuración global, providers, layouts y router.
- `components/`: componentes compartidos y elementos de interfaz.
- `features/`: funcionalidades organizadas por dominio.
- `services/`: integración con servicios externos.
- `hooks/`: hooks reutilizables.
- `lib/`: utilidades y configuración compartida.
- `types/`: tipos compartidos.
- `styles/`: estilos globales y tokens.
- `tests/`: pruebas automatizadas.
- `supabase/`: migraciones y funciones de backend.
- `docs/`: documentación funcional, técnica y de seguridad.

Cada funcionalidad debe mantener responsabilidades claras y evitar dependencias innecesarias entre dominios.

El modelo de datos debe representar de forma diferenciada:

- La cuenta personal.
- Los espacios organizadores.
- Los eventos.
- El origen y la fuente de cada publicación.
- El organizador real de una actividad.
- Los permisos de gestión.
- Las solicitudes de administración.
- Las modalidades de inscripción.
- Las inscripciones y su historial.

No se debe forzar una relación entre evento y espacio organizador cuando el evento todavía no está vinculado a uno.

## 21. Decisiones todavía pendientes

Estas cuestiones requieren definición antes de implementar las funcionalidades correspondientes.

### Producto y experiencia

- Catálogo definitivo de categorías.
- Modalidades de eventos.
- Modelo de ubicaciones y direcciones.
- Criterios de búsqueda y ordenamiento.
- Reglas de paginación.
- Datos personales visibles para los organizadores.
- Datos que puede consultar un organizador de sus participantes.
- Información pública del organizador real en eventos recopilados.
- Información de capacidad para eventos con inscripción externa.
- Reglas para cambiar la modalidad de inscripción de un evento publicado.

### Eventos recopilados

- Datos mínimos obligatorios de una fuente.
- Frecuencia de revisión de vigencia.
- Tratamiento de eventos con información incompleta.
- Criterios para detectar duplicados.
- Evidencia aceptada para verificar a un organizador.
- Permisos exactos que se transfieren al aprobar un reclamo.
- Tratamiento de inscripciones preexistentes cuando se reclama un evento.
- Reglas de atribución y actualización de la fuente original.

### Seguridad y administración

- Separación exacta entre permisos editoriales y administrativos.
- Acciones específicas de moderación.
- Política de suspensión de usuarios y espacios.
- Criterios de validación de cuentas.
- Registro y retención de auditoría.
- Reglas de recuperación y revisión de solicitudes.

### Infraestructura y operaciones

- Zona horaria y tratamiento de fechas.
- Estrategia de notificaciones y reintentos de envío.
- Política de retención de datos.
- Procesos programados para finalizar eventos.
- Estrategia de monitoreo y manejo de errores.

No se deben asumir decisiones sobre estos puntos sin definir sus implicancias.

## 22. Criterios de finalización del MVP

Entrea debe poder demostrar, mediante una aplicación desplegada y pruebas verificables, que:

- Una persona puede descubrir eventos sin registrarse.
- La cartelera combina eventos de organizadores registrados y eventos recopilados por Entrea.
- Una persona puede consultar cómo participar en cada evento.
- Un usuario puede crear una cuenta e inscribirse cuando la inscripción se gestiona en Entrea.
- Un usuario puede consultar y cancelar sus inscripciones.
- Un organizador puede administrar varios espacios propios.
- Un organizador puede publicar y gestionar eventos.
- El equipo de Entrea puede incorporar eventos externos y registrar sus fuentes.
- Un evento recopilado puede vincularse a un organizador legítimo mediante aprobación manual.
- La vinculación no duplica el evento ni elimina su historial.
- El sistema controla correctamente los cupos.
- Las inscripciones no se duplican ni generan sobreventa.
- Las cancelaciones conservan el historial.
- Los cambios de eventos protegen a los participantes.
- Los permisos impiden accesos no autorizados.
- La desactivación de espacios organizadores mantiene la integridad de los datos.
- Los procesos automáticos actualizan los estados correspondientes.
- Las notificaciones operativas necesarias se envían correctamente.
- La aplicación puede probarse y desplegarse de forma reproducible.

## 23. Visión del proyecto

Entrea debe ser una plataforma donde las actividades gratuitas sean fáciles de encontrar, independientemente de dónde se hayan publicado originalmente.

Los organizadores deben poder contar con un espacio propio para presentar sus actividades y administrarlas, mientras que el equipo de Entrea mantiene una cartelera útil y actualizada.

El objetivo no es acumular tecnologías, pantallas o funcionalidades, sino construir un sistema donde la experiencia de usuario, las reglas de negocio, la arquitectura y la seguridad funcionen como partes de un mismo producto.

El éxito del proyecto se mide por su funcionamiento real, la calidad de sus decisiones técnicas y la capacidad de demostrar cómo fue construido.