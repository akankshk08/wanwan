# Project rules: Royal Wedding Invitation (React + Vite + Framer Motion, static site)

Follow the production-web-builder standards. The owner is not a programmer: you are responsible for security and quality by default.

## Security (never break)
- No secrets in client code. Third-party APIs only via server routes.
- Every route requires auth unless listed in PUBLIC_ROUTES. Admin routes check role on the server.
- Every query on user data filters by user_id (ownership). Return 404, not 403.
- SQL only with parameters ($1, $2). Never build SQL with template strings from input.
- Validate every request body/params/query with zod schemas in modules/*/x.schema.ts (.strict()).
- Never use dangerouslySetInnerHTML without DOMPurify. Validate link protocols.
- Passwords: bcrypt(12)/argon2. Tokens in httpOnly cookies.
- Rate limits on login, signup, reset, AI, email.
- Never log passwords, tokens, cookies or full request bodies.

## Code
- Structure: modules/<feature>/{routes,service,repo,schema}.ts ; client: api/, features/, components/, lib/
- Errors: throw AppError; never send err.message/stack of unknown errors to the client.
- Reuse helpers in lib/ before writing new ones. Files ≤ 300 lines.
- New npm package? Ask first and explain why; verify it is real and popular.
- Schema changes only via migrations (with down). Destructive changes: stop and explain.

## Workflow
- Plan first (pages, data, routes, access rules, limits, edge cases).
- Smallest change that solves the task. Touch only the files needed.
- After changes: list files changed and why, risks, and run tests.
- Write/update tests for auth, ownership (two-user IDOR) and validation on every new route.
- Never weaken a test or remove a check to make an error go away.
- Explain the flow in plain English after significant changes.

## This project specifically
- Static site, no backend, no secrets. If a feature ever needs a key (RSVP storage, email), add a serverless function and follow the security rules above.
- All wedding wording lives in src/config/weddingConfig.js and is rendered as plain text (never dangerouslySetInnerHTML).
- External links from config go through src/lib/safeUrl.js (https only) and use rel="noopener noreferrer".
- Artwork is generated from art-src/ via `npm run art`; never bake text into images.
- Keep the CSP in vercel.json and public/_headers in sync; fonts are self-hosted (@fontsource), no CDNs.
