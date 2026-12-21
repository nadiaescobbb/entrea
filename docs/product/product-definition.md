# Entrea â€” DefiniciÃ³n del producto y del proyecto

**Estado:** En definiciÃ³n y desarrollo inicial
**Tipo de proyecto:** AplicaciÃ³n web full-stack
**VersiÃ³n del documento:** 1.0
**Nombre del repositorio:** `entrea`

---

## 1. Â¿QuÃ© es Entrea?

Entrea es una plataforma web para descubrir, publicar y gestionar eventos gratuitos.

Conecta a personas interesadas en participar en actividades con organizadores independientes que necesitan una herramienta para publicar sus eventos, administrar sus inscripciones y gestionar a sus participantes.

La plataforma funciona como un marketplace de eventos: permite explorar propuestas pÃºblicas, consultar informaciÃ³n y realizar inscripciones desde una cuenta de usuario.

Entrea no es una plataforma de venta de entradas ni un sistema de pagos. En su primera versiÃ³n, todos los eventos son gratuitos.

## 2. Â¿QuÃ© problema busca resolver?

La organizaciÃ³n de eventos suele involucrar tareas que se gestionan de manera dispersa:

- PublicaciÃ³n y difusiÃ³n de eventos.
- AdministraciÃ³n de cupos.
- Registro de participantes.
- Consulta de inscripciones.
- ComunicaciÃ³n de cambios o cancelaciones.
- ConservaciÃ³n del historial de eventos y participantes.

Esto puede generar trabajo administrativo innecesario, informaciÃ³n desorganizada y dificultades para controlar la disponibilidad de lugares.

Entrea busca centralizar estas operaciones en una Ãºnica plataforma.

### Problema desde la perspectiva del participante

Encontrar eventos de interÃ©s, conocer sus condiciones y poder inscribirse de manera sencilla.

### Problema desde la perspectiva del organizador

Publicar eventos, controlar su capacidad, administrar inscripciones y mantener un registro organizado de sus actividades.

## 3. Objetivo del producto

Construir una plataforma funcional que permita gestionar el ciclo de vida de un evento gratuito, desde su publicaciÃ³n hasta su finalizaciÃ³n, incluyendo la administraciÃ³n de inscripciones y participantes.

El producto debe priorizar:

- Facilidad de uso.
- Reglas de negocio consistentes.
- Integridad de los datos.
- ProtecciÃ³n de la informaciÃ³n personal.
- Seguridad en las operaciones.
- Transparencia en los estados de eventos e inscripciones.
- ConservaciÃ³n del historial.

## 4. Objetivo personal y profesional del proyecto

Entrea tambiÃ©n es un proyecto de portfolio tÃ©cnico.

Su propÃ³sito es demostrar capacidad para analizar, diseÃ±ar, construir y mantener una aplicaciÃ³n full-stack con reglas de negocio reales.

No se trata de desarrollar solamente una interfaz visual o un CRUD bÃ¡sico.

El proyecto debe permitir demostrar conocimientos y criterios en:

- JavaScript y TypeScript.
- React y arquitectura de componentes.
- Desarrollo frontend y experiencia de usuario.
- Modelado relacional con PostgreSQL.
- AutenticaciÃ³n y autorizaciÃ³n.
- Seguridad mediante Row Level Security (RLS).
- DiseÃ±o de APIs y operaciones transaccionales.
- Manejo de concurrencia.
- ValidaciÃ³n de datos.
- Testing unitario, de integraciÃ³n y end-to-end.
- Arquitectura y organizaciÃ³n de cÃ³digo.
- Control de versiones y despliegue.

**Objetivo profesional:** construir una pieza de portfolio que permita evaluar capacidades reales de desarrollo frontend y full-stack, con decisiones tÃ©cnicas justificadas y evidencia verificable de funcionamiento.

## 5. Usuarios y roles

### Participante

Es una persona que utiliza la plataforma para descubrir eventos e inscribirse.

Puede:

- Explorar eventos pÃºblicos sin iniciar sesiÃ³n.
- Consultar detalles de eventos.
- Crear una cuenta.
- Inscribirse en eventos disponibles.
- Consultar sus inscripciones.
- Cancelar sus propias inscripciones.
- Volver a inscribirse si cumple las condiciones vigentes.

### Organizador

Es un usuario autenticado que crea y administra uno o varios perfiles de organizador.

