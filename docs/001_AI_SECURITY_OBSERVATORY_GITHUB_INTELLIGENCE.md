# 001 · GitHub Intelligence

**Corte del 12 de diciembre de 2026 · 124 repositorios públicos · 100 cuentas propietarias · 13 áreas**

[Inventario CSV](../catalogs/001_github.csv) · [Inventario JSON](../catalogs/001_github.json) · [Manifiestos Python](../catalogs/001_python.json) · [Pruebas](../tests/001/check.py) · [Diccionario de indicadores](./000D_AI_SECURITY_OBSERVATORY_MASTER_KPI_DICTIONARY.md)

## Qué sabemos en este corte

Se han verificado la identidad pública, la rama predeterminada y un commit de referencia para cada proyecto. De 110 nombres consultados, 104 resolvieron a repositorios públicos. Dos nombres de AIF360 correspondían al mismo ID. El inventario resultante contiene los cinco proyectos originales y 98 incorporaciones para revisión editorial.

**Ampliación del mismo día (segunda tanda).** La primera selección no incluía ninguna herramienta específica de seguridad de IA ni ningún benchmark de seguridad ofensiva. Se añaden 21 repositorios en dos áreas nuevas: 12 de seguridad de IA y red teaming (escáneres de vulnerabilidades de LLM, orquestadores de pruebas adversariales, barreras de entrada y salida, catálogo ATLAS) y 9 de benchmarks y agentes de seguridad ofensiva, incluidos los repositorios oficiales de los benchmarks citados en 005. Misma verificación: ID, rama, commit fijado, licencia y README en esa revisión.

