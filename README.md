# Farmo

**Credit & Session Farming Dashboard**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-App_Router-black.svg)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6.svg)](https://www.typescriptlang.org/)

Farmo is a Next.js and Genkit AI web dashboard for managing user authentication, credit tracking, automated farming session toggles, and token updates through a clean Radix UI / Tailwind CSS interface.

---

## Features

- **User Authentication**: Login and registration routes (`/login`, `/register`, `/api/auth/*`) protecting the dashboard.
- **Credits & Session Control**: Start/stop farming (`/api/user/credits/start`, `/api/user/credits/stop`) and track real-time session progress (`/api/farming/update-progress`, `/api/farming/update-session`).
- **Token Management**: Dedicated UI and API endpoint (`/api/user/update-tokens`) to update session tokens.
- **Store & Resource Info**: View store metrics via `/api/store-info`.
- **Genkit AI Integration**: Configured with `@genkit-ai/next` and `@genkit-ai/googleai` in `src/ai/`.

---

## Tech Stack & Requirements

- **Framework**: Next.js (App Router, Turbopack)
- **Language**: TypeScript
- **UI**: Tailwind CSS + Radix UI primitives
- **AI Tooling**: Firebase Genkit (`@genkit-ai/googleai`)
- **Runtime**: Node.js 18+ and npm

---

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/lokeshpkz/Farmo.git
   cd Farmo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Create a `.env.local` file in the project root with your required database and API credentials (never commit `.env.local`).

4. **Run the development server**
   ```bash
   npm run dev
   ```
   Optional Genkit AI dev server:
   ```bash
   npm run genkit:dev
   ```

### Useful Scripts

- `npm run build` — Build the production Next.js bundle.
- `npm start` — Start the production server.
- `npm run lint` — Run ESLint checks.
- `npm run typecheck` — Run TypeScript type verification.
- `npm run seed` — Run the database/seed script.

---

## Contributing & Security

- Please review [CONTRIBUTING.md](CONTRIBUTING.md) and our [Code of Conduct](CODE_OF_CONDUCT.md) before opening a pull request.
- To report a security issue, see [SECURITY.md](SECURITY.md).

## License

Licensed under the [MIT License](LICENSE).