Cada perfil tiene un Ãºnico propietario: el usuario que lo creÃ³.

Puede:

- Crear perfiles de organizador.
- Editar sus perfiles.
- Desactivar y reactivar sus perfiles.
- Crear eventos.
- Administrar sus propios eventos.
- Consultar los participantes de sus eventos.
- Editar eventos publicados respetando las reglas de protecciÃ³n de inscripciones.

Un mismo usuario puede participar en eventos y organizar otros simultÃ¡neamente.

En el MVP no existen colaboradores ni transferencia de propiedad.

### Administrador de Entrea

Es un rol interno con permisos globales de administraciÃ³n y moderaciÃ³n.

Sus permisos son independientes de los de un organizador.

El usuario no puede asignarse este rol desde el registro pÃºblico.

## 6. Modelo de organizadores

Cualquier usuario con cuenta verificada puede crear perfiles de organizador.

No se requiere aprobaciÃ³n manual de Entrea para crear un perfil.

Cada perfil contiene:

- Nombre pÃºblico.
- DescripciÃ³n.
- Imagen.
- Propietario.
- Estado.

Estados:

- `active`
- `inactive`

El propietario es el Ãºnico usuario autorizado para gestionar su perfil y sus eventos.

### DesactivaciÃ³n

Al desactivar un perfil:

1. El perfil pasa a estado `inactive`.
2. Se bloquea la creaciÃ³n y publicaciÃ³n de nuevos eventos.
3. Los eventos futuros publicados se cancelan automÃ¡ticamente.
4. Las inscripciones activas de esos eventos se cancelan.
5. Se conserva el historial.
6. Los eventos finalizados mantienen su estado e historial.

La operaciÃ³n debe ejecutarse de forma transaccional en PostgreSQL.

Un perfil con eventos o inscripciones asociadas no puede eliminarse definitivamente.

Si nunca tuvo eventos ni inscripciones, puede eliminarse definitivamente.

### ReactivaciÃ³n

Un perfil puede reactivarse si vuelve a cumplir las condiciones de acceso vigentes.

La reactivaciÃ³n no restaura eventos ni inscripciones cancelados anteriormente.

El organizador deberÃ¡ crear y publicar nuevos eventos.

## 7. Modelo de eventos

Cada evento pertenece a un Ãºnico perfil de organizador.

Estados posibles:

- `draft`
- `published`
- `cancelled`
- `completed`

### Draft

Es un borrador privado.

- No aparece en el marketplace.
- No acepta inscripciones.
- Puede editarse libremente por su propietario.

### Published

Es un evento publicado y disponible para los participantes.

- Aparece en el marketplace.
- Puede consultarse pÃºblicamente.
- Acepta inscripciones si cumple las condiciones de disponibilidad.

### Cancelled

Es un evento cancelado.

- Deja de aceptar inscripciones.
- Sus inscripciones activas pasan a estado cancelado.
- Se conserva el historial.
- Los participantes afectados deben ser informados.

### Completed

Es un evento finalizado.

El evento pasa automÃ¡ticamente a `completed` cuando alcanza su fecha y hora de inicio.

La transiciÃ³n se ejecuta mediante un proceso programado en backend, nunca dependiendo de que alguien visite la pÃ¡gina.

- Deja de aceptar inscripciones.
- Conserva sus inscripciones confirmadas.
- Permanece en el historial pÃºblico del organizador.
- Deja de aparecer entre los prÃ³ximos eventos.
- No puede reactivarse.

## 8. EdiciÃ³n de eventos publicados

Los organizadores pueden editar eventos publicados sin comprometer las inscripciones existentes.

Reglas:

- Los cambios de fecha y hora estÃ¡n permitidos.
- Los cambios de ubicaciÃ³n y modalidad estÃ¡n permitidos.
- Los cambios relevantes deben registrarse en un historial.
- Los participantes afectados deben ser notificados.
- La descripciÃ³n, imagen, categorÃ­a, informaciÃ³n complementaria y contacto pueden editarse.
- No se puede cambiar el perfil organizador propietario.

### Capacidad

La capacidad pertenece a cada evento.

- Puede aumentarse libremente.
- Solo puede reducirse si la nueva capacidad sigue siendo igual o superior a las inscripciones confirmadas.
- Nunca se cancelan inscripciones automÃ¡ticamente por reducir la capacidad.
- No existe un lÃ­mite global artificial de eventos publicados ni de participantes.

