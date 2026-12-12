# 009 · Evidencia para obligaciones regulatorias

**Corte documental del 12 de diciembre de 2026** · [PRD](./000_AI_SECURITY_CAPABILITY_OBSERVATORY_MASTER_PRD.md) · [Benchmarks 005](./005_AI_SECURITY_OBSERVATORY_BENCHMARKS_AND_SCIENTIFIC_EVIDENCE.md) · [Mapeo 008](./008_AI_SECURITY_OBSERVATORY_RISK_FRAMEWORKS_MAPPING.md)

## Alcance

Este documento indica qué material del observatorio puede incorporarse como soporte documental a cuatro marcos normativos. El observatorio no es una certificación, no sustituye las pruebas de la entidad obligada y no constituye asesoramiento jurídico. La aplicabilidad de cada norma depende del tipo de entidad, del sector y de la función del sistema. Esa determinación corresponde a la propia organización y a sus asesores.

El material reutilizable es de dos tipos. Primero, resultados E3 publicados por terceros sobre capacidad ofensiva, moderación y fidelidad, recogidos en [005](../catalogs/005_benchmarks.json) y [003](../catalogs/003_evidence.csv). Segundo, inventarios E2 con revisión fijada por commit en [001](../catalogs/001_github.csv), [004](../catalogs/004_lineage.csv) y [006](../catalogs/006_agents.csv). Ninguno de los dos describe los sistemas de una organización concreta.

## Fechas verificadas

| Norma | Hito | Fecha | Fuente |
|---|---|---|---|
| Reglamento (UE) 2024/1689 | Publicación en el DO | 12-07-2024 | [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2024/1689/oj/spa) |
| Reglamento (UE) 2024/1689 | Capítulo V, modelos de uso general, incluido el art. 55 | 02-08-2025 | Art. 113, letra b) |
| Reglamento (UE) 2024/1689 | Alto riesgo del art. 6.2 y anexo III, incluido el art. 15 | 02-12-2027 | Art. 113 modificado por el [Reglamento (UE) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/spa) |
| Reglamento (UE) 2024/1689 | Alto riesgo del art. 6.1 y anexo I | 02-08-2028 | Ídem |
| Reglamento (UE) 2026/1744 | Ómnibus digital sobre IA, publicación en el DO, serie L | 24-07-2026 | [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/spa) |
| Reglamento (UE) 2026/1744 | Entrada en vigor, a los tres días de la publicación | 27-07-2026 | Art. 4 |
| Directiva (UE) 2022/2555 | Aplicación de las medidas nacionales | 18-10-2024 | [Art. 41](https://eur-lex.europa.eu/eli/dir/2022/2555/oj/spa) |
| Reglamento (UE) 2022/2554 | Aplicación | 17-01-2025 | [Art. 64](https://eur-lex.europa.eu/eli/reg/2022/2554/oj/spa) |
| Real Decreto 311/2022 | Texto consolidado, última actualización | 06-11-2024 | [BOE-A-2022-7191](https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191) |

El texto original del art. 113 fijaba el 2 de agosto de 2026 para el régimen general de alto riesgo. El Ómnibus aplazó esa fecha. Cualquier documento anterior a julio de 2026 que cite el 2 de agosto de 2026 para el art. 15 está desactualizado.

**Contrastado con el Diario Oficial el 12-12-2026.** Texto en español del DO L 2026/1744. El art. 1, punto 40, da la nueva redacción del art. 113, párrafo tercero, letra c): el capítulo III, secciones 1 a 3, se aplica desde el 02-12-2027 (art. 6.2 y anexo III) y desde el 02-08-2028 (art. 6.1 y anexo I). El Ómnibus no modifica los arts. 9, 15 ni 55. Sí añade un apartado 3 al art. 42: un sistema de alto riesgo que entre en el ámbito del Reglamento (UE) 2024/2847 (Ley de Ciberresiliencia) y cumpla su art. 12.1 se presume conforme con los requisitos de ciberseguridad del art. 15. Otras fechas del Ómnibus que no afectan a esta tabla: el art. 50.2 obliga desde el 02-12-2026 a los sistemas ya comercializados antes del 02-08-2026, y los sistemas de alto riesgo de autoridades públicas tienen de plazo hasta el 02-08-2030.

## Reglamento de IA

| Obligación | Aportación del observatorio | Qué no acredita |
|---|---|---|
| Art. 9, apartados 6 a 8. Pruebas del sistema de alto riesgo con parámetros y umbrales definidos previamente | Reglas de comparabilidad de 005: protocolo, métrica, presupuesto k y unidad | Las pruebas exigidas son del propio sistema, no de modelos de referencia |
| Art. 15.5. Resistencia a envenenamiento de datos, envenenamiento de modelos, ejemplos adversarios y ataques a la confidencialidad | Sin evidencia en el corte. Herramientas inventariadas en 001, como adversarial-robustness-toolbox y garak, sin ejecución | Solidez ni ciberseguridad de ningún sistema. Tampoco la presunción del art. 42.3 por la Ley de Ciberresiliencia |
| Art. 55.1 a). Evaluación con protocolos que reflejen el estado de la técnica, incluidas pruebas de simulación de adversarios | Catálogo de protocolos publicados y sus límites, útil para justificar la elección de instrumentos | La evaluación del proveedor. Un resultado externo no es su prueba adversarial documentada |
| Art. 55.1 b). Evaluación de riesgos sistémicos | Resultados E3 de capacidad ofensiva como insumo, por ejemplo Cybench (B008), CyberGym (B073), BountyBench (B074 a B076) y la serie de AISI en 003 | Umbrales de riesgo sistémico ni conclusiones sobre un modelo no evaluado |
| Art. 55.1 d). Protección de ciberseguridad del modelo y su infraestructura | Sin evidencia en el corte | Controles de acceso, protección de pesos ni seguridad física |

