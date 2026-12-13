# F011 · Mercado y proveedores de IA para operaciones de seguridad

**Corte del 13 de diciembre de 2026** · [Panel](https://pedri77.github.io/study-offensive-security/#market) · [CSV](../catalogs/F011_vendors.csv) · [JSON](../catalogs/F011_vendors.json)

## Decisión para un SOC

Antes de solicitar una oferta, elegir la tarea que consume más tiempo y medir su coste actual. Para triaje de correo, comenzar por el volumen de mensajes y los errores de clasificación. Para resúmenes de casos, observar omisiones y fidelidad. Para investigación de alertas, exigir referencias verificables. Una clasificación conjunta por precio ocultaría diferencias de licencia, consumo y resultado.

La muestra se limita a tres ofertas empresariales con documentación pública. La unidad de análisis es el producto y la modalidad indicados. No cubre todos los contratos, regiones o versiones. Consultar el [diccionario de indicadores](../catalogs/000D_kpis.csv) y los [criterios de evidencia](000_AI_SECURITY_CAPABILITY_OBSERVATORY_MASTER_PRD.md).

| Oferta | Unidad económica | Eficacia en la tarea estudiada | Réplica independiente |
|---|---|---|---|
| Microsoft Security Copilot | Capacidad SCU y licencias elegibles | E3 · ensayo del fabricante | Sin verificar |
| Google Security Operations con Gemini | Edición y volumen de ingesta | E1 · declaración comercial | Sin verificar |
| Elastic Agent Builder | Ingesta, retención y consumo adicional | E1 · declaración comercial | Sin verificar |

E1 identifica una afirmación atribuible al proveedor. E3 identifica una evaluación con método publicado. El nivel corresponde a la afirmación concreta y no califica toda la plataforma. Una ficha técnica puede respaldar la disponibilidad de una función sin demostrar ahorro de tiempo. No se asignan E4 ni E5 con este conjunto de fuentes.

## Microsoft · Security Copilot

**Triaje de correo.** Servicio en la nube · Microsoft 365 E5/E7.

- [Hecho documentado](https://learn.microsoft.com/en-us/copilot/security/security-copilot-inclusion) — 400 SCU mensuales por cada 1.000 licencias de pago, con prorrateo y tope de 10.000 SCU al mes.
- [Condiciones publicadas](https://arxiv.org/pdf/2511.13860) — Capacidad incluida en la licencia elegible. Falta valorar licencia y exceso de consumo.
- [Afirmación del proveedor](https://arxiv.org/abs/2511.13860) — Microsoft atribuye al agente de triaje mejoras de productividad y exactitud.
- **Evidencia E3.** Ensayo del fabricante sobre el agente de phishing. No permite extrapolar al SOC completo.
- **Por confirmar.** SCU por expediente aceptado, coste del exceso y cobertura efectiva del contrato.
- **Piloto.** Medir minutos y errores de clasificación por correo con y sin asistente.

## Google Cloud · Google Security Operations con Gemini

**Resumen de casos.** Servicio en la nube · Enterprise o Enterprise Plus.

- [Hecho documentado](https://docs.cloud.google.com/chronicle/docs/secops/secops-packages) — La matriz de ediciones incluye Gemini en Enterprise y Enterprise Plus y lo excluye de Standard.
- [Condiciones publicadas](https://cloud.google.com/security/products/security-operations) — Paquetes por ingesta con un año de retención incluido. Importe por GB sin verificar para el contrato.
- [Afirmación del proveedor](https://cloud.google.com/security/products/security-operations) — Google presenta los resúmenes contextuales y las recomendaciones como ayudas a la productividad.
- **Evidencia E1.** La ficha comercial describe la utilidad. Las fuentes revisadas no cuantifican el efecto en el equipo comprador.
- **Por confirmar.** Compromiso mínimo, exceso de ingesta, cuotas de IA y condiciones regionales.
- **Piloto.** Contar omisiones y citas incorrectas en resúmenes del mismo conjunto de casos.

## Elastic · Agent Builder para Elastic Security

**Investigación de alertas.** Elastic Cloud Serverless · Security Analytics Complete.

- [Hecho documentado](https://www.elastic.co/docs/solutions/security/security-serverless-feature-tiers) — Agent Builder figura en Complete y EASE. La matriz lo excluye de Essentials.
- [Condiciones publicadas](https://www.elastic.co/pricing/serverless-security/) — Complete anuncia desde 0,11 USD por GB ingerido y 0,019 USD por GB retenido al mes. Son mínimos de plataforma.
- [Afirmación del proveedor](https://www.elastic.co/docs/solutions/security/ai/agent-builder/agent-builder) — Elastic indica que sintetizar alertas y señales de riesgo puede acelerar las investigaciones.
- **Evidencia E1.** La documentación explica la función. No acredita una reducción concreta del tiempo de investigación.
- **Por confirmar.** Coste del modelo, transferencia, región y volumen necesario para acceder a las tarifas mínimas.
- **Piloto.** Medir tiempo de revisión y proporción de conclusiones respaldadas por alertas.

## Cómo interpretar las diferencias

El [ensayo de Microsoft](https://arxiv.org/pdf/2511.13860) describe 167 profesionales y tres grupos aleatorizados. El máximo publicado de 6,5 veces se refiere a verdaderos positivos por minuto de analista. Trasladar ese multiplicador a toda la jornada o a una reducción de plantilla carecería de base. La afiliación del autor consta en la primera página. Su publicación en arXiv no convierte el ensayo en una réplica independiente.

Como referencia metodológica externa, [AI Agents That Matter](https://arxiv.org/abs/2407.01502) analiza el sesgo de comparar agentes solo por exactitud. Ese trabajo orienta la evaluación de costes y complejidad. No valida estos tres productos. La ausencia de una réplica en la muestra deja abierta su existencia fuera del corte.

## Hoja de cálculo para compras

| Ejemplo hipotético | Operación | Resultado interpretable |
|---|---|---|
| Microsoft con 400 licencias elegibles | 400 × 400 / 1000 | 160 SCU mensuales incluidas. Falta medir consumo por caso |
| Google con 100 GB diarios durante 30 días | 100 × 30 | 3000 GB para solicitar oferta. Confirmar volumen facturable y edición |
| Elastic Complete con 3000 GB ingeridos y 6000 GB-mes retenidos | 3000 × 0,11 + 6000 × 0,019 | 444 USD de referencia combinando mínimos. Faltan condiciones de acceso, modelo y otros cargos |

Para cada oferta pedir dos presupuestos separados, uno incremental sobre las licencias existentes y otro de sustitución completa. Mantener moneda, región, plazo, impuestos, soporte y volumen constantes. Evitar contar dos veces consumos ya incluidos. En [F010](F010_AI_SECURITY_OBSERVATORY_HARDWARE_AND_COSTS.md) introducir solo gastos normalizados en EUR y separar los costes fijos de los variables. Las SCU y los GB no se convierten directamente en tokens.

## Criterios para pasar a laboratorio

1. Preparar casos sintéticos con referencia humana y dividirlos por dificultad. Repetir el mismo trabajo con el procedimiento habitual y con asistencia. Registrar versión, región, licencia y fecha.
2. Capturar tiempo total, minutos de revisión, falsos positivos, falsos negativos, omisiones, solicitudes de ayuda, reintentos y coste. Dividir el gasto completo por los casos aceptados. Si ninguno se acepta, registrar N/D.
3. Pedir al fabricante evidencia de residencia de datos, retención, permisos, auditoría y condiciones de salida. Registrar el documento contractual que respalda cada punto.
4. Exigir revisión independiente antes de atribuir un ahorro. Separar el efecto del cambio de procedimiento del efecto del modelo. Conservar resultados adversos y discrepancias según [006](006_AI_SECURITY_OBSERVATORY_AGENTIC_SYSTEMS_INTELLIGENCE.md).

**Mantenimiento.** El panel lee el JSON al abrir la sección. La revisión de fuentes y tarifas es editorial. Al cambiar una edición, actualizar la fecha, los enlaces, el CSV y el estudio. Ejecutar `node tests/F011/check.cjs` desde la raíz. Los tests verifican coherencia interna y filtros. Las condiciones vigentes se deben confirmar en la oferta.
