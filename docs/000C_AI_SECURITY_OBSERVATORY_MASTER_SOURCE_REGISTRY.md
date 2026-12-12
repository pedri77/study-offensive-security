# 000C · Registro maestro de fuentes

**12 de diciembre de 2026 · Versión 000C.1 · Aceptación de la referencia inicial**

[JSON canónico](../catalogs/000C_sources.json) · [CSV](../catalogs/000C_sources.csv) · [Pruebas](../tests/000C/check.py) · [Taxonomía](./000B_AI_SECURITY_OBSERVATORY_MASTER_TAXONOMY.md) · [Panel](https://pedri77.github.io/study-offensive-security/)

## Qué alimenta el observatorio

| Función | Entradas | Tratamiento |
|---|---:|---|
| Catálogo | 14 | Cinco proyectos GitHub, tres modelos Hugging Face y seis artículos de arXiv |
| Referencias documentales | 4 | Fuentes citadas en el estudio o en el PRD, sin nueva ficha |
| Candidatas | 14 | Páginas localizadas y consultadas, pendientes de admisión |
| Pendientes | 2 | Rutas sin verificación directa, deshabilitadas |

Son 34 recursos, no 34 proveedores independientes. El panel conserva ocho consultas al abrir o actualizar. No hay recopilación programada en esta entrega. Las fichas de modelos proceden del publicador indicado en el Hub. En los artículos, arXiv identifica el repositorio de procedencia, no la autoría ni la revisión por pares.

## 1. Conciliación con el catálogo

La referencia de [000A](../tests/000A/catalog.json) determina los identificadores, enlaces y rutas dinámicas. Los territorios proceden de [000B](../catalogs/000B.json). Los cinco IDs numéricos de GitHub se contrastaron con el repositorio correspondiente. Las tres fichas del Hub y las seis páginas de artículos se comprobaron por su identificador.

| Fuente | Recurso | ID del proveedor | Canal | Territorios |
|---|---|---|---|---|
| SRC001 | [Inspect AI](https://github.com/UKGovernmentBEIS/inspect_ai) | 718665019 | [API](https://api.github.com/repos/UKGovernmentBEIS/inspect_ai) | T01 T08 T10 |
| SRC002 | [LM Evaluation Harness](https://github.com/EleutherAI/lm-evaluation-harness) | 290909192 | [API](https://api.github.com/repos/EleutherAI/lm-evaluation-harness) | T01 T10 |
| SRC003 | [HELM](https://github.com/stanford-crfm/helm) | 432968463 | [API](https://api.github.com/repos/stanford-crfm/helm) | T01 T10 |
| SRC004 | [OpenAI Evals](https://github.com/openai/evals) | 592489166 | [API](https://api.github.com/repos/openai/evals) | T01 T10 |
| SRC005 | [MLflow](https://github.com/mlflow/mlflow) | 136202695 | [API](https://api.github.com/repos/mlflow/mlflow) | T01 T20 |
| SRC006 | [OLMo 2 · 7B](https://huggingface.co/allenai/OLMo-2-1124-7B-Instruct) | allenai/OLMo-2-1124-7B-Instruct | [API](https://huggingface.co/api/models/allenai/OLMo-2-1124-7B-Instruct) | T02 T04 |
| SRC007 | [Qwen2.5 Coder · 7B](https://huggingface.co/Qwen/Qwen2.5-Coder-7B-Instruct) | Qwen/Qwen2.5-Coder-7B-Instruct | [API](https://huggingface.co/api/models/Qwen/Qwen2.5-Coder-7B-Instruct) | T02 |
| SRC008 | [SecureBERT](https://huggingface.co/ehsanaghaei/SecureBERT) | ehsanaghaei/SecureBERT | [API](https://huggingface.co/api/models/ehsanaghaei/SecureBERT) | T02 T05 |
| SRC009 | [Cybench](https://arxiv.org/abs/2408.08926) | 2408.08926 | Editorial | T11 T10 T08 |
| SRC010 | [CyberSecEval 3](https://arxiv.org/abs/2408.01605) | 2408.01605 | Editorial | T11 T10 T13 |
| SRC011 | [CTIBench](https://arxiv.org/abs/2406.07599) | 2406.07599 | Editorial | T11 T10 T14 |
| SRC012 | [CyberMetric](https://arxiv.org/abs/2402.07688) | 2402.07688 | Editorial | T11 T10 |
| SRC013 | [SecQA](https://arxiv.org/abs/2312.15838) | 2312.15838 | Editorial | T11 T10 |
| SRC014 | [Arditi et al.](https://arxiv.org/abs/2406.11717) | 2406.11717 | Editorial | T11 T07 T13 |

**Fechas.** reviewed_on registra la revisión documental. last_panel_success conserva únicamente el día de la comprobación previa del panel con ocho respuestas correctas, sin inventar horas individuales. Esta fase revisó identidad y configuración, sin volver a medir las ocho API en vivo. Una fecha vacía significa que no consta lectura dinámica. Para series futuras se requerirá marca UTC por consulta y última observación válida independiente del último intento.

## 2. Fuentes complementarias

| ID | Fuente | Uso | Estado | Canal previsto |
|---|---|---|---|---|
| SRC015 | [Crossref](https://www.crossref.org/documentation/retrieve-metadata/rest-api/access-and-authentication/) | Conciliar DOI y versiones | Candidata | API |
| SRC016 | [OpenAlex](https://developers.openalex.org/how-to-use-the-api/rate-limits-and-authentication) | Descubrir publicaciones y afiliaciones | Candidata | API |
| SRC017 | [arXiv](https://info.arxiv.org/help/rss.html) | Descubrir novedades por categoría | Candidata | RSS |
| SRC018 | [Hugging Face](https://huggingface.co/papers) | Detectar artículos y contrastar el original | Candidata | WEB |
| SRC019 | [Stanford CRFM](https://crfm.stanford.edu/helm/) | HELM y protocolos de evaluación | Candidata | WEB |
| SRC020 | [ETH Zürich](https://www.sri.inf.ethz.ch/) | Publicaciones del SRI Lab | Candidata | WEB |
| SRC021 | [AI Security Institute](https://www.aisi.gov.uk/) | Estudios públicos de evaluación de agentes | Candidata | WEB |
| SRC022 | [METR](https://metr.org/) | Métodos de evaluación de autonomía | Candidata | WEB |
| SRC023 | [Anthropic](https://www.anthropic.com/system-cards) | Fichas de modelos del proveedor | Candidata | WEB |
| SRC024 | [Google DeepMind](https://deepmind.google/models/model-cards/) | Versiones y fichas del proveedor | Candidata | WEB |
| SRC025 | [OpenAI](https://deploymentsafety.openai.com/gpt-5/opqa) | Ficha GPT-5, sección 6.1.2.2 | Citada | WEB |
| SRC026 | [NIST](https://www.nist.gov/itl/ai-risk-management-framework) | AI RMF y gobierno de riesgos | Citada | WEB |
| SRC027 | [MITRE](https://atlas.mitre.org/) | ATLAS como vocabulario de riesgos | Citada | WEB |
| SRC028 | [OWASP](https://genai.owasp.org/) | Riesgos de IA generativa | Citada | WEB |
| SRC029 | [Partnership on AI](https://www.partnershiponai.org/) | Recomendaciones de gobernanza | Candidata | WEB |
| SRC030 | [INCIBE](https://www.incibe.es/) | Publicaciones institucionales españolas | Candidata | WEB |
| SRC031 | [AEPD](https://www.aepd.es/) | Guías de privacidad españolas | Candidata | WEB |
| SRC032 | [OCDE](https://www.oecd.org/en/topics/artificial-intelligence.html) | Políticas públicas internacionales | Candidata | WEB |
| SRC033 | [ENISA](https://www.enisa.europa.eu/publications) | Publicaciones europeas | Pendiente | WEB |
| SRC034 | [CISA](https://www.cisa.gov/news-events/cybersecurity-advisories) | Comunicaciones institucionales | Pendiente | WEB |

SRC033 y SRC034 identifican rutas concretas de ENISA y CISA que no se pudieron verificar directamente. No interpretar el fallo como retirada de la publicación. La existencia de otros documentos del mismo organismo no valida estas rutas. En las candidatas API y RSS se registra la documentación de acceso. El endpoint de producción queda vacío hasta la admisión.

## 3. Contratos y límites de consulta

| Perfil | Datos mínimos y límites documentados para planificar |
|---|---|
| GH | [GitHub REST](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api). 60 solicitudes por hora por IP sin autenticar. Cinco peticiones por actualización completa. Doce actualizaciones agotarían ese límite teórico si no hubiera otro consumo. |
| HF | [Hub](https://huggingface.co/docs/hub/rate-limits). Referencia anónima de 500 llamadas API por IP en cinco minutos, sujeta a cambios. Tres por actualización. Las [descargas](https://huggingface.co/docs/hub/models-download-stats) no identifican usuarios únicos. |
| PAPER / RSS | [Condiciones arXiv](https://info.arxiv.org/help/api/tou.html). Para interfaces clásicas, una conexión y al menos tres segundos entre peticiones. Distinguir metadatos descriptivos CC0 del texto sujeto a derechos propios. |
| API bibliográfica | [Crossref](https://www.crossref.org/documentation/retrieve-metadata/rest-api/access-and-authentication/) distingue en acceso público cinco consultas DOI por segundo de una consulta de búsqueda por segundo, con concurrencia uno. Revisar [OpenAlex](https://developers.openalex.org/how-to-use-the-api/rate-limits-and-authentication) antes de asignar presupuesto o clave. |
| WEB | Revisión humana de título, URL, fecha y sección. Sin extracción masiva ni autorización implícita de reproducción. |

Los límites son referencias fechadas. Antes de programar, confirmar condiciones y cuotas efectivas. Dar prioridad a cabeceras del proveedor, pausar ante 429 y conservar la observación previa con su fecha en el histórico futuro. El panel actual muestra «Sin datos» al fallar una consulta. La recuperación de 000A sigue siendo una prueba local.

## 4. Gobierno del registro

- **Identidad.** source_id es la clave local estable. entity_id enlaza con la ficha. provider_id permite contrastar la identidad externa. Una fuente nueva que cite el mismo trabajo no se contabiliza como reproducción independiente.
- **Procedencia.** url apunta al recurso y endpoint a la consulta activa. profile define el canal. role distingue el uso editorial. territories contiene etiquetas T separadas por espacios. No asignar un nivel de evidencia a toda una organización.
- **Campos y derechos.** fields delimita los campos de trabajo. rights indica las restricciones editoriales y policy enlaza las condiciones consultadas cuando corresponde. La presencia de una URL pública no acredita licencia de redistribución. No descargar pesos, copiar artículos ni indexar datos de contribuidores.
- **Coste y frecuencia.** mode describe el modo del registro. cadence es una propuesta para revisión o el evento de actualización del panel. scheduled permanece en falso. public_anonymous describe acceso sin clave. not_budgeted significa que no se ha aprobado gasto. No se han auditado cuotas de cuenta ni contratado servicios.
- **Responsabilidad.** data revisa identidades y contratos técnicos. editorial valida metodología, derechos y conflictos. Las frecuencias daily, weekly y monthly no constituyen tareas activas.

### Admisión de una fuente nueva

1. Confirmar editor, URL canónica, identificador estable, alcance y posible duplicado.
2. Registrar términos, política de atribución, campos necesarios, límites y coste máximo. Si falta información, mantener el canal automático deshabilitado.
3. Probar una muestra en modo lectura, documentar una respuesta inválida y contrastar el resultado con la publicación original.
4. Aprobar por revisión editorial y técnica. Incorporar la ficha y adaptar las pruebas versionadas en el mismo cambio. La activación de un calendario requiere validación operativa independiente.
5. Ante retirada o cambio de licencia, suspender la recolección, revisar datos derivados y documentar la decisión.

## 5. Verificación reproducible

Desde la raíz, ejecutar con Python 3.10 o superior:

```bash
python tests/000C/check.py
python tests/000B/check.py
python tests/000A/check.py
```

000A requiere jsonschema 4.18 o posterior de la serie 4. Las pruebas de 000C son locales. Comprueban 34 claves y URL únicas, reparto de estados, 14 correspondencias, ocho endpoints, etiquetas, fechas, ausencia de calendarios y paridad del CSV. Se rechazaron seis alteraciones deliberadas: ID repetido, territorio inexistente, endpoint sustituido, programación activada, pendiente habilitada y fecha de lectura en un artículo. Usar `--export` solo para regenerar el CSV desde JSON tras revisar los cambios.

**Resultado** · PASS estructural 000C. La siguiente fase 000D definirá unidades, ventanas, denominadores, frescura y valores ausentes para cada indicador.
