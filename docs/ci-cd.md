# CI/CD

This repository was scaffolded with GitHub Actions pipelines so teams start with
a working delivery path on day one.

## Continuous Integration


Workflow: [`.github/workflows/ci.yml`](../.github/workflows/ci.yml)

On every push and pull request to `main`, CI runs:

1. Dependency install
2. Typecheck
3. Unit tests
4. Production build

Node.js version: **22**


## Continuous Delivery


Workflow: [`.github/workflows/cd.yml`](../.github/workflows/cd.yml)

On pushes to `main` (and via `workflow_dispatch`), CD:

1. Builds a multi-stage Docker image
2. Pushes it to **ghcr.io**
3. Runs a deploy stub against the **staging** environment

Replace the deploy stub with your real rollout (Kubernetes, ECS, Cloud Run,
VM scripts, etc.).


## Catalog annotations

The Software Catalog entity links this repository through:

- `github.com/project-slug`
- `backstage.io/techdocs-ref`
- `demo.backstage.io/environment` → `staging`
