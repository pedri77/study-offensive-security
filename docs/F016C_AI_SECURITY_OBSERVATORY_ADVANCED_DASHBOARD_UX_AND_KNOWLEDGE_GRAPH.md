# F016C · Panel avanzado y grafo de evidencia

**14 de diciembre de 2026** · [Explorar en español](https://pedri77.github.io/study-offensive-security/graph.html) · [English](https://pedri77.github.io/study-offensive-security/graph.html?lang=en) · [Volver a la auditoría](F016_AI_SECURITY_OBSERVATORY_MASTER_AUDIT_AND_EXPANSION_ROADMAP.md)

El explorador permite comprobar el origen atribuido a un modelo, consultar la ficha que lo declara y navegar por otros vínculos de la misma entidad. La vista se abre desde las cabeceras de ambos paneles. Cada selección muestra una sola ruta para mantener legibles los identificadores largos en móvil.

## 1. Cobertura

El [catálogo de linaje](../catalogs/004_lineage.json) contiene 60 relaciones entre 95 identificadores distintos. Hay 58 modelos derivados y 47 orígenes, con 10 identificadores que desempeñan ambos papeles. Los nodos se cuentan una sola vez por identificador literal. La cifra incluye los extremos externos.

| Método registrado | Declarado | En revisión | Externo | Total |
|---|---:|---:|---:|---:|
| Ajuste fino | 46 | 1 | 0 | 47 |
| Cuantización | 3 | 5 | 0 | 8 |
| Fusión | 3 | 0 | 1 | 4 |
| Profesor | 1 | 0 | 0 | 1 |
| **Total** | **53** | **6** | **1** | **60** |

La dirección origen → modelo expresa la relación publicada. El último enlace lleva a la fuente del modelo derivado. Una etiqueta del Hub recoge una declaración del publicador. La comprobación de la URL acredita que tabla y grafo apuntan al mismo destino. El contenido externo puede cambiar.

## 2. Cómo investigar una relación

1. Abrir [las seis relaciones en revisión](https://pedri77.github.io/study-offensive-security/graph.html?status=review). Combinar estado, método y búsqueda por cualquier extremo. Los indicadores superiores describen el catálogo completo y el contador inferior indica cuántas filas cumplen los filtros.
2. Elegir un modelo en la tabla. El grafo presenta el origen, el modelo y el enlace a su ficha o etiqueta. La fila seleccionada queda marcada y el foco vuelve al encabezado del recorrido.
3. Pulsar el origen o el modelo para abrir su ficha de conexiones. Al seleccionar una conexión se eliminan los filtros anteriores para mostrar el nuevo recorrido. La dirección del navegador conserva filtros y relación y permite compartir la selección o cambiar de idioma.
4. Si el campo de búsqueda no devuelve resultados, limpiar los filtros. En pantallas pequeñas el grafo se apila en vertical y la tabla se desplaza dentro de su región.

### Revisión editorial del linaje

| Grupo | Evidencia actual | Qué falta para cambiar su estado |
|---|---|---|
| Cinco vínculos de cuantización | Etiquetas de MiniLM, dos modelos ProtectAI, un modelo Isotonic y un cross-encoder | Contrastar revisión exacta, artefactos y descripción del proceso. Una etiqueta puede corresponder a una variante distinta |
| Un vínculo de ajuste fino | La etiqueta enlaza un modelo OLMo de 13B con un origen de 7B | Confirmar la versión y la relación declarada por el autor antes de cambiar el origen |
| Una fusión externa | [Omningotex](https://pedri77.github.io/study-offensive-security/graph.html?status=external) referencia un origen fuera del catálogo | Conservar el identificador y revisar la ficha primaria antes de incorporar el nodo como ficha completa |

Se mantienen los siete estados originales. Para reclasificar una relación se requiere referencia de versión, fragmento o sección comprobable, fecha y revisor. La categoría declarada tampoco certifica una reproducción independiente.

## 3. Comparación de evidencia

El desplegable inferior toma dos variantes del [catálogo científico](../catalogs/005_benchmarks.json). Las 76 variantes reúnen 402 resultados. Cada tarjeta muestra nivel de evidencia, tamaño de muestra, número de resultados, claves canónicas ausentes, unidad, k y fuente. Un guion indica que el campo k carece de valor. Un tamaño desconocido conserva el nulo.

Por ejemplo, al seleccionar B005 y B006 se distinguen las versiones de SecQA. Los tamaños candidatos de [F016A](F016A_AI_SECURITY_OBSERVATORY_EVIDENCE_QUALITY_AND_DATA_CONSOLIDATION.md) siguen pendientes de validación. El comparador permite revisar cobertura documental. Para una comparación de rendimiento se necesitarían versiones inequívocas, protocolos, métricas y particiones compatibles. La aplicación no enlaza automáticamente un benchmark con un modelo por semejanza de nombre.

## 4. Pruebas y alcance de aceptación

[Implementación](../graph.js) · [Pruebas de navegador](../tests/F016C/check.cjs) · [Ejecución de referencia](https://github.com/pedri77/study-offensive-security/actions/runs/49224152935)

Se probó Chrome en español e inglés con anchos de 360, 768 y 1.440 px. Para cada vista se seleccionaron las 60 filas y se contrastaron origen, modelo y URL en ambas representaciones frente al JSON. Las **360 comprobaciones de recorrido** pasaron. También se ensayaron navegación entre entidades, filtro de revisión, origen externo, recarga, búsqueda vacía, reinicio y cambio de prueba científica.

- **F009** · Verificado el recorrido gráfico y tabular hasta la fuente de linaje. La unión con resultados experimentales por versión permanece fuera de este alcance.
- **F008** · Sin desbordamiento horizontal del documento ni errores de página en las seis vistas. Axe registró cero infracciones y dejó pendiente la comprobación de contraste de color en cada vista. Faltan revisión con lector de pantalla, teclado de extremo a extremo y móvil físico.
- **F015** · Las etiquetas del explorador están disponibles en ambos idiomas. Los identificadores y nombres de las pruebas se conservan. El cambio de idioma mantiene el recorrido del grafo. Las selecciones temporales del comparador se reinician.

El [flujo F016C](../.github/workflows/graph.yml) ejecuta las pruebas cuando cambian la vista, sus datos o la prueba. Para reproducirlas, servir el repositorio en el puerto 8123, instalar las versiones de Playwright Core y axe indicadas en el flujo y ejecutar `node tests/F016C/check.cjs` con Chrome disponible en `CHROME_BIN`. Si cambia el catálogo, revisar los recuentos, mantener los casos de excepción y repetir la paridad antes de publicar.
