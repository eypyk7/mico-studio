# MİÇO Studio — AI video backend

This repository's GitHub Pages site is static. The video provider key must **never** be placed in `index.html`, GitHub, or a browser setting. This Worker keeps the provider key on the server.

## What is included

- `worker.js`: a small Cloudflare Worker API.
- `wrangler.toml`: Worker deployment settings.
- The app's AI panel sends one natural-language prompt to `/api/generate`, checks task status, then streams the finished clip through the Worker.

## Before enabling generation

Video generation can use paid credits. Because this project is being used by a minor, an adult/parent or guardian should handle provider account creation, billing, and cloud deployment. Do not enter payment details or buy credits without them.

1. An adult creates and manages a Runway Dev account and reviews current model pricing and terms.
2. Create a Worker named `mico-studio-ai` in Cloudflare. Deploy the contents of `worker.js`.
3. In the Worker settings, add these **secrets** (not plain text variables):
   - `RUNWAY_API_KEY`: the Runway API key.
   - `MICO_ACCESS_CODE`: a long private access code used by the app.
4. Deploy the Worker and copy its `workers.dev` URL.
5. In `index.html`, replace `https://YOUR-WORKER-NAME.workers.dev` in `API_BASE` with the real Worker URL, then commit the change.
6. Open the GitHub Pages app, enter the private access code, and test with a 5-second clip first.

## Current prototype limits

- The first connected model is Runway `gen4.5`, text-to-video, 5 or 10 seconds, vertical or landscape.
- It does not yet guarantee that MİÇO's face/clothes remain identical in every generation. A reference-image / character-consistency workflow is the next required upgrade.
- The Worker streams the provider's temporary output for preview; it does not yet save a permanent copy.
- This is a personal prototype, not a public multi-user service. Do not share the access code. Add stronger authentication, usage limits, and permanent storage before opening it to other people.

## Security

Never paste an API key into ChatGPT, a screenshot, the app's prompt box, or a GitHub file. Only add it as a Worker secret. If a key is exposed, revoke it at the provider.
