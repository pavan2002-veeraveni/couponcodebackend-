# Coupon Code Engine API

Backend service to manage coupon codes and apply them during checkout.

## Tech Stack

- Node.js + Express.js
- TypeScript
- JSON file for data storage

## How to Run

```bash
npm install
npm run dev
```

Runs on `http://localhost:3000`

To build for production:
```bash
npm run build
npm start
```

## Folder Structure

```
src/
├── controllers/       - request/response handling
├── services/          - business logic
├── repositories/      - reads/writes to JSON file
├── routes/            - route definitions
├── middlewares/        - error handling
├── types/             - interfaces and enums
├── app.ts
└── server.ts
data/
└── coupons.json
```

## API Reference

### POST /coupons
Creates a new coupon.

Request body:
```json
{
  "code": "SAVE100",
  "discountType": "FLAT",
  "discountValue": 100,
  "minCartValue": 500
}
```

### GET /coupons
Returns all coupons.

### POST /coupons/apply
Applies coupon to a cart.

Request body:
```json
{
  "code": "SAVE100",
  "cartValue": 800
}
```

Returns discount amount and final price.

### PATCH /coupons/:code/disable
Disables a coupon so it can't be used anymore.

## Bonus Features

- Coupon expiry date (optional `expiryDate` field)
- Max discount cap for percentage coupons (`maxDiscount` field)
- Input validation on all endpoints
- Centralized error handler
- Clean layered architecture (routes > controllers > services > repository)
- TypeScript
