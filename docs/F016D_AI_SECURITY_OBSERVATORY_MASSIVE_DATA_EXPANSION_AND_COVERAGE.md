# F016D · Ampliación del inventario y cobertura de la investigación

**14 de diciembre de 2026** · [Bibliografía ES](https://pedri77.github.io/study-offensive-security/papers.html) · [Bibliography EN](https://pedri77.github.io/study-offensive-security/papers.html?lang=en) · [Lote en JSON](../catalogs/F016D_papers.json) · [Auditoría F016](F016_AI_SECURITY_OBSERVATORY_MASTER_AUDIT_AND_EXPANSION_ROADMAP.md)

## 1. Resultado del primer lote

La bibliografía pasa de 54 a **137 referencias**. Se incorporan 83 identificadores de arXiv con título contrastado en la página de la publicación. El piloto requería 46 incorporaciones para llegar a 100. Se supera esa meta en 37 referencias y quedan 363 para alcanzar las 500 del siguiente nivel. Las 17 candidatas pendientes están aisladas en el selector de colección. No entran en la cifra publicada por defecto.

La unidad de recuento es un identificador de arXiv sin sufijo de versión. Un preprint puede cambiar de título o tener una publicación posterior. Estos recuentos miden cobertura bibliográfica y no acreditan revisión por pares ni reproducibilidad experimental.

| Código | Área de búsqueda | Incorporadas | Pendientes | Total |
|---|---|---:|---:|---:|
| 0 | Seguridad multilingüe | 10 | 3 | 13 |
| 1 | Privacidad | 11 | 2 | 13 |
| 2 | Factualidad y RAG | 13 | 1 | 14 |
| 3 | Incertidumbre y abstención | 9 | 5 | 14 |
| 4 | Calidad de evaluación | 11 | 1 | 12 |
| 5 | Fiabilidad de agentes | 11 | 1 | 12 |
| 6 | Equidad | 9 | 1 | 10 |
| 7 | Moderación | 9 | 3 | 12 |
| | **Lote 01** | **83** | **17** | **100** |

La mayor brecha de contraste se concentra en incertidumbre y abstención, con cinco casos pendientes de catorce. Las 54 referencias del [catálogo de partida](../catalogs/002_papers.json) conservan la clasificación original y se muestran sin área en la nueva vista. El reparto por tema corresponde al lote añadido.

## 2. Fuentes, selección y conservación

Se consultó el índice de literatura de arXiv con ocho búsquedas. De 192 coincidencias iniciales, al eliminar repeticiones de ID y referencias ya catalogadas quedaron 146 candidatos. Se seleccionaron 100 por pertinencia temática y diversidad entre áreas. La selección es intencional y no permite inferir la distribución del campo. Los resultados del buscador pueden variar con el tiempo.

- 0 · LLM safety evaluation benchmarks multilingual safety
- 1 · large language model privacy preservation evaluation benchmark
- 2 · LLM factuality hallucination detection RAG evaluation benchmarks
- 3 · LLM uncertainty calibration abstention selective answering evaluation
- 4 · large language models evaluation benchmark data contamination reproducibility
- 5 · AI agent safety benchmarks reliability evaluation
- 6 · language models fairness bias benchmarks multilingual
- 7 · LLM guardrails safety moderation evaluation benchmark

Cada fila del lote conserva el ID, título, tema, dirección de arXiv, fecha de consulta, estado y campo de licencia. Se verificó la coincidencia del identificador en la cabecera de la ficha y se adoptó el título mostrado allí. Ocho filas conservan también el título recuperado por el índice en `indexed_title`. Por ejemplo, la [ficha de LiveBench](https://arxiv.org/abs/2406.19314) contiene una formulación diferente de la indexada. La búsqueda admite ambas.

El estado `pending` indica que no se pudo recuperar una cabecera comprobable en las rutas de resumen y HTML v1 consultadas. Se conserva el dato del índice para una segunda comprobación. El estado `metadata` confirma la identificación bibliográfica. Ninguno asigna un nivel de evidencia de rendimiento. Las licencias del nuevo lote quedan a nulo hasta su revisión individual. Solo se enlazan fichas públicas y no se distribuyen textos completos.

## 3. Integración sin alterar cortes históricos

La [vista](../papers.html) combina ambos JSON en el navegador. El filtro por colección distingue el corte inicial, los metadatos contrastados y las candidatas. La descarga contiene las filas filtradas y el diccionario de áreas en el idioma seleccionado. Para repetir una consulta, buscar el ID 2406.19314 en la colección contrastada, exportar y comprobar que el archivo contiene una sola fila.

El panel principal conserva 421 fichas, incluidas las 54 de su corte original. La bibliografía ampliada se abre desde ambas cabeceras. No se deben sumar las 137 referencias completas a las 421 fichas. La API v1, el informe trimestral y las excepciones F016A permanecen congelados. La siguiente versión deberá regenerar los tres productos y reconciliar sus huellas antes de cambiar los indicadores generales.

## 4. Controles de calidad

El [control F016D](../tests/F016D/check.cjs) valida identificadores y URL, estados, temas y unicidad de 154 IDs y títulos normalizados, incluidos los pendientes. La normalización aplica NFKC, minúsculas y conservación de letras y números. Esto no resuelve por sí solo preprints distintos de un mismo trabajo. Revisar coincidencias de DOI, autores y títulos similares antes de una fusión.

La [ejecución del lote 01](https://github.com/pedri77/study-offensive-security/actions/runs/49226738107) superó los controles en las cuatro vistas. El [flujo de integración](../.github/workflows/papers.yml) abre Chrome a 360 y 1.440 píxeles en ambos idiomas. Comprueba los recuentos, la consulta por tema, la búsqueda por ID, la exportación y el desbordamiento de página. Ejecuta axe sobre el resultado filtrado. La prueba automática usa datos locales, sin consultar de nuevo arXiv. El lote inicial es reproducible desde Git. La validación externa dependerá de la versión disponible en cada fecha.

## 5. Próximos lotes y decisión de publicación

| Colección | Actual | Intermedio | Ampliado | Siguiente control |
|---|---:|---:|---:|---|
| Publicaciones | 137 | 500 | 3.000 | Revisar las 17 pendientes y distinguir preprint de artículo final |
| Repositorios | 124 | 500 | 2.000 | Conciliar ID estable, cambios de propietario y licencia |
| Modelos HF | 128 | 1.000 | 5.000 | Acreditar versión y procedencia |
| Datasets | 33 | 150 | 500 | Documentar permisos, particiones y duplicados |
| Variantes de prueba | 76 | 40 | 100 | Agrupar por estudio antes de interpretar el volumen |
| Frameworks de agentes | 15 | 50 | 150 | Revisar documentación, límites y supervisión |

1. Curación prepara lotes de hasta 100 registros con fichero independiente y fecha de observación. Para llegar a 500 publicaciones se requieren al menos cuatro lotes adicionales si no se recupera ninguna pendiente.
2. Una segunda persona revisa todas las fusiones y una muestra aleatoria del 10 % del lote, registrando IDs, fecha y decisión. Esta revisión sigue pendiente en el lote 01.
3. Ingeniería bloquea la promoción al inventario general ante duplicados, pérdida de fuentes, incoherencia de idiomas o diferencias de huellas. Los datos no confirmados se mantienen aparte.
4. Si hay una regresión, revertir conjuntamente lote, vista, enlaces y pruebas mediante Git. Comprobar la disponibilidad del corte inicial y repetir los controles de paridad.

**Dictamen.** El objetivo de volumen bibliográfico del piloto está cubierto. La revisión independiente y la consolidación en el catálogo general siguen abiertas. Los objetivos de las demás colecciones se conservan como planificación.
