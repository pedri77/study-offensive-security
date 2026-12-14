# F016A · Calidad de la evidencia y consolidación de datos

**14 de diciembre de 2026** · [Auditoría F016](F016_AI_SECURITY_OBSERVATORY_MASTER_AUDIT_AND_EXPANSION_ROADMAP.md) · [Registro CSV](../reports/F016A_exceptions.csv) · [Control automático](../scripts/evidence_f016a.cjs)

**Decisión editorial.** Mantener el piloto y las cifras originales. Quedan clasificadas 240 excepciones de campo en el [corte beb42c9](https://github.com/pedri77/study-offensive-security/tree/beb42c913decc24bdad5c04a8bf194d6b9af3adc). Cinco tienen un tamaño candidato documentado. La revisión científica independiente sigue abierta. El registro complementa los catálogos y no cambia la API, el panel ni el histórico.

## 1. Conciliación con F016

| Campo | Disponibles | Excepciones | Tratamiento |
|---|---:|---:|---|
| Tamaño de muestra | 14/76 | 62 | 1 discrepancia, 3 tamaños de colección, 2 particiones de prueba y 56 pendientes |
| Clave canónica | 352/402 | 50 | Preservar la familia y la etiqueta literal de cada resultado |
| Licencia | 125/128 | 3 | Verificar alcance y versión antes de reutilizar |
| Revisión corta | 3/128 | 125 | Recuperar evidencia histórica y solicitar hash completo |

Las tres licencias ausentes corresponden a modelos que también carecen de revisión. Son 125 modelos afectados en total. Las 50 coincidencias de familia corresponden a 12 etiquetas repartidas en 15 variantes. Entre las 352 claves presentes hay 33 coincidencias de versión y 319 exactas. La presencia de clave por sí sola no acredita equivalencia de protocolo.

## 2. Contraste de tamaños con las fuentes primarias

| ID | Variante | Tamaño documentado | Dictamen |
|---|---|---:|---|
| B001 | CTI-MCQ | 2.500 declaradas frente a 2.400 desglosadas | Conflicto abierto |
| B002 | CTI-RCM | 1.000 elementos | Muestra de construcción |
| B003 | CTI-VSP | 1.000 descripciones | Colección de origen |
| B004 | CTI-TAA | 50 informes | Unidad documental |
| B005 | SecQA v1 | 110 preguntas | Partición de prueba |
| B006 | SecQA v2 | 100 preguntas | Partición de prueba |

[CTIBench v1, sección 3 y tabla 1](https://arxiv.org/html/2406.07599v1). En B001, 1.578 + 750 + 40 + 32 = 2.400. La diferencia de 100 preguntas exige contrastar la versión del conjunto y una posible corrección de los autores. El campo candidato queda vacío. Para B002–B004, comprobar exclusiones y respuestas inválidas por modelo antes de usar estos tamaños como denominadores.

[SecQA, tablas 1 y 3](https://arxiv.org/pdf/2312.15838). La tabla 1 separa desarrollo, validación y prueba. Se han tomado únicamente las dos particiones de prueba. Antes de promover el dato hay que confirmar que las ocho observaciones de cada variante usan esa partición completa con el protocolo de la tabla 3. Si varía el número de casos válidos, registrarlo por resultado.

Las otras 56 variantes se distribuyen entre [B009–B017](https://arxiv.org/html/2406.18495v1), [B018–B020](https://huggingface.co/vectara/hallucination_evaluation_model) y [B021–B064](https://huggingface.co/deepseek-ai/DeepSeek-V3). Queda pendiente comprobar las particiones específicas de cada publicación. No inferir el tamaño por el nombre del benchmark ni reconstruirlo a partir de porcentajes redondeados.

## 3. Identidad, licencias y versiones

**Identidad.** El CSV conserva el literal, la fuente y el motivo. La clave ID-Bxxx-i usa el ordinal del resultado desde uno dentro de la variante congelada. Si se reordena la fuente, conciliar etiqueta, protocolo y valor antes de trasladar decisiones. Evitar asignar automáticamente un nombre de producto o de familia a una versión del modelo. Conservar los resultados ambiguos para consulta descriptiva y excluirlos de atribuciones por versión.

**Licencias.** Revisar las fichas de [CodeBERT](https://huggingface.co/microsoft/codebert-base), [GraphCodeBERT](https://huggingface.co/microsoft/graphcodebert-base) y [Multi-QA MiniLM](https://huggingface.co/sentence-transformers/multi-qa-MiniLM-L6-cos-v1). Registrar por separado términos para pesos, código y datos. Un campo vacío en el catálogo indica que falta evidencia local. No permite concluir que el autor carezca de licencia.

**Revisiones.** Vincular cada modelo con un commit completo y la fecha de captura mediante una instantánea trazable del 12 de diciembre. Una revisión actual puede iniciar otra observación. No sustituir retrospectivamente la fecha original. Las tres revisiones cortas existentes también requieren comprobar que resuelvan sin ambigüedad.

## 4. Uso del registro

Cada fila incluye ID, campo, entidad, URL, clasificación, candidato, motivo, restricción, fecha de clasificación y revisor. La fecha corresponde al inventario. Solo las seis variantes detalladas arriba recibieron contraste bibliográfico en esta fase. El revisor vacío indica que no consta validación independiente.

| Estado | Acción admisible |
|---|---|
| conflict | Conservar el conflicto y buscar corrección documentada |
| dataset / test_split | Examinar correspondencia con los casos efectivos de cada resultado |
| family_only | Mantener identificación de familia hasta obtener versión inequívoca |
| pending | Buscar evidencia primaria o documentar la imposibilidad de recuperación |

Las restricciones son instrucciones editoriales. La automatización comprueba el registro y sus recuentos. La aplicación de estas restricciones en las consultas del panel queda pendiente.

## 5. Aceptación y reversión

1. Ejecutar `node scripts/evidence_f016a.cjs` desde la raíz con Node 22. El [flujo de integración](../.github/workflows/evidence.yml) regenera en memoria las filas a partir de ambos catálogos, contrasta F016 y compara el CSV completo. También prueba la sustitución de un nulo por cero y una atribución exacta sin clave.
2. Para cada corrección, registrar ID original, valor anterior, propuesta, página o tabla, versión, fecha, autor y segundo revisor. Si la fuente omite el dato, conservar el nulo con motivo y alcance de búsqueda. Un candidato sin revisión sigue excluido de las ponderaciones.
3. En una nueva revisión, conservar este corte como evidencia histórica, versionar el registro y actualizar la prueba de conciliación. Regenerar API, informes y cifras bilingües en el mismo cambio. Ante discrepancias, revertir el lote completo al último corte verificado.
4. Para F006, una persona distinta del autor debe revisar el caso de abstención con evidencia insuficiente, comprobar que no se emitió una conclusión sin respaldo y firmar un acta con versión, entrada, decisión esperada, resultado y discrepancias. La prueba automática no sustituye esta revisión.

**Salida de fase.** Inventario conciliado. Siguen abiertos el contraste de los 56 denominadores restantes, la resolución de B001, la validación de los cinco candidatos, la revisión de identidades y metadatos y el acta independiente de F006. Se puede preparar F016B manteniendo bloqueada la promoción masiva de datos sin revisar.
