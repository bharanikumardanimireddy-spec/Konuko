# Konuko

Konuko is an Android B2B ordering app that connects village shopkeepers with verified city wholesalers. Version 1 targets Telugu and English speaking users and is built module by module against the product requirements document (PRD).

## Architecture

| Area | Technology | Responsibility |
| --- | --- | --- |
| Android app | React Native, Expo, NativeWind | Shopkeeper and wholesaler mobile workflows |
| API | Python, FastAPI | Authentication, authorization, validation, business rules, and database access |
| Database and file storage | Supabase PostgreSQL and Storage | Persistent application data and product images, accessed through the API |
| Push notifications | Firebase Cloud Messaging | Order and status notifications |
| Email verification | Google Sign-In | Verified email identity handled by the API |
| Admin web app | React, Vite, Tailwind CSS | Separate admin scope; not part of the Android app implementation |

The FastAPI backend is the only application component that accesses Supabase tables. The mobile app must not include a Supabase service role key, GST provider key, Google OAuth client secret, or other server credentials. Keep server secrets in backend environment configuration or a secret manager, never in the app bundle or Git.

## Repository layout

```text
mobile/   Expo Android application
backend/  FastAPI service
admin/    Separate React/Vite admin application
```

The current Git repository is rooted in `mobile/`; the workspace root, `backend/`, and `admin/` are not currently part of that repository. The PRD calls for one repository containing all three folders, so repository consolidation remains a setup task and should preserve the existing mobile Git history and uncommitted work.

## Current implementation status

- **Mobile:** Expo and NativeWind starter screen and configuration are present. Authentication, user journeys, navigation, localization, and API-backed features remain to be implemented.
- **Backend:** FastAPI currently exposes `GET /health`. The PRD's authentication, profiles, catalogue, wholesaler, order, notification, and admin endpoints remain to be implemented.
- **Admin:** Vite/React starter login page; admin workflows are separate from the Android scope.
- **Database:** The supplied PostgreSQL schema defines the v1 data model and enables row-level security without client policies. Apply it only to the intended Supabase project through the Supabase SQL editor.

Do not treat a running starter screen or health endpoint as evidence that the full application or its backend integrations are complete.

## Local development on Windows

### 1. Start the API

```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The health endpoint is available at `http://127.0.0.1:8000/health` on the development computer. Binding to `0.0.0.0` allows an Android device on the same trusted development network to reach the API; do not expose this development server to public networks.

### 2. Configure and start the Android app

```powershell
cd mobile
npm install
npx expo start
```

Set `EXPO_PUBLIC_API_URL` in a local `.env` file before starting Expo:

- Android emulator: `http://10.0.2.2:8000` maps to the development computer's localhost.
- Physical Android phone: use `http://<computer-LAN-IPv4-address>:8000` and keep both devices on the same trusted network. Allow the selected port through the computer firewall only for that network.
- Deployed environment: use the backend's HTTPS URL.

For example, on the Android emulator:

```dotenv
EXPO_PUBLIC_API_URL=http://10.0.2.2:8000
```

Expo public environment variables are embedded in the client bundle. Only use this variable for a non-secret API URL; never put credentials or tokens in an `EXPO_PUBLIC_` variable. The checked-in `mobile/.env.example` is a template; copy it to a local `.env` and set the URL for the device you are using.

### 3. Start the admin app (separate scope)

```powershell
cd admin
npm install
npm run dev
```

Vite prints the local URL, normally `http://localhost:5173`. Admin authentication and workflows are not implemented by this starter page.

## Configuration and secret handling

- Keep local `.env` files untracked. Commit only placeholder templates such as `.env.example`.
- Backend-only values such as database service credentials, Google OAuth client secrets, and GST verification keys belong on the server.
- Do not connect the Android app directly to Supabase tables or Supabase Auth. All database operations must use documented FastAPI endpoints.
- Firebase is for Cloud Messaging in the PRD; Firebase Auth, Firestore, and Firebase Storage are not the application data architecture.
- Use HTTPS outside local development. Restrict production CORS to the deployed admin origin and validate authorization on every protected API request.
- The backend currently has local development CORS defaults. Review and set the production origins before deployment.

## Product scope

The Android app is developed in PRD module order: project setup; authentication and roles; shopkeeper onboarding; wholesaler onboarding and GST verification; products; catalogue and cart; orders; notifications; localization and release. Admin web development, payments, delivery-agent workflows, and future enhancements are separate or deferred scopes.

The SQL schema is the source of truth for database table and column names. The PRD is the source of truth for mobile workflows and the FastAPI contract. Do not invent endpoints or fields when a contract is missing; resolve the contract before implementing dependent mobile features.
