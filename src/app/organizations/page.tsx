import { PublicPage, ContentSection } from "../components/public-page";

export default function OrganizationsPage() {
  return <PublicPage eyebrow="FOR ORGANISATIONS" title="Bring every asset into a clearer operational picture." description="AssetPass is designed to help organisations understand the assets they own or manage, where responsibility sits and how those assets change throughout their lifecycle.">
    <ContentSection title="A connected view across the organisation">
      <p>Assets may be distributed across departments, branches, facilities, projects and operational locations. Information can become fragmented when each team maintains separate registers and records. AssetPass is designed to connect asset identity, custody, condition and lifecycle activity in a structured environment.</p>
      <div className="inner-grid">
        <article className="inner-card"><h3>Know what you manage</h3><p>Build structured asset records and persistent digital identities for equipment, facilities and other organisational resources.</p></article>
        <article className="inner-card"><h3>Clarify responsibility</h3><p>Connect assets to authorised custodians, teams or departments while keeping ownership and custody distinct.</p></article>
        <article className="inner-card"><h3>Follow asset movement</h3><p>Maintain a traceable history of supported assignments, handovers, transfers and location changes.</p></article>
        <article className="inner-card"><h3>Understand condition and care</h3><p>Bring inspection, maintenance, repair and supporting records together around the relevant asset.</p></article>
      </div>
    </ContentSection>
    <ContentSection title="Designed for different organisational environments">
      <p>AssetPass is intended to support a range of organisations, including businesses, educational institutions, non-governmental organisations and other organised groups. Workflows and access can reflect organisational structure, scale, asset types and operational responsibilities.</p>
      <p>Asset managers, administrators, department managers, technicians, custodians and auditors may need different views and permissions. Access should follow each person's authorised role and responsibilities.</p>
    </ContentSection>
    <ContentSection title="From asset registers to organisational insight">
      <p>The longer-term direction includes portfolio-level visibility, asset utilisation analysis, lifecycle-cost understanding, maintenance planning and predictive insight. These capabilities are planned to evolve from reliable asset records and operational history; they are not represented as all being available today.</p>
      <a href="https://app.assetpass.nexushubgroup.co.ke/register" className="home-primary-button">Start organisation onboarding <span aria-hidden="true">→</span></a>
    </ContentSection>
  </PublicPage>;
}