Los eventos completos rechazan nuevas inscripciones.

## 9. Modelo de inscripciones

Las inscripciones requieren autenticaciÃ³n.

Reglas:

1. Un usuario puede tener como mÃ¡ximo una inscripciÃ³n activa por evento.
2. La inscripciÃ³n se confirma automÃ¡ticamente si existe disponibilidad.
3. Si no hay cupos, se rechaza la inscripciÃ³n.
4. No existe lista de espera en el MVP.
5. El usuario puede cancelar su propia inscripciÃ³n.
6. La cancelaciÃ³n libera el cupo.
7. Una inscripciÃ³n cancelada conserva su historial.
8. El usuario puede volver a inscribirse si el evento sigue vigente y tiene disponibilidad.
9. Un usuario no puede cancelar la inscripciÃ³n de otra persona.
10. No se puede inscribir a un evento en borrador, cancelado o finalizado.

La disponibilidad se determina a partir de las inscripciones activas.

### Concurrencia

La inscripciÃ³n debe implementarse como una operaciÃ³n atÃ³mica en PostgreSQL.

No se debe depender de una consulta previa desde el frontend para determinar si hay cupos.

La soluciÃ³n debe evitar que dos solicitudes simultÃ¡neas ocupen el mismo Ãºltimo lugar.

## 10. Marketplace pÃºblico

El marketplace permite explorar eventos sin autenticaciÃ³n.

Incluye:

- CatÃ¡logo de eventos.
- Detalle pÃºblico de cada evento.
- Perfiles pÃºblicos de organizadores activos.
- Eventos publicados de cada organizador.
- Acceso al proceso de inscripciÃ³n.

Solo se muestran eventos publicados y vigentes.

La autenticaciÃ³n se solicita al momento de inscribirse.

### Filtros previstos

- CategorÃ­a.
- UbicaciÃ³n.
- Fecha.
- Modalidad.

Los criterios especÃ­ficos de cada filtro se definirÃ¡n durante la implementaciÃ³n.

## 11. Seguridad y privacidad

La seguridad es un requisito estructural, no una mejora posterior.

Principios:

- La identidad del usuario se obtiene desde `auth.uid()`.
- Los permisos se validan en backend y base de datos.
- Row Level Security debe estar habilitado en las tablas correspondientes.
- Los usuarios no pueden asignarse roles administrativos.
- Los organizadores solo gestionan sus propios perfiles y eventos.
- Los participantes solo gestionan sus propias inscripciones.
- La informaciÃ³n personal de los participantes no debe exponerse pÃºblicamente.
- Las operaciones crÃ­ticas deben proteger la integridad de los datos.
- Las relaciones histÃ³ricas no deben eliminarse mediante cascadas destructivas.
- Las funciones privilegiadas deben implementar controles explÃ­citos de seguridad.

Las protecciones del frontend nunca reemplazan las polÃ­ticas de autorizaciÃ³n de la base de datos.

## 12. Notificaciones

Las notificaciones por correo electrÃ³nico estÃ¡n previstas para una iteraciÃ³n posterior.

Casos contemplados:

- CancelaciÃ³n de eventos.
- Cambios relevantes en eventos publicados.
- Cambios que afecten a participantes inscriptos.

Aunque el envÃ­o de emails no forme parte de la primera implementaciÃ³n, las reglas de negocio deben contemplar estas notificaciones desde el diseÃ±o.

## 13. Alcance del MVP

### Incluido

- Registro y autenticaciÃ³n.
- GestiÃ³n de usuarios.
- Roles y permisos.
- Perfiles de organizador.
- GestiÃ³n de eventos.
- CatÃ¡logo pÃºblico.
- Detalle de eventos.
- Inscripciones.
- Cancelaciones.
- Control de cupos.
- Historial de eventos e inscripciones.
- AdministraciÃ³n global.
- Seguridad con RLS.
- ValidaciÃ³n de datos.
- Testing.
- Despliegue.

### Fuera del MVP

- Venta de entradas.
- Pagos.
- Eventos pagos.
- Lista de espera.
- Colaboradores en perfiles de organizador.
- Transferencia de propiedad.
- Notificaciones por correo electrÃ³nico.
- Funcionalidades de monetizaciÃ³n.
- LÃ­mites globales artificiales de eventos o participantes.

