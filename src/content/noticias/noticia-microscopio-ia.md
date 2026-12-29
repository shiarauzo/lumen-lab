---
title: "Un microscopio con IA busca regiones de interés y ajusta sus imágenes"
dek: "EIMS, presentado el 9 de diciembre en Nature Methods, convierte el objetivo de quien investiga en acciones de un microscopio semiautónomo."
date: 2026-12-29
estado: publicado
fuente:
  nombre: Nature Methods
  url: https://doi.org/10.1038/s41592-026-03312-6
---

Del 19 al 22 de enero de 2026, la Facultad de Ciencias Biológicas de la Universidad Nacional Mayor de San Marcos, en Lima, dictó un curso de 27 horas sobre microscopía confocal a cargo de una especialista de la Pontificia Universidad Católica de Chile. Incluyó la toma de imágenes en varias posiciones y experimentos con células vivas (Facultad de Ciencias Biológicas, Universidad Nacional Mayor de San Marcos, 2026).

El 9 de diciembre, Gang Huang, Zhengyang Zhang y sus colegas publicaron en *Nature Methods* un sistema que automatiza parte de ese trabajo; la mayoría de los autores trabaja en el Instituto Tecnológico de Harbin, en China (Huang et al., 2026a).

## De la instrucción a la acción

El sistema, llamado EIMS, funciona como un robot semiautónomo: convierte tu objetivo científico en acciones, busca regiones de interés y ajusta la captura (Huang et al., 2026a).

## Qué mostraron las pruebas

Los detalles de los experimentos provienen del [preprint de febrero de 2026](https://doi.org/10.21203/rs.3.rs-8617009/v1), una versión preliminar que puede diferir de la publicada.

En el preprint, un modelo de lenguaje grande, es decir, una IA que interpreta y genera texto, convierte tu objetivo en un plan y pide aclaraciones si la orden es ambigua. Luego, el sistema ajusta el aumento, los canales de fluorescencia, el enfoque y la exposición (Huang et al., 2026b).

Una de las pruebas fue con organoides dispersos de vías respiratorias de ratón. EIMS hizo un barrido rápido con poco aumento y luego tomó imágenes detalladas solo de esas zonas (figura 1; Huang et al., 2026b).

**Figura 1**

*Búsqueda y adquisición dirigida de organoides*

![Diagrama que compara un barrido completo de la muestra con la adquisición dirigida de EIMS, junto con imágenes de organoides.](/figuras/microscopio-ia-figura-1.jpg)

*Nota.* Tomado de *Embodied Intelligence Enables Agentic Exploration in Microscopy* (fig. 7, manuscrito, p. 29), por G. Huang et al., 2026, Research Square ([doi:10.21203/rs.3.rs-8617009/v1](https://doi.org/10.21203/rs.3.rs-8617009/v1)). Licencia [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es). Imagen original sin modificaciones; los rótulos están en inglés.

## Cómo siguió la división celular

EIMS también observó células tumorales durante 12 horas. Ante señales previas a la mitosis, o división celular, redujo el intervalo entre capturas de diez a tres minutos (Huang et al., 2026b).

## Límites y uso en la región

El preprint también documenta fallos de los modelos, como inventar parámetros o malinterpretar al usuario; algunas tareas complejas requirieron correcciones (Huang et al., 2026b).

Si quieres probarlo, el [código de EIMS](https://github.com/ICS-MR/Embodied-Intelligence-Enables-Agentic-Exploration-in-Microscopy) es público e incluye un microscopio simulado. La documentación describe la planificación en inglés o chino y advierte que una mala configuración de un equipo real puede dañar la muestra o el aparato (ICS-MR, 2026).

## Conclusión

Queda por ver cuánta supervisión humana necesitarán otros laboratorios, incluidos los de Perú, Colombia y Chile, para usar EIMS con sus propios microscopios y muestras.

## Referencias

Facultad de Ciencias Biológicas, Universidad Nacional Mayor de San Marcos. (2026, 20 de enero). *La Facultad de Ciencias Biológicas UNMSM organiza capacitación internacional en microscopía confocal avanzada*. https://biologia.unmsm.edu.pe/noticias/la-facultad-de-ciencias-biologicas-unmsm-organiza-capacitacion-internacional-en-microscopia-confocal-avanzada

Huang, G., Zhang, Z., Zhuang, S., Yu, X., Wu, Y., Li, Z., Liu, Z., Lu, Z., Tong, M., Zhang, L., & Gao, H. (2026a, 9 de diciembre). Embodied intelligence enables agentic automation in microscopy. *Nature Methods*. Publicación anticipada en línea. https://doi.org/10.1038/s41592-026-03312-6

Huang, G., Zhang, Z., Zhuang, S., Yu, X., Wu, Y., Li, Z., Liu, Z., Lu, Z., Tong, M., Zhang, L., & Gao, H. (2026b). *Embodied intelligence enables agentic exploration in microscopy* [Preprint]. Research Square. https://doi.org/10.21203/rs.3.rs-8617009/v1

ICS-MR. (2026). *Embodied Intelligence Enables Agentic Exploration in Microscopy* [Software de computación]. GitHub. https://github.com/ICS-MR/Embodied-Intelligence-Enables-Agentic-Exploration-in-Microscopy
