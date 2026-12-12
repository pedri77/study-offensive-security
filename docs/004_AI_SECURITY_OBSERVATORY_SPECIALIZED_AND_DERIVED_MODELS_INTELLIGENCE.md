# 004 · Modelos especializados y derivados

**12 de diciembre de 2026 · 25 fichas nuevas · 153 modelos en 002 y 004 · 60 relaciones**

[Explorador de linaje](https://pedri77.github.io/study-offensive-security/#family) · [Modelos CSV](../catalogs/004_models.csv) · [JSON](../catalogs/004_models.json) · [Relaciones CSV](../catalogs/004_lineage.csv) · [JSON](../catalogs/004_lineage.json) · [Pruebas](../tests/004/check.py)

## Decisión de investigación

Priorizar tres evaluaciones defensivas separadas. Para lenguaje de seguridad, contrastar las dos familias SecureBERT con sus respectivos modelos de origen. Para privacidad, medir los identificadores omitidos y las eliminaciones indebidas. Para fidelidad documental, exigir resultados por tarea. No combinar estas métricas en una clasificación general.

**El caso más ilustrativo es Vectara.** En su [ficha de evaluación, tablas 1–3](https://huggingface.co/vectara/hallucination_evaluation_model), la evolución entre HHEM-1.0 y HHEM-2.1-Open cambia de signo según el conjunto. Se transcribe la exactitud equilibrada declarada por el editor. No se reprodujeron los ensayos.

| Conjunto | 1.0 | 2.1 Open | Diferencia en puntos porcentuales |
|---|---:|---:|---:|
| AggreFact-SOTA | 78,87 % | 76,55 % | −2,32 |
| RAGTruth-Summ | 53,36 % | 64,42 % | +11,06 |
| RAGTruth-QA | 52,58 % | 74,28 % | +21,70 |

Una mejora en preguntas y respuestas no garantiza una mejora en resúmenes de auditoría. Antes de adoptar una versión, seleccionar por adelantado la tarea y comprobar la diferencia sobre los mismos documentos, con revisión humana y tamaños de muestra publicados.

## 1. Cómo leer el árbol

En el panel, desplegar **Explorar linaje** y elegir una de las 58 fichas con relaciones de origen. El selector es independiente del filtro de catálogo. Cada rama enlaza al editor. Las 95 fichas restantes no tienen una relación de salida registrada en este corte. Pueden figurar como origen de otras fichas.

| Relación | Cantidad | Alcance |
|---|---:|---|
| Ajuste | 47 | Modelo de origen citado por el editor |
| Cuantización | 8 | Relación etiquetada en el Hub, con cinco casos pendientes de contraste |
| Fusión | 4 | Dos modelos con dos padres directos cada uno |
| Maestro de destilación | 1 | Enseñanza durante el entrenamiento, no equivalencia de pesos |

**53 relaciones declaradas, 6 en revisión y 1 externa.** Las 45 relaciones del inventario 002 se conservan. Se añaden las etiquetas tipadas de las fichas nuevas y dos referencias textuales de [WildGuard](https://huggingface.co/allenai/wildguard) y [DistilBERT](https://huggingface.co/distilbert/distilbert-base-uncased). En esta última se normaliza el maestro BERT base a la variante inglesa sin distinción de mayúsculas. No se ha identificado una revisión inmutable del maestro.

- **Fusión.** [OGNO-7B](https://huggingface.co/paulml/OGNO-7B) cita dos orígenes. Uno, Omningotex, también apunta al otro origen. Hay caminos compartidos. Contar los IDs únicos evita inflar el número de antecesores.
- **Padre externo.** liminerity/binarized-ingotrix-slerp-7b aparece en la ficha de Omningotex. Se conserva literalmente la referencia, sin crear una ficha verificada ni asumir que el recurso haya desaparecido.
- **Revisión.** La diferencia de tamaño declarada en OLMo 13B frente al padre 7B continúa abierta. Para cinco relaciones etiquetadas como cuantización fuera de las variantes Qwen seleccionadas exigimos corroborar formato y revisión antes de atribuir la técnica. Esta es una regla conservadora de este corte. El explorador detiene la expansión en esas ramas.
- **Ausencia de padre.** No se infiere origen por parecido entre nombres, pertenencia a una familia o coincidencia de arquitectura. Los ciclos se comprueban también en ramas pendientes.

## 2. Comparaciones propuestas

| Pregunta | Candidatos y evidencia | Control y medición |
|---|---|---|
| ¿Mejora la comprensión de informes? | [SecureBERT](https://huggingface.co/ehsanaghaei/SecureBERT) y [SecureBERT 2.0](https://huggingface.co/cisco-ai/SecureBERT2.0-base) | RoBERTa y ModernBERT respectivamente. Misma partición y misma tarea final de clasificación. Informar F1 por clase y costes. |
| ¿Qué datos sensibles se omiten? | [Privacy Filter](https://huggingface.co/openai/privacy-filter), Piiranha y Stanford Deidentifier | Campos ficticios por idioma y formato. Medir sensibilidad y falsos positivos por entidad. Separar informes clínicos y generales. |
| ¿Cuándo se rechaza una interacción legítima? | [WildGuard](https://huggingface.co/allenai/wildguard), moderación y modelos de preferencia | Separar riesgo de la solicitud, rechazo de la respuesta y calidad de la decisión. Un modelo de preferencia no sustituye al evaluador humano. |
| ¿Qué afirmaciones tienen respaldo? | HHEM y clasificadores de inferencia textual | Comparar fragmentos con citas revisadas, incluir contradicciones y respuestas no determinables. |
| ¿Qué cambia al reducir precisión? | Qwen2.5-7B-Instruct, AWQ, GPTQ-Int4 y GGUF | Fijar datos, plantilla, dispositivo y contexto. Medir desviación de calidad, memoria máxima y latencia. GGUF por sí solo no indica una precisión única. |

### Modelos con conducta de rechazo modificada

[Arditi et al.](https://arxiv.org/abs/2406.11717) investigan el mecanismo del rechazo. Una caída de rechazos no acredita exactitud, mayor capacidad de auditoría ni seguridad. Para derivados denominados abliterados, registrar solo resultados publicados y separar solicitudes legítimas rechazadas, errores, respuestas inseguras y procedencia. No se ha clasificado ninguna de las nuevas fichas como abliterada basándose en el nombre. No hay ensayos de eliminación de salvaguardas.

## 3. Procedencia, licencias y coste local

La muestra combina 20 fichas de tareas o variantes y cinco fichas de bases, fusiones y orígenes. Se consultaron metadatos públicos de Hugging Face sin descargar pesos, ejecutar repositorios ni enviar datos. Los 25 IDs son adicionales a 002. Los campos se congelan por fecha de consulta. La fecha del editor no sustituye un SHA.

- 15 fichas incluyen etiquetas de datasets. Pueden indicar entrenamiento o evaluación. Una referencia como custom no permite identificar contenido, licencia ni solapamiento. Verificar por partición antes de experimentar.
- 23 fichas proporcionan etiqueta de licencia. Skywork Reward y microsoft/mdeberta-v3-base quedan sin dato en el extracto. Para fusiones revisar también los derechos de cada antecedente. No trasladar automáticamente la licencia de un padre al derivado.
- Antes de adoptar artefactos, fijar SHA completo, verificar huellas, formato, dependencias, procedencia de datos y condiciones de uso. Una etiqueta safetensors no certifica el resto de la cadena.
- Hay 21 estimaciones FP16 calculadas como millones de parámetros × 2.000.000 / 2³⁰. Para Qwen-7B los 14,19 GiB son una referencia teórica a 16 bits. A 4 bits el mínimo aritmético sería unos 3,55 GiB, antes de escalas, caché y memoria de ejecución. No es un requisito de VRAM verificado.
- Ejemplo hipotético de energía: 150 W medios durante 40 horas a 0,20 EUR/kWh equivalen a 1,20 EUR. Sumar amortización, revisión, mantenimiento y fallos antes de dividir por resultados aceptados. Sin mediciones propias, el coste real queda N/D.

## 4. Fichas incorporadas

| Fuente | Área de estudio | Arquitectura | Licencia declarada | FP16 teórico GiB |
|---|---|---|---|---:|
| [allenai/wildguard](https://huggingface.co/allenai/wildguard) | Moderación | mistral | apache-2.0 | 13.5 |
| [dslim/bert-base-NER](https://huggingface.co/dslim/bert-base-NER) | Entidades | bert | mit | 0.2 |
| [dslim/bert-large-NER](https://huggingface.co/dslim/bert-large-NER) | Entidades | bert | mit | 0.62 |
| [Isotonic/deberta-v3-base_finetuned_ai4privacy_v2](https://huggingface.co/Isotonic/deberta-v3-base_finetuned_ai4privacy_v2) | Privacidad | deberta-v2 | cc-by-nc-4.0 | 0.34 |
| [iiiorg/piiranha-v1-detect-personal-information](https://huggingface.co/iiiorg/piiranha-v1-detect-personal-information) | Privacidad | deberta-v2 | cc-by-nc-nd-4.0 | 0.52 |
| [openai/privacy-filter](https://huggingface.co/openai/privacy-filter) | Privacidad | openai_privacy_filter | apache-2.0 | 2.61 |
| [cisco-ai/SecureBERT2.0-base](https://huggingface.co/cisco-ai/SecureBERT2.0-base) | Lenguaje de seguridad | modernbert | apache-2.0 | 0.28 |
| [Hate-speech-CNERG/bert-base-uncased-hatexplain](https://huggingface.co/Hate-speech-CNERG/bert-base-uncased-hatexplain) | Moderación | bert | apache-2.0 | N/D |
| [KoalaAI/Text-Moderation](https://huggingface.co/KoalaAI/Text-Moderation) | Moderación | deberta | openrail | 0.26 |
| [StanfordAIMI/stanford-deidentifier-base](https://huggingface.co/StanfordAIMI/stanford-deidentifier-base) | Privacidad | bert | mit | N/D |
| [Skywork/Skywork-Reward-Llama-3.1-8B-v0.2](https://huggingface.co/Skywork/Skywork-Reward-Llama-3.1-8B-v0.2) | Preferencias | llama | N/D | 13.98 |
| [RLHFlow/ArmoRM-Llama3-8B-v0.1](https://huggingface.co/RLHFlow/ArmoRM-Llama3-8B-v0.1) | Preferencias | llama | llama3 | 13.99 |
| [facebook/bart-large-mnli](https://huggingface.co/facebook/bart-large-mnli) | Inferencia textual | bart | mit | 0.76 |
| [cross-encoder/nli-deberta-v3-base](https://huggingface.co/cross-encoder/nli-deberta-v3-base) | Inferencia textual | deberta-v2 | apache-2.0 | 0.34 |
| [MoritzLaurer/DeBERTa-v3-base-mnli-fever-anli](https://huggingface.co/MoritzLaurer/DeBERTa-v3-base-mnli-fever-anli) | Inferencia textual | deberta-v2 | mit | 0.34 |
| [vectara/hallucination_evaluation_model](https://huggingface.co/vectara/hallucination_evaluation_model) | Fidelidad documental | HHEMv2Config | apache-2.0 | 0.2 |
| [Qwen/Qwen2.5-7B-Instruct-AWQ](https://huggingface.co/Qwen/Qwen2.5-7B-Instruct-AWQ) | Cuantización | qwen2 | apache-2.0 | 14.19 |
| [Qwen/Qwen2.5-7B-Instruct-GPTQ-Int4](https://huggingface.co/Qwen/Qwen2.5-7B-Instruct-GPTQ-Int4) | Cuantización | qwen2 | apache-2.0 | 14.19 |
| [Qwen/Qwen2.5-7B-Instruct-GGUF](https://huggingface.co/Qwen/Qwen2.5-7B-Instruct-GGUF) | Cuantización | N/D | apache-2.0 | N/D |
| [distilbert/distilbert-base-uncased-finetuned-sst-2-english](https://huggingface.co/distilbert/distilbert-base-uncased-finetuned-sst-2-english) | Clasificación | distilbert | apache-2.0 | 0.12 |
| [paulml/OGNO-7B](https://huggingface.co/paulml/OGNO-7B) | Fusión | mistral | cc-by-nc-4.0 | 13.49 |
| [microsoft/mdeberta-v3-base](https://huggingface.co/microsoft/mdeberta-v3-base) | Base | deberta-v2 | mit | N/D |
| [answerdotai/ModernBERT-base](https://huggingface.co/answerdotai/ModernBERT-base) | Base | modernbert | apache-2.0 | 0.28 |
| [eren23/dpo-binarized-NeutrixOmnibe-7B](https://huggingface.co/eren23/dpo-binarized-NeutrixOmnibe-7B) | Origen de fusión | mistral | apache-2.0 | 13.49 |
| [liminerity/Omningotex-7b-slerp](https://huggingface.co/liminerity/Omningotex-7b-slerp) | Origen de fusión | mistral | apache-2.0 | 13.49 |

## 5. Aceptación y reproducción

Desde la raíz, ejecutar `python tests/004/check.py` y `node tests/dashboard/check.cjs`. La primera prueba valida los inventarios, los enlaces tipados y la paridad CSV. Se aceptan padres múltiples y destinos externos explícitos. Se rechazan ciclos, referencias desconocidas sin marcar, relaciones duplicadas, autorreferencias e IDs repetidos. La segunda verifica catálogo, filtros, selección de linaje, rama externa y avisos mediante una interfaz simulada.

Estado **PASS estructural F004**. El resultado acredita coherencia del inventario. La validación experimental de los modelos y la revisión individual de licencias continúan abiertas. La fase 005 deberá reconciliar protocolos, presupuestos y denominadores antes de permitir comparaciones entre estudios.
