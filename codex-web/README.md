# Codex Web (Next.js)

This folder contains a minimal Next.js web application that wraps local Codex CLI execution.

## Run locally

```bash
cd codex-web
pnpm install
pnpm dev
```

Then open http://localhost:3000.

## Notes

- The API route (`app/api/run/route.ts`) executes `codex exec <prompt>` on the server.
- This is a starter implementation and should be hardened before production use (auth, command policy, multi-user isolation, etc.).
