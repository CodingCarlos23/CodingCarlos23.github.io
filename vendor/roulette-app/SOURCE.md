# Roulette calculator source

Copied from https://github.com/CodingCarlos23/roulette-odds-calculator
at commit `43439f8c5bf3935650823a811d21bc1ed5596188`.

The upstream HTML, CSS, JavaScript, tests, README, and MIT license are preserved.
The vendor package metadata records the original CommonJS context. The .cjs tests load the exact published browser odds script without publishing Node metadata.

`src/pages/roulette.astro` renders the original HTML body, adds portfolio
navigation, and loads the local CSS and JavaScript. No remote app runtime is
required. Updates in the source repository must be copied here explicitly.

Run the calculation tests from the portfolio root:

```sh
npm test
```

Publication layout: HTML, original documentation, test and package metadata live in vendor/roulette-app/. Only app.js, roulette.js, style.css and LICENSE are published from public/roulette-app/. The tests execute the exact public roulette.js in CommonJS context.
