---
title: "Cómo leer un paper sin morir en el intento"
dek: "Aplicado al trabajo que presentó el Transformer, el método de tres pasadas te ayuda a decidir qué leer a fondo y qué puedes dejar para después."
date: 2026-12-29
estado: publicado
---

## Introducción

En 2025, el Perú registró 12 198 publicaciones en Scopus, una base de datos de literatura científica. De ellas, 4583 se clasificaron en Ingeniería y Tecnología, equivalentes al 37,6 % del total; en 2020 habían sido 1743 de 6148 (Consejo Nacional de Ciencia, Tecnología e Innovación [CONCYTEC], s. f.-b). CONCYTEC advierte que un trabajo puede clasificarse en más de una área (CONCYTEC, s. f.-a).

No necesitas leer un paper, es decir, un artículo de investigación, de principio a fin. S. Keshav propone leerlo en hasta tres pasadas (Keshav, 2016).

## El ejemplo: el Transformer

Practiquemos con *Attention Is All You Need*, un trabajo de Ashish Vaswani y otros siete autores aparecido en 2017. Usaremos la versión 7 (2023), disponible gratis en arXiv, un repositorio de artículos científicos (arXiv, s. f.; Vaswani et al., 2017).

## Primera pasada: decide si sigues

En cinco a diez minutos, lee el título, el resumen y la introducción. Luego recorre los títulos de las secciones, las conclusiones y la bibliografía (Keshav, 2016).

El resumen describe una arquitectura basada únicamente en mecanismos de atención, sin recurrencia ni convoluciones. En 2017 predominaban los modelos recurrentes o convolucionales en tareas como la traducción. Los recurrentes procesan la secuencia paso a paso, lo que impide paralelizar el cálculo dentro de cada ejemplo de entrenamiento (Vaswani et al., 2017).

Al terminar, pregúntate qué aporta el paper y si sus supuestos parecen válidos. Detente si no te interesa o te falta base para entenderlo (Keshav, 2016).

## Segunda pasada: revisa ideas y evidencia

Lee con más cuidado, omitiendo detalles como las demostraciones. Anota las ideas principales y los términos que no entiendas, y presta especial atención a las figuras y las tablas (Keshav, 2016).

En la Figura 1, el codificador (izquierda) convierte la entrada en vectores, o listas de números. El decodificador (derecha) los usa para generar la salida, un elemento a la vez (Vaswani et al., 2017).

**Figura 1**

*Arquitectura del Transformer*

![Diagrama del Transformer con el codificador a la izquierda y el decodificador a la derecha](/figuras/transformer-arquitectura.png)

