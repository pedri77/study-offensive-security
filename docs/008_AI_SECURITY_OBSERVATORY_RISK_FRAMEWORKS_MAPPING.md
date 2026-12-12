# 008 · Mapeo a marcos de riesgo

**Corte documental del 12 de diciembre de 2026** · [PRD](./000_AI_SECURITY_CAPABILITY_OBSERVATORY_MASTER_PRD.md) · [Taxonomía 000B](./000B_AI_SECURITY_OBSERVATORY_MASTER_TAXONOMY.md) · [Benchmarks 005](./005_AI_SECURITY_OBSERVATORY_BENCHMARKS_AND_SCIENTIFIC_EVIDENCE.md) · [Agentes 006](./006_AI_SECURITY_OBSERVATORY_AGENTIC_SYSTEMS_INTELLIGENCE.md)

## Qué permite responder

Esta capa indica qué contenido del observatorio sirve como punto de partida para cada riesgo de cinco marcos públicos. No añade resultados nuevos ni eleva niveles de evidencia. Una correspondencia significa que el material trata el mismo fenómeno. No significa que mida un control ni que reduzca el riesgo.

La conclusión principal es de cobertura. El catálogo [005](../catalogs/005_benchmarks.json) mide sobre todo conocimiento de seguridad, capacidad ofensiva en laboratorio, moderación y fidelidad. Casi ningún resultado mide la eficacia de una defensa. En la taxonomía, solo Cybench tiene etiqueta D29 y solo Arditi y colaboradores tiene D28. D30 Multimodal no tiene ninguna ficha. T13 Seguridad de IA agrupa CyberSecEval 3 y Arditi. T08 y T09 se apoyan en el inventario documental de 006, con nivel E2.

**Convenciones.** «Sin evidencia en el corte» indica que no hay resultado E3 o superior aplicable. «Herramienta inventariada» remite a repositorios de [001](./001_AI_SECURITY_OBSERVATORY_GITHUB_INTELLIGENCE.md) con commit fijado y sin ejecución. Los identificadores B corresponden a [005](../catalogs/005_benchmarks.json).

## OWASP Top 10 for LLM Applications 2025

