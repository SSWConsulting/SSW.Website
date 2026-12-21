# SSW.Website

![SSW Banner](https://user-images.githubusercontent.com/17246482/213943898-d3d7268c-0636-4469-ad47-4052302cf567.png)

This repository is a v3 of the SSW.Website. This website uses NextJS with TinaCMS.

![](https://github.com/SSWConsulting/SSW.Website/actions/workflows/main-build-and-deploy.yml/badge.svg?)

**Watch the demo:**

[![YouTube video](_docs/video-thumbnail.png)](https://www.youtube.com/watch?v=K0WVfM7yCKg)

## See the important Documents

- [Instructions - Deployment](https://github.com/SSWConsulting/SSW.Website/wiki/Instructions---Deployment)
- [Business](https://github.com/SSWConsulting/SSW.Website/wiki/Business)
- [Technologies and Architecture](https://github.com/SSWConsulting/SSW.Website/wiki/Technologies-and-Architecture)
- [Alternative Solutions Considered](https://github.com/SSWConsulting/SSW.Website/wiki/Alternative-Solutions-Considered)
- [Definition of Done](https://github.com/SSWConsulting/SSW.Website/wiki/Definition-of-Done)
- [Definition of Ready](https://github.com/SSWConsulting/SSW.Website/wiki/Definition-of-Ready)
- [SSW Website - Power Automate flows](https://github.com/SSWConsulting/SSW.Website/wiki/Power-Automate-Flows)
- [Application Insights Configuration](_docs/APPLICATION_INSIGHTS.md) - Cost optimization and monitoring configuration

## Architecture Overview

![architecture-diagram](_docs/architecture-diagram-ssw-website.png)

## Requirements

- Git
- [nvm](https://github.com/nvm-sh/nvm) - `nvm use` selects the Node version pinned in [`.nvmrc`](.nvmrc)
- pnpm - enable once with `corepack enable pnpm` (the version comes from `packageManager` in `package.json`)
- A [TinaCMS](https://app.tina.io) account for live editing.

## Get Started

Enable pnpm once per machine, and select the pinned Node version in each new terminal (Corepack ships with Node):

```bash
nvm use
corepack enable pnpm
```

Install the project's dependencies:

```bash
pnpm install
```

Run the project locally. This starts Next.js and the local TinaCMS server together, which is why there are two ports below:

```bash
pnpm dev
```

Build the project:

```bash
pnpm build
```

## Build the Docker image locally (optional)

Docker is not required for day-to-day development. `pnpm dev` above is usually the quicker path, and is easier to debug. Build the image when you need to reproduce the deployed container, for example to chase a build or runtime problem that only shows up there.

To build the Docker image, execute the following command to extract the necessary Docker build command:

```pwsh
./docker-build-cmd.ps1
```

This script will generate the final Docker build command and automatically copy it to your clipboard. It also sets `TINA_TOKEN`, `TINA_SEARCH_TOKEN` and `YOUTUBE_PRIVATE_KEY` as environment variables in your PowerShell session, because the build reads them as secrets. Paste the command into the same PowerShell session to start the build.

Once the Docker image is ready, run the following command:

```bash
docker run --env-file .env -p 3000:3000 ssw-website
```

⚠️ **Important**: Ensure that all required secrets are present in your .env file and stored in the root directory of your project. Additionally, make sure to update the `NEXT_PUBLIC_TINA_BRANCH` to match the branch you're testing on.

## Get Started with Dev Container

### How to

1. Open Command Palette in VSCode

```vscode
> Dev Containers: Reopen in Container
```

2. Develop as you would normally

### **Don't want to use Dev Container any more?**

1. Close VSCode connected with the Dev Container
2. Open project folder on host machine
3. Remove node_modules and reinstall dependencies

```bash
pnpm install
```

## Updating the project's dependencies

```bash
pnpm outdated
```

Test locally to make sure everything still works.

### Local URLs

- <http://localhost:3000> : browse the website
- <http://localhost:3000/admin> : connect to Tina Cloud and go in edit mode
- <http://localhost:3000/exit-admin> : log out of Tina Cloud
- <http://localhost:4001/altair/> : GraphQL playground to test queries and browse the API documentation

### UI Testing on local

1. Make sure you have `CREATE_LEAD_ENDPOINT` environment variable in your `.env` - [Follow steps to setup](https://github.com/SSWConsulting/SSW.Website/wiki/Accessing-the-Third%E2%80%90Party-APIs-Locally)

2. Run `npx playwright test --ui` in your terminal and make sure your local instance is running in the background.

## Run Lighthouse tests locally

```bash
pnpm lhci autorun
```

It generates report and saves into `.lighthouseci` folder. You can also change the URLs of the pages you want to test in the `.lighthouserc.json` file.

## Pull Requests

Staging deployments are opt-in - comment `/deploy` on a Pull Request to build it and deploy it to its own staging environment (requires write access, and the PR branch must be in this repo - PRs from forks are not deployed). The URL to the environment is posted in the PR thread. New commits are not deployed automatically - comment `/deploy` again to update the slot.

Slots are a shared, limited resource (see [#4767](https://github.com/SSWConsulting/SSW.Website/issues/4767)) - they are capped at 5 concurrent PR slots and cleaned up when a PR closes or goes inactive for 7 days.

⚠️ **Warning**: Changes in the mdx files must be done with TinaCMS. This is because TinaCMS maps mdx files with its fields with specific characters for customized UI (e.g., rich-text field). So avoid direct edits as they may result in build failures or go unnoticed during PR reviews.

## Getting Help

- [Email SSW](mailto:info@ssw.com.au) to schedule a call.
- Reach out through the chat widget on [ssw.com.au](https://www.ssw.com.au)

- Visit the [documentation](https://tina.io/docs/) to learn about TinaCMS.
- [Join the Tina Discord](https://discord.gg/zumN63Ybpf) to share feedback for TinaCMS to improve.
