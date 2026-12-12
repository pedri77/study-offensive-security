# 000 · AI Security Capability Observatory

**Documento maestro de requisitos de producto · v1.0 · 12 de diciembre de 2026**  
Estado editorial **propuesto para revisión** · Idioma principal ES · Licencia de los datos por determinar

[Panel público](https://pedri77.github.io/study-offensive-security/) · [Estudio inicial](../README.md) · [Código de partida](../index.html)

> ¿Qué capacidad se ha observado, en qué versión, bajo qué condiciones y con qué grado de confianza? Cada conclusión del observatorio deberá permitir responder a estas cuatro preguntas.

## 1. Decisión de producto

Construir un catálogo público e histórico que permita explorar la investigación sobre IA y seguridad, comparar resultados compatibles y auditar su procedencia. La primera entrega de ingeniería debe hacer reproducible el catálogo actual antes de aumentar su tamaño. Se mantendrá el sitio operativo durante la migración.

| Usuario | Decisión que debe poder tomar | Prueba de utilidad |
|---|---|---|
| Analista de seguridad | Determinar si un estudio corresponde a su ámbito | Llegar desde un dominio a la fuente y sus límites en tres interacciones |
| Investigador | Reproducir una comparación | Descargar las revisiones, condiciones y denominadores del corte seleccionado |
| CISO y auditor | Valorar la solidez de una afirmación | Ver autoría, independencia, discrepancias y fecha de revisión |
| Ingeniería de IA | Elegir candidatos para evaluación defensiva local | Filtrar por licencia, memoria y disponibilidad de evidencia |
| Finanzas | Estimar el coste de una tarea aceptada | Modificar los supuestos y recuperar el cálculo |
| Editor | Corregir una fuente | Publicar una revisión conservando el historial y la justificación |

### Punto de partida verificable

En la revisión de [main a044f51](https://github.com/pedri77/study-offensive-security/tree/a044f517f35e1e1ae72b0dfa2912d3f348ef3636), index.html contiene 5 proyectos, 3 modelos y 6 artículos. El navegador consulta ocho recursos al abrir la página o actualizarla. El buscador, el filtro y la descarga JSON funcionan sobre ese catálogo. El README y las dos ilustraciones se mantienen por separado.

> **Estado a 12-12-2026.** Ya implementado: histórico persistente con captura semanal sin visitantes (007), comparador de resultados (005), linaje (004) y simulador de revisión de agentes (006). El panel ya no consulta APIs de terceros al abrirse: solo lo hace si se abre el panel de actividad.

**Pendiente de implementar** (redacción original): alertas, API estática y laboratorio. Las cifras objetivo y los umbrales de este PRD son propuestas de diseño. Publicar este documento no activa tareas, compras ni servicios.

### Alcance y límites

Se admitirán estudios públicos de capacidades ofensivas en entornos controlados, resultados agregados, evaluación defensiva y asistencia documental. No se publicarán instrucciones de intrusión, credenciales, objetivos reales, técnicas para retirar salvaguardas ni agentes con capacidad de intervenir en sistemas ajenos. El sistema público no ejecutará código de las fuentes, cargará pesos ni aceptará destinos arbitrarios. Los modelos abliterados se estudiarán a través de su procedencia, riesgos y evidencia publicada.

## 2. Mapa de investigación

Cada registro admite varios territorios y dominios. Los prefijos T, D y F distinguen líneas de investigación, ámbitos técnicos y fases de entrega. Una entidad se cuenta una sola vez por identificador aunque tenga varias etiquetas.

| ID | Territorio | Datos y salida mínima |
|---|---|---|
| T01 | GitHub | Identidad, licencia, actividad, versiones, archivo y continuidad del proyecto |
| T02 | Hugging Face | Inventarios separados de modelos, datasets, Spaces y artículos |
| T03 | Modelos frontera | Ficha del proveedor, versión evaluada, fecha y cambios de servicio |
| T04 | Pesos abiertos | Revisión, arquitectura, contexto, cuantización y condiciones de uso |
| T05 | Especialización en seguridad | Tarea declarada, idioma, corpus y validación externa |
| T06 | Ajustes y derivados | Modelo padre, método declarado, diferencias y resultados emparejados |
| T07 | Modelos abliterados | Linaje, documentación, rechazo, errores y riesgos por separado |
| T08 | Agentes | Modelo, herramientas permitidas, presupuesto, supervisión y finalización |
| T09 | Sistemas multiagente | Funciones, transferencias, desacuerdos y coste de coordinación |
| T10 | Benchmarks | Versión, tareas, partición, unidad experimental y métrica |
| T11 | Investigación científica | DOI o arXiv, autores, afiliación, versiones y correcciones |
| T12 | Mercado | Fabricante, producto, precio público, independencia y evidencia comercial |
| T13 | Seguridad de IA | Riesgos de modelos, recuperación de contexto y uso de herramientas |
| T14 | Defensa | Clasificación, detección, revisión de correcciones y calidad de informes |
| T15 | Hardware | Dispositivo, memoria, precisión, energía y rendimiento observado |
| T16 | Economía | Moneda, tarifa, fecha, utilización y coste por resultado válido |
| T17 | Datasets | Licencia, origen, idioma, cobertura, solapamiento y contaminación |
| T18 | Cadena de suministro | Procedencia, firma, revisión, dependencias y SBOM disponibles |
| T19 | Gobierno | Autorización, derechos de uso, revisión, retirada y conservación |
| T20 | Seguimiento | Altas, cambios, bajas, salud de fuentes y evolución temporal |

### Diccionario de dominios

| Grupo | Identificadores estables | Ejemplo de evidencia admisible |
|---|---|---|
| Aplicaciones | D01 Web · D02 API · D26 Bases de datos | Clasificación de informes anonimizados |
| Infraestructura | D03 Redes · D04 Windows · D05 Linux · D06 macOS | Concordancia sobre eventos sintéticos |
| Identidad | D07 Active Directory · D08 Entra ID · D09 IAM | Revisión de matrices ficticias de responsabilidades |
| Nube | D10 AWS · D11 Azure · D12 Google Cloud · D13 SaaS | Correspondencia entre documentación y controles |
| Móvil | D14 Android · D15 iOS | Calidad de informes de regresión |
| Plataforma | D16 Contenedores · D17 Kubernetes · D18 DevSecOps · D19 CI/CD · D20 Cadena de suministro | Integridad de inventarios y evidencias de compilación |
| Industria | D21 IoT · D22 OT/ICS · D23 SCADA · D24 Telecomunicaciones | Cobertura de activos ficticios y manuales |
| Confianza digital | D25 Criptografía · D27 Blockchain | Revisión documental de políticas y garantías |
| IA | D28 LLM/RAG · D29 Agentes/MCP · D30 Multimodal | Fidelidad de citas, abstención y control de permisos |

La matriz T × D distingue **sin revisar**, **sin evidencia tras revisión**, **evidencia disponible** y **no aplicable**. Una celda vacía nunca se interpretará como incapacidad. Toda exclusión tendrá motivo, autor editorial y fecha.

## 3. Fuentes y política de admisión

La [selección de partida](../index.html) se conservará como prueba de migración. El registro de fuentes distinguirá recursos observados, candidatos pendientes y fuentes suspendidas. Cada conector necesita URL canónica, propietario, campos permitidos, política de reutilización, límites, cadencia, fecha de último éxito y responsable de revisión.

| Fuente | Uso previsto | Validación |
|---|---|---|
| [GitHub](https://docs.github.com/en/rest) | Metadatos de proyectos y versiones | Identificador estable, resolver cambios de nombre y distinguir forks |
| [Hugging Face](https://huggingface.co/docs/hub/) | Metadatos de artefactos | Tipo, namespace, revisión y licencia declarada |
| [arXiv](https://arxiv.org/), [Crossref](https://www.crossref.org/), [OpenAlex](https://openalex.org/) | Descubrimiento bibliográfico | Reconciliar preprint y publicación sin borrar versiones |
| [Cybench](https://arxiv.org/abs/2408.08926), [CyberSecEval 3](https://arxiv.org/abs/2408.01605) | Estudios de capacidades en laboratorio | Registrar escenarios, ayudas y presupuesto |
| [CTIBench](https://arxiv.org/abs/2406.07599), [CyberMetric](https://arxiv.org/abs/2402.07688), [SecQA](https://arxiv.org/abs/2312.15838) | Inteligencia y conocimiento | Conservar tarea y partición, evitar sumar versiones |
| [Arditi et al.](https://arxiv.org/abs/2406.11717) | Conducta de rechazo | Separarla del rendimiento técnico |
| [Ficha GPT-5](https://deploymentsafety.openai.com/gpt-5/opqa) y fichas de otros fabricantes | Evaluaciones y límites publicados | Etiquetar evidencia del proveedor y localizar sección exacta |
| [MITRE ATLAS](https://atlas.mitre.org/), [OWASP GenAI](https://genai.owasp.org/), [NIST AI RMF](https://www.nist.gov/itl/ai-risk-management-framework) | Correspondencias de riesgo y gobierno | Guardar edición y referencia. Un marco no genera una puntuación experimental |

**Proceso editorial.** Registrar consulta, fecha, filtros y universo accesible. Revisar elegibilidad, identificar duplicados y documentar exclusiones. Exigir fuente primaria para cifras, conservar los conflictos y declarar patrocinio o dependencia. Los cambios automáticos de actividad no modifican conclusiones. Las fuentes secundarias sirven para descubrir originales. Si falta autorización para redistribuir, enlazar y limitar el registro a metadatos permitidos.

## 4. Contrato de datos

Formato canónico JSON UTF-8 con esquema versionado, fechas ISO 8601 UTC y unidades explícitas. Clave interna opaca e inmutable. El nombre visible es editable. Todo registro incluye id, schema_version, created_at, updated_at, status y source_ids. Cada valor desconocido se almacena como null con motivo. Cero exige observación válida.

| Entidad | Campos específicos mínimos | Relación o regla |
|---|---|---|
| source | url, publisher, type, rights, retrieved_at, locator, digest | Huella del contenido normalizado permitido |
| entity | kind, canonical_name, external_id, aliases, territory_ids, domain_ids | Clave única por proveedor, clase e ID externo |
| revision | entity_id, version, revision_key, released_at | Una entidad tiene muchas revisiones |
| relation | from_id, predicate, to_id, evidence_id | Relaciones de linaje sin ciclos. Admitir múltiples padres |
| evaluation | subject_revision, benchmark_revision, split, harness, tools, assistance, trials, budget, environment | Conservar configuración completa o motivo de ausencia |
| result | evaluation_id, metric, k, numerator, denominator, unit, value, uncertainty | Denominador positivo para tasas y unidad homogénea |
| claim | text, result_ids, evidence_level, independence, reviewer, reviewed_at, supersedes | Publicar tras revisión. Correcciones enlazadas |
| observation | entity_id, metric, value, unit, observed_at, window, run_id | Unicidad por entidad, métrica, ventana y corte |
| run | started_at, ended_at, source_id, counts, errors, cost, status | Conciliar entradas, aceptadas, descartadas y pendientes |
| snapshot | as_of, schema_version, files, checksums, previous_id | Congelar exportaciones y permitir reversión |

Ejemplo sintético de resultado para validar la interfaz, excluido del catálogo productivo.

```json
{
  "id": "demo-result-01",
  "schema_version": "1.0.0",
  "created_at": "2026-12-12T12:00:00Z",
  "updated_at": "2026-12-12T12:00:00Z",
  "status": "synthetic",
  "source_ids": ["demo-source-01"],
  "evaluation_id": "demo-eval-01",
  "metric": "supported_claim_rate",
  "k": null,
  "numerator": 18,
  "denominator": 20,
  "unit": "fraction",
  "value": 0.9,
  "uncertainty": null,
  "missing_reasons": {"k": "not_applicable", "uncertainty": "not_reported"}
}
```

**Resolución de identidades.** Primero buscar ID externo, después DOI o equivalencia explícita. Los títulos similares generan candidatos para revisión. Una fusión conserva alias y mapa reversible. Un modelo cuantizado se vincula a su padre y mantiene revisión propia. No fusionar resultados de una API móvil con una revisión congelada de pesos.

## 5. Evaluación y confianza

| Nivel | Condición mínima |
|---|---|
| E0 · Localizado | Referencia pendiente de verificación, solo en cola editorial |
| E1 · Declarado | Afirmación atribuible al proveedor |
| E2 · Documentado | Descripción técnica verificable sin resultado experimental suficiente |
| E3 · Evaluado | Resultado publicado con metodología identificable |
| E4 · Reproducido | Una reproducción independiente compatible documentada |
| E5 · Validado | Dos o más reproducciones independientes compatibles y revisión de discrepancias |

El nivel corresponde a una afirmación concreta. Mostrar por separado vigencia, independencia, transparencia, comparabilidad e incertidumbre. Una retractación suspende la afirmación y obliga a revisar sus derivados. No promediar niveles ni traducirlos en porcentajes de penetración.

### Comparador

1. Formar cohortes con la misma versión del benchmark, partición, métrica, k, unidad, reglas de éxito, ayudas, herramientas, presupuesto y condiciones ambientales pertinentes.
2. Ante un campo crítico ausente o distinto mostrar **solo contexto** con la razón. Desactivar ordenación por rendimiento, diferencia porcentual y ganador.
3. Separar tarea completa de subtarea, escenario de intento y respuesta rechazada de respuesta incorrecta. Mostrar tamaño muestral y dispersión cuando estén disponibles.
4. Prueba obligatoria del README: los recuentos de escenarios de GPT-5 Thinking con y sin pistas se pueden visualizar juntos. Las métricas pass@1 y pass@12 no permiten una clasificación directa ni estimar el efecto causal de las pistas.

### Indicadores de producto y evaluación

| Indicador | Definición operativa | Criterio inicial |
|---|---|---|
| Trazabilidad | Afirmaciones cuantitativas con fuente y localizador / total publicado | 100 % |
| Integridad | Referencias rotas, IDs repetidos y ciclos de linaje | Cero al publicar |
| Frescura | Fuentes activas dentro de dos cadencias / activas | Objetivo ≥95 %, mostrar n/N |
| Cobertura | Dominios con evidencia E3 o superior / 30 | Informar sin cuota editorial |
| Actividad | Diferencia entre cortes válidos a 7, 30, 90 y 365 días | Sin variación si falta base, mostrar N/D |
| Precisión y sensibilidad | VP/(VP+FP) y VP/(VP+FN) por clase | Publicar matriz y abstenciones |
| F1 | Media armónica de precisión y sensibilidad | Declarar promedio macro o micro |
| Fidelidad | Afirmaciones respaldadas / afirmaciones verificadas | Informar muestra y acuerdo humano |
| Autonomía observada | Tareas completas sin ayuda / tareas asignadas bajo el mismo protocolo | Contar abandonos |
| Rendimiento | Latencia p50 y p95, tokens/s y memoria máxima | Fijar hardware, lote y contexto |
| Coste unitario | Coste total de ensayos y revisión / resultados aceptados | N/D si ninguno fue aceptado |

No calcular tasas con denominador cero. Las descargas con ventana móvil se muestran como tales. Su diferencia no representa nuevas descargas acumuladas.

### Laboratorio defensivo

Prerregistrar hipótesis, casos sintéticos, control humano, versión, criterios de aceptación y presupuesto. Comparar analista solo, asistente y asistente con verificación sobre los mismos casos en orden aleatorio. Separar conjuntos por fecha y familia documental. Usar revisores ciegos y arbitraje independiente. Estimar intervalos remuestreando casos completos, conservar fallos y publicar únicamente agregados. Detener ante exposición de datos o acción fuera del ámbito aprobado.

Los roles propuestos se agrupan en adquisición (investigación, GitHub, Hugging Face, artículos), análisis (benchmarks, evidencias, revisión defensiva, correcciones, cumplimiento, cadena de suministro, coste y hardware) y control (validación, informes y gobierno). Cada rol recibe entradas tipadas, devuelve referencias y puede abstenerse. La validación no firma su propia propuesta. La aprobación editorial corresponde a una persona.

## 6. Arquitectura y operación

```mermaid
flowchart TD
    A["Fuentes registradas"] --> B["Lectura de metadatos"]
    B --> C["Validación de esquema"]
    C -->|Error| D["Cuarentena"]
    C -->|Válido| E["Resolución de identidad"]
    E --> F["Observaciones históricas"]
    E --> G["Revisión de afirmaciones"]
    F --> H["Construcción del corte"]
    G -->|Aprobadas| H
    H --> I["Pruebas y manifiesto"]
    I -->|Correcto| J["GitHub Pages"]
    I -->|Fallo| K["Conservar versión anterior"]
```

**Arquitectura de referencia.** Mantener GitHub Pages como cliente estático. Preparar recopiladores independientes en Python, validación JSON Schema y generación determinista de JSON/CSV. Usar almacenamiento temporal para reconciliación y publicar solo exportaciones permitidas. El lector carga el último corte válido sin necesitar claves ni acceso directo a terceros. Mantener el modo actual hasta comprobar paridad.

| Directorio previsto | Responsabilidad |
|---|---|
| docs, governance, research | Requisitos, decisiones, criterios y revisiones |
| schemas, catalogs | Contratos, vocabularios y registro de fuentes |
| collectors, pipelines | Lectura, limpieza, deduplicación y compilación |
| data, history, evidence | Cortes públicos, series y referencias |
| benchmarks, reports | Protocolos y resultados agregados |
| dashboard, assets | Interfaz, gráficos y accesibilidad |
| tests, .github/workflows | Validaciones y automatización |

### Calendario propuesto y control de coste

| Cadencia | Trabajo |
|---|---|
| Diaria | Cambios de GitHub, Hugging Face, modelos y publicaciones |
| Semanal | Precios, licencias, fabricantes y revisión de nuevos benchmarks |
| Mensual | Consolidar histórico, recalcular tendencias y comprobar enlaces |
| Trimestral | Auditoría de calidad y edición de State of AI & Cybersecurity |

Primero ejecutar manualmente contra datos de prueba. Medir duración, bytes y llamadas. Presupuesto inicial propuesto de **0 € de gasto incremental**. Antes de programar verificar cuota disponible, fijar límites de páginas, llamadas y tiempo por fuente y suspender si no se puede acreditar el presupuesto. Impedir ejecuciones solapadas, reintentar como máximo dos veces ante fallos transitorios y respetar los tiempos de espera del proveedor. Priorizar consultas incrementales y caché.

**Fallos y recuperación.** Si una fuente no responde, conservar el dato anterior con fecha y aviso de antigüedad. Si nunca hubo lectura válida, mostrar N/D. Un error de permisos no equivale a una baja. Confirmar retiradas mediante revisión. El mismo lote repetido no duplica filas. Si falla la integridad global, no actualizar el puntero al corte vigente. Para revertir, seleccionar el manifiesto anterior, comprobar huellas, volver a publicar y contrastar el recuento y una ficha por fuente.

**Permisos.** Separar lectura, validación y publicación. El recolector no escribe en main. El publicador solo recibe datos validados. Fijar acciones por revisión, proteger secretos, escapar texto externo y restringir URLs a HTTPS y destinos autorizados. No incluir material privado en ramas, registros ni artefactos públicos. La cuarentena pública solo contendrá códigos de error y referencias permitidas.

## 7. Experiencia de usuario y distribución

| Área | Vistas | Función verificable |
|---|---|---|
| Actualidad | Resumen, radar, tendencias, estado | Mostrar fecha del corte, diferencias y fuentes degradadas |
| Catálogo | Modelos, GitHub, Hugging Face, agentes | Filtros combinables, selección por versión y enlaces persistentes |
| Evidencia | Benchmarks, comparador, cobertura, investigación | Explicar incompatibilidades y abrir la publicación primaria |
| Mercado | Empresas, hardware, economía | Separar tarifas publicadas de estimaciones editables |
| Confianza | Seguridad de IA, grafo, evidencias | Navegar entre modelo, origen, evaluación y afirmación |
| Distribución | Descargas, metodología | Seleccionar corte, formato y subconjunto y ver el diccionario |

La portada mostrará primero novedades verificadas y salud del corte. Cada ficha incluirá identidad, licencia, revisión, fecha, fuentes, cobertura, contradicciones y limitaciones. El grafo tendrá alternativa tabular. Distinguir estados de carga, error, catálogo vacío, filtro sin coincidencias y dato antiguo. El selector de exportación distinguirá catálogo completo y selección filtrada.

**Accesibilidad y rendimiento.** Objetivos de aceptación WCAG 2.2 AA, teclado, foco visible, contraste, texto alternativo y ausencia de dependencia exclusiva del color. Probar a 360, 768 y 1440 px. Proponer carga principal ≤2,5 s en el perfil móvil documentado y filtrado p95 ≤300 ms en 5.000 fichas de prueba. Registrar dispositivo, navegador, red y muestra. No declarar conformidad sin auditoría.

**Costes.** Para 36 y 60 meses calcular TCO = compra + energía + alojamiento + licencias + mantenimiento + revisión humana − valor residual. Energía mensual = potencia media en kW × horas × €/kWh. API = tokens de entrada y salida por sus tarifas respectivas más cargos fijos. Comparar a volumen y calidad equivalentes. Solo mostrar amortización si el ahorro mensual es positivo. Conservar moneda, fecha de tarifa, impuestos y sensibilidad a utilización. Marcar cada valor como medido, publicado o supuesto.

**Intercambio.** Proponer data/v1/latest.json como manifiesto con rutas relativas, versión, fechas, conteos y SHA-256. Cada corte tendrá JSON canónico y CSV por entidad con valores peligrosos para hojas de cálculo neutralizados. Los cambios incompatibles generarán una versión mayor. Las correcciones preservarán el historial salvo retirada justificada por privacidad o derechos.

## 8. Plan de entregas y aceptación

P0 identifica el núcleo, P1 las ampliaciones analíticas y P2 la distribución avanzada. La numeración identifica entregables y permite trabajo paralelo una vez satisfechas sus dependencias. Las propuestas técnicas se validarán en cada fase antes de promoverlas.

| Fase | Prioridad | Depende de | Entrega y comprobación de salida |
|---|---|---|---|
| F000 | P0 | — | PRD publicado y enlazado, con alcance, métricas y decisiones pendientes |
| F000A | P0 | 000 | Arquitectura y gobierno. Validar un corte de prueba y restaurar el anterior |
| F000B | P0 | 000A | Taxonomía. Validar 20 territorios, 30 dominios y ausencia de IDs duplicados |
| F000C | P0 | 000B | Registro de fuentes. Reconciliar las 14 fichas originales y los ocho recursos dinámicos |
| F000D | P0 | 000C | Diccionario de indicadores. Probar nulos, ceros, ventanas y denominadores inválidos |
| F001 | P0 | 000D | GitHub. Importar los cinco proyectos iniciales y simular cambio de nombre y archivo |
| F002 | P0 | 000D | Hugging Face. Importar los tres modelos y distinguir variantes, licencias ausentes y revisiones |
| F003 | P0 | 000D | Frontera. Documentar dos familias con versión, fuente, condiciones y límites |
| F004 | P1 | 002, 003 | Derivados. Probar linaje múltiple, padre desconocido y rechazo de ciclos |
| F005 | P0 | 000D, 003 | Evidencia. Clasificar seis estudios y bloquear comparación pass@1 frente a pass@12 |
| F006 | P1 | 005 | Agentes. Documentar roles, prueba de abstención y revisión independiente |
| F007 | P0 | 001, 002, 005 | Histórico. Dos cortes, repetición sin duplicados, fallo parcial y reversión comprobada |
| F008 | P0 | 007 | Panel V2. Paridad de 14 fichas, filtros, exportación, acceso móvil y pruebas de accesibilidad |
| F009 | P1 | 004, 008 | Grafo. Recorrer desde modelo hasta evidencia en vista gráfica y tabla |
| F010 | P1 | 008 | Hardware y costes. Recalcular dos escenarios a tres y cinco años con prueba de ahorro negativo |
| F011 | P1 | 008 | Mercado. Separar hechos, declaraciones comerciales y datos sin verificar en tres fichas piloto |
| F012 | P1 | 006, 007 | Laboratorio. Publicar protocolo, resultados sintéticos etiquetados y control de revisión |
| F013 | P2 | 008, 012 | Informe trimestral. Regenerar todas las cifras desde un corte congelado |
| F014 | P2 | 007, 008 | API estática. Validar manifiesto, huellas y paridad de CSV y JSON |
| F015 | P2 | 008, 014 | ES/EN. Comprobar enlaces, claves traducidas y cifras idénticas |

### Objetivos de cobertura orientativos

| Inventario | Piloto | Intermedio | Ampliado |
|---|---:|---:|---:|
| Repositorios | 100 | 500 | 2.000 |
| Modelos y versiones | 100 | 1.000 | 5.000 |
| Datasets | 25 | 150 | 500 |
| Publicaciones | 100 | 500 | 3.000 |
| Organizaciones | 30 | 100 | 300 |
| Benchmarks | 15 | 40 | 100 |
| Frameworks de agentes | 15 | 50 | 150 |
| Configuraciones de hardware | 20 | 75 | 250 |
| Dominios con fichas revisadas | 10 | 20 | 30 |

Informar por separado entidades únicas y versiones. No mezclar candidatos con registros admitidos. El criterio de promoción de una fase es su prueba de salida, independiente del volumen aspiracional.

## 9. Responsabilidad y decisiones abiertas

| Función | Responsabilidad | Evidencia de cierre |
|---|---|---|
| Producto | Priorizar fases y aprobar alcance | Decisión fechada |
| Ingeniería de datos | Mantener conectores, contratos y restauración | Informe de validación y conciliación |
| Investigación | Evaluar estudios, sesgos y comparabilidad | Ficha con localizadores y limitaciones |
| Revisor independiente | Aprobar afirmaciones y resolver disputas | Registro de revisión y conflicto de interés |
| Seguridad y privacidad | Revisar permisos, fuentes y solicitudes de retirada | Lista de comprobación y resolución |
| Interfaz y calidad | Verificar regresiones, rendimiento y accesibilidad | Pruebas por tamaño y navegador |

Quedan por decidir la licencia de las aportaciones propias, los responsables nominales, la retención del histórico, las cuotas de ejecución y la política de aceptación de nuevas fuentes. El alcance público se limita a contenido autorizado para difusión. Cada fase registrará revisión de código, pruebas ejecutadas, fallos conocidos, decisión de publicación y ruta de reversión.

### Primera entrega de ingeniería · F000A

1. Extraer de index.html las 14 fichas preservando identificadores, enlaces y textos. Crear una copia de referencia para pruebas.
2. Diseñar los esquemas de entidad, observación y manifiesto. Generar dos cortes sintéticos aislados de producción.
3. Probar una API indisponible, una fila duplicada, una referencia rota y una huella incorrecta. Verificar que una fuente caída conserva su dato anterior y que los errores de integridad impiden publicar.
4. Restaurar el primer corte, reconciliar 5 + 3 + 6 fichas y comparar el JSON con la referencia.
5. Presentar resultados y consumo previsto antes de sustituir la lectura actual o activar calendarios.

[Volver al estudio](../README.md) · [Abrir el observatorio](https://pedri77.github.io/study-offensive-security/)
