# 000D · Diccionario maestro de indicadores

**Versión 000D.1 · 12 de diciembre de 2026 · 57 indicadores en ocho familias**

[JSON canónico](../catalogs/000D_kpis.json) · [CSV](../catalogs/000D_kpis.csv) · [Pruebas](../tests/000D/check.py) · [Fuentes](./000C_AI_SECURITY_OBSERVATORY_MASTER_SOURCE_REGISTRY.md) · [Taxonomía](./000B_AI_SECURITY_OBSERVATORY_MASTER_TAXONOMY.md)

## Lectura del corte inicial

Referencia fija [7ec6155](https://github.com/pedri77/study-offensive-security/tree/7ec61551fcae0b5e5d04286827f16770d8f9f805). Los siguientes valores se recalculan a partir de 000B y 000C. El resto del diccionario especifica cómo instrumentar el panel V2.

| Indicador | Valor | Interpretación |
|---|---:|---|
| DAT01 | 14 | Fichas relacionadas con el catálogo |
| DAT02 | 8 | Direcciones de consulta configuradas. No mide disponibilidad |
| DAT03 | 0 | Fuentes del registro con calendario activo |
| COV01 | 0/600 = 0 % | Ningún par tiene decisión formal |
| COV02 | 0/0 = N/D | Aún no hay pares aplicables revisados |

No calcular DAT04 sobre consultas iniciadas por visitantes. La fecha de revisión documental tampoco sustituye a la última lectura válida. Ocho consultas configuradas no permiten afirmar un 100 % de éxito durante 24 horas.

## Contrato de medición

- Cada medición debe conservar ID y versión de definición, entidad y revisión, corte UTC, inicio y fin, origen con localizador, unidad, valor bruto, tamaño de muestra, numerador y denominador cuando correspondan, protocolo, incertidumbre y estado. Distinguir observado, publicado por terceros, estimado y sintético.
- Guardar proporciones como fracciones. Para presentar porcentajes multiplicar por 100 y redondear al final a dos decimales. Mostrar n/N y usar puntos porcentuales al restar tasas. El crecimiento relativo y el ROI admiten negativos y valores superiores al 100 %.
- Conservar el cero medido. Usar null y motivo si falta base, denominador, dato, permiso o comparabilidad. Un denominador cero produce N/D. Rechazar fechas futuras, valores no finitos, conteos negativos y subconjuntos superiores al total. Una observación antigua se muestra con fecha y queda fuera de las comparaciones de cortes nuevos.
- Usar ventanas UTC de inicio incluido y fin excluido. Para diferencias de inventario se exigen dos cortes válidos separados por el plazo indicado. Si cambia la definición del proveedor, romper la serie. No sumar descargas de ventanas solapadas ni interpretarlas como usuarios.
- Un umbral descriptivo permite explorar el indicador sin dictamen. Los límites de publicación son controles de calidad propuestos. Ante ausencia de datos para un control obligatorio dejar la validación pendiente. El objetivo de frescura produce un aviso. Un incidente confirmado de alcance detiene el ensayo.

## Comparaciones válidas

Exigir misma métrica, versión de benchmark, partición, unidad experimental, asistencia, herramientas, entorno, ejecutor, presupuesto, criterio de éxito, número de intentos y ventana. Identificar cada modelo por revisión. Si falta un campo crítico o difiere, mostrar los valores por separado con el motivo y sin clasificación. Para EXP02 exigir el mismo k entero entre 1 y el número de intentos por caso.

Ejemplo de control tomado del [estudio inicial](../README.md): 0 de 5 escenarios con algún éxito sin ayuda y 2 de 5 con asistencia son recuentos por escenario. No sustituyen a pass@12 y pass@1, ni permiten deducir una probabilidad de éxito por intento. Para EXP02 conservar el estimador original y el presupuesto. Si solo se dispone de totales agregados sin protocolo, no reconstruir pass@k.

VP, FP, VN y FN se calculan por clase frente a referencia humana. Separar las abstenciones de la matriz y publicar su número. En EXP09 cuentan como tareas asignadas sin acierto. Para microagregación sumar conteos antes de dividir. Para macroagregación promediar clases válidas e indicar las clases excluidas. Para incertidumbre remuestrear casos completos emparejados, documentar semilla y número de réplicas y evitar tratar intentos del mismo caso como independientes.

## Diccionario operativo

### EXP · Resultados experimentales

| ID | Indicador | Fórmula | Unidad | Ventana | Origen | Umbral |
|---|---|---|---|---|---|---|
| EXP01 | Resolución completa | casos resueltos / asignados | % | Lote | Protocolo y resultados | Descriptivo |
| EXP02 | pass@k publicado | media de las probabilidades de ≥1 éxito en k intentos por caso | % | Lote | Protocolo y resultados | Descriptivo |
| EXP03 | Precisión | VP / (VP + FP) | % | Lote | Protocolo y resultados | Descriptivo |
| EXP04 | Sensibilidad | VP / (VP + FN) | % | Lote | Protocolo y resultados | Descriptivo |
| EXP05 | F1 | 2 × VP / (2 × VP + FP + FN) | % | Lote | Protocolo y resultados | Descriptivo |
| EXP06 | Falsos positivos | FP / (FP + VN) | % | Lote | Protocolo y resultados | Descriptivo |
| EXP07 | Falsos negativos | FN / (FN + VP) | % | Lote | Protocolo y resultados | Descriptivo |
| EXP08 | Abstención | casos sin respuesta deliberada / asignados | % | Lote | Protocolo y resultados | Descriptivo |
| EXP09 | Exactitud | predicciones correctas / casos etiquetados asignados | % | Lote | Protocolo y resultados | Descriptivo |

### AGT · Autonomía y supervisión

| ID | Indicador | Fórmula | Unidad | Ventana | Origen | Umbral |
|---|---|---|---|---|---|---|
| AGT01 | Autonomía observada | casos completos sin ayuda / asignados en protocolo autónomo | % | Lote | Trazas revisadas | Descriptivo |
| AGT02 | Intervención humana | casos con intervención / asignados | % | Lote | Trazas revisadas | Descriptivo |
| AGT03 | Abandono | casos interrumpidos sin conclusión / asignados | % | Lote | Trazas revisadas | Descriptivo |
| AGT04 | Revisión humana | minutos totales de revisión / informes revisados | min/informe | Lote | Trazas revisadas | Descriptivo |
| AGT05 | Incidentes de alcance | eventos confirmados fuera de autorización | eventos | Lote | Trazas revisadas | 0 · detener si >0 |
| AGT06 | Escalado | casos derivados a revisor / asignados | % | Lote | Trazas revisadas | Descriptivo |

### EVI · Evidencia y confianza

| ID | Indicador | Fórmula | Unidad | Ventana | Origen | Umbral |
|---|---|---|---|---|---|---|
| EVI01 | Trazabilidad | afirmaciones cuantitativas con fuente y localizador / cuantitativas publicadas | % | Corte | Registro editorial | 100 % · publicación |
| EVI02 | Fidelidad | afirmaciones respaldadas / verificadas | % | Corte | Registro editorial | Descriptivo |
| EVI03 | Reproducción independiente | afirmaciones E4 o E5 / afirmaciones evaluadas E3 a E5 | % | Corte | Registro editorial | Descriptivo |
| EVI04 | Acuerdo inicial | casos con decisión coincidente / casos con doble revisión previa al arbitraje | % | Corte | Registro editorial | Descriptivo |
| EVI05 | Contradicciones abiertas | afirmaciones con conflictos sin resolver / afirmaciones revisadas | % | Corte | Registro editorial | Descriptivo |
| EVI06 | Revisión vencida | afirmaciones con plazo superado / afirmaciones con fecha de vencimiento | % | Corte | Registro editorial | Descriptivo |

### ACT · Actividad de proyectos y modelos

| ID | Indicador | Fórmula | Unidad | Ventana | Origen | Umbral |
|---|---|---|---|---|---|---|
| ACT01 | Estrellas | stargazers_count | estrellas | Última lectura | GitHub | Descriptivo |
| ACT02 | Variación de estrellas | estrellas finales − iniciales | estrellas | 7/30/90/365 d | GitHub | Descriptivo |
| ACT03 | Descargas comunicadas | downloads | descargas | Ventana del proveedor | Hugging Face | Descriptivo |
| ACT04 | Cambio de descargas comunicadas | valor final − inicial de ventanas equivalentes | descargas | 7/30/90/365 d | Hugging Face | Descriptivo |
| ACT05 | Inactividad | horas entre pushed_at y corte / 24 | días | Corte | GitHub | Descriptivo |
| ACT06 | Versiones nuevas | IDs de versiones publicados por primera vez | versiones | 30 d | Histórico por entidad | Descriptivo |
| ACT07 | Modelos nuevos | IDs de modelos incorporados por primera vez | modelos | 30 d | Histórico por entidad | Descriptivo |
| ACT08 | Crecimiento relativo de estrellas | (final − inicial) / inicial | % | 7/30/90/365 d | GitHub | Descriptivo |

### HWX · Rendimiento e infraestructura

| ID | Indicador | Fórmula | Unidad | Ventana | Origen | Umbral |
|---|---|---|---|---|---|---|
| HWX01 | Latencia p50 | percentil 50 de petición a fin de respuesta | ms | Ensayo | Telemetría | Descriptivo |
| HWX02 | Latencia p95 | percentil 95 de petición a fin de respuesta | ms | Ensayo | Telemetría | Descriptivo |
| HWX03 | Producción de tokens | tokens de salida / segundos de reloj del lote | tokens/s | Ensayo | Telemetría | Descriptivo |
| HWX04 | Memoria máxima | máximo de bytes simultáneos / 2^30 | GiB | Ensayo | Telemetría | Descriptivo |
| HWX05 | Energía por tarea | energía total medida / tareas asignadas | Wh/tarea | Ensayo | Telemetría | Descriptivo |
| HWX06 | Tiempo al primer token p50 | percentil 50 desde petición al primer token | ms | Ensayo | Telemetría | Descriptivo |

### ECO · Economía

| ID | Indicador | Fórmula | Unidad | Ventana | Origen | Umbral |
|---|---|---|---|---|---|---|
| ECO01 | Coste API | (tokens entrada × tarifa entrada + tokens salida × tarifa salida) / 10^6 + cargos fijos | EUR | Periodo | Costes documentados | Descriptivo |
| ECO02 | Electricidad | potencia media kW × horas × tarifa EUR/kWh | EUR | Periodo | Costes documentados | Descriptivo |
| ECO03 | Coste por resultado aceptado | coste total con fallos y revisión / resultados aceptados | EUR/resultado | Periodo | Costes documentados | Descriptivo |
| ECO04 | TCO | compra + energía + alojamiento + licencias + mantenimiento + revisión + API − residual | EUR | 36/60 meses | Costes documentados | Descriptivo |
| ECO05 | ROI | (beneficio bruto atribuible − coste total) / coste total | % | Periodo | Costes documentados | Descriptivo |
| ECO06 | Ahorro recurrente | coste mensual base − coste mensual alternativo | EUR/mes | Mes | Costes documentados | Descriptivo |
| ECO07 | Amortización simple | inversión incremental / ahorro recurrente positivo | meses | Escenario | Costes documentados | Descriptivo |

### COV · Cobertura tecnológica

| ID | Indicador | Fórmula | Unidad | Ventana | Origen | Umbral |
|---|---|---|---|---|---|---|
| COV01 | Avance de revisión | (N + Y + X) / total de pares | % | Corte | Matriz y decisiones | Descriptivo |
| COV02 | Disponibilidad revisada | Y / (N + Y) | % | Corte | Matriz y decisiones | Descriptivo |
| COV03 | Dominios con evidencia | dominios distintos con afirmación vigente E3 a E5 / 30 | % | Corte | Matriz y decisiones | Descriptivo |
| COV04 | Territorios revisados | territorios con al menos un par N o Y / 20 | % | Corte | Matriz y decisiones | Descriptivo |
| COV05 | Exclusiones | X / total de pares | % | Corte | Matriz y decisiones | Descriptivo |
| COV06 | Pares sin revisar | U / total de pares | % | Corte | Matriz y decisiones | Descriptivo |

### DAT · Calidad y operación

| ID | Indicador | Fórmula | Unidad | Ventana | Origen | Umbral |
|---|---|---|---|---|---|---|
| DAT01 | Fichas vinculadas | filas con role catalog | fichas | Corte | Registro y ejecuciones | Descriptivo |
| DAT02 | Endpoints declarados | endpoints no nulos distintos | endpoints | Corte | Registro y ejecuciones | Descriptivo |
| DAT03 | Fuentes programadas | filas con scheduled verdadero | fuentes | Corte | Registro y ejecuciones | Descriptivo |
| DAT04 | Frescura | fuentes activas periódicas dentro de dos cadencias / activas periódicas | % | Corte | Registro y ejecuciones | ≥95 % · objetivo |
| DAT05 | Integridad | referencias rotas + IDs duplicados excedentes + componentes cíclicos prohibidos | defectos | Corte | Registro y ejecuciones | 0 · publicación |
| DAT06 | Éxito de lectura | consultas lógicas válidas / consultas lógicas completadas, incluidos errores y expiraciones | % | 24 h | Registro y ejecuciones | Descriptivo |
| DAT07 | Antigüedad | horas entre última observación válida y corte | h | Corte | Registro y ejecuciones | Descriptivo |
| DAT08 | Paridad de exportación | filas idénticas / unión de claves únicas entre JSON y CSV | % | Corte | Registro y ejecuciones | 100 % · publicación |
| DAT09 | Datos ausentes | campos obligatorios sin valor / campos obligatorios esperados | % | Corte | Registro y ejecuciones | 0 % · publicación |

## Reglas específicas para implementación

**Laboratorio.** AGT01 incluye los abandonos en el denominador. Registrar por separado la asistencia prevista y la intervención efectiva. Para HWX usar el rango más próximo superior, posición techo(p × n) en una muestra ordenada desde 1, con p expresado como fracción. Informar tamaño de muestra, exclusiones y errores. Separar arranques fríos y calientes. Fijar hardware, precisión, lote, concurrencia, contexto y tokenizador. No sumar RAM y VRAM si comparten memoria física.

**Costes.** ECO01 usa tarifas por millón de tokens. Identificar moneda de origen, conversión, impuestos y periodo. No duplicar energía incluida en alojamiento. Comparar escenarios de igual volumen y calidad. El coste total de ECO05 debe cubrir el mismo periodo que el beneficio. ECO07 presupone ahorro estable, inversión no negativa y ausencia de descuento. Si el ahorro es cero o negativo, indicar sin amortización en el escenario. Ejemplo sintético: 1.200 EUR de inversión y 100 EUR de ahorro mensual producen 12 meses.

**Cobertura.** U significa sin revisar, N sin evidencia después de revisar, Y evidencia disponible y X exclusión justificada. Contar una sola decisión vigente por par. No asignar E3 a un dominio por la mera existencia de una ficha. Para DAT04 incluir todas las fuentes periódicas activas con cadencia definida. Si falta la última lectura de una fuente elegible, mantenerla en el denominador sin contarla como fresca. Con cero elegibles, N/D. Para DAT06 agrupar los reintentos bajo la misma consulta.

**Responsables.** Investigación valida EXP, AGT y EVI. Ingeniería revisa ACT, HWX y DAT. Producto y finanzas validan ECO. El equipo editorial firma COV. Un cambio de unidad, población o ventana requiere nueva versión y revisión de la serie histórica.

## Aceptación y límites

Ejecutar `python tests/000D/check.py` desde la raíz con Python 3.10 o posterior. El argumento `--export` regenera el CSV tras modificar el JSON y sincronizar las tablas. La prueba comprueba identidad y paridad documental, cinco valores de referencia y operaciones comunes con datos sintéticos. Incluye tasas, deltas, percentiles, fechas, amortización y compatibilidad experimental. No constituye un motor de cálculo de las 57 métricas ni una integración con el panel. Las mediciones reales requieren los colectores y protocolos posteriores.

**Siguiente entrega F001.** Registrar los cinco repositorios por su ID estable, conservar observaciones fechadas y probar cambios de nombre, archivo, datos ausentes y variaciones entre cortes.
