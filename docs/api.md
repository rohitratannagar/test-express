# API

The HTTP API is described in [`openapi.yaml`](../openapi.yaml) at the repository
root. When OpenAPI catalog registration is enabled, Backstage also ingests that
definition as an `API` entity named `express-demo-api`.

## Endpoints

### `GET /health`

Returns service liveness metadata.

```bash
curl http://localhost:3000/health
```

Example response:

```json
{
  "status": "ok",
  "service": "express-demo",
  "uptimeSeconds": 12.34
}
```

### `GET /api/v1/hello`

Returns a greeting. Optional query parameter: `name`.

```bash
curl "http://localhost:3000/api/v1/hello?name=Backstage"
```

Example response:

```json
{
  "message": "Hello, Backstage!",
  "service": "express-demo"
}
```
