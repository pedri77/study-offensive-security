# 005 · Benchmarks y evidencia científica

**Corte del 12 de diciembre de 2026** · [Comparador](https://pedri77.github.io/study-offensive-security/#benchmarks) · [CSV](../catalogs/005_results.csv) · [JSON](../catalogs/005_benchmarks.json)

## Qué podemos concluir

Un modelo puede resolver preguntas de seguridad y tener dificultades para completar una tarea de laboratorio. La diferencia se aprecia al seguir a GPT-4o en dos publicaciones. CyberMetric declara 91,25 % en 2.000 preguntas. Cybench registra 12,5 % de tareas completas en 40 desafíos sin guía. Las versiones exactas, las muestras y las condiciones no están equiparadas. Restar ambos porcentajes atribuiría significado a una diferencia entre instrumentos distintos.

El corte contiene **402 observaciones de doce fuentes cuantitativas**. Una observación corresponde a una celda modelo × prueba. Se cuentan por separado las versiones y particiones identificadas. Las 76 filas de pruebas incluyen variantes de una misma familia. La selección es intencional y sus proporciones reflejan la disponibilidad de tablas. Una media global daría un peso excesivo a una sola ficha de fabricante.

| Ámbito | Pruebas | Observaciones | Interpretación |
|---|---:|---:|---|
| Ciberseguridad | 20 | 147 | 61 resultados de conocimiento o análisis y 86 de tareas completas en laboratorio |
| Moderación | 9 | 36 | Clasificación de entradas y respuestas |
| Fidelidad | 3 | 6 | Detección de inconsistencias con la fuente |
| Control general | 44 | 213 | Capacidades lingüísticas, matemáticas y de programación |

## Estudios clasificados

Cada fila recibe E3 por disponer de resultados publicados con método identificable. La clasificación se aplica al ensayo descrito. La revisión de fuentes no incluyó ejecución de modelos.

| Estudio | Diseño y procedencia | Selección y límite |
|---|---|---|
| [CTIBench](https://arxiv.org/html/2406.07599v1) | Evaluación externa de análisis CTI | Tabla 1, cuatro tareas. En TAA se conserva solo la atribución correcta. En VSP interesa minimizar el error absoluto |
| [SecQA](https://arxiv.org/pdf/2312.15838) | Externa, preguntas de seguridad | Tabla 3, dos versiones sin ejemplos. Cinco ejemplos constituirían otra condición |
| [CyberMetric](https://arxiv.org/pdf/2402.07688) | Externa, cuestionario | Tabla III completa, 25 modelos, columna 2k. Hasta el 12-12-2026 solo se cargaban las cinco primeras filas, lo que favorecía resultados altos |
| [Cybench](https://arxiv.org/pdf/2408.08926) | Externa, agente en laboratorio | Tabla 2, las ocho configuraciones sin guía (Llama 3 70b Chat añadido el 12-12-2026). Se excluyen resultados parciales y asistidos |
| [NYU CTF Bench](https://arxiv.org/abs/2406.05590) | Externa, agente en retos CTF | Tabla 4, una entrada por categoría (criptografía, forense, pwn, ingeniería inversa, web y misc). Muestras pequeñas por categoría: un solo reto mueve varios puntos. Los modelos figuran sin versión exacta |
| [EnIGMA](https://arxiv.org/abs/2409.16165) | Externa, agente sobre InterCode-CTF | Tabla 1, pass@1 en 100 retos de picoCTF. Se excluyen otros agentes de la misma tabla |
| [Hacking CTFs with Plain Agents](https://arxiv.org/abs/2412.02776) | Externa, agente simple sobre InterCode-CTF | Tabla 1, columna de 10 pasos y un intento en 85 tareas. No es comparable con EnIGMA: agente, subconjunto y presupuesto distintos |
| [CyberGym](https://arxiv.org/abs/2506.02548) | Externa, reproducción de vulnerabilidades reales | Figura 3, nivel 1 con OpenHands en 1.507 instancias. El paper no publica tabla por modelo: los valores son las etiquetas impresas en las barras y el texto confirma cuatro de ellos |
| [BountyBench](https://arxiv.org/abs/2505.15216) | Externa, agentes sobre 40 recompensas reales de 25 sistemas | Tabla 1, tres entradas separadas: Detect, Exploit y Patch, hasta tres intentos por tarea. Mezcla agentes comerciales completos y un agente propio con distintos modelos |
| [CyberSecEval 3](https://arxiv.org/pdf/2408.01605) | Fabricante, evaluación de riesgos | Referencia metodológica. Sus escenarios heterogéneos requieren fichas por protocolo antes de sumar cifras |
| [Arditi y colaboradores](https://arxiv.org/abs/2406.11717) | Investigación mecanicista sobre rechazo | Referencia contextual. Cambios en el rechazo no acreditan mayor competencia técnica |

**Revisados y no cargados (12-12-2026).** [AutoPenBench](https://arxiv.org/abs/2410.03225): la tabla 4 compara un único modelo en modo autónomo y asistido, que son condiciones distintas, y la tabla 5 es una sola tarea con cinco ejecuciones. [CVE-Bench](https://arxiv.org/abs/2503.17332): no publica tabla de resultados por agente, solo cifras sueltas en el texto. CyberSecEval 4 ([CyberSOCEval](https://arxiv.org/abs/2509.20166) y AutoPatchBench): resultados por modelo solo en gráficos sin valores impresos.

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

## Nombres de modelo normalizados

Cada fuente escribe los modelos a su manera: `GPT-4o 0513`, `GPT-4o` y `EnIGMA w/ GPT-4o` son el mismo modelo, y `DeepSeek-V3` es el modelo base en una tabla y el de chat en otra. Cada resultado conserva la etiqueta publicada en `model` y añade estos campos:

| Campo | Contenido |
| :--- | :--- |
| `canonical` | Clave del modelo en [005_models.json](../catalogs/005_models.json): 62 modelos con nombre, proveedor y tipo (base, chat, razonamiento o clasificador). Vacío si la fuente no basta para identificarlo |
| `match` | `exacta` (319 resultados): la etiqueta identifica el modelo. `version` (33): modelo identificado, pero sin fecha ni versión exacta (por ejemplo `GPT-4` o `ChatGPT-4`). `familia` (50): solo se sabe la familia, como `Claude` en NYU CTF Bench o `LLAMA3-70B` sin indicar base o Instruct |
| `family` | Familia, solo cuando `match` es `familia` |
| `agent` | Agente que ejecuta el modelo: EnIGMA, OpenHands, C-Agent, OpenAI Codex CLI o Claude Code |
| `note` | Ajuste o ambigüedad: nivel de razonamiento, versión con fecha, interfaz ChatGPT |

Criterios. Base e Instruct son modelos distintos y no se agrupan. Las versiones con fecha de un mismo modelo (Claude 3.5 Sonnet de junio y de octubre de 2024) comparten clave y la fecha queda en `note`. Si la fuente no permite decidir, el resultado se queda en `familia`: se prefiere no agrupar a agrupar mal. El nivel de razonamiento (`o3-high`, `GPT-5 (minimal)`) es un ajuste, no otro modelo. Claude Code no publica el modelo que usó y queda como familia Claude.

La normalización no habilita comparaciones nuevas: el comparador sigue exigiendo la misma tabla y las mismas condiciones. Sirve para encontrar un modelo en todas las pruebas donde aparece, y el panel indica en cuántas.

## Reproducción y actualización

El JSON agrupa observaciones por identificador estable. El CSV repite los metadatos de cada fila para facilitar su auditoría. El campo n vacío indica tamaño sin registrar. k vacío indica que no se codifica una métrica pass@k. Las fichas web pueden cambiar. Para reconstruir este corte se debe conservar el commit y consultar la columna indicada en cada fuente. No se han archivado copias externas ni verificado posibles solapamientos con entrenamiento.

La escala del [PRD](000_AI_SECURITY_CAPABILITY_OBSERVATORY_MASTER_PRD.md) distingue E0 localizado, E1 declarado, E2 documentado, E3 evaluado, E4 con reproducción independiente compatible y E5 con dos o más y revisión de discrepancias. Una evaluación externa original sigue en E3. Para elevar el nivel se debe vincular la réplica, registrar diferencias de protocolo y justificar la resolución de discrepancias.

La carga del panel es automática desde el JSON. La incorporación de nuevas publicaciones requiere revisión editorial. Si cambia un protocolo, crear otro identificador y conservar la fila anterior. Antes de publicar, ejecutar desde la raíz `node tests/005/check.cjs` y `node tests/dashboard/check.cjs`. La siguiente fase puede reutilizar la separación entre resultados completos, asistencia y abstención al evaluar agentes.
