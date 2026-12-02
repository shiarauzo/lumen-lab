# Heurísticas de Nielsen en Lumen Lab

Cómo se aplican las diez heurísticas de usabilidad en el sitio.

## 1. Visibilidad del estado del sistema

La navegación marca la página actual con `aria-current`. El interruptor de apariencia indica el modo en uso. En un artículo, Web o Páginas dice cómo se lee el texto, y Páginas muestra el folio (por ejemplo 2 / 6). Cada artículo muestra fecha y tiempo de lectura. Un error de página usa un código 404 visible; un fallo de renderizado dice que el error está del lado del sitio.

## 2. Correspondencia con el mundo real

El español es latinoamericano. Los nombres siguen una revista, no un producto de software: Artículos, Noticias, bajada, *Para seguir leyendo*. Las fechas se escriben en español (día, mes y año). El modo lectura se parece a papel.

## 3. Control y libertad del usuario

Hay un enlace para saltar al contenido, un menú que se cierra con Escape o con Cerrar, y tres modos para salir de cualquiera. En un artículo se vuelve de Páginas a Web. En lectura, A A A cambia el tamaño del cuerpo (el titular y el cromo se quedan). El 404 ofrece salidas nombradas, no un callejón.

## 4. Consistencia y estándares

La misma cabecera, el mismo pie y la misma escala tipográfica en todas las páginas. Los artículos y las noticias comparten layout. El acento de color se usa para el estado activo y los enlaces, no para decorar.

## 5. Prevención de errores

No hay acciones destructivas ni formularios que envíen datos. Los ejemplos de formato llevan la etiqueta Ejemplo. El primer artículo real aparece como Próximamente, no como pieza publicada.

## 6. Reconocimiento antes que recuerdo

Los modos se llaman Claro, Oscuro y Lectura; no son solo iconos. La navegación está a la vista. El 404 recuerda las secciones de la revista.

## 7. Flexibilidad y eficiencia

El sitio se genera estático. Hay RSS para quien ya sigue la revista. El modo de apariencia y la vista Web/Páginas se guardan en el navegador. Lectura esconde el cromo para quien quiere quedarse en el texto, y el tamaño del cuerpo es ajustable. En Páginas se avanza con botones, flechas o un gesto horizontal.

## 8. Diseño estético y minimalista

El cromo es mínimo: cabecera, un titular, el texto. El color vive en el panel de visualización, que es decorativo y va con `aria-hidden`. En modo lectura ese panel desaparece. Las secciones se separan con espacio, no con rayas.

## 9. Ayudar a reconocer, diagnosticar y recuperarse de errores

La página 404 dice qué pasó (la dirección no coincide) y qué hacer (inicio, artículos, noticias, acerca de). Si una página falla al renderizar, el mensaje lo dice en claro y hay un botón para reintentar.

## 10. Ayuda y documentación

[Acerca de](/acerca) explica qué es la revista, para quién, qué viene y cómo usar los tres modos. Ahí y en el pie hay un correo para sugerir temas y un enlace para apoyar la revista. Este archivo documenta las decisiones de usabilidad para quien mantiene el sitio.