Estas exclusiones no impiden que la arquitectura permita incorporar nuevas funcionalidades posteriormente.

## 14. Stack tecnolÃ³gico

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
- ValidaciÃ³n de datos con Zod.

### Infraestructura

- Git y GitHub.
- Vercel para despliegue frontend.
- Supabase para backend y base de datos.

Las versiones definitivas de las dependencias se registran en `package-lock.json`.

## 15. Criterios de arquitectura

La aplicaciÃ³n se organizarÃ¡ por funcionalidades y responsabilidades.

La estructura contempla:

- `app/`: configuraciÃ³n global, providers, layouts y router.
- `components/`: componentes compartidos y elementos de interfaz.
- `features/`: funcionalidades organizadas por dominio.
- `services/`: integraciÃ³n con servicios externos.
- `hooks/`: hooks reutilizables.
- `lib/`: utilidades y configuraciÃ³n compartida.
- `types/`: tipos compartidos.
- `styles/`: estilos globales y tokens.
- `tests/`: pruebas automatizadas.
- `supabase/`: migraciones y funciones de backend.
- `docs/`: documentaciÃ³n funcional, tÃ©cnica y de seguridad.

Cada funcionalidad debe mantener responsabilidades claras y evitar dependencias innecesarias entre dominios.

## 16. Principios de desarrollo

1. Las reglas de negocio deben estar definidas antes de implementarse.
2. La base de datos debe proteger la integridad de la informaciÃ³n.
3. La autorizaciÃ³n debe validarse en el servidor y en la base de datos.
4. Los componentes de interfaz no deben concentrar lÃ³gica de negocio.
5. Las operaciones crÃ­ticas deben ser seguras ante concurrencia.
6. El historial debe conservarse cuando existan relaciones relevantes.
7. Las validaciones deben existir tanto en frontend como en backend.
8. Las decisiones arquitectÃ³nicas deben tener una justificaciÃ³n.
9. Los cambios deben ser verificables mediante pruebas.
10. No introducir complejidad sin una necesidad concreta.

## 17. Criterios de finalizaciÃ³n del proyecto

Entrea debe poder demostrar, mediante una aplicaciÃ³n desplegada y pruebas verificables, que:

- Una persona puede descubrir eventos sin registrarse.
- Un usuario puede crear una cuenta e inscribirse.
- Un organizador puede administrar varios perfiles propios.
- Un organizador puede gestionar sus eventos.
- El sistema controla correctamente los cupos.
- Las inscripciones no se duplican ni generan sobreventa.
- Las cancelaciones conservan el historial.
- Los cambios de eventos protegen a los participantes.
- Los permisos impiden accesos no autorizados.
- La desactivaciÃ³n de organizadores mantiene la integridad de los datos.
- Los procesos automÃ¡ticos actualizan los estados correspondientes.
- La aplicaciÃ³n puede probarse y desplegarse de forma reproducible.

## 18. Decisiones todavÃ­a pendientes

Estas cuestiones deben definirse antes de implementar las funcionalidades correspondientes:

- QuÃ© datos personales puede consultar un organizador de sus participantes.
- QuÃ© informaciÃ³n del participante serÃ¡ visible pÃºblicamente, si corresponde.
- CatÃ¡logo definitivo de categorÃ­as.
- Modalidades de eventos.
- Modelo de ubicaciones y direcciones.
- Zona horaria y tratamiento de fechas.
- Acciones especÃ­ficas de moderaciÃ³n administrativa.
- PolÃ­tica de suspensiÃ³n de usuarios.
- Criterios de validaciÃ³n de cuentas.
- Reglas de paginaciÃ³n, bÃºsqueda y ordenamiento.
- Estrategia concreta de notificaciones.
- PolÃ­tica de retenciÃ³n y auditorÃ­a de cambios.

No se deben asumir decisiones sobre estos puntos sin definir sus implicancias.

---

## 19. VisiÃ³n del proyecto

Entrea debe ser una aplicaciÃ³n coherente de punta a punta.

El objetivo no es acumular tecnologÃ­as, pantallas o funcionalidades, sino construir un sistema donde la experiencia de usuario, las reglas de negocio, la arquitectura y la seguridad funcionen como partes de un mismo producto.

El Ã©xito del proyecto se mide por su funcionamiento real, la calidad de sus decisiones tÃ©cnicas y la capacidad de demostrar cÃ³mo fue construido.
