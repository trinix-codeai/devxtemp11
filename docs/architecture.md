# Architecture Overview

## Stack
- Frontend: Next.js App Router, React 19, TypeScript, Tailwind CSS v4
- API surface: Next.js route handlers
- Data layer in this prototype: typed mock datasets in `src/lib/data.ts`

## Platform Areas
- Public website
  - Home, property search, property detail, agents, offices, resources, account
- Super Admin portal
  - Executive metrics, office oversight, agent management, transaction visibility, compliance alerts
- Agent portal
  - Listing dashboard, CRM queue, showing schedule, transaction board, mobile workflow notes
- Analytics dashboard
  - Market metrics, funnel analysis, ranking tables, website analytics, report library

## Intended Production Extensions
- Auth: NextAuth or Clerk with role-based access control
- Database: PostgreSQL with PostGIS for geospatial queries
- Search: Elasticsearch or OpenSearch for listing filters and relevance ranking
- Storage: S3-compatible object store for images, floor plans, disclosures, contracts
- Messaging: Twilio, WhatsApp Business, SendGrid or Resend
- E-signature: DocuSign or Dropbox Sign
- MLS/IDX: provider-specific sync jobs with normalization layer

## Suggested Domain Model
- `Office`
- `Agent`
- `Property`
- `Client`
- `SavedSearch`
- `Showing`
- `Transaction`
- `Document`
- `CommissionStatement`
- `Campaign`
- `AuditLog`

## Implementation Phasing
1. Foundation
2. Public website and SEO
3. Agent portal and CRM
4. Transaction workflows
5. Super admin controls
6. Analytics and reporting
7. Third-party integrations
