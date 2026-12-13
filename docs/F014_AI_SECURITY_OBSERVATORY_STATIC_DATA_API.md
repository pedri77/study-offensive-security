# F014 · API estática de datos del observatorio

**Versión 1.0.0 · Edición 2026-12-13.1 · 13 de diciembre de 2026**

[Explorador y verificador](https://pedri77.github.io/study-offensive-security/#api) · [Manifiesto vigente](https://pedri77.github.io/study-offensive-security/data/v1/latest.json) · [Edición fija](https://pedri77.github.io/study-offensive-security/data/v1/2026-12-13.1/manifest.json) · [Fuente congelada](https://github.com/pedri77/study-offensive-security/tree/fe7a84a3dc6927c44e6624e90ac8015636492aa0)

## Contrato de lectura

El cliente solicita por HTTPS el manifiesto y después los archivos completos mediante GET, sin clave. La selección de filas, la paginación y los cruces tienen lugar en el cliente. La API no acepta operaciones de escritura, destinos de prueba ni parámetros de consulta. La publicación es editorial. El historial semanal de actividad sigue su propio calendario.

La base para resolver las rutas de ambos manifiestos es `https://pedri77.github.io/study-offensive-security/data/v1/`. Las rutas de recursos ya incluyen la edición. Guardar la revisión de origen y el manifiesto de la misma descarga. Si se usa el manifiesto fijo, evitar repetir el segmento de edición.

| Colección | Registros | Clave primaria | Archivos |
|---|---:|---|---|
| agents | 15 | repo | [JSON](https://pedri77.github.io/study-offensive-security/data/v1/2026-12-13.1/agents.json) · [CSV](https://pedri77.github.io/study-offensive-security/data/v1/2026-12-13.1/agents.csv) |
| benchmarks | 76 | id | [JSON](https://pedri77.github.io/study-offensive-security/data/v1/2026-12-13.1/benchmarks.json) · [CSV](https://pedri77.github.io/study-offensive-security/data/v1/2026-12-13.1/benchmarks.csv) |
| datasets | 33 | id | [JSON](https://pedri77.github.io/study-offensive-security/data/v1/2026-12-13.1/datasets.json) · [CSV](https://pedri77.github.io/study-offensive-security/data/v1/2026-12-13.1/datasets.csv) |
| frontier | 20 | id | [JSON](https://pedri77.github.io/study-offensive-security/data/v1/2026-12-13.1/frontier.json) · [CSV](https://pedri77.github.io/study-offensive-security/data/v1/2026-12-13.1/frontier.csv) |
| github | 124 | github_id | [JSON](https://pedri77.github.io/study-offensive-security/data/v1/2026-12-13.1/github.json) · [CSV](https://pedri77.github.io/study-offensive-security/data/v1/2026-12-13.1/github.csv) |
| model_dictionary | 62 | key | [JSON](https://pedri77.github.io/study-offensive-security/data/v1/2026-12-13.1/model_dictionary.json) · [CSV](https://pedri77.github.io/study-offensive-security/data/v1/2026-12-13.1/model_dictionary.csv) |
| models | 128 | id | [JSON](https://pedri77.github.io/study-offensive-security/data/v1/2026-12-13.1/models.json) · [CSV](https://pedri77.github.io/study-offensive-security/data/v1/2026-12-13.1/models.csv) |
| papers | 54 | id | [JSON](https://pedri77.github.io/study-offensive-security/data/v1/2026-12-13.1/papers.json) · [CSV](https://pedri77.github.io/study-offensive-security/data/v1/2026-12-13.1/papers.csv) |
| results | 402 | result_id | [JSON](https://pedri77.github.io/study-offensive-security/data/v1/2026-12-13.1/results.json) · [CSV](https://pedri77.github.io/study-offensive-security/data/v1/2026-12-13.1/results.csv) |
| spaces | 37 | id | [JSON](https://pedri77.github.io/study-offensive-security/data/v1/2026-12-13.1/spaces.json) · [CSV](https://pedri77.github.io/study-offensive-security/data/v1/2026-12-13.1/spaces.csv) |
| specialized | 25 | id | [JSON](https://pedri77.github.io/study-offensive-security/data/v1/2026-12-13.1/specialized.json) · [CSV](https://pedri77.github.io/study-offensive-security/data/v1/2026-12-13.1/specialized.csv) |
| vendors | 3 | id | [JSON](https://pedri77.github.io/study-offensive-security/data/v1/2026-12-13.1/vendors.json) · [CSV](https://pedri77.github.io/study-offensive-security/data/v1/2026-12-13.1/vendors.csv) |

Las 421 fichas del panel corresponden a github, models, datasets, spaces, papers, frontier y specialized. Las demás colecciones describen entidades y observaciones de otras clases. Sumar todas las filas produciría un recuento engañoso. Las simulaciones F012 se distribuyen por separado en el [laboratorio](F012_AI_SECURITY_OBSERVATORY_EVALUATION_LAB.md).

## Identidad y relaciones

- Cada archivo JSON es una lista ordenada por la representación textual de la clave. Los campos opcionales ausentes se normalizan a null. Las claves de registro se interpretan dentro de cada colección.
- Unir results.benchmark_id con benchmarks.id para recuperar unidad, protocolo, fuente, nivel y tamaño de muestra. El valor carece de significado sin estos campos. result_id concatena el ID de prueba y la posición original de la observación. Su estabilidad se limita a la edición.
- Vincular results.canonical con model_dictionary.key mediante unión izquierda. En este corte hay 50 resultados con canonical nulo. Conservar model, match y las observaciones originales. No asignar una versión por semejanza de nombre.
- Los identificadores de Hugging Face pueden coincidir entre catálogos de distinto tipo. Las métricas de popularidad y las declaraciones de proveedores no equivalen a evaluaciones de eficacia.

## Integridad y CSV

El manifiesto indica versión, fecha de publicación de los datos, edición, commit, huellas de las entradas y, por colección, número de registros, columnas, clave, rutas, tamaños y SHA-256. Las fechas individuales de observación se conservan. JSON usa UTF-8, claves ordenadas, separadores compactos y LF final. La huella corresponde a los bytes del archivo, antes de analizarlo.

CSV usa UTF-8, coma, comillas en todas las celdas y CRLF. Los valores JSON nulos se representan mediante `\N`. Los booleanos se escriben en minúsculas. Se antepone un apóstrofo a texto que comienza por un apóstrofo, barra inversa, tabulador, retorno, salto de línea o un iniciador de fórmula, incluso tras espacios. Los números negativos siguen siendo números. Para recuperar tipos usar JSON. La prueba de paridad compara cada celda con la proyección segura del JSON. El verificador web compara tamaño y huella de ambos ficheros.

## Ejemplo de consumo con Python

Este ejemplo comprueba la integridad del archivo de resultados antes de contarlos. No ejecuta contenido descargado.

```python
import hashlib, json, urllib.request

base = 'https://pedri77.github.io/study-offensive-security/data/v1/'
def read(path):
    with urllib.request.urlopen(base + path, timeout=30) as response:
        return response.read()

m = json.loads(read('latest.json'))
if m['version'].split('.')[0] != '1':
    raise ValueError('Versión incompatible')
r = m['resources']['results']
file = r['json']
raw = read(file['path'])
if len(raw) != file['bytes'] or hashlib.sha256(raw).hexdigest() != file['sha256']:
    raise ValueError('Descarga inconsistente')
rows = json.loads(raw)
if len(rows) != r['count'] or len({x[r['primary_key']] for x in rows}) != len(rows):
    raise ValueError('Recuento o identidad inválidos')
print(m['release'], len(rows), sum(x['canonical'] is None for x in rows))
```

Para una integración externa, importar en una tabla temporal, verificar claves y relaciones y cambiar la versión activa solo después de validar el lote completo. Un error de red o una huella distinta debe conservar el último lote válido. Las huellas detectan diferencias respecto al manifiesto. La autenticidad depende de la confianza en el repositorio y la revisión seleccionada.

## Publicación y recuperación

Desde la raíz con Python 3 y el historial de Git disponible, ejecutar `python3 -B scripts/static_api.py check` y `python3 -B tests/F014/check.py`. El primer comando reconstruye desde Git y contrasta todos los archivos. El segundo comprueba paridad y casos negativos.

Para preparar otra edición, fijar REF a un commit de datos ya existente y cambiar RELEASE en el generador. Ejecutar `python3 -B scripts/static_api.py generate`, actualizar la tabla del contrato y las pruebas del corte, revisar el diff y publicar el directorio nuevo junto al manifiesto vigente. Los cambios incompatibles requieren otra versión mayor. Si hay que revertir, restaurar manifiesto, configuración y pruebas de la última edición válida sin eliminar ediciones publicadas. Una retirada por privacidad o derechos requiere revisión explícita.
