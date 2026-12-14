# Chatbot setup and verification

## Provider: any OpenAI-compatible API

The browser calls the same-origin `/api/chat` endpoint. The server sends a standard OpenAI-style `chat/completions` request to whichever provider is configured in three **server-only** environment variables. There is no provider-specific code, so OpenRouter, OmniRoute or any other OpenAI-compatible service can be swapped in Vercel without a code change.

| Variable | Example | Notes |
|---|---|---|
| `CHATBOT_BASE_URL` | `https://openrouter.ai/api/v1` | The API root. A full endpoint ending in `/chat/completions` also works; otherwise `/chat/completions` is added. HTTPS only (plain `http://localhost` is allowed for local testing). |
| `CHATBOT_API_KEY` | (secret) | Sent as `Authorization: Bearer <key>`. |
| `CHATBOT_MODEL` | `vendor/model-id` | The model id exactly as the provider names it. |

Typical values:

- OpenRouter: `CHATBOT_BASE_URL=https://openrouter.ai/api/v1`, `CHATBOT_MODEL` = an OpenRouter model id.
- OmniRoute: `CHATBOT_BASE_URL` = your OmniRoute `/v1` URL, `CHATBOT_MODEL` = an OmniRoute model id.

If any of the three is missing, `/api/chat` answers HTTP 503 without calling a provider. The browser contains no provider key and has no canned-answer fallback. Never put the key in a `VITE_` variable.

`VITE_CHATBOT_ENABLED=true` is a **public** build-time flag that shows the launcher. Set it to `false` and redeploy to hide the assistant.

## Vercel

In the project's Settings > Environment Variables, set `CHATBOT_BASE_URL`, `CHATBOT_API_KEY` (as a secret) and `CHATBOT_MODEL` for the Production environment (and Preview, if wanted), then redeploy. The old `OPENROUTER_*`, `OMNIROUTE_*` and `AI_GATEWAY_*` variables are no longer read and can be removed.

`vercel.json` keeps API routes out of the SPA rewrite and gives the chat function 150 seconds; the provider request times out after 120 seconds. The model receives the verified profile and project evidence (`src/data/ibrahimKnowledge.ts`, `src/data/profile.ts`, `src/data/projects.ts`) and up to twelve prior conversation messages. Keep that data current with the portfolio.

## Streaming and failures

The UI sends `stream: true`. The server requests streaming from the provider and forwards only visible text as SSE `delta` events, followed by `done`. Reasoning and provider metadata never reach the browser.

HTTP 502/503/504 from the provider are retried up to three times (300 ms, 900 ms, 1800 ms) before any text is delivered. A partially delivered answer is never restarted. Exhausted temporary failures return HTTP 503 `PROVIDER_BUSY`; provider rate limits keep HTTP 429 `PROVIDER_RATE_LIMITED` with `Retry-After`; rejected keys return HTTP 502 `PROVIDER_AUTH_FAILED`. Each has a localized notice in the chat that keeps the visitor's question for retry.

Free models usually have small daily request limits shared by every visitor. When the chat keeps saying the model has reached its request limit, add credit at the provider or switch `CHATBOT_MODEL`/`CHATBOT_BASE_URL` to another provider.

Replies use the latest user message's language (Egyptian Arabic for Arabic questions), in one language only.

## Local development

Put `CHATBOT_BASE_URL`, `CHATBOT_API_KEY` and `CHATBOT_MODEL` in `.env.vercel.local` (ignored by Git), and `VITE_CHATBOT_ENABLED=true` in `.env.local`. Run `npm run dev`; the Vite middleware reads `.env.vercel.local` on each API request and runs the same handler as Vercel. Existing server environment variables take precedence.

`npm run check:chat` makes real model requests with the settings from `.env.vercel.local` and checks facts, follow-up context, Arabic, unknown facts and refusal to invent a degree. It never prints the key. To check a running endpoint instead:

```powershell
npm run check:chat -- --url=https://www.ibrahim-abdelsattar.cloud/api/chat
```

## Automated checks

```powershell
npm.cmd test
npm.cmd run typecheck
npm.cmd run build
```

Automated tests use simulated provider responses. They do not prove that a provider account works; `check:chat` does that.

The optional legacy `chatbot_api.py` reads the same three variables but is not used by the website.

## Custom domain

The Production site is https://www.ibrahim-abdelsattar.cloud/. The apex domain redirects there with HTTP 308; both names are attached to the existing Vercel project. DNS remains at Hostinger, with the apex A record pointing to Vercel.
