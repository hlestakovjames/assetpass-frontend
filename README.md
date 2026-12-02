# AssetPass Public Website

**Repository:** hlestakovjames/assetpass-frontend  
**Application responsibility:** Public AssetPass website, product information, public QR/passport entry points and visitor guidance.  
**Canonical public website:** https://assetpass.nexushubgroup.co.ke  
**Marketplace boundary:** Marketplace is a separate application at https://marketplace.assetpass.nexushubgroup.co.ke. Public-site Marketplace navigation and the legacy `/marketplace` route hand visitors to that official domain.  
**Authenticated App:** https://app.assetpass.nexushubgroup.co.ke  
**Implementation status:** Public presentation, contact information and QR-scanning foundation. Marketplace listing data, public passport lookup, Public AI Assistant and developer portal are not currently verified as live. Legal content is a general publication draft requiring legal review.

## Responsibility boundary

This repository owns:
- Public AssetPass homepage and Core/Marketplace product information.
- About, developer, resources and support information pages.
- Organization and use-case information.
- How-it-works and approved security information.
- Contact details and general terms/privacy draft.
- QR scanning and public passport entry routes.
- Entry links to the separate Marketplace and authenticated AssetPass application.

It does not own authenticated workspace operations, Marketplace listing or transaction state, authoritative asset records, organization permissions or backend persistence. Those responsibilities belong to the separate applications and backend services.

## Public route map

| Route | Purpose | Status |
|---|---|---|
| / | Public homepage explaining Core and Marketplace | Redesigned presentation |
| /platform | Core asset-management information | Presentation route |
| /marketplace | Redirect to the separate Marketplace application | Application handoff |
| /organizations | Organization use cases | Presentation route |
| /how-it-works | Public product journey | Presentation route |
| /security | Approved public security information | Presentation route; claims must match verified controls |
| /about | AssetPass product overview and positioning | Public information page |
| /developers | Developer ecosystem information | Directional information; no public API access is offered |
| /resources | Public guides and product resources | Curated links to available public pages |
| /support | Visitor guidance and existing support paths | Guidance page; no ticketing portal is claimed |
| /contact | Official phone, WhatsApp and email channels | Published contact details |
| /legal | Public terms and privacy information | General draft; legal review required |
| /scan | Browser QR scanner and manual token entry | Scanner interaction implemented |
| /p/[token] | Public asset passport | Token-format validation exists; backend passport lookup is not connected |

A route existing does not mean its underlying backend capability is implemented. The contact details on the Contact page were supplied by the product owner. The Legal page is a general draft and must be reviewed against the actual operating entity, data practices and applicable law before being treated as final.

## Marketplace application handoff

The Marketplace is a separate application at https://marketplace.assetpass.nexushubgroup.co.ke. Public-site links and the legacy `/marketplace` route lead to that canonical Marketplace domain. The Marketplace route in the authenticated App is a separate participant experience. The handoff must not be described as proof that live Marketplace discovery is available.

## Public AI Assistant boundary

The Public AI Assistant is the only AI assistant intended for unauthenticated public website visitors. Its interface and protected backend integration are not currently verified. Do not display a non-functional chat control as live.

It must use approved public content and public discovery APIs only. It must not access private workspaces, private asset records, evidence, custody identities, exact private locations, internal notes, reviewer decisions or internal intelligence capabilities.

## Public QR and privacy boundary

The approved public passport allowlist is asset name, category, general status and general condition. Serial numbers, custodian identity, precise location, financial information, private notes, internal maintenance/disposal details and audit history are not public fields. A passport token is a lookup reference, not an authorization credential.

## Technology and local development

- Next.js 16.4.6
- React 19
- TypeScript
- Tailwind CSS 4

Requires Node.js 22 and npm.

```bash
npm ci
npm run dev
npm run lint
npm run build
```

Open http://localhost:3000.

## Integration and content rules

- Login and registration hand off to the authenticated AssetPass App at https://app.assetpass.nexushubgroup.co.ke.
- Marketplace navigation hands off to https://marketplace.assetpass.nexushubgroup.co.ke.
- These are the owner-confirmed canonical public application domains.
- Do not publish backend service addresses, API hostnames, credentials or private integration configuration in public website content.
- Use only the published phone, WhatsApp and email details for contact links.
- Legal wording is a general draft; do not represent it as legal advice or a completed legal review.
- Do not claim public API access or developer integrations until the developer portal and API access policy are implemented.
- Static or illustrative content must be labelled accurately.
- Keep the public website usable if Marketplace, workspace or assistant services are unavailable.

## Source of truth

Product scope, public boundaries and application architecture are maintained in [assetpass-docs](https://github.com/hlestakovjames/assetpass-docs), especially [Public Website Architecture](https://github.com/hlestakovjames/assetpass-docs/blob/main/architecture/public-website-architecture.md) and [AssetPass Release 1 Redesign Brief](https://github.com/hlestakovjames/assetpass-docs/blob/main/ux/assetpass-release-1-frontend-redesign-brief.md).
