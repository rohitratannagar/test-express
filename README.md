# express-demo

An Express TypeScript microservice created from the Backstage template

Scaffolded with the Backstage **Express TypeScript Service** template.

## Features

- Express + TypeScript microservice
- Software Catalog entity (`catalog-info.yaml`) + OpenAPI API entity
- TechDocs (`mkdocs.yml` + `docs/`)
- GitHub Actions CI (lint / typecheck / test / build)
- GitHub Actions CD (Docker build + push to `ghcr.io`)
- Multi-stage Dockerfile with healthcheck

## Getting started

```bash
cp .env.example .env
npm install
npm run dev
```

| Script | Purpose |
| --- | --- |
| `npm run dev` | Local development with reload |
| `npm test` | Unit tests |
| `npm run build` | Compile TypeScript |
| `npm start` | Run compiled app |
| `npm run lint` | TypeScript typecheck |

## HTTP surface

- `GET /health`
- `GET /api/v1/hello?name=Ada`

Default port: **3000**

## Catalog

| Field | Value |
| --- | --- |
| Owner | `user:default/rohitratannagar` |
| Lifecycle | `experimental` |
| System | `system:default/student-services` |

Open this component in Backstage after scaffolding to explore Catalog, Docs, and CI/CD links.
