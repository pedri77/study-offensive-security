# F013 · Informe trimestral de inteligencia sobre IA y seguridad

**2026-T4 · Avance provisional · Corte del 2026-12-13**

[Panel](https://pedri77.github.io/study-offensive-security/#quarter) · [Revisión congelada](https://github.com/pedri77/study-offensive-security/tree/9e5f3b7e161b9f8f0bcfc9666cefb60a6ef3df1e) · [JSON y huellas](../reports/F013.json) · [Indicadores CSV](../reports/F013.csv)

## Decisión para dirección

El observatorio reúne **421 fichas** y **402 resultados publicados**. De estos, 147 (36,6 %) corresponden a pruebas clasificadas como ciberseguridad. La cobertura incluye cuestionarios y tareas de laboratorio. No permite estimar una probabilidad de acceso a sistemas reales.

**CISO.** Antes de comparar productos, priorizar la recuperación de los tamaños de muestra ausentes en 62 pruebas. Exigir el mismo protocolo, presupuesto y criterio de éxito. Un resultado externo original y una reproducción independiente tienen distinto valor probatorio.

**Dirección financiera.** Pedir ofertas sobre el mismo volumen de casos aceptados. Documentar coste de revisión y errores antes de atribuir ahorros. Los precios de ejemplo de [F010](https://github.com/pedri77/study-offensive-security/tree/9e5f3b7e161b9f8f0bcfc9666cefb60a6ef3df1e/docs/F010_AI_SECURITY_OBSERVATORY_HARDWARE_AND_COSTS.md) y el ejercicio sintético quedan fuera de cualquier estimación de retorno real.

## Cobertura acumulada al corte

Artículos (54) · Datasets (33) · Especializados (25) · GitHub (124) · Modelos HF (128) · Modelos frontera (20) · Spaces (37).

Las fichas de frontera cubren 14 proveedores. Se cuentan registros editoriales, con posibles coincidencias de una misma familia entre catálogos. Los 15 frameworks y las ofertas comerciales se registran aparte.

| Área | Pruebas y variantes | Resultados |
|---|---:|---:|
| Ciberseguridad | 20 | 147 |
| Control general | 44 | 213 |
| Fidelidad | 3 | 6 |
| Moderación | 9 | 36 |

Cada resultado es una observación de modelo y prueba. La distribución por nivel de evidencia de las pruebas es E3 (76). El tamaño de muestra consta en 14 de 76 (18,4 %). Un campo vacío indica falta de registro en el catálogo, incluso cuando la publicación original pueda contenerlo.

## Evolución respecto al histórico

La referencia es el [corte 2026-12-12](https://github.com/pedri77/study-offensive-security/tree/9e5f3b7e161b9f8f0bcfc9666cefb60a6ef3df1e/history/2026-12-12.json) del 2026-12-12, activo en el índice congelado. La variación mide cobertura editorial entre dos estados. No se dispone aquí de una comparación intertrimestral validada. Las cifras de portada son acumuladas.

| Catálogo | Referencia | Actual | Diferencia |
|---|---:|---:|---:|
| 001_github | 103 | 124 | 21 |
| 002_models | 128 | 128 | 0 |
| 005_benchmarks | 64 | 76 | 12 |
| results | 303 | 402 | 99 |
| 006_agents | 15 | 15 | 0 |

## Mercado y calidad de evidencia

Distribución de las afirmaciones revisadas en [F011](https://github.com/pedri77/study-offensive-security/tree/9e5f3b7e161b9f8f0bcfc9666cefb60a6ef3df1e/catalogs/F011_vendors.json) por nivel de evidencia del producto y tarea evaluados — E1 (2) · E3 (1). La selección es intencional. No mide cuota de mercado ni evalúa todas las capacidades de cada plataforma.

## Laboratorio separado · SOLO SIMULACIÓN

[F012](https://github.com/pedri77/study-offensive-security/tree/9e5f3b7e161b9f8f0bcfc9666cefb60a6ef3df1e/catalogs/F012_lab.json) contiene 60 casos y 360 ejecuciones sintéticas. A usa la primera lectura. B requiere coincidencia. Las derivaciones son simuladas y no representan revisiones humanas observadas.

| Regla | Decisiones sin respaldo | Derivaciones |
|---|---:|---:|
| A | 117 | 8 |
| B | 13 | 128 |

La reducción de decisiones sin respaldo en el ejemplo va acompañada de más derivaciones. En un piloto real conviene medir conjuntamente ambos indicadores, el tiempo de revisión y la calidad final.

## Reproducción y cierre

Desde la raíz del repositorio con historial Git completo, ejecutar `python3 scripts/quarterly.py check`. El generador lee los archivos de la revisión congelada y compara Markdown, CSV y JSON byte a byte. El JSON registra SHA-256 por entrada. El CSV distingue las unidades de recuento y los datos sintéticos.

El primer día de enero, abril, julio y octubre a las 07:25 UTC, el flujo selecciona el último commit de la línea principal anterior al comienzo del trimestre en UTC y genera un paquete de cierre para revisión. El responsable editorial debe comprobar los límites, contrastar las conclusiones y decidir su publicación. El avance público se conserva hasta que se apruebe una edición posterior.
