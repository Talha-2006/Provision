# Provision frontend

Provision is a Next.js interface for Canadian startup compliance research.
It provides general information. Consult a qualified professional for advice.

## Local setup

From the frontend directory, install dependencies and start the development server.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). You can browse the interface and
source library without the backend. Questions require the Provision API, which
defaults to `http://127.0.0.1:8000`. To use another API host, set
`PROVISION_API_URL` in `.env.local`. Keep model credentials on the backend.

## Research

- Choose an example to edit it, or enter a question. Press Enter to submit
  and Shift+Enter for a line break.
- On the first submission, review the disclaimer. Closing it leaves the
  question unsent. Agreeing sends the question to `/api/ask`.
- Open numbered citations to check the underlying sources. Answers can
  include a checklist, risk level, professional review recommendation, or
  notice about missing evidence.
- Each new question replaces the previous answer. Checklist selections are
  local to that answer.
- Search [Sources](http://localhost:3000/sources) by keyword or filter by topic
  and jurisdiction. The library and home page count use enabled entries from
  the repository’s source catalog at build time.

## Verification

Run `npm run lint` and `npm run build` from this directory. The production
build checks TypeScript and generates the public pages without making model calls.
