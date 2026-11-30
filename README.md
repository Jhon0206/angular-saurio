# Angular Saurio

A small Angular landing page that displays information about the current browser and device.

## Requirements

- Node.js and npm
- Git
- Access to push to the GitHub repository

Install the project dependencies from the repository root:

```bash
npm install
```

## Run locally

```bash
ng serve
```

Open [http://localhost:4200](http://localhost:4200). If Angular CLI is not installed globally, use:

```bash
npx ng serve
```

## Deploy to GitHub Pages

The Angular CLI deploy target is already configured for `Jhon0206/angular-saurio`. It uses the
`angular-cli-ghpages` builder and the `/angular-saurio/` base path required for a GitHub project
site.

From the repository root, run:

```bash
ng deploy
```

If you do not have Angular CLI installed globally, run:

```bash
npx ng deploy
```

The command builds the app and publishes it to the `gh-pages` branch. Once GitHub Pages is enabled
for that branch in the repository's **Settings → Pages**, the site is available at
[https://jhon0206.github.io/angular-saurio/](https://jhon0206.github.io/angular-saurio/).

## Build and tests

```bash
ng build
ng test
```
