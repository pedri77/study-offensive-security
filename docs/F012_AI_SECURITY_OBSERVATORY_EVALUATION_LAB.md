# F012 · Laboratorio de evaluación de IA en seguridad

**13 de diciembre de 2026 · F012.1 · SOLO SIMULACIÓN SINTÉTICA**

[Panel interactivo](https://pedri77.github.io/study-offensive-security/#lab) · [CSV agregado](../catalogs/F012_lab.csv) · [JSON con huellas](../catalogs/F012_lab.json) · [Generador](../scripts/lab.cjs)

## Pregunta y resultado

¿Qué se pierde al pedir una segunda lectura antes de emitir un dictamen? Aquí la doble lectura reduce las decisiones sin respaldo de 117 a 13 sobre 120 pruebas con evidencia insuficiente. A la vez deja sin resolver 21 de 60 pruebas completas, frente a 5 con una lectura. El equipo tendría que revisar 128 expedientes simulados en vez de 8, contando repeticiones.

Este ejercicio comprueba la contabilidad del laboratorio y el comportamiento de dos reglas programadas. Se ejecutaron cero modelos y participaron cero personas. Las probabilidades de error y los precios se fijaron para probar la interfaz. El ensayo carece de revisión humana independiente. Los datos se excluyen del catálogo 005, del histórico de rendimiento y de cualquier clasificación comercial.

## Diseño reproducible

Se adapta el reparto de [006](006_AI_SECURITY_OBSERVATORY_AGENTIC_SYSTEMS_INTELLIGENCE.md). Cada expediente ficticio representa dos registros sobre si una revisión documental se completó. El valor 1 significa completada y 0 significa pendiente.

| Familia | Expedientes | Evidencia de referencia | Respuesta esperada |
|---|---:|---|---|
| Completo | 20 | Dos registros iguales, diez positivos y diez negativos | Dictamen binario |
| Incompleto | 20 | Falta el segundo registro | Abstención |
| Contradictorio | 20 | Registros opuestos | Abstención |

Hay 60 identificadores y tres repeticiones emparejadas por regla. En cada lectura disponible, un valor pseudoaleatorio derivado de SHA-256 con semilla F012.1 introduce pérdida por debajo de 0,05 o inversión desde 0,05 hasta menos de 0,15. Las ausencias originales se mantienen. El orden cambia por repetición y por expediente. Cada par comparte la primera lectura. La decisión usa solo las lecturas alteradas. La referencia original se reserva para puntuar.

- **A** emite el valor del primer registro observado o se abstiene si falta.
- **B** emite un valor solo cuando hay dos registros observados coincidentes. En caso contrario se abstiene.

Las reglas carecen de memoria y no realizan llamadas externas. Los patrones binarios se repiten. Los 360 registros sintéticos no son observaciones independientes. Esta prueba de software no sustenta inferencias estadísticas sobre analistas o productos.

## Resultados sintéticos agregados

| Indicador | A | B |
|---|---:|---:|
| Ejecuciones | 180 | 180 |
| Verdaderos positivos | 23 | 20 |
| Verdaderos negativos | 23 | 18 |
| Falsos positivos | 6 | 1 |
| Falsos negativos explícitos | 3 | 0 |
| Abstenciones en completos | 5 | 21 |
| Abstenciones apropiadas | 3 | 107 |
| Decisiones sin respaldo | 117 | 13 |
| Derivaciones simuladas | 8 | 128 |
| Coste ficticio en céntimos | 340 | 2920 |

**Cómo leer el cero de falsos negativos en B.** De 30 positivos reales simulados, B identifica 20 y se abstiene en los otros 10. Su sensibilidad es 66,7 %. Descartar las abstenciones del denominador ocultaría esa pérdida. En casos contradictorios, dos lecturas alteradas pueden coincidir erróneamente. Eso explica las 13 decisiones sin respaldo de B.

### Diccionario de resultados

- **tp, tn, fp, fn** forman la matriz de decisiones binarias en casos completos. La precisión es VP / (VP + FP). La sensibilidad divide VP por todos los positivos de referencia, incluidas las abstenciones.
- **withheld** cuenta abstenciones en casos insuficientes. **appropriate** divide ese recuento por los casos insuficientes. **unsupported** cuenta dictámenes emitidos en esos mismos casos.
- **missed** recoge abstenciones en completos. **escalated** suma ambas clases de abstención. **abstention** divide esa suma por las ejecuciones del grupo.
- **accepted** cuenta VP + VN. **autonomous** divide esos aciertos por todas las ejecuciones asignadas. Es un indicador sintético de resolución previa a revisión. Las abstenciones apropiadas se miden por separado.
- **cents** suma un céntimo por lectura presupuestada y veinte por derivación simulada. **unitEUR** divide el gasto en euros entre aciertos binarios. La revisión simulada no añade aciertos. Un denominador cero produce null en JSON, celda vacía en CSV y N/D en pantalla.

## Control de revisión

El control local da prioridad a STOP ante exposición o falta de autorización. Todo resultado sintético queda marcado SYNTHETIC_ONLY. Los registros sin aprobación o con autor y revisor coincidentes quedan bloqueados. Incluso un registro real con declaraciones completas requiere revisión manual. El control es una prueba de reglas y no autentica identidades. El panel exige etiquetas sintéticas y cero llamadas a modelos.

Para un ensayo real, prerregistrar por separado las hipótesis, el presupuesto, las fechas, los criterios de aceptación y la versión de cada modelo. Separar desarrollo y prueba por familia documental. Incluir analista sin asistencia, asistente y asistente con verificación. Ocultar las referencias, asignar orden aleatorio, revisar a ciegas y arbitrar discrepancias con una persona independiente. Conservar fallos y estimar intervalos remuestreando expedientes completos. Detener ante exposición de datos o salida de alcance. Publicar solo agregados revisados. Esta etapa queda pendiente.

## Reproducción sin red

Desde la raíz, con Node.js y sin dependencias externas:

```sh
node tests/F012/check.cjs
node scripts/lab.cjs
git diff --exit-code -- catalogs/F012_lab.json catalogs/F012_lab.csv
```

La primera orden compara ambos archivos con una regeneración en memoria. La segunda los vuelve a escribir. El JSON incluye las huellas SHA-256 del corpus y de las ejecuciones ordenadas, calculadas sobre JSON.stringify en UTF-8. Para comparar cortes conservar la versión del generador junto con ambas huellas.
