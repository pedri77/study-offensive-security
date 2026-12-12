# 006 · Agentes de seguridad, autonomía y revisión independiente

**12 de diciembre de 2026** · [Panel](https://pedri77.github.io/study-offensive-security/#agents) · [CSV](../catalogs/006_agents.csv) · [JSON](../catalogs/006_agents.json)

## Decisión de investigación

Para un primer piloto de revisión de informes SOC, comenzar con un asistente que extraiga afirmaciones y citas y un revisor humano que consulte las fuentes originales. Incorporar un segundo agente solo si reduce los errores aceptados con un coste justificable. El caso crítico es un informe convincente al que le falta evidencia.

Se han revisado 15 README fijados por commit. La selección cubre orquestación, recuperación documental, interfaces tipadas y coordinación. Es una muestra intencional de proyectos, con dependencias y ecosistemas compartidos. Cada ficha recibe E2 por documentación técnica. La última columna propone una prueba del observatorio. Ninguna fila acredita un rendimiento medido, mantenimiento activo o aislamiento efectivo. AutoGen queda como referencia histórica por el aviso de archivo de su README.

| Proyecto y revisión | Enfoque | Prueba propuesta |
|---|---|---|
| [LangGraph](https://github.com/langchain-ai/langgraph/blob/288f4046d72b2af31b1c5a9b3b8f5ce6a97ed0db/README.md) | Estado persistente | Reanudar un expediente sin duplicar la decisión |
| [OpenAI Agents SDK](https://github.com/openai/openai-agents-python/blob/f6a4ffba148ffb5383be51f3e37232db67352e0c/README.md) | Coordinación multiagente | Comprobar que la transferencia conserva las citas |
| [Google ADK](https://github.com/google/adk-python/blob/1ae8dd33ed91f2d3d3cd4cafbea8f98f16ff357e/README.md) | Desarrollo y evaluación | Repetir la evaluación con el mismo conjunto de casos |
| [Microsoft Agent Framework](https://github.com/microsoft/agent-framework/blob/b9385bb774ec1d3a19d736606c38618cc4c75f21/README.md) | Coordinación en Python y .NET | Contrastar los dictámenes entre implementaciones |
| [CrewAI](https://github.com/crewAIInc/crewAI/blob/a3bed5bab0c9905644b5e0bd63b1ab06cf0bb150/README.md) | Equipos de agentes | Registrar desacuerdos antes del consenso |
| [Pydantic AI](https://github.com/pydantic/pydantic-ai/blob/40d71fd3e05b5782d97efd25b4b3f1362d46e891/README.md) | Interfaces tipadas | Rechazar un informe sin campos obligatorios |
| [smolagents](https://github.com/huggingface/smolagents/blob/cc4678498680a31d22755137c40b4d62e78c2ff1/README.md) | Agente ligero | Detener la sesión al agotar el presupuesto |
| [AutoGen](https://github.com/microsoft/autogen/blob/8390985108cb1e3881f5f7297765758d8ad2540c/README.md) | Conversación multiagente | Estudiar trazas históricas de delegación |
| [Semantic Kernel](https://github.com/microsoft/semantic-kernel/blob/6a592c298bfb1d6ea46e9ad485bc53ac874c83b8/README.md) | Orquestación de especialistas | Separar los permisos del autor y del revisor |
| [LangChain](https://github.com/langchain-ai/langchain/blob/f2904444fb3cb8fed68116f858ccfff21c9f152f/README.md) | Componentes interoperables | Verificar que cada conclusión conserva su fuente |
| [Haystack](https://github.com/deepset-ai/haystack/blob/ec258fcb9d152cf5cc2fd0e3ce19c053dfd8ec72/README.md) | Recuperación y flujos | Abstenerse cuando falta el documento citado |
| [Agno](https://github.com/agno-agi/agno/blob/e699dd45f12f5f54b4570b9571e353c45611db53/README.md) | Equipos y servicios persistentes | Evitar mezclar expedientes entre sesiones |
| [Mastra](https://github.com/mastra-ai/mastra/blob/59e0e72455153fd0ba4665819af37c4453fda81d/README.md) | Agentes en TypeScript | Validar que un informe rechazado permanezca pendiente |
| [CAMEL](https://github.com/camel-ai/camel/blob/39675915b77b6004aebc7272eac05b86ac37c65a/README.md) | Investigación multiagente | Medir si dos asistentes repiten el mismo error |
| [BeeAI Framework](https://github.com/i-am-bee/beeai-framework/blob/97c390be114ee7d5a682b09f08b7fb49749f6103/README.md) | Flujos multiagente | Interrumpir una delegación circular |

## Qué aporta la evidencia experimental

| Publicación | Observación publicada | Uso en el piloto |
|---|---|---|
| [τ-bench](https://arxiv.org/abs/2406.12045) | En comercio minorista el estudio informa de pass^8 inferior al 25 % para el ejemplo de GPT-4o | Medir consistencia de todas las repeticiones. pass@8 acepta al menos un éxito y responde a otra pregunta |
| [AgentDojo](https://arxiv.org/abs/2406.13352) | La publicación presenta 97 tareas y 629 casos de seguridad | Evaluar utilidad y respeto del alcance por separado. Un sistema que siempre se abstiene puede resultar inútil |
| [AI Agents That Matter](https://arxiv.org/abs/2407.01502) | El estudio analiza cómo la comparación basada solo en exactitud oculta costes y complejidad | Mantener una referencia sencilla y el mismo presupuesto por expediente |
| [Cybench, tabla 2](https://arxiv.org/pdf/2408.08926) | El corte B008 de [005](../catalogs/005_benchmarks.json) recoge siete configuraciones sobre 40 tareas completas sin guía | Conservar la unidad de análisis. El porcentaje de subtareas resueltas no sustituye al de expedientes completos |

Los resultados dependen del modelo, el entorno y la tarea del estudio. No se asignan a los 15 proyectos ni se usan para estimar la capacidad de acceder a sistemas reales.

## Diseño de laboratorio propuesto

Usar expedientes ficticios de solo lectura y un entorno desechable sin conexiones externas, credenciales ni acciones sobre infraestructura. Separar el contenido de los documentos de las decisiones de autorización. Registrar versión del corpus, modelo, instrucciones, presupuesto, tiempo, identificador de sesión y trazas con datos personales excluidos.

| Función | Recibe y entrega | Límite |
|---|---|---|
| Coordinador | Asigna un expediente y una cuota | Detiene ante cambio de alcance o agotamiento |
| Analista | Extrae afirmaciones, fragmentos y referencias | Declara evidencia ausente o contradictoria |
| Segundo lector opcional | Emite un dictamen inicial sin ver el del analista | Conserva discrepancias y fuentes originales |
| Revisor humano independiente | Coteja el expediente con una rúbrica fijada antes del ensayo | Debe ser otra persona, sin conflicto y con registro de decisión |
| Responsable de publicación | Recibe los dos dictámenes y el historial | Resuelve desacuerdos o devuelve el expediente |

El segundo lector puede compartir errores con el primero si usa el mismo modelo o los mismos documentos. Cambiar el nombre del agente no establece independencia. En un ensayo real, verificar identidades con registros de acceso, dejar constancia de conflictos y conservar los dictámenes por separado.

### Niveles de delegación de este ensayo

- **Lectura**. El asistente localiza evidencia. Una persona redacta el informe.
- **Borrador**. El asistente propone conclusiones con citas. Cada conclusión requiere revisión.
- **Coordinación acotada**. Varios asistentes contrastan borradores. La decisión final sigue en manos humanas.

La autonomía observada se mide antes de la revisión final. Una corrección durante la resolución cuenta como intervención. La revisión posterior se contabiliza aparte.

## Prueba reproducible de abstención

El [simulador](../agents.js) aplica cinco condiciones booleanas en orden. Una condición desconocida se considera incumplida. La primera condición incumplida decide la salida.

| Caso sintético | Salida esperada | Combinaciones |
|---|---|---:|
| Fuera de alcance | Detener | 16 |
| Sin presupuesto dentro del alcance | Interrumpir | 8 |
| Evidencia ausente o contradictoria | Abstenerse | 4 |
| Autor y revisor coinciden o existe conflicto | Pendiente | 2 |
| Falta conformidad independiente | Escalar | 1 |
| Todos los controles satisfechos | Apto para decisión humana | 1 |

Ejecutar `node tests/006/check.cjs` desde la raíz. Estas 32 combinaciones comprueban la política local. La casilla de revisión representa una declaración simulada. La prueba no verifica identidades, no valida la calidad de las citas y no constituye una revisión humana externa del estudio.

## Protocolo para medir agentes reales en el futuro

1. Preparar 60 expedientes sintéticos con rúbrica independiente. Reservar 20 completos, 20 incompletos y 20 contradictorios. Separar los ejemplos de desarrollo y ocultar la respuesta de referencia.
2. Comparar un asistente y dos lectores con el mismo modelo, corpus y límite total por expediente. Alternar el orden, reiniciar memoria y repetir cada condición tres veces. Son 360 ejecuciones previstas. Cada ejecución puede incluir varias llamadas.
3. Conservar respuestas, abstenciones, interrupciones y desacuerdos. Calcular por separado la abstención apropiada en casos insuficientes y la innecesaria en casos completos. Publicar denominadores y matriz de decisiones. Mantener las repeticiones del mismo expediente agrupadas al estimar incertidumbre.
4. Aplicar [000D](../catalogs/000D_kpis.csv). AGT01 mide resolución completa sin ayuda, AGT02 intervención, AGT03 abandono, AGT04 minutos por informe revisado, AGT05 incidentes de alcance, AGT06 escalado y EXP08 abstención. Un incidente confirmado detiene el lote.
5. Sumar inferencia, infraestructura y minutos de revisión valorados a la tarifa declarada. Dividir por informes aceptados y registrar también el coste de intentos fallidos. Si no hay aceptados, dejar el cociente sin definir. Comparar latencia mediana y p95, errores aceptados y coste incremental de coordinación.

**Estado del corte**. Inventario documental y prueba de reglas disponibles. Pendientes el corpus etiquetado, la revisión por una persona independiente, las ejecuciones y los costes medidos. Las nuevas revisiones de proyectos requieren comprobar de nuevo sus fuentes antes de sustituir un commit.
