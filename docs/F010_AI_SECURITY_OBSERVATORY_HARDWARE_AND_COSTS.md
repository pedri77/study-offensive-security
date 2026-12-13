# F010 · Equipo local y API a 36 y 60 meses

[Calculadora](https://pedri77.github.io/study-offensive-security/#tco) · [Indicadores ECO01–04 y ECO06–07](../catalogs/000D_kpis.csv) · [Pruebas](../tests/F010/check.cjs)

**13 de diciembre de 2026. Ejercicio con precios ficticios en EUR.** F010 identifica el requisito de producto. La [unidad didáctica 010](010_AI_SECURITY_OBSERVATORY_TEACHING_UNIT_FP.md) conserva su numeración editorial.

## Comparar el mismo trabajo

Antes de sustituir los ejemplos, fijar un corpus, una rúbrica, un volumen de resultados aceptados y un objetivo de latencia común. Registrar modelo y revisión, memoria disponible y pico usado, precisión, longitud de contexto, tamaño de lote, tokens por segundo y latencias p50 y p95. Si el equipo no admite la carga o los resultados difieren en calidad, el cálculo económico no permite elegir una alternativa equivalente.

Medir potencia media en la toma durante el tiempo encendido, incluido el reposo. Contabilizar en ambas opciones las repeticiones fallidas y valorar el tiempo de revisión. Introducir alojamiento, licencias, mantenimiento y otros cargos en los gastos mensuales correspondientes. Usar una única base fiscal y moneda. Las tarifas históricas en USD del panel 003 no se importan.

## Ejemplos reproducibles

| Uso | Meses | Local € | API € | Ahorro local € |
|---|---:|---:|---:|---:|
| Ocasional | 36 | 3492 | 1368 | -2124 |
| Ocasional | 60 | 5020 | 2280 | -2740 |
| Intensivo | 36 | 17100 | 23760 | 6660 |
| Intensivo | 60 | 26900 | 39600 | 12700 |

En uso ocasional, el coste mensual local es 47 € frente a 38 € de API. La compra no se recupera mediante ahorro recurrente. En el intensivo son 375 € y 660 € respectivamente. La inversión de 4800 € se recuperaría en 16,84 meses si se mantienen los supuestos. Los ejemplos varían tanto de equipo como de volumen. Para aislar un factor, cambiar solo ese campo en el panel.

## Fórmulas y límites

- Electricidad mensual = vatios medios × horas de encendido × EUR/kWh ÷ 1000.
- Coste local total = compra + meses × (electricidad + gastos locales + revisión local) − valor residual del horizonte.
- Coste API total = meses × (millones de entrada × tarifa de entrada + millones de salida × tarifa de salida + otros cargos + revisión API).
- Ahorro total local = total API − total local. Un negativo indica sobrecoste. El coste unitario divide cada total por los resultados aceptados durante el periodo. Si son cero se publica N/D.
- Recuperación simple = compra ÷ ahorro mensual recurrente positivo. Excluye la reventa. Si el ahorro es nulo o negativo, la recuperación por esta vía no es alcanzable.

Modelo nominal con demanda constante, sin descuento financiero, inflación, sustituciones ni cambios de tarifa automáticos. La potencia y la capacidad del equipo son supuestos del usuario. La herramienta no mide rendimiento.

## Auditoría

El botón de exportación guarda un JSON local con versión, moneda, supuestos y resultados sin redondeo de presentación. Para reproducirlo desde la raíz, guardar el archivo como F010-costes.json y ejecutar:

```sh
node -e "const x=require('./F010-costes.json'); require('node:assert/strict').deepEqual(require('./tco.js').calculate(x.inputs),x.results)"
node tests/F010/check.cjs
```
