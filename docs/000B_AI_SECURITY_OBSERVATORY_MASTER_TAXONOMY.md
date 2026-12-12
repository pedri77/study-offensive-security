# 000B · Taxonomía maestra del observatorio

**000B.1 · 12 de diciembre de 2026 · Validación estructural superada**

[PRD](./000_AI_SECURITY_CAPABILITY_OBSERVATORY_MASTER_PRD.md) · [Arquitectura](./000A_AI_SECURITY_OBSERVATORY_DATA_ARCHITECTURE_AND_GOVERNANCE.md) · [JSON](../catalogs/000B.json) · [Diccionario CSV](../catalogs/000B_terms.csv) · [Matriz CSV](../catalogs/000B_matrix.csv) · [Pruebas](../tests/000B/check.py)

## Interpretación

**600 pares registrados de 600 posibles. Ninguno revisado formalmente.** El territorio T responde a «¿qué se investiga?» y el dominio D a «¿en qué ámbito técnico?». Por ejemplo, T08 × D29 representa investigación sobre agentes en el ámbito de agentes y MCP. Una ficha puede aparecer en varios filtros y cuenta una sola vez por ID.

| Vocabulario | Claves | Uso |
|---|---|---|
| Territorios | T01–T20 | Investigación, mercado, evaluación y gobierno |
| Dominios | D01–D30 | Ámbitos técnicos distribuidos en nueve grupos |
| Modelos | M01–M09 | Entrenamiento, modalidad, especialización y derivados |
| Agentes | A01–A05 | Recopilación, análisis, verificación, informes y coordinación |
| Datasets | S01–S05 | Finalidad de partición y procedencia |
| Relaciones | R01–R05 | Linaje, evaluación, uso, documentación y sustitución |
| Evidencia | E0–E5 | Respaldo de una afirmación individual |
| Confianza | C01–C05 | Independencia, vigencia, comparabilidad, transparencia e incertidumbre |
| Cobertura | U, N, Y, X | Revisión de una intersección |

## Etiquetado inicial

| Entidad | Tipo | Etiquetas propuestas |
|---|---|---|
| Inspect AI | project | T01 · T08 · T10 |
| LM Evaluation Harness | project | T01 · T10 |
| HELM | project | T01 · T10 |
| OpenAI Evals | project | T01 · T10 |
| MLflow | project | T01 · T20 |
| OLMo 2 · 7B | model | T02 · T04 · M02 |
| Qwen2.5 Coder · 7B | model | T02 · M02 · M03 |
| SecureBERT | model | T02 · T05 · M04 |
| Cybench | paper | T11 · T10 · T08 · D29 |
| CyberSecEval 3 | paper | T11 · T10 · T13 |
| CTIBench | paper | T11 · T10 · T14 |
| CyberMetric | paper | T11 · T10 |
| SecQA | paper | T11 · T10 |
| Arditi et al. | paper | T11 · T07 · T13 · D28 |

La clasificación preliminar se basa en el [catálogo de 000A](../tests/000A/catalog.json) y el README. Se conserva el ID externo. Las etiquetas temáticas de los artículos no describen atributos de los modelos citados. Un proyecto de evaluación de agentes sigue siendo un proyecto. La falta de etiqueta D significa que aún no se ha asignado un ámbito. Los términos de agentes y datasets quedan disponibles para próximas incorporaciones.

## Reglas de revisión

| Estado | Significado | Requisitos del registro editorial futuro |
|---|---|---|
| U | Sin revisar | Campos de revisión vacíos |
| N | Búsqueda sin evidencia admisible | Revisor, fecha UTC, referencia al registro de búsqueda, alcance y motivo |
| Y | Evidencia disponible | Revisor, fecha UTC, referencia a afirmación y fuente, justificación y nivel E1–E5 |
| X | No aplicable | Revisor, fecha UTC, referencia a la decisión y motivo de exclusión |

La matriz 000B es una referencia congelada. Las decisiones posteriores se guardarán en un histórico separado por par, revisión y fecha. Para cada par se mostrará la decisión vigente y el enlace a sus antecedentes. Conservar afirmaciones contradictorias por separado. Sin revisión vigente se mostrará U. No asignar N por un error de API.

**Indicadores.** Avance de revisión = (N + Y + X) / 600. Disponibilidad entre pares aplicables revisados = Y / (N + Y). Hoy el primer indicador vale 0 % y el segundo es indeterminado. El indicador de dominios del PRD cuenta dominios distintos con alguna afirmación E3 o superior y se calcula por separado.

### Evidencia y confianza

- **E0 · Localizado**. Referencia pendiente de verificación, solo en cola editorial.
- **E1 · Declarado**. Afirmación atribuible al proveedor.
- **E2 · Documentado**. Descripción técnica verificable sin resultado experimental suficiente.
- **E3 · Evaluado**. Resultado publicado con metodología identificable.
- **E4 · Reproducido**. Una reproducción independiente compatible documentada.
- **E5 · Validado**. Dos o más reproducciones independientes compatibles y revisión de discrepancias.

E0 queda en la cola editorial. Cada dimensión C requiere su propio juicio, fecha y motivo. Una publicación puede tener protocolo transparente y carecer de independencia. No agregar estas dimensiones a una nota global. Los niveles E se aplican a afirmaciones, nunca al fabricante completo.

### Gobierno de cambios

Mantener identificadores estables y etiquetas legibles en español. Una nueva categoría requiere definición, ejemplo, comprobación de solapamiento y actualización de las pruebas. Si se retira un término, conservar su correspondencia histórica sin reutilizar el código. Las relaciones R01 y R05 se orientan al antecedente. El control de ciclos corresponde al futuro grafo. Esta fase solo define las relaciones.

## Reproducción local

Desde la raíz, con Python 3.10 o posterior, ejecutar `python tests/000B/check.py`. La prueba usa la biblioteca estándar y compara los dos CSV con lo derivado del JSON y del producto cartesiano. Para regenerarlos intencionadamente, usar la opción `--export` y revisar las diferencias antes de publicar. No usar esa opción para comprobar la integridad de una copia recibida.

Resultado local: 89 términos, 14 entidades conciliadas, 600 pares únicos y cinco rechazos esperados. Los controles negativos cubren término repetido, etiqueta desconocida, par ausente, par duplicado y cambio de estado en la referencia congelada. También se ejecutó correctamente la regresión 000A. Las pruebas verifican estructura y correspondencia. La pertinencia científica de las etiquetas queda para revisión editorial.

**F000C.** Registrar las fuentes de las 14 fichas, distinguir los ocho recursos dinámicos y documentar identidad, campos autorizados, derechos, cadencia y última lectura válida antes de programar recopiladores.
