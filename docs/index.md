# express-demo

An Express TypeScript microservice created from the Backstage template

This service was scaffolded from the **Express TypeScript Service** Backstage
software template. It ships with Software Catalog metadata, TechDocs, an OpenAPI
definition, Docker packaging, and GitHub Actions CI/CD.

## Quick start

```bash
npm install
npm run dev
```

The service listens on port **3000** by default.

| Endpoint | Description |
| --- | --- |
| `GET /health` | Liveness probe |
| `GET /api/v1/hello?name=Ada` | Sample greeting API |

## Ownership

| Field | Value |
| --- | --- |
| Owner | `user:default/rohitratannagar` |
| Lifecycle | `experimental` |
| System | `system:default/student-services` |
| Repository | `rohitratannagar/test-express` |

## Platform capabilities included

- **Software Catalog** — `catalog-info.yaml` registers the component and API
- **TechDocs** — this documentation site, built with MkDocs
- **CI** — `.github/workflows/ci.yml` runs lint, typecheck, tests, and build
- **CD** — `.github/workflows/cd.yml` builds and pushes a container image to `ghcr.io` for `staging`
