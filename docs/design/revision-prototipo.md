# Revisión del prototipo de la home

Archivo: `prototipo-home.html`, exportado de Stitch. Se probó en 375, 768 y 1440 px con imágenes de relleno, así que la fotografía no fue evaluada.

## Aprobado: no modificar sin consultar

- Paleta y tipografías (Montserrat, Inter, Space Mono).
- Tratamiento de estampilla y grilla irregular.
- Tono editorial. No convertirlo en una plantilla SaaS ni en un catálogo genérico de tarjetas.

## Orden acordado

Hero más bajo → búsqueda → próximas actividades → paneles editoriales → colecciones → newsletter.

Los paneles se conservan, pero acompañan a los eventos en vez de demorarlos. Se propone sacar el collage "Actividades gratuitas".

## Falta diseñar

- Ficha de evento.
- "Cómo funciona": hoy el enlace lleva al footer.
- Identificación de la procedencia en la tarjeta y la ficha.

## Problemas de recorrido

- El primer evento aparece unas cinco pantallas abajo en celular y más de tres en escritorio.
- Buscar filtra, pero no lleva a los resultados.
- Las tarjetas están pensadas para abrir el registro. Deben llevar a la ficha.
- En celular se cortan 9 de los 15 títulos; ciudad y fecha van en 9 px.

## Errores del código

El JavaScript es solo una referencia. No migrarlo.

- El script se corta porque busca `nav-location-btn`, que no existe. No responden las tarjetas, el acceso, el registro ni el newsletter.
- "cordoba" sin tilde no da resultados.
- "Próximos 7 días" excluye hoy, mañana y el fin de semana.
- La búsqueda y los títulos se insertan como HTML sin escapar.
- El modal no cierra con Escape ni recibe el foco.
- Las imágenes apuntan a direcciones de Stitch. Hay que reemplazarlas por archivos propios.

## Contenido

- Faltan tildes en "país" y "podés".
- Talleres cambia de color entre paneles.
- Se mencionan 24 provincias y hay nueve ciudades.
