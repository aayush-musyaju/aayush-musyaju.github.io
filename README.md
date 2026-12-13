## Portfolio

The React app is built with Vite. Use Node.js 20.19+ within Node 20, or Node.js 22.12+.

```sh
npm ci
npm start
```

Build the static site into `build/` and run the browser smoke test against it:

```sh
npm run build
npx playwright install chromium
npm test
```

The smoke test serves the actual built files using Python 3. Set
`PLAYWRIGHT_CHROMIUM_EXECUTABLE` to use a system Chromium instead.

The existing `npm run deploy` command publishes `build/` to the GitHub Pages
`master` branch. It is not part of the build or tests.
