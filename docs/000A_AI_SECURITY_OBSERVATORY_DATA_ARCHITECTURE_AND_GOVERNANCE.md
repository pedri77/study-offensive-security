# 000A · Arquitectura y gobierno de datos

**12 de diciembre de 2026 · Resultado de aceptación local · PASS acotado**

[PRD maestro](./000_AI_SECURITY_CAPABILITY_OBSERVATORY_MASTER_PRD.md) · [Esquema](../schemas/000A.schema.json) · [Catálogo de referencia](../tests/000A/catalog.json) · [Prueba](../tests/000A/check.py)

## Decisión

Mantener el panel actual mientras se demuestra la recuperación fuera de producción. Esta fase fija la referencia de migración en el [commit 3947928](https://github.com/pedri77/study-offensive-security/tree/3947928cc8fd9d564e5be8211f0013bf2e27eb09). El JSON conserva el orden y los campos id, name, use, source, url y api de las 14 fichas. Contiene cinco proyectos, tres modelos y seis artículos. Las métricas usadas en la prueba son ficticias.

La versión 000A.1 es un contrato de transición. El identificador corresponde al ID externo existente. Antes de ampliar las fuentes, crear un ID interno estable, índice único por proveedor, clase e ID externo y tabla de alias. Preservar el identificador de exportación antiguo y exigir revisión de colisiones. El esquema definitivo incorporará los campos comunes de procedencia, versión y estado del PRD. Ninguna métrica ficticia se promoverá al catálogo público de resultados.

## Trayecto del dato

| Etapa | Entrada y salida | Condición de rechazo |
|---|---|---|
| Referencia | Comparar las filas literales de index.html con catalog.json sin ejecutar JavaScript | Desviación en texto, enlace, orden o recuento |
| Normalización | Validar cada entidad y cada observación con JSON Schema 2020-12 | Propiedades inesperadas, valor negativo o tipo inválido |
| Conciliación | Relacionar estrellas con proyectos y descargas con modelos | ID repetido, huérfano, métrica incompatible o serie incompleta |
| Persistencia de ensayo | Serializar payload.json y manifest.json en UTF-8 determinista | Huella o conteo incorrectos |
| Activación | Releer manifiesto, datos y relaciones antes de sustituir latest | Ante error permanece el puntero vigente |
| Recuperación | Reactivar un corte anterior conocido y reconciliar todas las filas | Si falla, detener y conservar la última referencia íntegra |

### Identidad e histórico

Cada corte se identifica por el SHA-256 de su manifiesto. El manifiesto declara versión, indicador synthetic obligatorio, fecha UTC, ID anterior, recuentos y SHA-256 del contenido. El contenido incluye entidades y observaciones. Se ordenan claves y se conservan las listas en orden de referencia. La misma entrada, fecha y antecesor producen el mismo ID. Las huellas detectan alteraciones respecto a una referencia conocida. Para acreditar autoría en producción se deberá proteger la publicación y verificar su procedencia por separado.

En el ensayo se usa un directorio temporal con un único escritor y sustitución local del puntero. Los dos cortes se eliminan al terminar y pueden regenerarse. Para producción se propone conservar cortes fechados, publicar los objetos antes del manifiesto vigente y retener al menos dos versiones recuperables. Antes de ello, verificar capacidad de almacenamiento, política de retirada y concurrencia. No se presupone que una publicación web tenga las mismas garantías que una operación local.

### Degradación y recuperación

- Con observación previa y API caída, copiar valor y observed_at, marcar stale y registrar el fallo. La fecha del corte no sustituye a la de medición.
- Si nunca hubo dato, la interfaz futura mostrará N/D y el motivo. El ensayo exige ocho series y bloquea un primer corte incompleto. La representación de ausencias se resolverá en 000D.
- Un cero medido se conserva. No inferir bajas por permisos, límites de cuota o errores de red.
- Para revertir, identificar el último manifiesto fiable, verificar ambas huellas y conteos, validar entidades y referencias, activar y comparar todo el contenido restaurado. Registrar incidente, versión anterior, versión resultante y decisión. En producción, comprobar además los datos servidos por Pages.

## Responsabilidades y controles propuestos

| Responsable | Puede | Límite |
|---|---|---|
| Recopilador | Leer metadatos de fuentes admitidas | Sin ejecución de código externo ni escritura en producción |
| Ingeniería de datos | Proponer transformaciones, esquemas y cortes | Sin aprobar conclusiones científicas |
| Revisión editorial | Contrastar localizadores, derechos y conflictos | Revisión independiente de nuevas afirmaciones |
| Publicación | Activar cortes validados o revertir | Sin acceso a secretos de recopilación |
| Responsable de producto | Aprobar presupuesto, conservación y excepciones | Documentar motivo, fecha y alcance |

Mantener en el repositorio público solo metadatos autorizados, agregados y pruebas con datos ficticios identificables. No registrar respuestas completas, secretos ni datos personales de contribuidores. Para una retirada, suspender la exposición, revisar copias y derivados, corregir exportaciones y documentar la resolución sin reproducir el contenido retirado. Los cambios incompatibles requieren nueva versión, migración reversible y conciliación previa.

## Prueba reproducible

Desde la raíz, con Python 3.10 o superior y jsonschema 4.18 o superior en la serie 4, ejecutar:

```bash
python tests/000A/check.py
```

El ensayo no necesita tokens, llamadas de red ni panel en ejecución. La prueba toma el index.html de referencia y presupone su formato literal actual. Al cambiar al catálogo externo, sustituir el lector por una comparación de la exportación efectiva con la referencia congelada.

| Caso | Resultado local |
|---|---|
| Comparar seis campos de las 14 entidades | PASS · 5 + 3 + 6 |
| Repetir A con los mismos datos | PASS · mismo identificador |
| Crear B con una fuente indisponible | PASS · se conserva el cero previo y su fecha |
| Duplicar una entidad | PASS · bloqueado |
| Añadir referencia inexistente | PASS · bloqueada |
| Asignar valor negativo | PASS · bloqueado |
| Volver de B a A | PASS · igualdad completa de entidades y observaciones |
| Alterar B e intentar reactivarlo | PASS · permanece A |

```text
PASS 000A | 14 entities | 8 observations per snapshot | restored A
A 0c7e01ccc0a7316adbeefe6ad1cb733c3f055a8ee9a483b82961286fc840e139
B 7f4fc634d6480f5a48a2871ab11fa106b9cfa3d8dd156040a0270dd82dd0f040
```

## Consumo y transición

El ensayo local procesa 14 entidades y 16 observaciones entre ambos cortes. Realiza cero solicitudes a proveedores y no usa inferencia ni infraestructura adicional. Objetivo de gasto incremental de 0 €. La facturación de la cuenta y las cuotas de Actions no se han auditado. No se activa ningún calendario ni se cambia la fuente del panel.

Antes de F007 medir solicitudes por página, duración, volumen de salida y coste por ejecución. Estimar consumo mensual por frecuencia, reintentos y retención. Si falta evidencia de cuota disponible, mantener la ejecución manual. El siguiente entregable F000B deberá validar 20 territorios, 30 dominios, etiquetas múltiples y estados de cobertura sin duplicar entidades.
