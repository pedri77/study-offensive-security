# F016B · Ingesta automatizada y vigencia de fuentes

**14 de diciembre de 2026** · [Panel de vigencia](https://pedri77.github.io/study-offensive-security/freshness.html) · [Corte inicial](../reports/F016B.json) · [Decisiones de calidad F016A](F016A_AI_SECURITY_OBSERVATORY_EVIDENCE_QUALITY_AND_DATA_CONSOLIDATION.md)

## Cobertura comprobada

En el [corte de partida](https://github.com/pedri77/study-offensive-security/tree/7bf8bb8bcae3818189ebf3169ab739769395dbc9) hay 34 fuentes. Las 29 activas están dentro del plazo propuesto al 14 de diciembre. Ocho tienen una captura histórica del día 12 y 21 cuentan con una revisión editorial de esa fecha. Las cinco desactivadas quedan fuera del denominador. La cobertura de ingesta automática es **8/29 (27,6 %)**. La vigencia documental es **29/29**. Ninguna de estas medidas acredita disponibilidad en tiempo real.

| Grupo | Fuentes | Gestión | Plazo |
|---|---:|---|---|
| SRC001–005 | 5 | Estrellas y estado de archivo en GitHub | 7 días |
| SRC006–008 | 3 | Descargas de modelos en Hugging Face | 7 días |
| SRC009–014 y SRC018–032 | 21 | Revisión de publicaciones, organismos y fichas por edición | 30 días |
| SRC015–017 y SRC033–034 | 5 | Desactivadas, sin consultas ni alertas | Excluidas |

Los límites de 7 y 30 días son decisiones operativas de esta fase. Se cuentan días de calendario UTC. En el límite exacto la fuente sigue en plazo. El modo browser de [000C](../catalogs/000C_sources.json) describe la consulta interactiva. El campo scheduled de ese registro sigue a falso. La captura semanal independiente se identifica cruzando perfil e identificador con las métricas de 007.

## Funcionamiento y responsabilidades

1. El [flujo 007](../.github/workflows/history.yml) conserva la captura de los lunes a las 06:17 UTC. Lee ocho métricas públicas y las guarda junto a los cambios de inventario. Si ya existe el corte del día, repetirlo no lo modifica.
2. El [control F016B](../.github/workflows/freshness.yml) solicita una comprobación diaria a las 07:43 UTC, permite ejecución manual y valida cambios de las rutas vigiladas en main y en propuestas de cambio. Solo lee archivos del repositorio. Revisa huellas de históricos y publica en el resumen de Actions los IDs pendientes. Una advertencia de antigüedad permite completar la ejecución. Una inconsistencia de identidad o integridad la hace fallar.
3. El [panel](../freshness.html) carga el registro e índice publicados y recalcula los días al abrirse según la fecha UTC del dispositivo. El filtro Pendientes agrupa fallos, fechas ausentes y vencimientos. El JSON inicial permanece congelado. La verificación criptográfica se realiza en CI.
4. El responsable indicado en cada fila debe revisar la fuente primaria y documentar fecha, diferencias, derechos y alcance antes de cambiar el registro. La ejecución diaria no renueva fechas de revisión.

## Tratamiento de incidentes

| Señal | Respuesta |
|---|---|
| Fallo parcial con dato previo | Conservar valor y fecha anteriores, marcar fallo incluso si la fecha es reciente |
| Fallo sin éxito anterior | Mantener valor y fecha nulos. Un cero observado es válido |
| Duplicado, identidad sin correspondencia o métrica huérfana | Interrumpir conciliación y revisar la relación entre registro y catálogo |
| Corte futuro o huella incorrecta | Investigar fecha y fichero. Restaurar desde un commit verificado si hay corrupción |
| Fuente vencida | Revisar el estado de 007 o solicitar validación editorial según el grupo |

Tras una interrupción de proveedor, la siguiente captura de otro día vuelve a intentarlo. Para recuperar un corte anterior íntegro en una rama de revisión, usar `python3 -B scripts/history.py restore CLAVE` con una clave ya verificada. Confirmar el índice activo y revisar las diferencias antes de publicar. Restaurar el puntero no repara archivos corruptos.

## Reproducción y cambios de alcance

Desde un clon con historial completo, ejecutar `python3 -B tests/007/check.py`, después `python3 -B -c "from scripts.history import read; read()"` y `node tests/F016B/check.cjs`. Las pruebas separan la instantánea inicial de los datos actuales. Comprueban repetición, restauración, corrupción, caducidad, identidad y fallos con y sin valor previo. El flujo también abre el panel en Chrome a 360 y 1.440 píxeles y verifica sus recuentos.

Para ampliar la cobertura, presentar un PR con identidad estable, endpoint autorizado, licencia, frecuencia, límites, ejemplo de respuesta y prueba de fallo. Actualizar conjuntamente los recuentos esperados, las semillas de 007 y los contratos afectados. Conservar las restricciones científicas de F016A. Exigir dos capturas de días distintos y una restauración probada antes de dar por estable una nueva fuente.

**Límites de la entrega.** El flujo semanal existente sigue escribiendo directamente en main. El control de PR se aplica a propuestas que ya existan. La creación automática de PR, la regeneración conjunta de API e informe trimestral y la promoción automática de fuentes editoriales quedan pendientes. El panel de vigencia se actualiza al consultar los archivos publicados. La primera ejecución programada posterior al despliegue debe comprobarse por separado.