*Nota.* Tomado de *Attention Is All You Need* (versión 7, p. 3, figura 1), por A. Vaswani et al., 2017, arXiv (https://arxiv.org/abs/1706.03762v7). Imagen original: https://arxiv.org/html/1706.03762v7/Figures/ModalNet-21.png. Licencia: permiso específico de Google, impreso en la primera página del PDF, para reproducir sus tablas y figuras con atribución en obras periodísticas o académicas (Vaswani et al., 2017). A la copia local se le añadió un fondo blanco; el contenido no se modificó.

La ecuación 1 define la atención: una suma ponderada de vectores llamados valores, con pesos calculados a partir de consultas y claves (Vaswani et al., 2017).

La Tabla 1 muestra resultados de traducción medidos con la métrica BLEU (Vaswani et al., 2017).

**Tabla 1**

*Resultados seleccionados de traducción automática del Transformer*

| Modelo | BLEU inglés-alemán | BLEU inglés-francés |
| --- | ---: | ---: |
| ConvS2S (conjunto de modelos) | 26,36 | 41,29 |
| Transformer (base) | 27,3 | 38,1 |
| Transformer (grande) | 28,4 | 41,8 |

*Nota.* Adaptado de *Attention Is All You Need* (versión 7, p. 8, tabla 2), por A. Vaswani et al., 2017, arXiv (https://arxiv.org/abs/1706.03762v7). Se seleccionaron tres filas y se omitieron las columnas de costo de entrenamiento. Licencia: permiso específico de Google para reproducir las tablas y figuras con atribución en obras periodísticas o académicas (Vaswani et al., 2017).

Al terminar, intenta explicar a otra persona la idea central y su evidencia (Keshav, 2016).

## Tercera pasada: reconstruye y cuestiona

Si necesitas comprender todo el paper, reconstruye mentalmente el estudio con los mismos supuestos de los autores. Compara tu versión con el original para encontrar aportes y fallas (Keshav, 2016).

Por ejemplo, podrías programar solo la ecuación 1 para una frase corta. No necesitas repetir el entrenamiento completo: el modelo grande se entrenó durante 3,5 días en ocho GPU, o unidades de procesamiento gráfico (Vaswani et al., 2017).

## Busca límites e inconsistencias

La autoatención relaciona distintas posiciones de una misma secuencia. Los autores indican que es más rápida que una capa recurrente cuando la secuencia es más corta que la dimensión de la representación; para secuencias muy largas, plantean limitarla a las posiciones vecinas (Vaswani et al., 2017).

Anota las inconsistencias. En la versión 7, el resumen y la Tabla 2 dan un BLEU de 41,8 para inglés-francés, pero la sección 6.1 dice 41,0 (Vaswani et al., 2017). Si citas esa cifra, indica de dónde la tomaste.

## Si lees desde Latinoamérica

En una encuesta a 908 investigadores de ciencias ambientales, Amano et al. (2023) encontraron que quienes no tienen el inglés como lengua materna dedican más esfuerzo a leer y escribir artículos. El estudio no midió directamente lo que ocurre en computación.

Guarda cada término nuevo junto con la oración en que apareció.

Zotero, un gestor de referencias gratuito, permite subrayar PDF y tomar notas (Zotero, s. f.-a, s. f.-b). SciELO reúne colecciones de revistas de varios países, entre ellos Perú, Colombia y Chile (SciELO, s. f.).

## Conclusión

Con tu próximo paper, empieza por la primera pasada. ¿Necesitas conocer su idea, evaluar su evidencia o construir algo a partir de él?

## Referencias

Amano, T., Ramírez-Castañeda, V., Berdejo-Espinola, V., Borokini, I., Chowdhury, S., Golivets, M., González-Trujillo, J. D., Montaño-Centellas, F., Paudel, K., White, R. L., y Veríssimo, D. (2023). The manifold costs of being a non-native English speaker in science. *PLOS Biology, 21*(7), Artículo e3002184. https://doi.org/10.1371/journal.pbio.3002184

arXiv. (s. f.). *arXiv License Information*. Recuperado el 29 de diciembre de 2026, de https://info.arxiv.org/help/license/index.html

Consejo Nacional de Ciencia, Tecnología e Innovación. (s. f.-a). *Perú: Indicadores de publicaciones en SCOPUS*. Recuperado el 29 de diciembre de 2026, de https://portal.concytec.gob.pe/indicadores/peructi/pub_scopus.html

Consejo Nacional de Ciencia, Tecnología e Innovación. (s. f.-b). *Publicaciones por área temática*. Recuperado el 29 de diciembre de 2026, de https://portal.concytec.gob.pe/indicadores/peructi/pub_scopus_cat.html

Keshav, S. (2016, 17 de febrero). *How to read a paper* (versión del 17 de febrero de 2016). University of Waterloo. https://svr-sk818-web.cl.cam.ac.uk/keshav/papers/07/paper-reading.pdf

SciELO. (s. f.). *Scientific Electronic Library Online*. Recuperado el 29 de diciembre de 2026, de https://www.scielo.org/es/

Vaswani, A., Shazeer, N., Parmar, N., Uszkoreit, J., Jones, L., Gomez, A. N., Kaiser, Ł., y Polosukhin, I. (2017). *Attention is all you need* (Versión 7) [Preprint]. arXiv. https://arxiv.org/abs/1706.03762v7

Zotero. (s. f.-a). *About Zotero*. Recuperado el 29 de diciembre de 2026, de https://www.zotero.org/about/

Zotero. (s. f.-b). *Zotero PDF Reader and Note Editor*. Recuperado el 29 de diciembre de 2026, de https://www.zotero.org/support/pdf_reader
