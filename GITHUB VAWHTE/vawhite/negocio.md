# VAWHITE · negocio.md (borrador Fase 0)

> Estado: prototipo de la página de inicio construido (Fase 3 · incrementos 1–3 adelantados a pedido).
> Todo lo marcado [PENDIENTE] se completa en las rondas A–D. Textos legales: borrador para revisión de abogado.

## Datos conocidos (§2)
| Dato | Valor | Estado |
|---|---|---|
| Marca | VAWHITE | ✔ |
| Logotipo «Gota» | 17 archivos en /brand (SVG + PNG) | ✔ recibido · aprobación formal [PENDIENTE] |
| Ubicación | Tienda física en Riobamba; envíos nacionales | dirección [PENDIENTE] |
| Horario | Lun–sáb 10:00–19:00 | [confirmar] |
| Catálogo | Desechables, pods, e-liquids nic-salts, repuestos, merch | productos reales [PENDIENTE] (Fase 1) |
| Público | Adultos 18–32, urbanos | ✔ |
| Diferenciador | Drop Points (reciclaje → créditos → recompensas) | reglas [PENDIENTE] (Ronda C) |
| Envío | $4,00–$8,00 según web actual | tabla por zona/courier [confirmar] |
| Pasarela | Datafast (mencionada) | aceptación de categoría nicotina por escrito [PENDIENTE] |
| Plataforma | WooCommerce vs. a medida vs. Shopify | decidir en Fase 2 |

## [PENDIENTE] consolidado
- Ronda A: eslogan final, redes sociales, aprobación del logo, número de WhatsApp Business, ventas mensuales aproximadas.
- Ronda B: pasarela y confirmación de categoría, tabla de envíos y verificación de edad en entrega, retiro en tienda, RUC y facturador electrónico SRI, política de cambios/garantía.
- Ronda C: ubicaciones Drop Points, método de registro de depósitos, créditos, niveles, recompensas, vigencia, validador.
- Ronda D: cuentas, cupones, lista de deseos, reseñas verificadas, blog, administrador, presupuesto, fecha de lanzamiento.
- Respaldo de las afirmaciones «100 % originales», «códigos de autenticidad» y «24 provincias».
- Fotos/renders con derechos de uso; video del hero (hoy: fallback en canvas, §5.3-3).
- Revisión legal LORCT de: publicidad, Drop Points en zonas universitarias/bares, eventos VIP, promociones de precio.

## Riesgos
1. La pasarela puede rechazar la categoría nicotina: bloquea el checkout.
2. Incentivos (eventos, merch, preventas) podrían considerarse promoción bajo la LORCT: revisar con abogado antes de publicarlos.
3. La web actual tiene testimonios con afirmaciones de cesación: no se migran.

## v2 · decisiones tomadas a pedido del negocio (confirmar)
- Precios por puffs (USD, IVA incl.): 5K $10 · 7K $12 · 8K $13 · 10K $15 · 20K $20 · 30K $25 → `js/data.js` [confirmar].
- Especificaciones de referencia (50 mg/ml, ml, mAh, resistencia): confirmar con la ficha de cada fabricante.
- Edición Navidad (4 sabores, 20K/30K): nombres de concepto [confirmar con proveedor].
- Envíos de prueba: Chimborazo $4 · Sierra $6 · Costa $7 · Amazonía $8 · Galápagos no disponible; gratis desde $40 [confirmar].
- Promos automáticas: 4 mensajes, máx. 4 por visita, sin urgencia falsa. Revisar con abogado (LORCT: promoción de productos con nicotina).
- Reseñas: solo verificadas (sección lista, sin testimonios inventados).
- VAPI: chatbot por reglas, sin servidor; no da consejos de salud ni atiende a menores.
- Checkout: genera el pedido y el mensaje para WhatsApp; falta número, pasarela y servidor.
