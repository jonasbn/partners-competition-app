# GitHub Actions Workflows

All jobs run on Node.js 24.x.

## CI (`ci.yml`)

Runs on pushes and pull requests to `main`.

| Job     | What it does                                                                 |
|---------|------------------------------------------------------------------------------|
| `test`  | Runs the tests once with coverage, builds, uploads coverage and build output |
| `lint`  | Runs `npm run lint` and `npm run oxlint`                                     |
| `audit` | Runs `npm audit` on production dependencies, failing at moderate or higher   |

Coverage is not sent to an external service. The report is kept for 30 days as
the `coverage-report` artifact.

## Dependency Audit (`audit.yml`)

Runs `npm audit` on all dependencies, dev ones included, every Monday. It can
also be started by hand from the Actions tab. GitHub disables scheduled
workflows in public repositories after 60 days without repository activity.

## Other workflows

- `markdownlint.yml` lints Markdown files when any of them change.
- `zizmor.yml` analyses the workflows for security problems.

## Running the checks locally

```bash
npm ci
npm run test:coverage
npm run build
npm run lint
npm run oxlint
npm audit --omit=dev --audit-level=moderate
```
