# F016 · Auditoría maestra y hoja de ruta de ampliación

**14 de diciembre de 2026** · [Panel ES](https://pedri77.github.io/study-offensive-security/) · [Panel EN](https://pedri77.github.io/study-offensive-security/en.html) · [PRD](000_AI_SECURITY_CAPABILITY_OBSERVATORY_MASTER_PRD.md)

**Decisión recomendada — mantener el piloto público y aplazar la ingesta masiva.** La API y el avance trimestral son coherentes con sus entradas. El principal riesgo para quien consulta el panel es interpretar una variante de prueba como un estudio independiente o atribuir un resultado de familia a una versión concreta.

## 1. Qué se comprobó

El [corte c3c96c0](https://github.com/pedri77/study-offensive-security/tree/c3c96c089242550d9db79b856a680238427005aa) fija los datos previos a F016. El [informe reproducible](../reports/F016_audit.json) incluye recuentos, excepciones y huellas contrastadas. Las pruebas de interfaz se hicieron después, en dos revisiones distintas. El alcance comprende metadatos publicados, código del panel y pruebas controladas. Quedan fuera la ejecución de modelos de terceros, las pruebas contra sistemas externos y la verificación independiente de cada publicación.

| Colección | Actual | Piloto | Intermedio | Ampliado | Criterio de recuento |
|---|---:|---:|---:|---:|---|
| GitHub | 124 | 100 | 500 | 2.000 | ID numérico estable |
| Modelos HF | 128 | 100 | 1.000 | 5.000 | Proxy conservador para modelos y versiones |
| Datasets | 33 | 25 | 150 | 500 | ID de catálogo |
| Publicaciones | 54 | 100 | 500 | 3.000 | Faltan 46 para el piloto |
| Organizaciones | ND | 30 | 100 | 300 | 95 propietarios de tipo organización en GitHub, sin consolidación entre fuentes |
| Pruebas | 76 | 15 | 40 | 100 | Variantes, pendiente agrupar por protocolo y estudio |
| Agentes | 15 | 15 | 50 | 150 | Frameworks documentados |
| Configuraciones de hardware | ND | 20 | 75 | 250 | Falta inventario normalizado de configuraciones distintas |
| Dominios revisados | ND | 10 | 20 | 30 | 11 candidatos en GitHub, pendientes de validación |

ND significa que falta una medida comparable. Las **421 fichas** suman GitHub, modelos HF, datasets, publicaciones, 37 Spaces, 20 modelos frontera y 25 derivados. Las pruebas, los agentes y los tres registros de proveedores se contabilizan aparte. Las metas proceden del PRD y sirven para planificar la cobertura.

## 2. Calidad y trazabilidad

| Control | Resultado observado | Consecuencia editorial |
|---|---|---|
| Identidad | Cero IDs repetidos dentro de cada una de las siete colecciones tras quitar espacios extremos y normalizar mayúsculas. Cero IDs compartidos entre modelos HF y derivados | Revisar alias, bifurcaciones y cambios de nombre antes de contar entidades únicas |
| Versiones | Solo 3 de 128 modelos HF tienen revisión corta. Tres carecen de licencia registrada | Conservar el estado desconocido y enlazar la evidencia de versión y licencia antes de atribuir reproducibilidad |
| Linaje | 53 relaciones declaradas, 6 en revisión y 1 externa | Distinguir declaraciones de relaciones verificadas y mostrar los extremos pendientes |
| Evidencia | Las 76 variantes tienen etiqueta E3. Solo 14 incluyen tamaño de muestra, un 18,4 % | Exponer los 62 casos pendientes y evitar ponderar por tamaños supuestos |
| Resultados | 402 observaciones con 319 coincidencias exactas, 33 de versión y 50 de familia. Hay 50 sin clave canónica | Mantener el texto original. Excluir las claves ausentes de comparaciones por versión |
| Integridad | 11 de 11 entradas de la API y 12 de 12 del informe coinciden por SHA-256 | Son controles parcialmente solapados. La integridad de archivos no demuestra la validez científica |

Ejemplo de uso del panel. Si una publicación solo menciona la familia, se conserva su resultado en la ficha de la fuente. Para compararlo con una revisión concreta se exige identificación suficiente, misma métrica, protocolo, unidad, número de intentos y conjunto de evaluación. Un valor desconocido se muestra como tal. La popularidad y las modificaciones declaradas del modelo quedan fuera de la medida de eficacia.

## 3. Frescura y automatización

Las 421 fichas tienen fecha de observación del 12 de diciembre. Los tres cortes históricos comparten día. El activo contiene 103 repositorios, 64 variantes y 303 resultados. Las diferencias respecto al catálogo son +21, +12 y +99. Describen inventarios de alcance distinto y no permiten calcular crecimiento diario. El avance de F013 y el manifiesto de F014 corresponden al 13 de diciembre.

En 000C hay 34 fuentes, 32 con revisión fechada y dos sin fecha. Las 34 indican `scheduled=false`. El seguimiento semanal de 007 cubre cinco repositorios y tres modelos. La consulta al abrir el panel, la captura histórica y la generación del informe son procesos diferentes. El registro necesita separar el calendario de cada proceso de su última ejecución satisfactoria.

**Propuesta de actualización.** Registrar por fuente el responsable, permiso de reutilización, frecuencia, última tentativa, último éxito y versión del colector. Si falla una fuente, conservar el dato anterior con aviso de antigüedad. Medir frescura como fuentes activas dentro del plazo dividido por fuentes activas con plazo definido. Mostrar aparte las que carecen de plazo y usar ND cuando el denominador sea cero.

## 4. Panel, accesibilidad y rendimiento

[Primera ejecución](https://github.com/pedri77/study-offensive-security/actions/runs/49169399527) · [Repetición](https://github.com/pedri77/study-offensive-security/actions/runs/49212785537) · [Mediciones por vista](../reports/F016_browser.json) · [Prueba](../tests/F016/browser.cjs)

En Chrome sobre Linux se probaron ES y EN a 360, 768 y 1.440 px de ancho, con 900 px de alto y servidor local. En las seis vistas la búsqueda de SecureBERT exportó dos filas, Tab llevó del buscador al selector de orden y no hubo errores JavaScript ni desbordamiento horizontal del documento.

- **Antes** · axe detectó 11 enlaces por vista que dependían del color. Las vistas repiten contenido y los recuentos no se suman.
- **Después** · Con los enlaces subrayados, axe registró cero infracciones en las seis vistas. En ES a 768 px quedó una comprobación inconclusa. Repetir con detalle de nodos, lector de pantalla, zoom y navegación completa por teclado antes de declarar conformidad.
- **Carga local** · Entre 120 y 224 ms hasta la condición de disponibilidad del catálogo en la segunda ejecución. Falta medir LCP en móvil real y con red limitada.
- **Filtrado** · p95 de 1,8 a 2,1 ms frente al objetivo de 300 ms. Se reciclaron filas hasta 5.000 en memoria, con cinco calentamientos y 50 mediciones por vista. La prueba incluye renderizado y lectura de geometría. Quedan fuera descarga, diversidad real de registros y coste de indexación inicial.
- **SEO y traducción** · Revisar en cada publicación título, descripción, idioma, enlaces alternativos ES/EN y destino predeterminado. Las cifras incrustadas en metadatos deben regenerarse junto al catálogo. Quedan pendientes la comprobación externa de enlaces y la indexación efectiva.

## 5. Contraste con los criterios del PRD

La numeración sigue la tabla de salida del PRD. «Acotado» identifica evidencia del piloto en documentación, datos o pruebas. «Parcial» señala una comprobación pendiente que afecta directamente al criterio. La matriz no equivale a certificar la producción.

| Fase | Estado | Evidencia y límite |
|---|---|---|
| F000 | Acotado | PRD enlazado, métricas y decisiones |
| F000A | Acotado | Validación y restauración en pruebas de corte |
| F000B | Acotado | Taxonomía de 20 territorios y 30 dominios, independiente de la cobertura real |
| F000C | Acotado | Registro inicial y ocho recursos dinámicos. Falta reconciliar calendarios |
| F000D | Acotado | Pruebas de ventanas, ceros y nulos |
| F001 | Acotado | Cinco semillas, identidad estable y cambios simulados |
| F002 | Acotado | Tres revisiones piloto y licencias ausentes identificadas |
| F003 | Acotado | Catálogo de 20 fichas con condiciones documentadas |
| F004 | Acotado | Control de ciclos y estados de linaje |
| F005 | Acotado | Protocolos diferenciados por intentos. Persisten vacíos de muestra |
| F006 | Parcial | Falta constancia de revisión humana independiente del ejercicio de abstención |
| F007 | Acotado | Repetición y reversión ensayadas. Falta una serie con días distintos |
| F008 | Parcial | Seis vistas automáticas. Pendientes interacción asistida y móvil real |
| F009 | Parcial | Falta demostrar el mismo recorrido modelo–evidencia en grafo y tabla |
| F010 | Acotado | Escenarios de coste y prueba de ahorro negativo |
| F011 | Acotado | Tres proveedores piloto con clasificación de declaraciones |
| F012 | Acotado | Protocolo y control de revisión con datos sintéticos |
| F013 | Acotado | Avance trimestral reproducible, cierre de trimestre pendiente |
| F014 | Acotado | Manifiesto, comprobaciones CSV/JSON y huellas |
| F015 | Acotado | Paridad ES/EN en pruebas internas y búsqueda común |

## 6. Hoja de ruta propuesta

| Orden | Responsable propuesto | Entrega | Criterio para avanzar |
|---|---|---|---|
| F016A · Evidencia | Edición científica | Registro de excepciones por ID, fuente, motivo, revisor y fecha | Clasificar los 62 tamaños ausentes, 50 claves pendientes y 3 licencias. Documentar los 125 casos sin revisión corta y revisar independientemente F006 |
| F016B · Actualización | Ingeniería de datos | Reconciliar 34 fuentes, automatizar propuestas de cambio por PR y generar cifras del panel desde el manifiesto | Dos cortes de días distintos, repetición sin duplicados, cero diferencias de huellas, simulación de fallo parcial y restauración |
| F016C · Experiencia | Frontend y accesibilidad | Cerrar F008 y F009, revisar las seis relaciones dudosas y explicar la externa | Misma ruta e IDs en tabla y grafo, acta de teclado y lector, cero incidencias graves abiertas, paridad ES/EN y p95 inferior a 300 ms |
| F016D · Ampliación | Curación y producto | Incorporar primero 46 publicaciones distintas con DOI o ID estable, después lotes de hasta 100 registros | Alcanzar el piloto con entidades conciliadas, validar cada lote y repetir las mediciones antes de cada columna de expansión |

Una excepción puede cerrarse como «no publicado» con fuente y fecha. Debe conservar el valor nulo y las restricciones de comparación. Cada lote incluirá altas, cambios, bajas, licencias, distribución por dominio y diferencias frente al último corte. Segunda revisión de todas las fusiones de identidad y de una muestra aleatoria del 10 % del resto, con al menos una ficha por lote no vacío.

**Detener la publicación** si aparecen secretos o datos personales innecesarios, IDs duplicados, pérdida de fuentes sin justificar, diferencias entre idiomas en cifras, huellas incorrectas o resultados sintéticos mezclados con observaciones. Aislar el lote, restaurar el manifiesto y los archivos del último corte aprobado, repetir las pruebas y registrar el incidente antes de reanudar. Mantener el procesamiento limitado a metadatos y evidencias publicables.

## 7. Reproducción

Desde la raíz de un clon con historial completo, ejecutar `python3 -B scripts/audit_f016.py`. El [script](../scripts/audit_f016.py) lee el commit fijado mediante Git y compara la estructura completa con el JSON guardado. Para auditar otro corte, generar un informe nuevo y conservar esta referencia histórica. El [flujo F016](../.github/workflows/audit.yml) permite repetir el ensayo de navegador sobre la revisión seleccionada. Los tiempos pueden variar con el ejecutor.
