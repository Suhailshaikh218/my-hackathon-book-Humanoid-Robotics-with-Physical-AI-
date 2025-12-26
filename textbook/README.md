# Website

This website is built using [Docusaurus](https://docusaurus.io/), a modern static website generator.

## Installation

```bash
yarn install
# or
npm install
```

## Local Development

```bash
yarn start
# or
npm run start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

## Build

```bash
yarn build
# or
npm run build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

## Deployment

### Vercel (Recommended)

This project is configured for deployment on Vercel:

1. Push your code to a GitHub repository
2. Go to [Vercel](https://vercel.com) and sign in with your GitHub account
3. Click "New Project" and select your repository
4. Vercel will automatically detect this is a Docusaurus project and configure the build
5. Click "Deploy" and your site will be live at a URL like `https://your-project-name.vercel.app`

### Local Build

To build the site locally for testing:
```bash
yarn build
# or
npm run build
```

To serve the built site locally:
```bash
yarn serve
# or
npm run serve
```

If you still want to deploy to GitHub Pages:

Using SSH:
```bash
USE_SSH=true yarn deploy
```

Not using SSH:
```bash
GIT_USER=<Your GitHub username> yarn deploy
```

If you are using GitHub pages for hosting, this command is a convenient way to build the website and push to the `gh-pages` branch.
