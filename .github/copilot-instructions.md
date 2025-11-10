## Purpose
Short, actionable guidance for AI coding agents working on this repository (a small Express + Mongoose TypeScript API). Focus on what to change, examples of existing patterns, and project-specific conventions.

## Big picture
- Entrypoint: `src/index.ts` — an Express server that declares routes directly in the file. Routes use JSON bodies and are mounted under `/api/v1/*`.
- Persistence: `src/db.ts` — single file containing the Mongoose connection and all models (User, Content). The app connects to a MongoDB Atlas cluster using a connection string found directly in `db.ts`.
- Auth: JWT-based. Secret is in `src/config.ts` as `JWT_SECRET`. Tokens are signed with `jwt.sign({id: user._id}, JWT_SECRET)` in `src/index.ts`.
- Middleware: `src/middleware.ts` exports `userMiddleware` that reads the raw `Authorization` header, calls `jwt.verify(header, JWT_SECRET)`, and assigns `req.userId` on success.

## Key files to read first
- `src/index.ts` — entrypoint, routes and how responses/errors are returned. Example: POST `/api/v1/signin` issues JWTs.
- `src/db.ts` — mongoose connection, `UserModel`, `COntentModel` (note capital O in `COntentModel`) and schema choices (e.g., `userId` is declared `unique:true` on content).
- `src/middleware.ts` — how auth is enforced: middleware expects the raw JWT in the `Authorization` header (not `Bearer <token>`). Update code that consumes `req.userId` accordingly.
- `src/config.ts` — `JWT_SECRET` is hard-coded here.
- `package.json` — scripts: `build` (tsc -b), `start` (node dist/index.js), `dev` (build then start).

## Project-specific patterns & gotchas
- Routes are implemented inline in `src/index.ts` (no controllers folder). When adding or modifying endpoints, follow the inline style and return JSON with `res.json(...)` or `res.status(code).json(...)` as already used.
- Token handling: the middleware expects the token string directly in the `Authorization` header. Do not assume a `Bearer ` prefix unless you update the middleware consistently.
- Naming inconsistencies: `COntentModel` vs. `Content` — copy existing symbol names when editing to avoid import failures.
- Database model choices visible in `src/db.ts`:
  - `username` is `unique:true` on `UserSchema`.
  - `ContentSchema.userId` is declared `unique:true` — this means the schema currently enforces at most one content document per user; be careful when adding content creation logic.
- Error handling is minimal and endpoint code may be incomplete (there are duplicate placeholder `signup` routes). Expect missing validations and incomplete endpoints; prefer small, localized changes.

## Build / Run / Debug (developer workflow)
- Build TypeScript and run the compiled app:

```powershell
npm run build
npm run start
```

- Fast dev run (build then run):

```powershell
npm run dev
```

- App listens on port 3000 by default (`src/index.ts`). Use logs printed to console for quick debugging.

## How auth and protected routes work (concrete examples)
- Sign in: `POST /api/v1/signin` with JSON body {"username":"...","password":"..."} — response contains `token`:

  - Implementation reference: `src/index.ts` where `jwt.sign({ id: existingUser._id }, JWT_SECRET)` is used.

- Calling a protected endpoint (e.g., `POST /api/v1/content`): set the HTTP header `Authorization` to the JWT string (middleware currently expects the token itself, not `Bearer <token>`).

  - Example (PowerShell):

```powershell
$token = '<token-from-signin>'
Invoke-RestMethod -Uri 'http://localhost:3000/api/v1/content' -Method Post -Body (@{ link='https://...'; type='article' } | ConvertTo-Json) -ContentType 'application/json' -Headers @{ Authorization = $token }
```

## External integrations & risks
- MongoDB Atlas connection string with credentials is in `src/db.ts`. This is a sensitive secret currently in source.
- `JWT_SECRET` is hard-coded in `src/config.ts`.

Agents should not commit new credentials or secrets into repository files. If you make changes that introduce secrets, prefer using environment variables (but only change code if requested and describe the change in the PR).

## What to change (typical small tasks) — concrete, low-risk suggestions
- Add validation on signup/signin payloads before creating/finding users.
- Normalize token handling: if you implement `Bearer` prefix support, update `src/middleware.ts` and add tests or a clear comment documenting the expected header format.
- Avoid broad refactors in one PR. The project is small and most logic is inline; prefer a single focused change per PR (fix one endpoint, add validation, or move a model into its own file).

## Tests
- No tests present. If you add tests, keep them fast and local (unit test targeted to small modules). Document how to run them in `package.json` scripts.

## Where to ask for help
- If a section of `src/index.ts` looks placeholder or duplicated (there are duplicate `signup` routes), ask the repository owner before removing or merging endpoints.

---
If any part of this guidance is unclear or you want me to expand any section (examples, more file references, or a suggested small PR to move secrets to env), tell me which part to improve. 
