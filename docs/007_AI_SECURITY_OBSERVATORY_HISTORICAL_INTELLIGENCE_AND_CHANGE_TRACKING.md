# 007 · Histórico de actividad y cambios del observatorio

[Panel](https://pedri77.github.io/study-offensive-security/#history) · [Índice](../history/index.json) · [Captura](../scripts/history.py) · [Ejecuciones](https://github.com/pedri77/study-offensive-security/actions)

## Dos cortes reconstruidos

| Corte del 12 de diciembre de 2026 | GitHub | Modelos HF | Pruebas | Resultados | Frameworks |
|---|---:|---:|---:|---:|---:|
| [005](../history/005.json) | 103 | 128 | 64 | 303 | N/D |
| [006](../history/006.json) | 103 | 128 | 64 | 303 | 15 |

Los tres primeros catálogos comparten huellas en ambas revisiones. El registro de frameworks aparece por primera vez en 006. Las 15 altas representan cobertura editorial. Se desconoce la actividad de esos proyectos en el intervalo. Ambos cortes corresponden al mismo día y carecen de lecturas históricas de estrellas o descargas.

## Recogida y límites

La programación propuesta es semanal, lunes a las 06:17 UTC, con ejecución manual y al cambiar el flujo o el colector en main. El trabajo lee los cuatro catálogos y consulta metadatos de cinco repositorios semilla y tres modelos piloto. Usa la selección de 001 y 002. Para ampliar esos ocho pilotos se debe actualizar también el control de cobertura. Ninguna descarga de pesos ni ejecución de código de terceros forma parte del muestreo.

Cada corte apunta a la revisión fuente. Guarda los identificadores ordenados, las huellas SHA-256 de los catálogos, recuentos, cambios y lecturas. El índice contiene el corte activo, el orden y las huellas de los archivos. El panel solicita primero la versión de main y recurre a la copia distribuida con Pages si falla. La etiqueta de fecha indica el último dato válido. Las cifras de interés público no miden eficacia.

- Una alta significa que un identificador aparece en el catálogo. Las ausencias requieren revisión manual, incluido un posible cambio de nombre. El descubrimiento fuera del inventario queda pendiente.
- Una huella diferente con los mismos identificadores indica edición de contenido. Revisar ambas revisiones antes de atribuirla a un cambio de rendimiento. La serie de benchmarks resume cobertura.
- Las estrellas y descargas se comparan solo entre dos lecturas consecutivas válidas del mismo piloto. El cambio de descargas representa la diferencia entre contadores publicados, no un acumulado semanal.
- Se muestra el estado de archivo comunicado por GitHub. La ausencia de actividad por sí sola resulta insuficiente para declarar abandono. Las alertas quedan en el panel.
- Un fallo de fuente conserva valor y fecha previos con aviso. Si falta toda referencia se muestra N/D. La clave operativa es el día UTC. Repetir un día ya registrado conserva el primer corte, incluso si fue parcial.

## Integridad y recuperación

Ejecutar desde la raíz con Python 3 y Node.js.

1. Ejecutar `python3 -B tests/007/check.py`. Copia los datos a un directorio temporal, comprueba los cortes 005 y 006, revierte y restablece el índice, repite un lote y simula tres fallos y una corrupción.
2. Para revisar una captura, contrastar las huellas de los ficheros de la revisión fuente con hashes y comprobar una identidad por catálogo. Las huellas detectan alteraciones accidentales. La confianza en el índice depende de Git.
3. Para volver a 006 ejecutar `python3 -B scripts/history.py restore 006`. Solo cambia el puntero. Verificar de nuevo con las pruebas, revisar el diff y publicar el índice. Confirmar en el selector los 103 proyectos, 128 modelos, 303 resultados y 15 frameworks.
4. Si hay corrupción, recuperar primero los archivos afectados de una revisión válida de Git. El proceso rechaza un histórico alterado. La captura posterior parte del corte activo y conserva las ramas anteriores.

Las escrituras se preparan en archivos temporales y se publica el índice al final. Un fallo de publicación deja intacto el remoto. La automatización requiere permiso de escritura de contenido en main. Una ejecución correcta de Pages solo confirma el despliegue web.
