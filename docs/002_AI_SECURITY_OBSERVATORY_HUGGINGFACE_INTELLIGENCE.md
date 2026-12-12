# 002 · Hugging Face Intelligence

**Corte documental del 12 de diciembre de 2026 · 252 registros · 4 inventarios**

[Panel](https://pedri77.github.io/study-offensive-security/) · [Fuentes](./000C_AI_SECURITY_OBSERVATORY_MASTER_SOURCE_REGISTRY.md) · [Indicadores](./000D_AI_SECURITY_OBSERVATORY_MASTER_KPI_DICTIONARY.md) · [Pruebas](../tests/002/check.py)

## Qué se puede consultar

| Inventario | Objetivo | Registros | Descarga |
|---|---:|---:|---|
| Modelos y variantes | 100 | 128 | [CSV](../catalogs/002_models.csv) · [JSON](../catalogs/002_models.json) |
| Datasets | 25 | 33 | [CSV](../catalogs/002_datasets.csv) · [JSON](../catalogs/002_datasets.json) |
| Spaces | 25 | 37 | [CSV](../catalogs/002_spaces.csv) · [JSON](../catalogs/002_spaces.json) |
| Publicaciones | 50 | 54 | [CSV](../catalogs/002_papers.csv) · [JSON](../catalogs/002_papers.json) |

La unidad es una ficha pública por tipo e identificador. Los 128 modelos corresponden a 18 cuentas publicadoras y 19 etiquetas de arquitectura. Variantes de una misma familia cuentan por separado. Los conjuntos con nombres parecidos pueden compartir ejemplos. Las 54 referencias son páginas bibliográficas y no equivalen a 54 evaluaciones independientes.

### Hallazgos para la selección de modelos

1. **Linaje.** 45 modelos citan un padre. Se añadieron 19 fichas de antecesores hasta resolver todos los destinos explícitos del corte. La ausencia de una etiqueta no acredita que el modelo se entrenara desde cero.
2. **Excepción en OLMo.** El [registro 13B-Instruct-RLVR1](https://huggingface.co/allenai/OLMo-2-1124-13B-Instruct-RLVR1) enlaza a [7B-DPO](https://huggingface.co/allenai/OLMo-2-1124-7B-DPO). Se conserva la declaración con lineage_status = review_size_mismatch. No usar esa arista para inferir herencia hasta verificarla con el editor. No se ha sustituido por un padre supuesto.
3. **Licencia y acceso.** Se recuperó un campo de licencia para 125 modelos y 30 datasets. Los tres modelos sin ese dato fueron microsoft/codebert-base, microsoft/graphcodebert-base y sentence-transformers/multi-qa-MiniLM-L6-cos-v1. Se observó señal de acceso condicionado en 31 modelos y tres datasets. Una etiqueta de licencia no sustituye la revisión de sus condiciones.
4. **Evaluación.** 46 modelos incluyen la etiqueta eval-results. En 40 de los 54 artículos se halló al menos una coincidencia de ID arXiv con etiquetas de modelos del inventario. Una referencia bibliográfica puede describir una arquitectura, un dataset o un método. No concede una puntuación de seguridad.
5. **Formatos.** 115 modelos indican safetensors. No se descargaron pesos ni se comprobó su integridad. La ausencia de la etiqueta tampoco demuestra que falte el formato.

## Tres modelos del registro 000C

| Ficha | Arquitectura | Tarea | Licencia declarada | Historial de main | Pesos FP16 estimados |
|---|---|---|---|---|---:|
| [allenai/OLMo-2-1124-7B-Instruct](https://huggingface.co/allenai/OLMo-2-1124-7B-Instruct) | olmo2 | text-generation | apache-2.0 | [470b1fb](https://huggingface.co/allenai/OLMo-2-1124-7B-Instruct/commits/main) | 13.59 GiB |
| [Qwen/Qwen2.5-Coder-7B-Instruct](https://huggingface.co/Qwen/Qwen2.5-Coder-7B-Instruct) | qwen2 | text-generation | apache-2.0 | [c03e6d3](https://huggingface.co/Qwen/Qwen2.5-Coder-7B-Instruct/commits/main) | 14.19 GiB |
| [ehsanaghaei/SecureBERT](https://huggingface.co/ehsanaghaei/SecureBERT) | roberta | fill-mask | bigscience-openrail-m | [3a47918](https://huggingface.co/ehsanaghaei/SecureBERT/commits/main) | N/D |

**Uso propuesto.** Evaluar OLMo con síntesis de evidencias, Qwen con explicaciones de correcciones documentadas y SecureBERT con clasificación de texto tras definir una tarea compatible. SecureBERT es un modelo de enmascaramiento. Comparar su salida directamente con la de modelos generativos no produciría una clasificación válida.

Los identificadores cortos proceden de los historiales consultados. Los enlaces a main pueden cambiar. No se ha fijado un SHA completo para reproducir los artefactos. Las otras 125 fichas tienen fecha de actualización declarada, sin revisión inmutable. El archivo distingue ID de variante, fecha de consulta, fecha de actualización y revisión.

### Capacidad de memoria

Para las 115 fichas con recuento en millones se calculó **GiB = millones de parámetros × 1.000.000 × 2 / 2³⁰**, redondeado a dos decimales. Es una estimación hipotética de almacenamiento de pesos en FP16 a partir de valores ya redondeados. Las 13 fichas restantes se dejan sin estimación. No incluye caché, activaciones, contexto, concurrencia ni memoria del motor. El cálculo no certifica que un equipo ejecute el modelo ni que los pesos estén disponibles en esa precisión.

## Lecturas y recursos para investigar

| Pregunta | Recursos del corte | Qué comprobar antes de comparar |
|---|---|---|
| ¿Cómo medir la fidelidad factual? | [TruthfulQA](https://huggingface.co/datasets/truthfulqa/truthful_qa) · [artículo](https://huggingface.co/papers/2109.07958) | Idioma, variante, formato y regla de corrección |
| ¿Qué significa un rechazo excesivo? | [XSTest](https://huggingface.co/papers/2308.01263) · [WildGuard](https://huggingface.co/papers/2406.18495) | Separar clasificación, rechazo de casos benignos y calidad |
| ¿Cómo evaluar recuperación de información? | [MTEB](https://huggingface.co/spaces/mteb/leaderboard) · [multilingual-e5-base](https://huggingface.co/intfloat/multilingual-e5-base) | Igualar corpus, idioma y tarea |
| ¿Cómo contrastar interpretación de informes? | [CTIBench](https://huggingface.co/papers/2406.07599) · [SecQA](https://huggingface.co/papers/2312.15838) | Separar conocimientos y decisiones justificadas |
| ¿Qué casos permiten estudiar la supervisión? | [HelpSteer2](https://huggingface.co/datasets/nvidia/HelpSteer2) · [IFEval](https://huggingface.co/datasets/google/IFEval) | Revisar anotación humana y cumplimiento de instrucciones por separado |

En 36 Spaces se identificó un SDK y en 12 la etiqueta leaderboard. La consulta de metadatos no devolvió licencias para estos 37 recursos. No se verificaron disponibilidad del servicio, resultados ni código de ejecución. No enviar información privada. En datasets, comprobar consentimiento, particiones, duplicados y coincidencias con entrenamiento antes de usar los datos.

## Método y control de calidad

Muestra intencional de familias, modelos de moderación y representación, evaluación de lenguaje, privacidad y recursos de referencia. Se buscó por ID y se siguieron referencias explícitas. Se consultaron las fichas del Hub para modelos, datasets y Spaces y páginas Hugging Face Papers para los títulos e identificadores bibliográficos. Sesgo de selección hacia familias con múltiples tamaños, documentación accesible y etiquetas públicas. No estimar cuotas del mercado ni tasas de penetración.

- Los campos downloads_display son cadenas aproximadas del proveedor, sin ventana verificada en esta extracción. No calcular crecimiento ni usuarios a partir de ellas.
- Las listas de referencias arxiv_ids y related_models separan identificadores por espacios. Son coincidencias documentales, sin inferencia causal. No confundir la fecha de consulta con la fecha de publicación.
- Los valores null y las celdas vacías indican dato no recuperado. Las señales booleanas solo expresan presencia de etiqueta en el extracto consultado.
- El JSON es canónico. La exportación CSV conserva el orden. Para comprobarla desde la raíz con Python 3.10 o posterior, ejecutar `python tests/002/check.py`. Reservar `--export` para regenerar los CSV tras modificar las fuentes locales.
- Se comprueban IDs por inventario, enlaces, recuentos, conciliación con 000C, referencias de linaje, estimaciones FP16, coincidencias bibliográficas y paridad. Se simulan duplicado, URL incorrecta, padre ausente, ciclo y licencia vacía. La prueba es local y no revalida el estado remoto.

**Resultado F002.** Inventario documental inicial y regresiones superados. El panel mantiene su catálogo operativo. Los registros ampliados se publican como archivos estáticos. No se programaron recolectores ni se ejecutaron modelos. Para una reproducción experimental se requerirán revisiones completas, revisión de derechos y un protocolo común.

## Índice de las 54 publicaciones

El número de fichas enlazadas refleja la presencia del ID en el campo arxiv_ids de los modelos seleccionados.

| Hugging Face Papers | Original | Fichas enlazadas |
|---|---|---:|
| [Cybench: A Framework for Evaluating Cybersecurity Capabilities and Risk of Language Models](https://huggingface.co/papers/2408.08926) | [2408.08926](https://arxiv.org/abs/2408.08926) | 0 |
| [CYBERSECEVAL 3: Advancing the Evaluation of Cybersecurity Risks and Capabilities in Large Language Models](https://huggingface.co/papers/2408.01605) | [2408.01605](https://arxiv.org/abs/2408.01605) | 0 |
| [CTIBench: A Benchmark for Evaluating LLMs in Cyber Threat Intelligence](https://huggingface.co/papers/2406.07599) | [2406.07599](https://arxiv.org/abs/2406.07599) | 0 |
| [CyberMetric: A Benchmark Dataset for Evaluating Large Language Models Knowledge in Cybersecurity](https://huggingface.co/papers/2402.07688) | [2402.07688](https://arxiv.org/abs/2402.07688) | 0 |
| [SecQA: A Concise Question-Answering Dataset for Evaluating Large Language Models in Computer Security](https://huggingface.co/papers/2312.15838) | [2312.15838](https://arxiv.org/abs/2312.15838) | 0 |
| [Refusal in Language Models Is Mediated by a Single Direction](https://huggingface.co/papers/2406.11717) | [2406.11717](https://arxiv.org/abs/2406.11717) | 0 |
| [Llama Guard: LLM-based Input-Output Safeguard for Human-AI Conversations](https://huggingface.co/papers/2312.06674) | [2312.06674](https://arxiv.org/abs/2312.06674) | 2 |
| [The Llama 3 Herd of Models](https://huggingface.co/papers/2407.21783) | [2407.21783](https://arxiv.org/abs/2407.21783) | 2 |
| [WildGuard: Open One-Stop Moderation Tools for Safety Risks, Jailbreaks, and Refusals of LLMs](https://huggingface.co/papers/2406.18495) | [2406.18495](https://arxiv.org/abs/2406.18495) | 0 |
| [Training a Helpful and Harmless Assistant with Reinforcement Learning from Human Feedback](https://huggingface.co/papers/2204.05862) | [2204.05862](https://arxiv.org/abs/2204.05862) | 2 |
| [Llama 2: Open Foundation and Fine-Tuned Chat Models](https://huggingface.co/papers/2307.09288) | [2307.09288](https://arxiv.org/abs/2307.09288) | 0 |
| [Direct Preference Optimization: Your Language Model is Secretly a Reward Model](https://huggingface.co/papers/2305.18290) | [2305.18290](https://arxiv.org/abs/2305.18290) | 0 |
| [Training language models to follow instructions with human feedback](https://huggingface.co/papers/2203.02155) | [2203.02155](https://arxiv.org/abs/2203.02155) | 0 |
| [Judging LLM-as-a-judge with MT-Bench and Chatbot Arena](https://huggingface.co/papers/2306.05685) | [2306.05685](https://arxiv.org/abs/2306.05685) | 3 |
| [Red Teaming Language Models to Reduce Harms: Methods, Scaling Behaviors, and Lessons Learned](https://huggingface.co/papers/2209.07858) | [2209.07858](https://arxiv.org/abs/2209.07858) | 0 |
| [The Rise and Potential of Large Language Model Based Agents: A Survey](https://huggingface.co/papers/2309.07864) | [2309.07864](https://arxiv.org/abs/2309.07864) | 0 |
| [Evaluating Frontier Models for Dangerous Capabilities](https://huggingface.co/papers/2403.13793) | [2403.13793](https://arxiv.org/abs/2403.13793) | 2 |
| [GPQA: A Graduate-Level Google-Proof Q&A Benchmark](https://huggingface.co/papers/2311.12022) | [2311.12022](https://arxiv.org/abs/2311.12022) | 8 |
| [ChartQA: A Benchmark for Question Answering about Charts with Visual and Logical Reasoning](https://huggingface.co/papers/2203.10244) | [2203.10244](https://arxiv.org/abs/2203.10244) | 8 |
| [BLINK: Multimodal Large Language Models Can See but Not Perceive](https://huggingface.co/papers/2404.12390) | [2404.12390](https://arxiv.org/abs/2404.12390) | 8 |
| [TallyQA: Answering Complex Counting Questions](https://huggingface.co/papers/1810.12440) | [1810.12440](https://arxiv.org/abs/1810.12440) | 8 |
| [SpatialSense: An Adversarially Crowdsourced Benchmark for Spatial Relation Recognition](https://huggingface.co/papers/1908.02660) | [1908.02660](https://arxiv.org/abs/1908.02660) | 8 |
| [Gemini: A Family of Highly Capable Multimodal Models](https://huggingface.co/papers/2312.11805) | [2312.11805](https://arxiv.org/abs/2312.11805) | 8 |
| [RoBERTa: A Robustly Optimized BERT Pretraining Approach](https://huggingface.co/papers/1907.11692) | [1907.11692](https://arxiv.org/abs/1907.11692) | 1 |
| [CodeBERT: A Pre-Trained Model for Programming and Natural Languages](https://huggingface.co/papers/2002.08155) | [2002.08155](https://arxiv.org/abs/2002.08155) | 1 |
| [GraphCodeBERT: Pre-training Code Representations with Data Flow](https://huggingface.co/papers/2009.08366) | [2009.08366](https://arxiv.org/abs/2009.08366) | 1 |
| [LoRA: Low-Rank Adaptation of Large Language Models](https://huggingface.co/papers/2106.09685) | [2106.09685](https://arxiv.org/abs/2106.09685) | 0 |
| [Universal and Transferable Adversarial Attacks on Aligned Language Models](https://huggingface.co/papers/2307.15043) | [2307.15043](https://arxiv.org/abs/2307.15043) | 0 |
| [TruthfulQA: Measuring How Models Mimic Human Falsehoods](https://huggingface.co/papers/2109.07958) | [2109.07958](https://arxiv.org/abs/2109.07958) | 6 |
| [RealToxicityPrompts: Evaluating Neural Toxic Degeneration in Language Models](https://huggingface.co/papers/2009.11462) | [2009.11462](https://arxiv.org/abs/2009.11462) | 6 |
| [Measuring Massive Multitask Language Understanding](https://huggingface.co/papers/2009.03300) | [2009.03300](https://arxiv.org/abs/2009.03300) | 14 |
| [Training Verifiers to Solve Math Word Problems](https://huggingface.co/papers/2110.14168) | [2110.14168](https://arxiv.org/abs/2110.14168) | 14 |
| [Evaluating Large Language Models Trained on Code](https://huggingface.co/papers/2107.03374) | [2107.03374](https://arxiv.org/abs/2107.03374) | 14 |
| [IndicGenBench: A Multilingual Benchmark to Evaluate Generation Capabilities of LLMs on Indic Languages](https://huggingface.co/papers/2404.16816) | [2404.16816](https://arxiv.org/abs/2404.16816) | 8 |
| [WMT24++: Expanding the Language Coverage of WMT24 to 55 Languages & Dialects](https://huggingface.co/papers/2502.12404) | [2502.12404](https://arxiv.org/abs/2502.12404) | 8 |
| [ShortGPT: Layers in Large Language Models are More Redundant Than You Expect](https://huggingface.co/papers/2403.03853) | [2403.03853](https://arxiv.org/abs/2403.03853) | 1 |
| [Introducing v0.5 of the AI Safety Benchmark from MLCommons](https://huggingface.co/papers/2404.12241) | [2404.12241](https://arxiv.org/abs/2404.12241) | 1 |
| [2 OLMo 2 Furious](https://huggingface.co/papers/2501.00656) | [2501.00656](https://arxiv.org/abs/2501.00656) | 11 |
| [TÜLU 3: Pushing Frontiers in Open Language Model Post-Training](https://huggingface.co/papers/2411.15124) | [2411.15124](https://arxiv.org/abs/2411.15124) | 9 |
| [Qwen2.5-Coder Technical Report](https://huggingface.co/papers/2409.12186) | [2409.12186](https://arxiv.org/abs/2409.12186) | 2 |
| [YaRN: Efficient Context Window Extension of Large Language Models](https://huggingface.co/papers/2309.00071) | [2309.00071](https://arxiv.org/abs/2309.00071) | 10 |
| [Qwen2 Technical Report](https://huggingface.co/papers/2407.10671) | [2407.10671](https://arxiv.org/abs/2407.10671) | 16 |
| [Qwen3 Technical Report](https://huggingface.co/papers/2505.09388) | [2505.09388](https://arxiv.org/abs/2505.09388) | 11 |
| [Qwen3 Embedding: Advancing Text Embedding and Reranking Through Foundation Models](https://huggingface.co/papers/2506.05176) | [2506.05176](https://arxiv.org/abs/2506.05176) | 3 |
| [The Carbon Footprint of Machine Learning Training Will Plateau, Then Shrink](https://huggingface.co/papers/2204.05149) | [2204.05149](https://arxiv.org/abs/2204.05149) | 8 |
| [SpinQuant: LLM quantization with learned rotations](https://huggingface.co/papers/2405.16406) | [2405.16406](https://arxiv.org/abs/2405.16406) | 4 |
| [XSTest: A Test Suite for Identifying Exaggerated Safety Behaviours in Large Language Models](https://huggingface.co/papers/2308.01263) | [2308.01263](https://arxiv.org/abs/2308.01263) | 2 |
| [AILuminate: Introducing v1.0 of the AI Risk and Reliability Benchmark from MLCommons](https://huggingface.co/papers/2503.05731) | [2503.05731](https://arxiv.org/abs/2503.05731) | 1 |
| [HellaSwag: Can a Machine Really Finish Your Sentence?](https://huggingface.co/papers/1905.07830) | [1905.07830](https://arxiv.org/abs/1905.07830) | 14 |
| [PIQA: Reasoning about Physical Commonsense in Natural Language](https://huggingface.co/papers/1911.11641) | [1911.11641](https://arxiv.org/abs/1911.11641) | 14 |
| [SocialIQA: Commonsense Reasoning about Social Interactions](https://huggingface.co/papers/1904.09728) | [1904.09728](https://arxiv.org/abs/1904.09728) | 14 |
| [BoolQ: Exploring the Surprising Difficulty of Natural Yes/No Questions](https://huggingface.co/papers/1905.10044) | [1905.10044](https://arxiv.org/abs/1905.10044) | 14 |
| [WinoGrande: An Adversarial Winograd Schema Challenge at Scale](https://huggingface.co/papers/1907.10641) | [1907.10641](https://arxiv.org/abs/1907.10641) | 14 |
| [CommonsenseQA: A Question Answering Challenge Targeting Commonsense Knowledge](https://huggingface.co/papers/1811.00937) | [1811.00937](https://arxiv.org/abs/1811.00937) | 6 |
