# Entrea

Plataforma web argentina para descubrir actividades y eventos gratuitos. Explorar no requiere registrarse. El descubrimiento es el centro del producto; la gestión de publicaciones y las inscripciones lo complementan. No es una ticketera.

## Dónde está cada cosa

- `docs/product/product-definition.md`: definición funcional (v1.1). Leela antes de trabajar sobre reglas de negocio.
- `docs/product/cambios-y-pendientes.md`: decisiones posteriores, contradicciones y puntos sin definir. Consultalo junto con la definición.
- `docs/design/prototipo-home.html`: prototipo visual de la home.
- `docs/design/revision-prototipo.md`: qué está aprobado del diseño y qué hay que corregir.

Si dos documentos se contradicen, no elijas: preguntá.

## Forma de trabajo

- Trabajá por etapas. Antes de modificar archivos, presentá el plan y esperá aprobación.
- No cambies código que funciona sin explicar el motivo.
- Diferenciá lo comprobado de lo inferido. Un archivo en el repo no demuestra que algo esté aplicado en Supabase o desplegado.
- Si una decisión de producto está pendiente, explicá las opciones y qué condiciona. No la resuelvas por tu cuenta.
- Elegí la solución más simple que cumpla las reglas. No agregues dependencias ni abstracciones sin justificarlas.
- No leas `.env.local` ni muestres secretos.
- No ejecutes migraciones ni cambies servicios remotos sin autorización explícita.

## Reglas técnicas

- Los permisos se controlan en PostgreSQL con RLS, no solo en la interfaz.
- Los cupos se resuelven con operaciones atómicas en la base, nunca con una consulta previa desde el frontend.
- El historial de inscripciones y la procedencia de los eventos no se borran.
- Los datos cargados por usuarios nunca se insertan como HTML.
- El código se organiza por funcionalidades dentro de `src/features/`.

## Eventia

Eventia es un proyecto anterior y sirve solo como antecedente. No copies su código, su modelo ni sus migraciones de forma automática. Una solución suya puede evaluarse si resuelve una necesidad de Entrea, justificada por sus propiedades técnicas.

## Comandos

- `npm run dev`: servidor local
- `npm run build`: chequeo de tipos y build
- `npm run test:run`: tests unitarios
- `npm run test:e2e`: tests con Playwright

## Commits y textos

- Commits en español con prefijo Conventional Commits en inglés. Sin emojis ni verbos genéricos como "mejorar" u "optimizar" sin decir qué cambió.
- Textos de interfaz en español rioplatense, claros y concretos.
