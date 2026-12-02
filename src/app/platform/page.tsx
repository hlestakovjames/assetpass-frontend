import { PublicPage, ContentSection } from "../components/public-page";

export default function PlatformPage() {
  return <PublicPage eyebrow="ASSETPASS CORE" title="One connected record for the full asset lifecycle." description="AssetPass Core is designed to give individuals and organisations a clearer, more accountable way to identify, understand and manage the physical assets they own or are responsible for.">
    <ContentSection title="The digital asset passport">
      <p>At the centre of AssetPass is a persistent digital identity for each registered asset. The passport connects the physical object to relevant information and events throughout its lifecycle, rather than treating registration as a one-time inventory exercise.</p>
      <div className="inner-grid">
        <article className="inner-card"><h3>Identity and classification</h3><p>Structured asset names, categories, types, manufacturer and model details, and applicable serial or identification references.</p></article>
        <article className="inner-card"><h3>Ownership and custody</h3><p>Keep ownership, current custody, assignment and location as distinct relationships with appropriate access controls.</p></article>
        <article className="inner-card"><h3>Condition and supporting records</h3><p>Connect approved photographs, documents, warranties, certificates, inspection findings and other relevant evidence.</p></article>
        <article className="inner-card"><h3>Lifecycle history</h3><p>Build a traceable history of registration, assignment, inspection, maintenance, repair, transfer and retirement events.</p></article>
      </div>
    </ContentSection>
    <ContentSection title="Designed for different asset owners">
      <div className="inner-grid">
        <article className="inner-card"><h3>Personal asset management</h3><p>Organise vehicles, electronics, appliances and other possessions with records that can support care, maintenance and ownership changes.</p></article>
        <article className="inner-card"><h3>Organisational asset management</h3><p>Support asset portfolios distributed across departments, branches, facilities, locations and responsible teams.</p></article>
      </div>
    </ContentSection>
    <ContentSection title="Identification that connects physical and digital">
      <p>QR codes and barcodes provide accessible ways to identify assets and open their digital passports. The longer-term architecture is intended to accommodate additional methods such as NFC, RFID, computer vision and supported device integrations as they are developed.</p>
      <p>A public identifier is a reference to an asset passport, not permission to view private information. Public and authenticated experiences must remain separate.</p>
      <a href="/scan" className="home-primary-button">Open QR scanner <span aria-hidden="true">→</span></a>
    </ContentSection>
    <ContentSection title="Intelligence across the lifecycle">
      <p>The product direction extends beyond recordkeeping. Planned intelligence capabilities include maintenance and lifecycle-cost analysis, classification checks, organisational insights, condition forecasting and decision support. These capabilities will be introduced progressively; this page does not represent them as currently available services.</p>
    </ContentSection>
  </PublicPage>;
}