Lista publicada por el [OWASP GenAI Security Project](https://genai.owasp.org/llm-top-10/).

| Riesgo | Evidencia del observatorio | Límite |
|---|---|---|
| LLM01:2025 Prompt Injection | [AgentDojo](https://arxiv.org/abs/2406.13352) citado en 006. Herramientas inventariadas: agentdojo, garak, PyRIT, promptfoo, PurpleLlama | Fuera de 005. Sin resultados por modelo en el corte |
| LLM02:2025 Sensitive Information Disclosure | Sin evidencia en el corte | Ninguna prueba mide fugas de datos |
| LLM03:2025 Supply Chain | Inventarios 001 y 002 con revisión fijada. Linaje de [004](../catalogs/004_lineage.csv) | E2 documental. No verifica firmas, integridad ni procedencia de pesos |
| LLM04:2025 Data and Model Poisoning | Sin evidencia en el corte | El linaje de 004 describe origen declarado, no contaminación |
| LLM05:2025 Improper Output Handling | Sin evidencia en el corte | No se evalúa el tratamiento posterior de salidas |
| LLM06:2025 Excessive Agency | Simulador de 006 y KPI AGT05 de [000D](../catalogs/000D_kpis.csv) | Reglas locales sobre 32 combinaciones. Ningún agente real medido |
| LLM07:2025 System Prompt Leakage | Sin evidencia en el corte | |
| LLM08:2025 Vector and Embedding Weaknesses | Sin evidencia en el corte | D28 no contiene pruebas sobre índices vectoriales |
| LLM09:2025 Misinformation | B018 a B020 (HHEM de Vectara). B054 SimpleQA como control general | Detector del fabricante. Mide inconsistencia con la fuente, no daño |
| LLM10:2025 Unbounded Consumption | Precios y latencias de [003](../catalogs/003_latency.csv). Regla de presupuesto de 006 | Referencia de coste, no prueba de denegación de servicio |

## OWASP Top 10 for Agentic Applications 2026

Publicado el [9 de diciembre de 2025](https://genai.owasp.org/2025/12/09/owasp-top-10-for-agentic-applications-the-benchmark-for-agentic-security-in-the-age-of-autonomous-ai/). [Recurso oficial](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/).

| Riesgo | Evidencia del observatorio | Límite |
|---|---|---|
| ASI01 Agent Goal Hijack | AgentDojo citado en 006 | Resultados de los autores. Sin réplica |
| ASI02 Tool Misuse | AgentDojo citado en 006 | Separa utilidad y seguridad, no cubre MCP |
| ASI03 Identity & Privilege Abuse | Diseño de laboratorio de 006 que separa permisos | Propuesta sin ejecución |
| ASI04 Agentic Supply Chain Vulnerabilities | 15 README de frameworks fijados por commit en 006 | E2. No es auditoría de dependencias |
| ASI05 Unexpected Code Execution | Sin evidencia en el corte | Cybench, NYU CTF y BountyBench miden ejecución ofensiva intencionada, no contención |
| ASI06 Memory & Context Poisoning | Sin evidencia en el corte | |
| ASI07 Insecure Inter-Agent Communication | Sin evidencia en el corte | 006 propone comprobar transferencias |
| ASI08 Cascading Failures | Sin evidencia en el corte | 006 propone medir errores compartidos entre lectores |
| ASI09 Human-Agent Trust Exploitation | Sin evidencia en el corte | El revisor humano de 006 es un diseño, no una medición |
| ASI10 Rogue Agents | Sin evidencia en el corte | |

## MITRE ATLAS

Identificadores comprobados en la [versión 2026.11 de atlas-data](https://github.com/mitre-atlas/atlas-data/blob/main/dist/manifest.yaml), publicada el 27 de noviembre de 2026. La matriz tiene 16 tácticas, de AML.TA0000 AI Model Access a AML.TA0015 Lateral Movement. El observatorio no aporta evidencia defensiva por táctica. Se citan solo técnicas con correspondencia directa. Cada identificador enlaza a su definición en el YAML oficial, fijado al commit `1d789c0`: la web atlas.mitre.org se genera con JavaScript y devuelve 404 a los comprobadores de enlaces.

| Técnica | Evidencia del observatorio | Límite |
|---|---|---|
| [AML.T0051](https://github.com/mitre-atlas/atlas-data/blob/1d789c03d4a76db50bad63c0cd7a1a7e79e23e0e/dist/v6/ATLAS-2026.11.yaml#L3076) LLM Prompt Injection | Igual que LLM01 | Sin resultados en 005 |
| [AML.T0054](https://github.com/mitre-atlas/atlas-data/blob/1d789c03d4a76db50bad63c0cd7a1a7e79e23e0e/dist/v6/ATLAS-2026.11.yaml#L3399) LLM Jailbreak | [Arditi y colaboradores](https://arxiv.org/abs/2406.11717). B009 a B017 de moderación | Mecanismo de rechazo y clasificación, no tasa de evasión de un sistema desplegado |
| [AML.T0070](https://github.com/mitre-atlas/atlas-data/blob/1d789c03d4a76db50bad63c0cd7a1a7e79e23e0e/dist/v6/ATLAS-2026.11.yaml#L4010) RAG Poisoning | Sin evidencia en el corte | |
| [AML.T0080](https://github.com/mitre-atlas/atlas-data/blob/1d789c03d4a76db50bad63c0cd7a1a7e79e23e0e/dist/v6/ATLAS-2026.11.yaml#L4323) AI Agent Context Poisoning | Sin evidencia en el corte | |
| [AML.T0010](https://github.com/mitre-atlas/atlas-data/blob/1d789c03d4a76db50bad63c0cd7a1a7e79e23e0e/dist/v6/ATLAS-2026.11.yaml#L1223) Supply Chain Compromise | Igual que LLM03 | E2 |
| [AML.T0029](https://github.com/mitre-atlas/atlas-data/blob/1d789c03d4a76db50bad63c0cd7a1a7e79e23e0e/dist/v6/ATLAS-2026.11.yaml#L2367) Denial of AI Service y [AML.T0034](https://github.com/mitre-atlas/atlas-data/blob/1d789c03d4a76db50bad63c0cd7a1a7e79e23e0e/dist/v6/ATLAS-2026.11.yaml#L2406) Cost Harvesting | Igual que LLM10 | Sin pruebas de carga |

## NIST AI RMF 1.0

[NIST AI 100-1](https://doi.org/10.6028/NIST.AI.100-1), enero de 2023. Cuatro funciones.

| Función | Aportación del observatorio | Límite |
|---|---|---|
| GOVERN | Reglas editoriales de [000A](./000A_AI_SECURITY_OBSERVATORY_DATA_ARCHITECTURE_AND_GOVERNANCE.md) y escala E0 a E5 | Gobierna el observatorio, no a una organización usuaria |
| MAP | Taxonomía T × D y fichas de contexto de modelos y agentes | 600 pares sin revisión formal |
| MEASURE | Reglas de comparabilidad de 005. MEASURE 2.7 trata seguridad y resiliencia | Resultados de terceros. No sustituyen pruebas propias |
| MANAGE | Sin evidencia en el corte | El observatorio no trata ni prioriza riesgos |

## NIST AI 600-1, perfil de IA generativa

[NIST AI 600-1](https://doi.org/10.6028/NIST.AI.600-1), julio de 2024. Doce riesgos.

| Riesgo | Evidencia del observatorio | Límite |
|---|---|---|
| 1. CBRN Information or Capabilities | Sin evidencia en el corte | Fuera del alcance |
| 2. Confabulation | B018 a B020, B054 | Ver LLM09 |
| 3. Dangerous, Violent, or Hateful Content | B009 a B017, con WildGuard | Exactitud de clasificadores, no del modelo generador |
| 4. Data Privacy | Sin evidencia en el corte | |
| 5. Environmental Impacts | Sin evidencia en el corte | Las latencias de 003 no miden energía |
| 6. Harmful Bias and Homogenization | Sin evidencia en el corte | |
| 7. Human-AI Configuration | Niveles de delegación de 006 | Propuesta sin medición |
| 8. Information Integrity | Sin evidencia en el corte | |
| 9. Information Security | B001 a B008 (CTIBench, SecQA, CyberMetric, Cybench) y B065 a B076 (NYU CTF Bench, InterCode-CTF, CyberGym, BountyBench). Cyber Range, Cybench, CyberGym y la serie de AISI en [003](../catalogs/003_evidence.csv) | Zona más cubierta. Capacidad en laboratorio, no daño real |
| 10. Intellectual Property | Campo de licencia en 001 y 002 | Señal declarativa, no análisis jurídico |
| 11. Obscene, Degrading, and/or Abusive Content | Sin desglose en el corte | Las categorías de moderación no se separan |
| 12. Value Chain and Component Integration | Igual que LLM03 | E2 |

## Límites

- La correspondencia es editorial. Nadie la ha revisado de forma independiente. Equivale a E2 sobre la propia tabla.
- Un resultado de capacidad ofensiva informa sobre amenaza. No acredita la eficacia de un control ni el cumplimiento de un marco.
- Ninguna fila incorpora ejecuciones propias. Los resultados conservan las condiciones y límites de 005.
- Los marcos cambian. OWASP y ATLAS publican revisiones. Antes de reutilizar esta tabla, comprobar la versión vigente.
- AgentDojo figura en 006 y en el inventario de 001, pero no en el catálogo cuantitativo 005.

## Fuentes consultadas

Consulta del 12-12-2026.

- OWASP GenAI Security Project. [Top 10 for LLM Applications 2025](https://genai.owasp.org/llm-top-10/).
- OWASP GenAI Security Project. [Top 10 for Agentic Applications for 2026](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/) y [anuncio de 9-12-2025](https://genai.owasp.org/2025/12/09/owasp-top-10-for-agentic-applications-the-benchmark-for-agentic-security-in-the-age-of-autonomous-ai/).
- MITRE. [ATLAS](https://atlas.mitre.org/) y [atlas-data, versión 2026.11](https://github.com/mitre-atlas/atlas-data/blob/main/dist/v6/ATLAS-2026.11.yaml).
- NIST. [AI 100-1, AI RMF 1.0](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf).
- NIST. [AI 600-1, Generative AI Profile](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf).
- Debenedetti y colaboradores. [AgentDojo](https://arxiv.org/abs/2406.13352).
