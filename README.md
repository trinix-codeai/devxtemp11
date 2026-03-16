# TRINIX Estates

Modern real estate website and CRM platform built with Next.js, TypeScript, and Tailwind CSS.

## Included surfaces
- Public website
  - Home, property search, property detail, agents, offices, resources, account, documentation hub
- Super Admin portal
  - Executive metrics, office comparison, agent oversight, compliance alerts, transaction visibility
- Agent portal
  - Listing dashboard, CRM queue, showing agenda, transaction pipeline, mobile workflow notes
- Analytics dashboard
  - Market metrics, funnel analysis, rankings, traffic analytics, report library
- Demo APIs
  - `GET /api/properties`
  - `GET /api/properties/[slug]`
  - `GET /api/agents`
  - `GET /api/dashboard`

## Run locally
```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Validation
```bash
npm run lint
npm run build
```

## Documentation
- `docs/architecture.md`
- `docs/api.md`
- `docs/deployment.md`
- `docs/training.md`
- `docs/maintenance.md`

## Notes
- Current data is mocked in `src/lib/data.ts`
- Visual assets are local SVGs in `public/assets/`
- The app is ready to be extended with auth, a database, MLS sync, payments, and e-signature integrations
