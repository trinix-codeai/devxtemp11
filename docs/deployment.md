# Deployment Guide

## Local development
1. Install dependencies with `npm install`
2. Start the app with `npm run dev`
3. Visit `http://localhost:3000`

## Production recommendation
- Host on Vercel for the frontend and route handlers
- Move persistent services to managed infrastructure:
  - PostgreSQL + PostGIS
  - OpenSearch
  - Object storage
  - Queue or workflow engine for MLS sync and notifications

## Environment variables to add later
- `DATABASE_URL`
- `NEXTAUTH_SECRET`
- `NEXTAUTH_URL`
- `MAPBOX_TOKEN` or `GOOGLE_MAPS_API_KEY`
- `TWILIO_ACCOUNT_SID`
- `TWILIO_AUTH_TOKEN`
- `RESEND_API_KEY`
- `DOCUSIGN_CLIENT_ID`
- `STRIPE_SECRET_KEY`

## Hardening checklist
- Enable CSP, CSRF protection, and upload validation
- Add audit logging for admin and transaction actions
- Configure role-based access and office scoping
- Add uptime checks and error monitoring
