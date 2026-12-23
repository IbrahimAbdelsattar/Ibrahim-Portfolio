# Ibrahim Abdelsattar — Portfolio

A React portfolio presenting AI and data science projects, professional background, certifications, and an AI assistant grounded in Ibrahim's published profile.

**Technology:** React 18 · TypeScript · Vite · Tailwind CSS · Framer Motion · Vercel Functions

## Features

- Navigate home, about, project catalog, project details, certifications, and contact pages.
- Explore all 60 owned GitHub repositories (42 public, 18 private), with upstream attribution for 9 forks.
- Search repository names and technologies, filter categories and source type, and share filtered URLs.
- Open a dedicated detail route for each entry; load the catalog in batches of 12.
- Use the Sapphire Veil palette (`#E7F0FA`, `#7BA4D0`, `#2E5E99`, `#0D2440`) in light and dark themes.
- Interact with spring-driven 3D cards, pointer-responsive particles, and route transitions. Motion adapts to touch devices and live reduced-motion preferences, pauses background work in hidden tabs, and gives scrolling priority over decorative canvas updates.
- Load the chat UI on demand and ask in any language. Replies follow the latest question's language without repeating translations. The Arabic and English UI uses the same profile as About and the full repository catalog, including fork attribution and private-source summaries.
- Present the current Full Stack AI Engineer role at EFS, June 2026 to present, alongside the earlier professional experience.

## Repository guide

| Path | Purpose |
|---|---|
| [src/App.tsx](src/App.tsx) | Portfolio routes. |
| [src/pages](src/pages) | Portfolio pages. |
| [src/components](src/components) | UI and chatbot components. |
| [public](public) | Public assets and resume. |
| [src/data/profile.ts](src/data/profile.ts) | Shared public employment, education, contact details, and skills. |
| [src/data/ibrahimKnowledge.ts](src/data/ibrahimKnowledge.ts) | Grounding, repository retrieval, and bilingual local answers. |
| [api/chat.ts](api/chat.ts) | Same-origin Vercel conversational endpoint. |
| [api/contact.ts](api/contact.ts) | Delivers the contact form to Google Forms and reports real failures. |
| [package.json](package.json) | Frontend scripts and dependencies. |

## Requirements and current limitations

The catalog is a reviewed snapshot of the account, not a live GitHub API feed. Update `src/data/projects.ts` and the inventory test fixture when repositories change. Private entries show portfolio summaries without public source links; forks identify their upstream authors.

Portfolio project content is maintained in the source; the presence of another project's notebook or dataset here does not make it part of the website's runtime. Legacy Python services remain independent and are not required by this website.

The persona represents published facts rather than all private knowledge about Ibrahim. It identifies itself as AI, keeps unpublished EFS responsibilities unknown, and does not infer salaries, client details, availability, or performance claims. Update the shared profile when those public facts change.

## UI architecture

```mermaid
flowchart TD
    App["Persistent app shell"] --> Routes["Lazy page routes"]
    App --> Motion["Theme and motion preferences"]
    Routes --> Catalog["Project catalog"]
    Routes --> Detail["Project detail"]
    Data["Reviewed repository inventory"] --> Catalog
    Data --> Detail
    Catalog --> Filters["URL search and filters"]
    Filters --> Cards["Progressive 3D cards"]
    Cards --> Detail
```

## UML diagrams

### Main workflow

Portfolio navigation runs in React. Chat requests reach the same-origin Vercel function. The function uses verified profile and repository evidence with one OpenAI-compatible provider configured through environment variables. If live generation fails, the UI shows a localized error and retry action. Neither the function nor the browser substitutes a canned answer.

```mermaid
sequenceDiagram
    actor Visitor
    participant UI as React portfolio
    participant API as Vercel chat function
    participant Gateway as AI provider
    Visitor->>UI: Browse routes and project details
    UI-->>Visitor: Render local portfolio content
    opt Visitor opens lazy-loaded chat
        Visitor->>UI: Ask a portfolio question
        UI->>API: POST /api/chat
        API->>API: Validate request and retrieve verified facts
        alt Provider configured and reachable
            API->>Gateway: Evidence-grounded completion
            Gateway-->>API: Generated answer
        else Provider absent or unavailable
            API-->>UI: Service error
            UI-->>Visitor: Localized error with retry
        end
        opt Live generation succeeded
            API-->>UI: JSON live reply
            UI-->>Visitor: Display answer
        end
    end
```

## Getting started

```bash
git clone https://github.com/IbrahimAbdelsattar/Ibrahim-Portfolio.git
cd Ibrahim-Portfolio
```

```bash
npm ci
npm run dev
```

Open the local origin printed by the development server.

### Available scripts

| Command | Purpose |
|---|---|
| `npm run build` | Create a production build. |
| `npm run lint` | Run ESLint. |
| `npm run typecheck` | Check frontend and API TypeScript. |
| `npm test` | Check catalog coverage, attribution, privacy, persona grounding, follow-ups, and API failure handling. Requires Node 22.18+ or 24. |
| `npm run preview` | Preview the Vite production build. |

## Chat runtime

Deploy the repository to Vercel to run `api/chat.ts` with the frontend. `npm run dev` also serves the same handler through Vite middleware, loading the server-only settings from `.env.vercel.local`. A static preview requires an API server to generate answers.

The chatbot talks to any OpenAI-compatible chat completions API (for example OpenRouter or OmniRoute). There is no provider-specific code: switch providers by changing three server-only environment variables in Vercel and redeploying.

| Variable | Example | Notes |
|---|---|---|
| `CHATBOT_BASE_URL` | `https://openrouter.ai/api/v1` | API root or the full `/chat/completions` endpoint. HTTPS only. |
| `CHATBOT_API_KEY` | (secret) | Sent as `Authorization: Bearer …`. Never prefix it with `VITE_`. |
| `CHATBOT_MODEL` | `vendor/model-id` | Model id exactly as the provider names it. |

All three must be set, or the API answers 503 without calling a provider. `VITE_CHATBOT_ENABLED=true` (a public build-time flag) shows the launcher. Operational logs include only the provider host and failure category or HTTP status, never prompts, credentials, or provider error bodies.

Use `npm run check:chat` to verify live responses against `.env.vercel.local`; automated tests use controlled provider responses and do not prove that a real key works.

`GET /api/chat` reports readiness; `POST /api/chat` accepts up to 10,000 characters and twelve conversation turns. Replies are not cached or persisted. Each visitor may ask 60 questions per 10 minutes and 200 per day (`CHAT_RATE_WINDOWS` in `src/lib/chatLimits.ts`). The counters live in the memory of each function instance, so also set a spending limit at the provider. Requests retain size validation, replies allow up to 4,096 output tokens, and the provider timeout is 120 seconds (the function allows 150 seconds).

Streaming text is forwarded as it arrives, then presented with a short adaptive animation buffer to smooth network bursts. The chat follows new text only while the reader is near the bottom; scrolling up preserves their reading position. Reduced-motion users receive text directly.
