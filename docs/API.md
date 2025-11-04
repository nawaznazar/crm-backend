# API Reference

## Auth
### POST /api/auth/register
**Body**
```json
{ "username":"admin", "password":"secret123", "role":"admin" }
```
**201** → `{ id, username, role }`

### POST /api/auth/login
**Body**
```json
{ "username":"admin", "password":"secret123" }
```
**200** → `{ "token":"<jwt>", "role":"admin" }`

Add header `Authorization: Bearer <token>` for all routes below.

## Customers
- `GET /api/customers`
- `GET /api/customers/:id`
- `POST /api/customers` body:
```json
{ "name": "ACME LLC", "contactInfo": { "email":"c@acme.com", "phone":"+974..." }, "status":"active" }
```
- `PUT /api/customers/:id` (replace whole doc)
- `PATCH /api/customers/:id` (partial update)
- `DELETE /api/customers/:id`

## Cases
- `GET /api/cases` (populates `customer` and `assignedTo`)
- `GET /api/cases/:id`
- `POST /api/cases` body:
```json
{
  "customer":"<ObjectId>",
  "title":"Delivery delay",
  "description":"Truck stuck at gate",
  "priority":"high",
  "status":"open",
  "assignedTo":"<UserId optional>"
}
```
- `PUT /api/cases/:id`
- `PATCH /api/cases/:id`
- `DELETE /api/cases/:id`
