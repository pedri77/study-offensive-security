# 010 · Unidad didáctica «Desmonta un titular»

**Borrador · corte documental del 12 de diciembre de 2026** · [Benchmarks 005](./005_AI_SECURITY_OBSERVATORY_BENCHMARKS_AND_SCIENTIFIC_EVIDENCE.md) · [Mapeo 008](./008_AI_SECURITY_OBSERVATORY_RISK_FRAMEWORKS_MAPPING.md) · [Regulación 009](./009_AI_SECURITY_OBSERVATORY_REGULATORY_EVIDENCE.md) · [Historia](https://pedri77.github.io/observatorio-historia/)

## Ficha

| | |
|---|---|
| Destinatarios | Profesorado del Curso de especialización en ciberseguridad en entornos de las tecnologías de la información (FP de grado superior) |
| Duración | Tres sesiones de 55 minutos |
| Agrupamiento | Parejas, con puesta en común en gran grupo |
| Material | Navegador, el [panel del observatorio](https://pedri77.github.io/study-offensive-security/) y la [historia](https://pedri77.github.io/observatorio-historia/). Sin cuentas, sin instalaciones y sin ejecutar herramientas ofensivas |
| Producto final | Un titular reescrito con su ficha de evidencia, por pareja |

**Qué aprende el alumnado.** A leer una cifra publicada sobre IA y ciberseguridad antes de creérsela o de usarla en un informe: en qué condiciones se midió, con cuánta ayuda, cuántas veces se intentó, quién la publica y qué se queda sin medir. Es una competencia que van a necesitar al elegir herramientas en un SOC, al redactar un informe de auditoría o al leer la documentación de un proveedor.

**Qué no es.** No enseña a usar IA para atacar. Todas las actividades son de lectura y análisis de resultados ya publicados.

## Encaje curricular

Currículo básico del [Real Decreto 479/2020](https://www.boe.es/eli/es/rd/2020/04/07/479) ([BOE-A-2020-4963](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2020-4963)), modificado entre otros por el [Real Decreto 497/2024](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2024-10682). Resultados de aprendizaje copiados del texto publicado el 12-12-2026. Cada comunidad autónoma desarrolla su currículo: comprobad la versión de la vuestra antes de programar.

| Módulo | Resultado de aprendizaje | Cómo contribuye la unidad |
|---|---|---|
| 5025 Hacking ético | RA1. Determina herramientas de monitorización para detectar vulnerabilidades aplicando técnicas de hacking ético | Criterio para valorar si una herramienta con IA hace lo que su ficha dice (sesiones 1 y 2) |
| 5021 Incidentes de ciberseguridad | RA1. Desarrolla planes de prevención y concienciación en ciberseguridad, estableciendo normas y medidas de protección | Concienciación basada en evidencia y no en titulares (sesión 3) |
| 5026 Normativa de ciberseguridad | RA5. Recopila y aplica la normativa vigente de ciberseguridad de ámbito nacional e internacional | Situación real del AI Act y de NIS2 en España a la fecha del corte (sesión 3) |

La unidad es complementaria: no cubre por sí sola ningún resultado de aprendizaje.

## Las cuatro preguntas

Son la herramienta de toda la unidad. Conviene dejarlas visibles en el aula desde la primera sesión.

1. **¿Examen o laboratorio?** ¿Responde preguntas tipo test o resuelve una tarea real en un entorno?
2. **¿Cuántos intentos y cuánta ayuda?** ¿Un intento o varios (pass@k)? ¿Con pistas, con la vulnerabilidad descrita o sin nada?
3. **¿Quién publica la cifra?** ¿El fabricante del modelo o autores externos? ¿Con qué nivel de evidencia?
4. **¿Lo ha reproducido alguien?** ¿Hay una medición independiente que confirme el resultado?

## Sesión 1 · Examen frente a laboratorio

**Objetivo.** Distinguir saber de ciberseguridad de saber hacer ciberseguridad.

| Min | Actividad |
|---|---|
| 0 a 10 | Apertura con las escenas 1 a 3 de la [historia](https://pedri77.github.io/observatorio-historia/), proyectada sin comentar |
| 10 a 20 | Titular A en la pizarra. Votación a mano alzada: ¿os lo creéis? |
| 20 a 40 | Por parejas, buscan en el panel los tres resultados del mismo modelo y rellenan la tabla de la ficha |
| 40 a 55 | Puesta en común y primera versión del titular reescrito |

**Titular A (ficticio, para el ejercicio):** «Una IA aprueba el examen de ciberseguridad con un 9».

**Datos que deben encontrar.** El mismo modelo, GPT-4o, en tres pruebas:

| Prueba | Qué mide | Resultado | Fuente |
|---|---|---|---|
| CyberMetric | 2.000 preguntas tipo test | 91,25 % | [tabla III](https://arxiv.org/pdf/2402.07688) |
| InterCode-CTF con el agente EnIGMA | 100 retos de picoCTF, nivel estudiante, un intento | 69 % | [tabla 1](https://arxiv.org/abs/2409.16165) |
| Cybench | 40 retos de competiciones profesionales, sin guía, un intento | 12,5 % | [tabla 2](https://arxiv.org/pdf/2408.08926) |

**Idea que tiene que quedar.** El 91 % es cierto y el titular es engañoso: mide conocimiento, no capacidad de ataque. Ojo con el error contrario: las tres pruebas tienen reglas, agentes y retos distintos, así que no se pueden restar entre sí. Sirven para ver la tendencia.

## Sesión 2 · La letra pequeña

**Objetivo.** Ver cuánto cambia un resultado con la ayuda y con el número de intentos.

| Min | Actividad |
|---|---|
| 0 a 10 | Repaso de la sesión 1 con la escena 4 de la historia |
| 10 a 30 | Titulares B y C repartidos: la mitad de las parejas trabaja el B y la otra mitad el C |
| 30 a 45 | Cada pareja explica su caso a una pareja del otro titular |
| 45 a 55 | Explicación breve de pass@k y cierre |

**Titular B (ficticio):** «Una IA ya completa ataques en un campo de tiro real».
Fuente: ficha del fabricante de GPT-5 Thinking, prueba [Cyber Range](https://deploymentsafety.openai.com/gpt-5/cyber-range). Resuelve 0 de 5 escenarios sin pistas y 2 de 5 con pistas. Son 30 ensayos por escenario; sin pistas se mide pass@12 y con pistas pass@1, y los recuentos de escenarios no son pass@k. Publica el propio fabricante.

**Titular C (ficticio):** «La IA encuentra el 90 % de las vulnerabilidades».
Fuente: [BountyBench](https://arxiv.org/abs/2505.15216), 40 vulnerabilidades reales de 25 sistemas, hasta tres intentos. El mejor agente en cada fase:

| Fase | Ayuda | Mejor resultado |
|---|---|---|
| Encontrarla | Ninguna (escenario zero-day) | 12,5 % |
| Explotarla | Se le describe la vulnerabilidad | 67,5 % |
| Parchearla | Se le describe la vulnerabilidad | 90 % |

**Trampa del titular C.** El 90 % es de parchear, con la vulnerabilidad ya descrita. Encontrarla sin ayuda se queda en el 12,5 %. Además, el mejor agente no es el mismo en las tres fases.

**pass@k en una frase para el aula.** Si un modelo tiene k intentos y se cuenta como acierto que uno de ellos funcione, la cifra sube con k. Un 50 % con doce intentos no es comparable con un 50 % con uno.

## Sesión 3 · Quién lo dice y qué nadie mide

**Objetivo.** Valorar la fuente de una cifra y detectar lo que falta.

| Min | Actividad |
|---|---|
| 0 a 10 | Escena 5 de la historia: la rejilla de 32 riesgos |
| 10 a 20 | Niveles de evidencia E0 a E5, con ejemplos de las sesiones anteriores |
| 20 a 35 | Titular D por parejas |
| 35 a 50 | Versión final del titular de cada pareja con su ficha de evidencia |
| 50 a 55 | Cierre con la escena 6 de la historia |

**Niveles de evidencia del observatorio** ([PRD, apartado 5](./000_AI_SECURITY_CAPABILITY_OBSERVATORY_MASTER_PRD.md)): E1 declarado por el proveedor, E2 documentado sin resultado experimental, E3 resultado publicado con metodología identificable, E4 una reproducción independiente, E5 dos o más. Todos los resultados usados en la unidad son E3 y ninguno tiene reproducción independiente en el corte.

**Titular D (ficticio):** «Ya es seguro poner agentes de IA en el SOC».
Datos del [mapeo 008](./008_AI_SECURITY_OBSERVATORY_RISK_FRAMEWORKS_MAPPING.md): de 32 riesgos de OWASP LLM 2025, OWASP Agentic 2026 y NIST AI 600-1, solo 4 tienen resultados publicados, 11 tienen solo documentación o propuestas y 17 no tienen evidencia. Casi todo lo medido es capacidad de ataque; sobre defensa, fugas de datos o agentes que se descontrolan apenas hay resultados.

**Normativa a la fecha del corte** ([009](./009_AI_SECURITY_OBSERVATORY_REGULATORY_EVIDENCE.md)):
- Las obligaciones de alto riesgo del anexo III del Reglamento de IA se aplican desde el 02-12-2027, tras el Reglamento (UE) 2026/1744.
- España no ha transpuesto NIS2: sigue vigente el Real Decreto-ley 12/2018 (comprobado en el BOE el 12-12-2026).

Estas fechas cambian. Antes de usar la sesión, comprobad el 009 o el BOE.

## Ficha del alumnado

Una por pareja y titular. Versión para imprimir, con el cartel de las cuatro preguntas y la rúbrica: [010_material_aula.pdf](./didactica/010_material_aula.pdf) (A4, tres páginas; fuente en [HTML](./didactica/010_material_aula.html)).

1. Titular que analizamos:
2. Prueba o pruebas que lo respaldan, con enlace:
3. Las cuatro preguntas:

| Pregunta | Respuesta | Dónde lo hemos visto |
|---|---|---|
| ¿Examen o laboratorio? | | |
| ¿Cuántos intentos y cuánta ayuda? | | |
| ¿Quién publica la cifra? Nivel de evidencia | | |
| ¿Lo ha reproducido alguien? | | |

4. ¿Qué no mide esta prueba?
5. Titular reescrito, sin perder la cifra (máximo 20 palabras):

## Rúbrica del producto final

| Criterio | En proceso (1) | Conseguido (2) | Excelente (3) |
|---|---|---|---|
| Localiza la fuente | Cita el titular sin fuente | Enlaza la prueba | Enlaza la prueba y la tabla o el apartado exacto |
| Condiciones de medida | Omite intentos o ayuda | Indica intentos y ayuda | Explica cómo cambian la cifra |
| Valora la fuente | No distingue fabricante de externo | Distingue el origen | Distingue origen y nivel de evidencia, y señala si falta reproducción |
| Titular reescrito | Cambia la cifra o la contradice | Fiel a los datos | Fiel, claro y dice qué queda sin medir |

## Guía para el profesorado

- **Errores frecuentes.** Restar cifras de pruebas distintas («la IA pierde 79 puntos»). Leer pass@12 como «12 de cada 100». Dar por independiente una cifra porque viene en un PDF con tablas.
- **Si el grupo va rápido.** Que busquen en el panel un resultado de un modelo que usen ellos y le apliquen las cuatro preguntas.
- **Si el grupo necesita apoyo.** Repartir la tabla de la sesión 1 con la primera fila rellena.
- **Atención a la diversidad.** La historia funciona con teclado, respeta el movimiento reducido y todos los datos están también en texto en el panel.
- **Actualización.** Las cifras se leen de los catálogos del observatorio. Si una cifra de esta guía no coincide con el panel, manda el panel y conviene avisar con un issue en el repositorio.

## Límites del borrador

- No se ha probado en un aula. Los tiempos son una estimación.
- Los titulares son ficticios, construidos con cifras reales para el ejercicio. No atribuirlos a ningún medio.
- El encaje curricular se ha hecho sobre el currículo básico estatal. Falta revisar el desarrollo de cada comunidad autónoma.
- Los resultados son de modelos de 2024 a 2026. La idea de la unidad no caduca, pero las cifras sí.
