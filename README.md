# Readme

## Cómo correr el proyecto

### Requisitos
- Node.js 18+
- npm

### Pasos

```bash
npm install
npm run start:dev
```

La API se levanta en `http://localhost:3000`

### Endpoint

POST `/orders/calculate`

Ejemplo payload:
```json
{
  "products": [
    { "name": "Pizza grande", "price": 45000, "quantity": 2 },
    { "name": "Bebida", "price": 5000, "quantity": 1 }
  ],
  "estrato": 3
}
```

Respuesta:
```json
{
  "subtotal": 95000,
  "discount": { "percent": 0.05, "amount": 4750 },
  "shipping": 4000,
  "total": 94250
}
```

### Tests

```bash
npm test
```

### Docker

```bash
docker build -t prueba-techlead .
docker run -p 3000:3000 prueba-techlead
```
