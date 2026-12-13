# Cómo cargar reseñas reales

Edita `reviews.json`: es una lista de reseñas **reales y verificables** (compradores con pedido, o reseñas públicas de Google/Instagram con permiso del autor).

```json
[
  {
    "name": "Inicial o nombre que autorizó el cliente",
    "city": "Riobamba",
    "stars": 5,
    "text": "Texto literal del cliente, sin editar su sentido.",
    "product": "DES-30K-01",
    "date": "2026-12-01",
    "source": "Pedido VW-XXXXXX | Google | Instagram",
    "verified": true
  }
]
```

Reglas (LORCT, Defensa del Consumidor y prompt maestro):
- Nada inventado, ni «de ejemplo». Se publican también las negativas.
- Sin afirmaciones de salud o de dejar de fumar (por ejemplo, «dejé el cigarrillo»): esas no se publican.
- Con `reviews.json` vacío, la sección muestra espacios reservados y el formulario.

- `verified: true` solo si la reseña viene de un pedido real; si no, la tarjeta muestra «Opinión sobre el catálogo».
