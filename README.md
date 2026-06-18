# Software Automation Tools - Azure CI/CD Practice

This project contains a small Azure-ready solution for a university Software Automation Tools assignment.

## Functionality

The solution has two deployable parts:

- `webapp/` - a Node.js Web App that serves a small dashboard and exposes a `/health` endpoint.
- `functionapp/` - an Azure Function with an anonymous HTTP endpoint at `/api/status`.

The repository also includes:

- `.github/workflows/ci-cd.yml` - GitHub Actions workflow for build, test, packaging, and optional Azure deployment.
- `infra/main.bicep` - Azure infrastructure template for App Service, Function App, and Storage Account.
- `docs/` - deployment and submission notes.

## Local Run

Run the Web App:

```bash
cd webapp
npm test
npm start
```

Open:

```text
http://localhost:3000
http://localhost:3000/health
```

Run the Azure Function locally with Azure Functions Core Tools:

```bash
cd functionapp
func start
```

Open:

```text
http://localhost:7071/api/status
```

## Azure Deployment Summary

1. Create Azure resources with `infra/main.bicep` or manually in Azure Portal.
2. Add these GitHub repository secrets:
   - `AZURE_WEBAPP_PUBLISH_PROFILE`
   - `AZURE_FUNCTIONAPP_PUBLISH_PROFILE`
3. Add these GitHub repository variables:
   - `AZURE_WEBAPP_NAME`
   - `AZURE_FUNCTIONAPP_NAME`
4. Push to `main` or run the workflow manually from GitHub Actions.

See `docs/AZURE_DEPLOYMENT_STEPS.md` for a detailed checklist.

