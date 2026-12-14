# F016E · Consolidación del observatorio y portal ejecutivo

**14 de diciembre de 2026** · [Portal ES](https://pedri77.github.io/study-offensive-security/index.html) · [English portal](https://pedri77.github.io/study-offensive-security/en.html) · [Resumen científico](https://pedri77.github.io/study-offensive-security/executive.html) · [Vigencia](https://pedri77.github.io/study-offensive-security/freshness.html)

## Una entrada común al observatorio

La portada reúne cuatro indicadores, el buscador global, la vigencia de las fuentes y 18 accesos a módulos y documentación. Las cabeceras de las seis vistas comparten navegación. El catálogo anterior conserva sus filtros, exportación y enlaces de sección. Los equipos que ya consumen la API v1 o bibliográfica v2 pueden seguir usando las mismas rutas.

| Indicador | Corte | Interpretación |
|---|---:|---|
| Fichas del catálogo | 421 | Siete colecciones, entre ellas 54 artículos originales |
| Publicaciones | 623 | 137 registros arXiv y 486 artículos de actas ACL |
| Instituciones | 387 | Identificadores ROR distintos de OpenAlex |
| Citas internas | 347 | 152 pares dirigidos de arXiv y 195 enlaces ACL |

Los cuatro indicadores utilizan unidades distintas. Las 54 referencias del catálogo ya están en la bibliografía y no deben sumarse dos veces. El indicador de vigencia compara las 29 fuentes activas con su plazo. Las cinco desactivadas quedan fuera. El día del corte de metadatos identifica una captura. La fecha de vigencia se calcula en UTC al abrir la página.

## Qué puede buscarse

| Colección | Entradas | Destino |
|---|---:|---|
| Recursos técnicos | 367 | Catálogo con el ID seleccionado |
| Publicaciones | 623 | Ficha en la red científica |
| Instituciones | 387 | Resumen con filtro ROR |
| Variantes de evaluación | 76 | Comparador de pruebas |
| Frameworks de agentes | 15 | Módulo de agentes |
| Proveedores | 3 | Comparativa comercial |
| Fuentes | 34 | Panel de vigencia |
| Módulos y documentación | 18 | Sección o página correspondiente |

Son 1.523 entradas de búsqueda en el corte completo. La misma entidad puede aparecer en colecciones con fines diferentes. Las 17 publicaciones pendientes de verificación quedan accesibles desde su cola bibliográfica. Las coincidencias se calculan localmente, sin enviar la consulta a un servicio de búsqueda.

**Recorrido de comprobación.** Buscar `0000-0003-3479-2774` para localizar publicaciones con ese ORCID. Buscar `01kd65564` para entrar en el resumen institucional. Para la búsqueda limitada al catálogo histórico, utilizar el campo situado bajo los módulos. El botón de exportación del catálogo conserva su alcance local.

## Integración y mantenimiento

- [Componente común](../portal.js) y [estilos](../portal.css). La navegación se añade a las páginas estáticas y el índice se prepara solo en las dos portadas.
- [Vigencia en español](../freshness.html) y [en inglés](../freshness.en.html) comparten el cálculo de plazos. Se mantienen los nombres de las entidades y los códigos originales de responsabilidad.
- El [generador de la portada inglesa](../scripts/i18n.py) conserva el flujo de traducción existente. Cualquier cambio de rutas debe comprobarse en ambos idiomas.
- La carga de datos utiliza grupos independientes. Ante un fallo, el portal avisa de cobertura parcial y mantiene las colecciones ya disponibles. Los indicadores no cargados muestran un guion. El buscador se reconstruye al recargar la página.
- Reversión mediante Git al [corte F016D.5](https://github.com/pedri77/study-offensive-security/tree/30478448fecafa851cadae0baee481ddeb227808) de los archivos de interfaz afectados. Los catálogos y los históricos no se modifican en esta fase.

## Auditoría conjunta

[Pruebas de navegador](../tests/F016E/check.cjs) · [Ejecución inicial](https://github.com/pedri77/study-offensive-security/actions/runs/49411009974) · [Mediciones por vista](../reports/F016E_browser.json)

La matriz cubre portada, vigencia, biblioteca, resumen ejecutivo, red científica y grafo de linaje en español e inglés, a 360 y 1.440 px de ancho. Las 24 combinaciones pasaron los controles automatizados. La prueba comprueba también los filtros globales, la búsqueda por DOI y ORCID, el salto a una institución, la apertura del laboratorio y la disponibilidad del catálogo al interrumpir la carga del manifiesto bibliográfico.

| Control | Resultado |
|---|---|
| Desbordamiento horizontal del documento | 0 de 24 vistas |
| Excepciones JavaScript de página | 0 detectadas |
| Infracciones automáticas de axe | 0 detectadas |
| Contraste pendiente de revisión | 14 de 24 vistas con resultado inconcluso |
| Tiempo hasta el elemento de referencia | 117–873 ms |
| p95 de filtrado y actualización de resultados en publicaciones | 0,8–0,9 ms |

El ensayo se realizó con Chrome en un servidor local de GitHub Actions y bloqueó solicitudes externas. Cada medición de búsqueda utilizó 5 iteraciones de calentamiento y 50 mediciones sobre la colección de publicaciones, incluidas la actualización del listado y la lectura de geometría. La disponibilidad del selector de cada vista no equivale al LCP ni mide el rendimiento de GitHub Pages en una red móvil.

La conformidad integral de accesibilidad sigue abierta. Revisar visualmente los contrastes inconclusos, recorrer las páginas con lector de pantalla y probar zoom y teclado en dispositivos físicos. El flujo de CI vuelve a comprobar las rutas y colecciones ante cambios en el código y en los datos vigilados.
