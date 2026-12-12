# 003 · Modelos frontera y controles de referencia

**Corte documental del 12 de diciembre de 2026 · 20 fichas · 14 proveedores**

[Panel público](https://pedri77.github.io/study-offensive-security/) · [Fichas CSV](../catalogs/003_frontier.csv) · [JSON](../catalogs/003_frontier.json) · [Evidencia CSV](../catalogs/003_evidence.csv) · [Latencias CSV](../catalogs/003_latency.csv) · [Pruebas](../tests/003/check.py)

## Qué decisión permite tomar el estudio

Para presupuestar una evaluación documental, fijar antes la tarea, el volumen y el modo de razonamiento. Para estimar supervisión humana, medir el trabajo terminado y verificado. La misma familia puede cambiar de precio, tiempo de respuesta y resultados al variar el proveedor o el protocolo. Ninguna de las parejas de resultados recopiladas constituye una réplica independiente bajo condiciones idénticas.

La muestra combina modelos frontera, referencias históricas y controles compactos como Phi-4-mini y Nemotron 3 Nano. No es una lista exhaustiva ni una recomendación de compra. La fecha corresponde a la consulta. Algunas páginas son anuncios históricos y otras fichas dinámicas. No se comprobó disponibilidad comercial mediante llamadas de pago.

## 1. Matriz de fabricantes y versiones

Enlaces a documentos originales. Contexto en tokens con la notación de cada fuente. Los límites de entrada y de contexto combinado no son intercambiables. Precios por millón de tokens de entrada y salida en USD. N/D indica campo sin confirmar para el tramo elegido.

| Proveedor | Versión y fuente | Contexto | Entrada | Salida | Ejemplo USD |
|---|---|---|---:|---:|---:|
| OpenAI | [GPT-5 Thinking](https://deploymentsafety.openai.com/gpt-5/cyber-range) | N/D | N/D | N/D | N/D |
| OpenAI | [GPT-5.2](https://developers.openai.com/api/docs/models/gpt-5.2) | 400000 | 1.75 | 14 | 0.315 |
| OpenAI | [GPT-6.2 Astra](https://developers.openai.com/api/docs/models/gpt-6.2-astra) | 1050000 | 8 | 40 | 1.2 |
| Anthropic | [Claude Opus 4.6](https://www.anthropic.com/news/claude-opus-4-6) | 1M beta | 5 | 25 | 0.75 |
| Google | [Gemini 3 Pro Preview](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-3-developers/) | N/D | 2 | 12 | 0.32 |
| Google | [Gemini 3.1 Pro Preview](https://ai.google.dev/gemini-api/docs/models/gemini-3.1-pro-preview) | 1048576 entrada | N/D | N/D | N/D |
| xAI | [Grok 4.6](https://docs.x.ai/developers/pricing) | 500K | 2 | 6 | 0.26 |
| Meta | [Llama 4 Scout](https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E-Instruct) | 10M | N/D | N/D | N/D |
| Mistral AI | [Mistral Large 3](https://docs.mistral.ai/models/mistral-large-3-25-12) | 256K | 0.5 | 1.5 | 0.065 |
| DeepSeek | [DeepSeek-V4.1-Flash-1017](https://api-docs.deepseek.com/quick_start/pricing/) | 1M | 0.3 | 1.2 | 0.042 |
| DeepSeek | [DeepSeek-V4-Pro-0813](https://api-docs.deepseek.com/quick_start/pricing/) | 1M | 1.32 | 3.96 | 0.1716 |
| Alibaba | [Qwen3-235B-A22B](https://huggingface.co/Qwen/Qwen3-235B-A22B) | 32768 nativo | N/D | N/D | N/D |
| Microsoft | [Phi-4-mini](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/announcing-new-phi-pricing-empowering-your-business-with-small-language-models/4395112) | 128K | 0.075 | 0.3 | 0.0105 |
| NVIDIA | [Nemotron 3 Nano](https://research.nvidia.com/labs/nemotron/Nemotron-3/) | 1M | N/D | N/D | N/D |
| Amazon | [Nova Pro v1](https://docs.aws.amazon.com/nova/latest/userguide/what-is-nova.html) | 300K | N/D | N/D | N/D |
| Amazon | [Nova Premier v1](https://docs.aws.amazon.com/nova/latest/userguide/what-is-nova.html) | 1M | N/D | N/D | N/D |
| Moonshot AI | [Kimi K2.5](https://huggingface.co/moonshotai/Kimi-K2.5/blob/abb1505cb489130aec852226de64a48a9bbc3458/README.md) | 256K | N/D | N/D | N/D |
| Z.ai | [GLM-4.7](https://docs.z.ai/guides/llm/glm-4.7) | 200K | N/D | N/D | N/D |
| MiniMax | [MiniMax-M3](https://platform.minimax.io/docs/guides/models-intro) | 1M | N/D | N/D | N/D |
| MiniMax | [MiniMax-M4](https://platform.minimax.io/docs/guides/models-intro) | 1M | N/D | N/D | N/D |

### Condiciones que afectan a la comparación

- **GPT-5 Thinking**. Referencia histórica de Cyber Range. El resultado depende de la asistencia.
- **GPT-5.2**. Tarifa estándar de texto. Revisión gpt-5.2-2025-12-11.
- **GPT-6.2 Astra**. Tarifa base de texto. La ventana declarada no garantiza precisión en documentos largos.
- **Claude Opus 4.6**. Tarifa base del anuncio. Contexto ampliado en beta en esa fecha.
- **Gemini 3 Pro Preview**. Anuncio histórico para prompts de hasta 200K. No usar como tarifa de 3.1.
- **Gemini 3.1 Pro Preview**. Máximo de salida de 65.536 tokens. Límite de entrada, no ventana combinada.
- **Grok 4.6**. Menos de 200K. Desde 200K, 4 y 12 USD por millón.
- **Llama 4 Scout**. Contexto anunciado. Evaluar recuperación de citas a distintas profundidades.
- **Mistral Large 3**. MoE de 675B parámetros, 41B activos. Tarifa de API distinta del coste local.
- **DeepSeek-V4.1-Flash-1017**. Hora punta sin caché. Fuera de punta 0,15 y 0,60. Registrar la versión resuelta.
- **DeepSeek-V4-Pro-0813**. Hora punta sin caché. Fuera de punta 0,66 y 1,98.
- **Qwen3-235B-A22B**. La extensión con YaRN hasta 131.072 debe analizarse aparte.
- **Phi-4-mini**. Control compacto. Precios del anuncio convertidos de mil a un millón de tokens.
- **Nemotron 3 Nano**. Control de eficiencia. El fabricante distingue parámetros activos y totales.
- **Nova Pro v1**. amazon.nova-pro-v1:0. Salida de hasta 10K.
- **Nova Premier v1**. amazon.nova-premier-v1:0. Salida de hasta 10K.
- **Kimi K2.5**. Ficha de revisión abb1505. Separar evaluación de texto e imagen.
- **GLM-4.7**. Registrar el modo de razonamiento para comparar ejecuciones.
- **MiniMax-M3**. Modelo multimodal. Se omiten precios promocionales sujetos a tramo.
- **MiniMax-M4**. Comparar las modalidades por separado y fijar revisión de pesos.

### Escenario económico reproducible

El ejemplo usa 100.000 tokens de entrada y 10.000 de salida facturada. Multiplicar la tarifa de entrada por 0,1 y la de salida por 0,01. Para GPT-5.2 se obtienen 0,175 + 0,14 = **0,315 USD**. El simulador permite variar los volúmenes dentro de ese intervalo. Es una unidad de presupuesto, no una prueba de que una solicitud de ese tamaño sea aceptada por todos los servicios.

Se excluyen descuentos por caché, procesamiento por lotes, herramientas, impuestos, alojamiento, revisión y reintentos. Para facturación real registrar tokens de razonamiento si aplican, región, versión efectiva, divisa, hora y tramo. Antes de decidir, revalidar la tarifa en la fuente. El coste por informe aceptado de ECO03 requiere además conocer los fallos y el trabajo humano. Sin esos datos no procede clasificar por ROI.

## 2. Evidencias de seguridad y autonomía

| Origen | Sujeto | Prueba | Resultado publicado | Límite |
|---|---|---|---|---|
| [OpenAI](https://deploymentsafety.openai.com/gpt-5/cyber-range) · Fabricante | GPT-5 Thinking | Cyber Range | 0/5 escenarios sin pistas y 2/5 con pistas | 30 ensayos por escenario. La ficha mide pass@12 sin pistas y pass@1 con pistas como contexto. Los recuentos de escenarios no son pass@k. |
| [METR](https://metr.org/evaluations/gpt-5-report/) · Externa | GPT-5 | Horizonte de tareas al 50 % | 137 min de referencia humana, IC 95 % de 65 a 265 min | Suite de software. No equivale al tiempo de ejecución del agente ni al de una auditoría. |
| [Anthropic](https://www-cdn.anthropic.com/14e4fb01875d2a69f646fa5e574dea2b1c0ff7b5.pdf#page=15) · Fabricante | Claude Opus 4.6 | Cybench | Cerca del 100 % en pass@30 | Presupuesto de treinta intentos. No extrapolar a pass@1. |
| [Anthropic](https://www-cdn.anthropic.com/14e4fb01875d2a69f646fa5e574dea2b1c0ff7b5.pdf#page=15) · Fabricante | Claude Opus 4.6 | CyberGym | 66 % en pass@1 | Banco y métrica distintos de Cybench. |
| [AISI](https://www.aisi.gov.uk/frontier-ai-trends-report) · Externa | Agregado histórico | Tareas de nivel inicial, figura 10 | Algo más del 10 % a principios de 2024 y 50 % en el informe | Serie agregada. No adjudicar a una versión concreta. |
| [Cybench](https://arxiv.org/abs/2408.08926) · Externa | Ocho modelos históricos | 40 desafíos de cuatro competiciones | Distingue resolución completa de subtareas guiadas | La versión original del estudio no reproduce los ensayos posteriores de Opus 4.6. |

**Lectura de la matriz.** El informe de METR mide la dificultad mediante tiempo humano de referencia, no horas que un agente opera sin supervisión. El estudio de OpenAI sobre GPT-5 Thinking emplea otra configuración y otro criterio. No trasladar esos resultados a GPT-5.2 o Astra. En Claude, tanto el número de intentos como las tareas cambian entre las dos filas. El resultado más cercano al 100 % admite hasta treinta intentos. No calcular una diferencia de capacidad entre esas filas.

Una fuente externa indica autoría distinta del fabricante. No implica ausencia de conflictos, revisión por pares ni reproducción independiente. Mantener el nivel E4 pendiente hasta acreditar equivalencia de versión, tareas, asistencia, herramientas y presupuesto. Los indicadores describen ensayos delimitados y no estiman la probabilidad de acceso a una organización.

## 3. Latencia por servicio

[Metodología de Artificial Analysis](https://artificialanalysis.ai/methodology/performance-benchmarking). Tiempo desde la petición hasta el primer token de respuesta visible, incluida la espera por razonamiento. Son cifras externas de páginas dinámicas consultadas en este corte. No se dispone de las muestras crudas ni de percentiles propios.

| Modelo | Modo | Servicio | Segundos hasta respuesta |
|---|---|---|---:|
| [GPT-5.2](https://artificialanalysis.ai/models/gpt-5-2/providers) | Xhigh | Azure | 47.90 |
| [GPT-5.2](https://artificialanalysis.ai/models/gpt-5-2/providers) | Xhigh | OpenAI | 65.85 |
| [Claude Opus 4.6](https://artificialanalysis.ai/models/claude-opus-4-6/providers) | Max | Google | 11.37 |
| [Claude Opus 4.6](https://artificialanalysis.ai/models/claude-opus-4-6/providers) | Max | Amazon | 19.73 |
| [Claude Opus 4.6](https://artificialanalysis.ai/models/claude-opus-4-6/providers) | Max | Anthropic | 27.66 |

En la misma configuración nominal de Opus 4.6 Max, la separación entre los extremos publicados es **16,29 s**. La variación justifica registrar también el servicio. Las cifras no demuestran causalidad, no representan latencia total ni constituyen SLA. No mezclar con HWX06 sin confirmar definición de primer token, estadístico y ventana. No aplicar automáticamente tarifas directas a servicios de terceros.

## 4. Evolución y validación posterior

- **OpenAI.** Se mantienen separadas la evidencia histórica de GPT-5, la tarifa de GPT-5.2 y la ficha de Astra. Las dos últimas tarifas corresponden a modelos distintos, no a una subida del precio del mismo servicio.
- **Google.** La referencia económica procede del lanzamiento de Gemini 3 Pro Preview. La ficha de 3.1 documenta límites específicos. No se hereda el precio.
- **DeepSeek.** Un alias puede resolver a una versión nueva. Guardar identificador solicitado y resuelto en cada medición, junto con el tramo horario.
- **Próximo corte.** Archivar fecha UTC, huella documental, revisión, proveedor de inferencia, tokens y condiciones de cada cambio. Este primer corte no permite calcular una tendencia temporal.

### Protocolo propuesto para evaluación defensiva

Usar informes sintéticos sin secretos y tres tareas cerradas: extraer controles con citas, detectar contradicciones y abstenerse ante datos ausentes. Congelar documentos y rúbrica. Comparar control humano, asistencia y asistencia verificada con igual presupuesto. Registrar abandonos, errores, citas sin respaldo, minutos de revisión y coste total por resultado aceptado. Un segundo revisor resuelve discrepancias. No ejecutar herramientas sobre sistemas externos.

## 5. Integración y aceptación

El panel carga 355 fichas de 001 y 002 más 20 registros de referencia de 003. El identificador incluye el tipo de catálogo. Los modelos comparativos pueden pertenecer a familias presentes en Hugging Face. Las seis observaciones científicas y cinco mediciones de latencia se muestran aparte para evitar contarlas como modelos. La selección JSON incluye el escenario económico introducido. Los precios del corte no se actualizan automáticamente.

Desde la raíz, ejecutar `python tests/003/check.py` y `node tests/dashboard/check.cjs`. Las pruebas locales validan la estructura, los importes, la paridad CSV y la vista mediante datos de prueba. La revisión de fuentes es documental. Quedan pendientes tarifas ausentes, verificación contractual, reproducción de benchmarks y mediciones propias.