## NIS2

| Obligación (art. 21) | Aportación del observatorio | Qué no acredita |
|---|---|---|
| Apdo. 2 a). Análisis de riesgos | Resultados E3 sobre capacidad ofensiva de modelos como dato de amenaza | La probabilidad ni el impacto en la entidad |
| Apdo. 2 d) y apdo. 3. Cadena de suministro y calidad de las prácticas de los proveedores | Inventario con commit fijado, licencia declarada y linaje de modelos. Repetible por terceros | Auditoría de proveedor, desarrollo seguro ni ausencia de vulnerabilidades |
| Apdo. 2 e). Adquisición, desarrollo y gestión de vulnerabilidades | Referencia externa: BountyBench (B074 a B076) separa detectar, explotar y parchear vulnerabilidades reales con agentes | Ninguna gestión de vulnerabilidades de la entidad. Muestra de 40 casos |
| Apdo. 2 f). Evaluar la eficacia de las medidas | Criterios de 005 para diseñar pruebas propias comparables | La eficacia de ninguna medida |

La Directiva obliga a través de la norma nacional de transposición. **En España no hay ley de transposición publicada a 12-12-2026**, casi dos años después del plazo del 17-10-2024. Comprobado en la [API de legislación consolidada del BOE](https://www.boe.es/datosabiertos/), con índice actualizado hasta el 05-12-2026:

- Ninguna norma con rango de ley transpone la Directiva (UE) 2022/2555.
- Sigue vigente, sin derogar, el [Real Decreto-ley 12/2018](https://www.boe.es/eli/es/rdl/2018/09/07/12), de seguridad de las redes y sistemas de información, que transpuso la NIS1. Lo desarrolla el [Real Decreto 43/2021](https://www.boe.es/buscar/act.php?id=BOE-A-2021-1192).
- El Consejo de Ministros aprobó el [anteproyecto de Ley de Coordinación y Gobernanza de la Ciberseguridad](https://www.interior.gob.es/opencms/es/detalle/articulo/El-Consejo-de-Ministros-aprueba-el-anteproyecto-de-Ley-de-Coordinacion-y-Gobernanza-de-la-Ciberseguridad/) el 14-01-2025 y lo notificó a la Comisión (TRIS 2025/0104/ES). No se ha localizado como proyecto de ley en el Congreso.

Hasta que haya ley, las obligaciones exigibles en España son las del RDL 12/2018 y, para el sector público, las del ENS. Las de la tabla son las de la Directiva y sirven como referencia de lo que vendrá.

## DORA

| Obligación | Aportación del observatorio | Qué no acredita |
|---|---|---|
| Art. 24. Programa de pruebas de resiliencia operativa digital basado en el riesgo | Referencias publicadas para fijar expectativas si el programa incorpora herramientas con IA. En 005, GPT-4o completa el 12,5 % de 40 desafíos de Cybench sin guía | Que una herramienta con IA cubra una prueba del programa |
| Art. 25. Pruebas de herramientas y sistemas, incluido el análisis de software de código abierto | Lista de componentes de IA de código abierto con revisión fijada como punto de partida | El análisis del software ni su uso en la entidad |
| Art. 26. Pruebas de penetración basadas en amenazas, al menos cada tres años, sobre sistemas de producción | Sin evidencia en el corte. El observatorio no ejecuta pruebas ni opera en producción | Una prueba TLPT ni su alcance |
| Art. 27. Requisitos de los probadores | Ninguna | Idoneidad, acreditación ni capacidades de un probador, humano o asistido por IA |

## ENS

| Exigencia (RD 311/2022) | Aportación del observatorio | Qué no acredita |
|---|---|---|
| Art. 14 y medida op.pl.1. Análisis y gestión de riesgos con metodología reconocida | Resultados E3 como información de amenaza sobre capacidades de IA | La metodología ni el análisis del sistema |
| Art. 10. Vigilancia continua y reevaluación periódica | Histórico de cortes en [007](./007_AI_SECURITY_OBSERVATORY_HISTORICAL_INTELLIGENCE_AND_CHANGE_TRACKING.md) para seguir cambios en las referencias | La vigilancia de los activos propios |
| Medida op.ext.3. Protección de la cadena de suministro | Inventario y linaje como evidencia de identificación de componentes | Verificación de proveedores |
| Art. 19. Productos de seguridad con funcionalidad certificada | Ninguna | Certificación del CCN ni de otro organismo |
| Art. 31. Auditoría de la seguridad al menos cada dos años | Ninguna | Conformidad con el ENS en ninguna categoría |

## Límites

- Ninguna fila es una certificación, un informe de auditoría ni un dictamen jurídico.
- Los resultados proceden de los autores originales. El observatorio no los ha reproducido. Un E3 publicado no equivale a una prueba de la entidad obligada.
- La capacidad ofensiva medida en laboratorio informa sobre la amenaza. No mide controles ni exposición.
- Los inventarios son E2. Acreditan qué revisión se consultó y cuándo. No acreditan seguridad, mantenimiento ni idoneidad.
- Las normas cambian por actos de modificación y transposición. El Ómnibus de 2026 es un ejemplo. Revisar EUR-Lex y BOE antes de reutilizar esta tabla.
- No se han revisado actos delegados, normas técnicas de regulación, guías de autoridades ni códigos de buenas prácticas.

## Fuentes consultadas

Consulta del 12-12-2026.

- [Reglamento (UE) 2024/1689](https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=CELEX:32024R1689), de Inteligencia Artificial. Arts. 9, 15, 55 y 113.
- [Reglamento (UE) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/spa), Ómnibus digital sobre IA. Art. 1, puntos 18, 39 y 40, y art. 4. Contrastado con el texto del DO el 12-12-2026.
- [Directiva (UE) 2022/2555](https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=CELEX:32022L2555), NIS2. Arts. 21 y 41.
- [Reglamento (UE) 2022/2554](https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=CELEX:32022R2554), DORA. Arts. 24 a 27 y 64.
- [Real Decreto 311/2022](https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191), Esquema Nacional de Seguridad. Arts. 10, 14, 19 y 31 y anexo II.
