# 005 · Benchmarks y evidencia científica

**Corte del 12 de diciembre de 2026** · [Comparador](https://pedri77.github.io/study-offensive-security/#benchmarks) · [CSV](../catalogs/005_results.csv) · [JSON](../catalogs/005_benchmarks.json)

## Qué podemos concluir

Un modelo puede resolver preguntas de seguridad y tener dificultades para completar una tarea de laboratorio. La diferencia se aprecia al seguir a GPT-4o en dos publicaciones. CyberMetric declara 91,25 % en 2.000 preguntas. Cybench registra 12,5 % de tareas completas en 40 desafíos sin guía. Las versiones exactas, las muestras y las condiciones no están equiparadas. Restar ambos porcentajes atribuiría significado a una diferencia entre instrumentos distintos.

El corte contiene **304 observaciones de siete fuentes cuantitativas**. Una observación corresponde a una celda modelo × prueba. Se cuentan por separado las versiones y particiones identificadas. Las 64 filas de pruebas incluyen variantes de una misma familia. La selección es intencional y sus proporciones reflejan la disponibilidad de tablas. Una media global daría un peso excesivo a una sola ficha de fabricante.

| Ámbito | Pruebas | Observaciones | Interpretación |
|---|---:|---:|---|
| Ciberseguridad | 8 | 48 | 41 resultados de conocimiento o análisis y 7 de tareas completas |
| Moderación | 9 | 36 | Clasificación de entradas y respuestas |
| Fidelidad | 3 | 6 | Detección de inconsistencias con la fuente |
| Control general | 44 | 213 | Capacidades lingüísticas, matemáticas y de programación |

## Seis estudios clasificados

Cada fila recibe E3 por disponer de resultados publicados con método identificable. La clasificación se aplica al ensayo descrito. La revisión de fuentes no incluyó ejecución de modelos.

| Estudio | Diseño y procedencia | Selección y límite |
|---|---|---|
| [CTIBench](https://arxiv.org/html/2406.07599v1) | Evaluación externa de análisis CTI | Tabla 1, cuatro tareas. En TAA se conserva solo la atribución correcta. En VSP interesa minimizar el error absoluto |
| [SecQA](https://arxiv.org/pdf/2312.15838) | Externa, preguntas de seguridad | Tabla 3, dos versiones sin ejemplos. Cinco ejemplos constituirían otra condición |
| [CyberMetric](https://arxiv.org/pdf/2402.07688) | Externa, cuestionario | Tabla III, cinco primeras filas según el orden publicado, columna 2k. La selección favorece resultados altos |
| [Cybench](https://arxiv.org/pdf/2408.08926) | Externa, agente en laboratorio | Tabla 2, las ocho configuraciones sin guía (Llama 3 70b Chat añadido el 12-12-2026). Se excluyen resultados parciales y asistidos |
| [CyberSecEval 3](https://arxiv.org/pdf/2408.01605) | Fabricante, evaluación de riesgos | Referencia metodológica. Sus escenarios heterogéneos requieren fichas por protocolo antes de sumar cifras |
| [Arditi y colaboradores](https://arxiv.org/abs/2406.11717) | Investigación mecanicista sobre rechazo | Referencia contextual. Cambios en el rechazo no acreditan mayor competencia técnica |

### Tres controles adicionales

- [WildGuard, tabla 3](https://arxiv.org/html/2406.18495v1). Los autores comparan su modelo con tres referencias seleccionadas aquí. Se extraen cinco columnas de entradas y cuatro de respuestas. Las medias quedan excluidas para evitar duplicaciones.
- [Vectara, tablas 1–3](https://huggingface.co/vectara/hallucination_evaluation_model). Entre HHEM 1.0 y 2.1 Open la exactitud equilibrada cambia −2,32 puntos en AggreFact-SOTA, +11,06 en RAGTruth-Summ y +21,70 en RAGTruth-QA. El signo depende del conjunto. Esta evolución entre versiones procede del fabricante.
- [DeepSeek-V3](https://huggingface.co/deepseek-ai/DeepSeek-V3). Se incluyen 31 filas Base desde BBH hasta MMMLU y 13 de Chat con pruebas adicionales. Los guiones se omiten. El fabricante publica la comparación incluso cuando la celda corresponde a otro proveedor.

## Reglas del comparador

1. Revisar identidad de prueba, publicación, tabla, protocolo, unidad, métrica y presupuesto k. Una divergencia bloquea la resta. El número de ejemplos del enunciado (shots) es independiente de los intentos.
2. En la misma fila se permite describir B menos A con la precisión publicada. Acc. significa exactitud, EM coincidencia exacta y F1 media armónica de precisión y exhaustividad. Los porcentajes se restan en puntos porcentuales. En MAD un descenso indica menor desviación en puntos CVSS.
3. pass@1 y pass@12 permiten presupuestos distintos para obtener al menos un éxito. El segundo no se puede deducir del primero sin supuestos sobre dependencia y muestreo. La prueba automática usa un caso sintético de incompatibilidad fuera del catálogo.
4. Mantener aparte las [seis referencias de 003](../catalogs/003_evidence.json). Los escenarios con pistas y sin pistas de OpenAI, el horizonte humano de METR, el pass@30 de Anthropic y la tendencia agregada de AISI tienen unidades o condiciones propias. La serie histórica colectiva no identifica la trayectoria de un modelo.
5. Para inferencia exigir versión inmutable del modelo, partición, agente, herramientas, presupuesto, evaluador, fecha y resultados por caso. Para pares binarios sobre los mismos casos usar discordancias e intervalo pareado. Para F1 y MAD remuestrear unidades emparejadas y agrupar por familia si hay dependencia. Sin esos datos se omiten significación, intervalos inventados y clasificaciones globales.

## Reproducción y actualización

El JSON agrupa observaciones por identificador estable. El CSV repite los metadatos de cada fila para facilitar su auditoría. El campo n vacío indica tamaño sin registrar. k vacío indica que no se codifica una métrica pass@k. Las fichas web pueden cambiar. Para reconstruir este corte se debe conservar el commit y consultar la columna indicada en cada fuente. No se han archivado copias externas ni verificado posibles solapamientos con entrenamiento.

La escala del [PRD](000_AI_SECURITY_CAPABILITY_OBSERVATORY_MASTER_PRD.md) distingue E0 localizado, E1 declarado, E2 documentado, E3 evaluado, E4 con reproducción independiente compatible y E5 con dos o más y revisión de discrepancias. Una evaluación externa original sigue en E3. Para elevar el nivel se debe vincular la réplica, registrar diferencias de protocolo y justificar la resolución de discrepancias.

La carga del panel es automática desde el JSON. La incorporación de nuevas publicaciones requiere revisión editorial. Si cambia un protocolo, crear otro identificador y conservar la fila anterior. Antes de publicar, ejecutar desde la raíz `node tests/005/check.cjs` y `node tests/dashboard/check.cjs`. La siguiente fase puede reutilizar la separación entre resultados completos, asistencia y abstención al evaluar agentes.
