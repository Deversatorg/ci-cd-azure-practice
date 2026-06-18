# Azure Deployment Steps

This checklist is for creating the real Azure resources required by the assignment screenshots.

## 1. Create Resources

Option A: Azure Portal

1. Create a Resource Group.
2. Create an App Service Web App:
   - Runtime stack: Node 20 LTS
   - Operating system: Linux
   - Pricing plan: Free F1 or Basic B1
3. Create a Function App:
   - Runtime stack: Node.js
   - Version: 20
   - Hosting: Consumption plan
   - Storage account: create a new one

Option B: Azure CLI with Bicep

```bash
az group create --name sat-assignment-rg --location westeurope
az deployment group create \
  --resource-group sat-assignment-rg \
  --template-file infra/main.bicep \
  --parameters appBaseName=satdemo123
```

## 2. Configure GitHub Repository

In GitHub, open the repository and go to:

```text
Settings -> Secrets and variables -> Actions
```

Add repository variables:

```text
AZURE_WEBAPP_NAME=<your Azure Web App name>
AZURE_FUNCTIONAPP_NAME=<your Azure Function App name>
```

Add repository secrets from Azure publish profiles:

```text
AZURE_WEBAPP_PUBLISH_PROFILE=<publish profile XML from the Web App>
AZURE_FUNCTIONAPP_PUBLISH_PROFILE=<publish profile XML from the Function App>
```

## 3. Run GitHub Actions

Open:

```text
Actions -> CI/CD Azure Practice -> Run workflow
```

The workflow builds, tests, packages, and deploys both apps when Azure secrets are configured.

## 4. Required Screenshots for Documentation

Take these screenshots after deployment:

1. Azure Portal -> App Services -> your Web App -> Overview.
2. Azure Portal -> Function App -> your Function App -> Overview.
3. GitHub repository -> Actions -> CI/CD Azure Practice workflow run.

## 5. Links to Include

Use the real URLs after deployment:

```text
GitHub repository: https://github.com/<your-user>/<your-repo>
Web App: https://<your-web-app-name>.azurewebsites.net
Function status endpoint: https://<your-function-app-name>.azurewebsites.net/api/status
```

