# F015 · Internacionalización del observatorio en español e inglés

[Español](https://pedri77.github.io/study-offensive-security/index.html) · [English](https://pedri77.github.io/study-offensive-security/en.html) · [README internacional](../README.en.md)

## Contrato de navegación

El español es el idioma predeterminado. El selector mantiene la consulta y el fragmento de la URL. La raíz recuerda la preferencia del navegador en localStorage. Para abrir directamente la edición española incluso cuando existe preferencia inglesa, usar index.html. Si el almacenamiento está bloqueado, los enlaces funcionan durante la navegación. Al cambiar de página se reinician filtros, entradas del simulador y selecciones que no forman parte de la URL.

## Contenido compartido

Las dos páginas presentan las mismas 421 fichas, 76 pruebas y 402 resultados. El glosario incluye las 89 entradas de 000B y ocho conceptos de lectura. Los identificadores y las relaciones se conservan. Se traducen las etiquetas y explicaciones del panel. Los títulos bibliográficos, nombres propios, campos de origen, ficheros de la API y estudios enlazados mantienen el idioma original. La exportación de la selección puede incluir etiquetas locales. Para integrar datos utilizar la API F014.

## Publicación y control

La fuente del panel es index.html y sus scripts en español. El [diccionario inglés](../i18n/en.json) contiene textos de interfaz, términos y valores de presentación. El [generador](../scripts/i18n.py) construye en.html y dashboard.en.js sin servicios de traducción ni dependencias externas. No editar las salidas a mano.

1. Revisar la equivalencia de conceptos y actualizar el diccionario con cada cambio de interfaz. Mantener sin traducir las claves internas de filtros y protocolos.
2. Ejecutar `python3 scripts/i18n.py`, `python3 scripts/i18n.py --check`, `node tests/F015/check.cjs` y `node tests/dashboard/check.cjs`.
3. Revisar los enlaces internos, la navegación directa, las cifras, la taxonomía y los controles en ambos idiomas. Publicar las fuentes y las salidas en un mismo commit.
4. Si hay una regresión, recuperar el conjunto de archivos de la edición anterior y repetir las pruebas antes de publicar.

Cada idioma tiene dirección canónica, alternativas recíprocas, título, descripción, metadatos sociales y Dataset JSON-LD con sus distribuciones. Estos campos facilitan la identificación del contenido por buscadores. La indexación y la aparición en respuestas generativas dependen de servicios externos.