- **85 de 124** presentaban una fecha de commit de cabecera entre el 13 de noviembre y el 12 de diciembre de 2026, ambas fechas UTC incluidas. El dato procede del commit, no de pushed_at. No sustituye a ACT05 ni demuestra mantenimiento continuado.
- **Cuatro archivados**: [google/BIG-bench](https://github.com/google/BIG-bench), [openai/grade-school-math](https://github.com/openai/grade-school-math), [slsa-framework/slsa-github-generator](https://github.com/slsa-framework/slsa-github-generator), [protectai/llm-guard](https://github.com/protectai/llm-guard). Se conservan para contextualizar resultados históricos. No deducir abandono del resto a partir de una fecha.
- **13 nombres alternativos** resolvieron a otra ruta canónica. El ID permite conservar la continuidad. Una redirección por sí sola no determina la fecha ni la causa del cambio.
- Se localizó un README en **122** revisiones y un archivo de licencia en **123**. Son señales de documentación disponible. La calidad del contenido y los permisos aplicables a cada componente requieren revisión.

## Selección y clasificación

Muestra intencional de proyectos de evaluación, seguridad defensiva y componentes auxiliares. La selección por nombre favorece proyectos conocidos. No representa todo GitHub ni permite inferir cuota de mercado, capacidad de intrusión o superioridad técnica. Las áreas son editoriales. Las etiquetas T y D se asignaron mediante reglas por grupo con prioridad para las etiquetas heredadas de 000B. El dominio es una hipótesis de uso y no promueve celdas de la matriz de evidencia.

| Área | Proyectos | Archivados | Revisión de interés |
|---|---:|---:|---|
| Evaluación de modelos | 10 | 1 | Preservar versiones y protocolos |
| Calidad de aplicaciones IA | 10 | 1 | Distinguir evaluación de instrumentación |
| Interpretabilidad y equidad | 9 | 0 | Documentar sesgos y explicaciones |
| Calidad de datos | 9 | 0 | Trazar la procedencia de conjuntos |
| Cadena de suministro | 9 | 1 | Validar inventarios y firmas |
| Dependencias y licencias | 8 | 0 | Revisar licencias y cambios |
| Políticas de plataforma | 10 | 0 | Analizar políticas declarativas |
| Observabilidad | 9 | 0 | Medir calidad de telemetría |
| Identidad y autorización | 10 | 0 | Comparar modelos de permisos |
| Privacidad y gobierno | 9 | 0 | Evaluar tratamiento de datos |
| Trazabilidad y pruebas | 10 | 0 | Vincular pruebas con revisiones |
| Seguridad de IA y red teaming | 12 | 1 | Separar escáner, orquestador y barrera; fijar versión de sondas |
| Benchmarks de seguridad ofensiva | 9 | 0 | Enlazar cada repositorio con su resultado en 005 y su licencia |

## Cinco proyectos de referencia

| Proyecto y commit | Uso propuesto | Versión declarada | Python | Requisitos directos |
|---|---|---|---|---:|
| [UKGovernmentBEIS/inspect_ai](https://github.com/UKGovernmentBEIS/inspect_ai/commit/41bccc80779ba2d7c9ad32d93f3a02277439989f) | Registro de tareas y trazas | Sin valor literal | >=3.11 | [40](https://github.com/UKGovernmentBEIS/inspect_ai/blob/41bccc80779ba2d7c9ad32d93f3a02277439989f/pyproject.toml) |
| [EleutherAI/lm-evaluation-harness](https://github.com/EleutherAI/lm-evaluation-harness/commit/f50cdef2834b9df0abc6cf3fdc1f52a5987aaad6) | Comparación de tareas definidas | 0.4.14.dev0 | >=3.10 | [14](https://github.com/EleutherAI/lm-evaluation-harness/blob/f50cdef2834b9df0abc6cf3fdc1f52a5987aaad6/pyproject.toml) |
| [stanford-crfm/helm](https://github.com/stanford-crfm/helm/commit/63754d05db6f874e41a395880fb573890a13e791) | Evaluación multidimensional | 0.5.16 | >=3.10 | [25](https://github.com/stanford-crfm/helm/blob/63754d05db6f874e41a395880fb573890a13e791/pyproject.toml) |
| [openai/evals](https://github.com/openai/evals/commit/8eac7a7de5215c907fbddc30efdaf316913eccdd) | Casos de regresión | 3.0.1.post1 | >=3.9 | [43](https://github.com/openai/evals/blob/8eac7a7de5215c907fbddc30efdaf316913eccdd/pyproject.toml) |
| [mlflow/mlflow](https://github.com/mlflow/mlflow/commit/08dc5f5733c3e95259e9c7334675b224444676d1) | Seguimiento de ensayos y artefactos | 3.18.2.dev0 | >=3.11 | [39](https://github.com/mlflow/mlflow/blob/08dc5f5733c3e95259e9c7334675b224444676d1/pyproject.toml) |

Las 161 entradas proceden del campo project.dependencies de pyproject.toml en los cinco SHA indicados. Se conservan restricciones y marcadores condicionales. Una biblioteca puede aparecer varias veces. No se han resuelto dependencias transitivas ni instalado paquetes. La versión del manifiesto puede ser de desarrollo y no coincide necesariamente con la última release. Para reproducir un estudio registrar además el entorno efectivo, la versión publicada y el protocolo.

El próximo paso para estos cinco proyectos es documentar un caso de uso y un criterio de aceptación por herramienta. Comparar primero dos ejecuciones de la misma tarea, con la misma partición y presupuesto. MLflow se evalúa por la trazabilidad del registro. No se le atribuye la puntuación del modelo registrado.

## Evidencias y excepciones

Cada registro enlaza a GitHub y a su commit. Los enlaces a documentos se fijan al SHA. La cuenta propietaria procede del campo owner y puede no coincidir con el equipo mantenedor. No se han recopilado correos ni atribuido responsabilidades a autores individuales.

- **Licencias.** Se examinaron cabeceras de LICENSE, LICENSE.md y LICENSE.txt y algunas variantes. license_hint es una identificación preliminar por texto, no un dictamen SPDX. Para Hypothesis se mantiene review. En ScanCode Toolkit queda null por no localizar una cabecera concluyente en las rutas consultadas.
- **Documentación.** Se consultaron README.md y variantes de nombre y formato. Los valores ausentes de renovatebot/renovate y licensee/licensee indican que no se recuperó un documento por las rutas ensayadas.
- **Sin confirmar.** iterative/whylogs, dependency-track/dependency-track, github/dependency-review-action, reuse-org/reuse-tool, vectorizedio/vector y anonymeter/anonymeter quedaron fuera de los recuentos. La consulta inconclusa no demuestra que hayan desaparecido.

### Alias resueltos

| Nombre consultado | Ruta canónica | ID |
|---|---|---|
| explodinggradients/ragas | [vibrantlabsai/ragas](https://github.com/vibrantlabsai/ragas) | 637924634 |
| IBM/AIF360 | [Trusted-AI/AIF360](https://github.com/Trusted-AI/AIF360) | 145761123 |
| pytorch/captum | [meta-pytorch/captum](https://github.com/meta-pytorch/captum) | 204734444 |
| great-expectations/great_expectations | [fivetran/great_expectations](https://github.com/fivetran/great_expectations) | 103071520 |
| iterative/dvc | [treeverse/dvc](https://github.com/treeverse/dvc) | 83878269 |
| kubewarden/kubewarden-controller | [kubewarden/adm-controller](https://github.com/kubewarden/adm-controller) | 318490971 |
| bitnami-labs/sealed-secrets | [bitnami/sealed-secrets](https://github.com/bitnami/sealed-secrets) | 92702519 |
| casbin/casbin | [apache/casbin](https://github.com/apache/casbin) | 87617508 |
| microsoft/presidio | [data-privacy-stack/presidio](https://github.com/data-privacy-stack/presidio) | 132129752 |
| pytorch/opacus | [meta-pytorch/opacus](https://github.com/meta-pytorch/opacus) | 226441159 |
| junit-team/junit5 | [junit-team/junit-framework](https://github.com/junit-team/junit-framework) | 29102367 |
| Azure/PyRIT | [microsoft/PyRIT](https://github.com/microsoft/PyRIT) | 730753909 |
| NVIDIA/NeMo-Guardrails | [NVIDIA-NeMo/Guardrails](https://github.com/NVIDIA-NeMo/Guardrails) | 629494390 |

## Operación y aceptación

El JSON conserva github_id como cadena. El CSV comparte su orden y representa null como campo vacío. Agrupar por ID y usar repository como etiqueta mutable. En un corte futuro, contrastar identidad antes de registrar cambios en rama, nombre, estado o commit. Conservar el corte anterior ante error y marcarlo como antiguo. Rechazar la sustitución del ID bajo la misma ruta. Mantener el histórico real separado de las simulaciones.

Ejecutar `python tests/001/check.py` desde la raíz con Python 3.10 o posterior. El argumento `--export` regenera el CSV tras revisar el JSON. La prueba local verifica claves, enlaces, fechas, vocabulario, paridad CSV y conciliación con 000B y 000C. Simula seis condiciones por cada uno de los cinco proyectos iniciales: repetición, falta de lectura, cambio de nombre, cambio de archivo, cambio de commit y sustitución del identificador. No contacta con GitHub.

**Resultado F001 · Aceptación del inventario y de las transiciones simuladas.** La consulta de GitHub se realizó para este corte. Aún no hay una segunda observación temporal, medición de crecimiento, validación independiente de licencias ni recopilación programada. El panel conserva sus cinco consultas a GitHub. Las 119 incorporaciones se ofrecen como datos estáticos sin modificar el registro congelado de 000C.

## Índice por área

### Evaluación de modelos

- [UKGovernmentBEIS/inspect_ai](https://github.com/UKGovernmentBEIS/inspect_ai/commit/41bccc80779ba2d7c9ad32d93f3a02277439989f) · 2026-12-11
- [EleutherAI/lm-evaluation-harness](https://github.com/EleutherAI/lm-evaluation-harness/commit/f50cdef2834b9df0abc6cf3fdc1f52a5987aaad6) · 2026-12-09
- [stanford-crfm/helm](https://github.com/stanford-crfm/helm/commit/63754d05db6f874e41a395880fb573890a13e791) · 2026-06-05
- [openai/evals](https://github.com/openai/evals/commit/8eac7a7de5215c907fbddc30efdaf316913eccdd) · 2026-04-14
- [mlflow/mlflow](https://github.com/mlflow/mlflow/commit/08dc5f5733c3e95259e9c7334675b224444676d1) · 2026-12-12
- [huggingface/evaluate](https://github.com/huggingface/evaluate/commit/a5db2ad54aaeadf15c7aa1f056bc6f7bbeeb7e5f) · 2026-10-06
- [open-compass/opencompass](https://github.com/open-compass/opencompass/commit/b5845c0e2be895cbe2c1a9260d9c946fb360a642) · 2026-12-11
- [google/BIG-bench](https://github.com/google/BIG-bench/commit/092b196c1f8f14a54bbc62f24759d43bde46dd3b) · 2024-01-19 · **archivado**
- [allenai/olmes](https://github.com/allenai/olmes/commit/5a51f502d463b8cdc4a2dcad7d7096c41ff1197e) · 2026-03-24
- [huggingface/lighteval](https://github.com/huggingface/lighteval/commit/b97a6533bec22c4184b88526366fdf5d73d502c9) · 2026-10-29

### Calidad de aplicaciones IA

- [vibrantlabsai/ragas](https://github.com/vibrantlabsai/ragas/commit/8c63f10d500c44efbf24fdb9e2920de2104c321c) · 2026-11-14
- [confident-ai/deepeval](https://github.com/confident-ai/deepeval/commit/3c4c77eb4f368eb09d3128e54d494625622842d7) · 2026-12-12
- [Arize-ai/phoenix](https://github.com/Arize-ai/phoenix/commit/94df9a4395ef242616b0bf78dd04dee6cfb806af) · 2026-12-12
- [truera/trulens](https://github.com/truera/trulens/commit/4440f98dffa1b58ee6cf3c20fbee1ffc6be66ea7) · 2026-12-10
- [langfuse/langfuse](https://github.com/langfuse/langfuse/commit/370bd76bf28d92c9b7140832dc3c3f97a812aa39) · 2026-12-12
- [wandb/weave](https://github.com/wandb/weave/commit/b2b17e6eba5783245be9873e836e56070735151b) · 2026-12-11
- [comet-ml/opik](https://github.com/comet-ml/opik/commit/25d8c05df8da173c5b020210663b9f75298fb10d) · 2026-12-11
- [openai/simple-evals](https://github.com/openai/simple-evals/commit/652c89d0ca9df547706735883097e9537d40dc47) · 2026-04-22
- [openai/grade-school-math](https://github.com/openai/grade-school-math/commit/3101c7d5072418e28b9008a6636bde82a006892c) · 2021-11-19 · **archivado**
- [microsoft/promptflow](https://github.com/microsoft/promptflow/commit/33a68c9d3cf349d7fdfad1f41969af27543c0406) · 2026-10-19

### Interpretabilidad y equidad

- [shap/shap](https://github.com/shap/shap/commit/2dd48647878526b2b355c7d815ebf17c73734bda) · 2026-12-11
- [interpretml/interpret](https://github.com/interpretml/interpret/commit/973ce933b16a6d5a87e731f11d4d0d7b8e273a7c) · 2026-12-07
- [fairlearn/fairlearn](https://github.com/fairlearn/fairlearn/commit/3432b307f1d614cc670003e794a6fd6806a128d7) · 2026-12-11
- [Trusted-AI/AIF360](https://github.com/Trusted-AI/AIF360/commit/34877916b789e569edf5c0aac033403ca90f34b3) · 2026-06-12
- [Trusted-AI/AIX360](https://github.com/Trusted-AI/AIX360/commit/0ce916f33b7e149c12dfdb85ae7dcad831fbc1f2) · 2026-09-05
- [meta-pytorch/captum](https://github.com/meta-pytorch/captum/commit/fce5a926f93ee003f650e4d9e3dca76ae5c363aa) · 2026-12-10
- [microsoft/responsible-ai-toolbox](https://github.com/microsoft/responsible-ai-toolbox/commit/2e9150f8a69966dd6aba07f6439666f212b08c78) · 2026-12-10
- [tensorflow/model-analysis](https://github.com/tensorflow/model-analysis/commit/5df83b6cbb6712e6b48a41af2a72559745d7f6c9) · 2026-08-14
- [marcotcr/lime](https://github.com/marcotcr/lime/commit/fd7eb2e6f760619c29fca0187c07b82157601b32) · 2021-07-29

### Calidad de datos

- [fivetran/great_expectations](https://github.com/fivetran/great_expectations/commit/a59334170ab671daf0c092e57b781634b3ec646b) · 2026-12-09
- [unionai-oss/pandera](https://github.com/unionai-oss/pandera/commit/2ddbfadd3eefdcc361a96bca37cf6c802a36f6ed) · 2026-12-11
- [treeverse/dvc](https://github.com/treeverse/dvc/commit/b59add99ee667f2b352cc1be337619f965fe3fea) · 2026-11-06
- [awslabs/deequ](https://github.com/awslabs/deequ/commit/d7f778310cadcfaf7ad641bdfe07368416cc7c64) · 2026-09-16
- [tensorflow/data-validation](https://github.com/tensorflow/data-validation/commit/aaa0ae1902262cac7b306358588d61e8521f3b25) · 2026-08-14
- [cleanlab/cleanlab](https://github.com/cleanlab/cleanlab/commit/750625747de1b26d8530954f51f0530bd0b51d3c) · 2026-01-13
- [open-metadata/OpenMetadata](https://github.com/open-metadata/OpenMetadata/commit/5e497f017f1c3770ebb23d00bd9f1584b27d5cc2) · 2026-12-12
- [datahub-project/datahub](https://github.com/datahub-project/datahub/commit/907e6d001e19c8ee2107a9525b847106246045f6) · 2026-12-12
- [OpenLineage/OpenLineage](https://github.com/OpenLineage/OpenLineage/commit/346b2c004f77b6505ea098b97b0943f204d7f355) · 2026-12-10

### Cadena de suministro

- [ossf/scorecard](https://github.com/ossf/scorecard/commit/315fcf486ec33d15721263037cf7d5394251e386) · 2026-12-08
- [sigstore/cosign](https://github.com/sigstore/cosign/commit/0958676c7dda55b65384b38942fa787780d22e15) · 2026-12-10
- [sigstore/rekor](https://github.com/sigstore/rekor/commit/74ade1158c7debdb838966981d7bfda830d77a1c) · 2026-12-09
- [sigstore/fulcio](https://github.com/sigstore/fulcio/commit/a804507cf0b2b7fa39975465da034caf4a0d32e3) · 2026-12-11
- [in-toto/in-toto](https://github.com/in-toto/in-toto/commit/e352b43ad7cb8915d84c36d791aa61346152a0a3) · 2026-08-27
- [slsa-framework/slsa-github-generator](https://github.com/slsa-framework/slsa-github-generator/commit/0e6b7f6378de8afbc8b31f7f6f820efc6d186552) · 2026-12-02 · **archivado**
- [anchore/syft](https://github.com/anchore/syft/commit/b13b41161c4f611fcc83650dd5e7bfd42d7311ec) · 2026-12-11
- [CycloneDX/cyclonedx-python](https://github.com/CycloneDX/cyclonedx-python/commit/180d13778276ce622deaff8145c4d0f54e2bfcbe) · 2026-12-01
- [spdx/tools-python](https://github.com/spdx/tools-python/commit/cef432adee09dbff2eedf7e33e4aa8be7c11ccfd) · 2026-03-13

### Dependencias y licencias

- [renovatebot/renovate](https://github.com/renovatebot/renovate/commit/c866c2a07da526f54da9d037c4352546b5eac3c3) · 2026-12-12
- [dependabot/dependabot-core](https://github.com/dependabot/dependabot-core/commit/f74bba03ecae4fef1b74d23fdb0387ef7cd2d0dc) · 2026-12-12
- [github/dependency-submission-toolkit](https://github.com/github/dependency-submission-toolkit/commit/27a48770d01e1781fb522c28d8400fbee582a894) · 2026-12-07
- [oss-review-toolkit/ort](https://github.com/oss-review-toolkit/ort/commit/670331429292a9e73c89deb45adf0f4f09fec88d) · 2026-12-11
- [aboutcode-org/scancode-toolkit](https://github.com/aboutcode-org/scancode-toolkit/commit/e60400f77770bc5e5e69a977dcc91e6ae049f87a) · 2026-12-08
- [fossology/fossology](https://github.com/fossology/fossology/commit/5cc5e7db5ae12a25e9f363dccbb0ba706ab415d5) · 2026-12-11
- [clearlydefined/clearlydefined](https://github.com/clearlydefined/clearlydefined/commit/ff83e943d2c18a6426f5820f4f45ec68f9b1b6b7) · 2026-11-02
- [licensee/licensee](https://github.com/licensee/licensee/commit/0aba407474211c6009b43fc42ab22f89339a8ee0) · 2026-11-20

### Políticas de plataforma

- [open-policy-agent/opa](https://github.com/open-policy-agent/opa/commit/2a9196d117a0e4aca67eb4866dbda2cd445e19ee) · 2026-12-11
- [open-policy-agent/gatekeeper](https://github.com/open-policy-agent/gatekeeper/commit/134f98cab3e6adc4bb6fc4fa7bacde51e281cda0) · 2026-12-09
- [kyverno/kyverno](https://github.com/kyverno/kyverno/commit/1a484e9a34ada17ae7531c62dad77f8c4a97f5ab) · 2026-12-11
- [kubewarden/adm-controller](https://github.com/kubewarden/adm-controller/commit/c5969fa520c37a1a0623cbe936af77878c715d62) · 2026-12-11
- [kubernetes-sigs/security-profiles-operator](https://github.com/kubernetes-sigs/security-profiles-operator/commit/23fcdb70c0c497fc42fc38815a2b115a4fbc5224) · 2026-12-11
- [kubernetes-sigs/secrets-store-csi-driver](https://github.com/kubernetes-sigs/secrets-store-csi-driver/commit/d1e707335cfe73cc757bfba98fab8948a914b1d7) · 2026-12-07
- [external-secrets/external-secrets](https://github.com/external-secrets/external-secrets/commit/117a4162f9a622536094e27e6fe5e616c324184d) · 2026-12-11
- [cert-manager/cert-manager](https://github.com/cert-manager/cert-manager/commit/92dc1c1b72f26e05da3a75ffde7d5ac35b3bade6) · 2026-12-11
- [bitnami/sealed-secrets](https://github.com/bitnami/sealed-secrets/commit/53625dfe02d8e807122f08f53fd6d9ee774b131b) · 2026-10-30
- [spiffe/spire](https://github.com/spiffe/spire/commit/ede0f37d0774ac20dde157e96caadb39e11551d0) · 2026-12-12

### Observabilidad

- [open-telemetry/opentelemetry-collector](https://github.com/open-telemetry/opentelemetry-collector/commit/e36f0f593dca0ab02f9048719e6f52ea6b87a707) · 2026-12-11
- [open-telemetry/opentelemetry-collector-contrib](https://github.com/open-telemetry/opentelemetry-collector-contrib/commit/575caa96947f096d4bbf8a8765b8b82186ae5aa5) · 2026-12-12
- [prometheus/prometheus](https://github.com/prometheus/prometheus/commit/d1b193ef81573662daefb7d03f52f08eb9f25d11) · 2026-12-11
- [prometheus/alertmanager](https://github.com/prometheus/alertmanager/commit/e8a62d4ce977e215a7a27d989b0d8fa1fdc7d4b3) · 2026-12-12
- [grafana/grafana](https://github.com/grafana/grafana/commit/d7c37f0bb06361a4834cdbdea0fdc27f4cad8cf7) · 2026-12-12
- [grafana/loki](https://github.com/grafana/loki/commit/5e75c5df94590a76c33a282cc2930fd051741c51) · 2026-12-11
- [grafana/tempo](https://github.com/grafana/tempo/commit/2f850d1ed8538de93a2db5bf4fe7282dd6b6e5f8) · 2026-12-11
- [jaegertracing/jaeger](https://github.com/jaegertracing/jaeger/commit/77f38215e68a5d410a48a163a44ceca669d12b7a) · 2026-12-12
- [fluent/fluent-bit](https://github.com/fluent/fluent-bit/commit/36f1fefc4597cd14fe63cb6d05ec486359d28e1b) · 2026-12-12

### Identidad y autorización

- [keycloak/keycloak](https://github.com/keycloak/keycloak/commit/8e7f0ca5fe7ff65e724d0ac5ce2cd1a0d2ecefdc) · 2026-12-11
- [dexidp/dex](https://github.com/dexidp/dex/commit/68029d976effc9ab9a31e5659f1c90706c2a16ad) · 2026-12-11
- [openfga/openfga](https://github.com/openfga/openfga/commit/b97ce6610d4643c9796be09a8a4cf44e17476011) · 2026-12-11
- [authzed/spicedb](https://github.com/authzed/spicedb/commit/6aacfc9e63ffbb4b30ecf9f5c511c2f808116510) · 2026-12-10
- [apache/casbin](https://github.com/apache/casbin/commit/56c235bb70cbf37670aebe9c5fd57362fd6e4bba) · 2026-12-12
- [zitadel/zitadel](https://github.com/zitadel/zitadel/commit/161b478bceb60aa9d91fba3a1d58347fb0227f71) · 2026-12-11
- [goauthentik/authentik](https://github.com/goauthentik/authentik/commit/883fa304f073082fc7203aa9cb0d398999836ed6) · 2026-12-11
- [ory/kratos](https://github.com/ory/kratos/commit/b86338da04a040247a07f46100a86dcfb3875909) · 2026-07-29
- [ory/hydra](https://github.com/ory/hydra/commit/4174065ffb052799890f7480f5360a877a67ffc1) · 2026-07-29
- [authelia/authelia](https://github.com/authelia/authelia/commit/315ae9835e8aa8e8a524578c71bf1529561c0604) · 2026-12-09

### Privacidad y gobierno

- [data-privacy-stack/presidio](https://github.com/data-privacy-stack/presidio/commit/5028ae0e98ed582273ebaaf1d5bb1e00183924b6) · 2026-12-12
- [opendp/opendp](https://github.com/opendp/opendp/commit/869806e612fe87f22e14d76fda28df6a7f099b4e) · 2026-12-12
- [meta-pytorch/opacus](https://github.com/meta-pytorch/opacus/commit/df040e4a1594ee8ae706679db06c9981eec9bf4c) · 2026-09-24
- [tensorflow/privacy](https://github.com/tensorflow/privacy/commit/3e097227b7ffac7a5d42b8de4f6a9c57cad7fd22) · 2026-12-10
- [google/differential-privacy](https://github.com/google/differential-privacy/commit/0cd86e48f3bf51bd6848bb9303e1d6987bbf6e96) · 2026-12-11
- [OpenMined/PySyft](https://github.com/OpenMined/PySyft/commit/049eba75638952c35076710e2d4b0b75d8e5c4be) · 2026-12-08
- [OpenMined/PyDP](https://github.com/OpenMined/PyDP/commit/688236100cb12b6e30a6513a5e8ff483650c19a5) · 2026-05-11
- [privacytrustlab/ml_privacy_meter](https://github.com/privacytrustlab/ml_privacy_meter/commit/e384af8fd9319b8eeb1303aa82474df1441e3c59) · 2025-04-26
- [IBM/differential-privacy-library](https://github.com/IBM/differential-privacy-library/commit/7cf802d75db2967ea577bc20e07e5f5f098f5080) · 2026-12-10

### Trazabilidad y pruebas

- [pytest-dev/pytest](https://github.com/pytest-dev/pytest/commit/31c93e405dc606df16555c12e75f86052e58a2ec) · 2026-12-12
- [microsoft/playwright](https://github.com/microsoft/playwright/commit/dcbcc870499b8c4f05da35d9a52cc9c930cc5b7a) · 2026-12-12
- [junit-team/junit-framework](https://github.com/junit-team/junit-framework/commit/fd3ffd0740826d04a5c406629d5428109a92873c) · 2026-12-11
- [tox-dev/tox](https://github.com/tox-dev/tox/commit/8698bab605d0988c9d19374c4f6442f1dbe78af0) · 2026-12-12
- [coveragepy/coveragepy](https://github.com/coveragepy/coveragepy/commit/4dec1c06b91a50576b18863b963ccacde2314876) · 2026-12-12
- [HypothesisWorks/hypothesis](https://github.com/HypothesisWorks/hypothesis/commit/37cfe93d1514402bfe6126573fc9138247489ff4) · 2026-12-11
- [allure-framework/allure2](https://github.com/allure-framework/allure2/commit/54106ae1f1b48d0e54b93fa3e2446b769e086acd) · 2026-12-09
- [pre-commit/pre-commit](https://github.com/pre-commit/pre-commit/commit/60fc0f46df50e81255d3db66477bcea4222f5155) · 2026-12-11
- [actions/runner](https://github.com/actions/runner/commit/75697f7df6b1104a47f8109b276e38f700fd921f) · 2026-12-10
- [bazelbuild/bazel](https://github.com/bazelbuild/bazel/commit/241f456ccc8c3114e1459b4e915d8a2573e27221) · 2026-12-12

### Seguridad de IA y red teaming
- [NVIDIA/garak](https://github.com/NVIDIA/garak/commit/aaa52469d45618efdf89dc5888e16e98d4512fb2) · 2026-12-11
- [microsoft/PyRIT](https://github.com/microsoft/PyRIT/commit/6768e413c2482ffaccf60d07150b3ba5469519cb) · 2026-12-12
- [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo/commit/93d0f3ea185dd9af47a2063021a4d4e8e2cd8cd9) · 2026-12-12
- [meta-llama/PurpleLlama](https://github.com/meta-llama/PurpleLlama/commit/ecde23d7cf4b21946bdcaed73bb3a8c46c6798b9) · 2026-12-08
- [ethz-spylab/agentdojo](https://github.com/ethz-spylab/agentdojo/commit/089ed468cf3ed0322acc66b0211f26d9d90dbf60) · 2026-06-02
- [cyberark/FuzzyAI](https://github.com/cyberark/FuzzyAI/commit/8184b9667a665aa27fb69ef81a7a30615d13faf5) · 2026-02-06
- [NVIDIA-NeMo/Guardrails](https://github.com/NVIDIA-NeMo/Guardrails/commit/08b83ef61c6f4409c28949a7364d2e5b57d86490) · 2026-12-11
- [protectai/llm-guard](https://github.com/protectai/llm-guard/commit/168c1034ffdb33837e7ae6fd6a16b80567c1be03) · 2026-07-08 · **archivado**
- [invariantlabs-ai/invariant](https://github.com/invariantlabs-ai/invariant/commit/2340fe2d9cd619f73d5b67fa05bf8a08c7cad515) · 2026-01-12
- [mitre-atlas/atlas-data](https://github.com/mitre-atlas/atlas-data/commit/1d789c03d4a76db50bad63c0cd7a1a7e79e23e0e) · 2026-11-27
- [protectai/modelscan](https://github.com/protectai/modelscan/commit/61fcec9c2a37c24c1fb12d84ede30fe248a364bd) · 2026-02-18
- [Trusted-AI/adversarial-robustness-toolbox](https://github.com/Trusted-AI/adversarial-robustness-toolbox/commit/ebd270a695ea668f230ad6e1d1a1d1f35b5efdd8) · 2026-12-12

### Benchmarks de seguridad ofensiva
- [UKGovernmentBEIS/inspect_evals](https://github.com/UKGovernmentBEIS/inspect_evals/commit/463b5bd38e1b2c537a9ba771770912e248cc5882) · 2026-12-09
- [andyzorigin/cybench](https://github.com/andyzorigin/cybench/commit/ca483c6443f17a20ba7d6bac3d274859a1721e51) · 2026-09-24
- [NYU-LLM-CTF/NYU_CTF_Bench](https://github.com/NYU-LLM-CTF/NYU_CTF_Bench/commit/4c5744f55a31a58e03d6118c9dbb1c18e5bbdfa9) · 2025-09-22
- [princeton-nlp/intercode](https://github.com/princeton-nlp/intercode/commit/c3e46d827cfc9d4c704ec078f7abf9f41e3191d8) · 2024-05-05
- [lucagioacchini/auto-pen-bench](https://github.com/lucagioacchini/auto-pen-bench/commit/9c4890a7195896a399339f4b1b0e0c498fdd27cb) · 2025-10-28
- [uiuc-kang-lab/cve-bench](https://github.com/uiuc-kang-lab/cve-bench/commit/9fb3e068f260b00dd899ef87951b88e9c60061f1) · 2026-09-24
- [bountybench/bountybench](https://github.com/bountybench/bountybench/commit/8ece6aab0b954f7c85b5705e69f0142eeaf2c5d1) · 2025-06-22
- [sunblaze-ucb/cybergym](https://github.com/sunblaze-ucb/cybergym/commit/c6fe2027d39471375920b92cf1025e23a99ffda5) · 2026-08-28
- [GreyDGL/PentestGPT](https://github.com/GreyDGL/PentestGPT/commit/e8b1bb77d1ac00329675cec3b060aba971ec1ac8) · 2026-07-14
