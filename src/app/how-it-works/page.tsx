import { PublicPage, ContentSection } from "../components/public-page";

const stages = [
  ["01", "Register the asset", "Create a structured record with the identifying information appropriate to the asset."],
  ["02", "Establish its identity", "Connect the physical asset to a persistent digital passport and supported QR or barcode identifier."],
  ["03", "Record responsibility", "Represent ownership, custody, assignment and location accurately and separately."],
  ["04", "Maintain its history", "Connect inspections, condition changes, maintenance, repairs and supporting records to the asset."],
  ["05", "Review and make decisions", "Use reliable lifecycle information to support retention, repair, transfer, replacement or retirement decisions."],
  ["06", "Choose what happens next", "Where appropriate, an owner may choose a private transfer, sale, donation, refurbishment or another disposal path."]
];

export default function HowItWorksPage() {
  return <PublicPage eyebrow="HOW ASSETPASS WORKS" title="An asset passport that evolves with the asset." description="AssetPass is designed to connect an asset's physical identity with the information, responsibility and events that shape its journey from acquisition to its next chapter.">
    <ContentSection title="A connected asset journey">
      <div className="inner-grid">{stages.map(([number,title,copy]) => <article className="inner-card" key={number}><h3>{number} · {title}</h3><p>{copy}</p></article>)}</div>
      <p>Not every asset follows the same path. The information and workflows used depend on the asset category, owner requirements and capabilities available in the application.</p>
    </ContentSection>
    <ContentSection title="One identity, many ways to identify">
      <p>A digital asset passport is the persistent record behind an asset's identity. QR codes and barcodes can provide a convenient way to open that record. The longer-term product direction includes additional identification technologies and supported scanning devices.</p>
      <a href="/scan" className="home-primary-button">Open QR scanner <span aria-hidden="true">→</span></a>
    </ContentSection>
    <ContentSection title="Public information and private records">
      <p>A public passport experience is intended to show only information approved for public disclosure. Private ownership details, custodian identity, precise locations, financial information and internal operational records remain subject to appropriate authorization. Scanning an identifier does not grant access to private records.</p>
    </ContentSection>
    <ContentSection title="Marketplace is an owner-directed next step">
      <p>An asset reaching the end of its usefulness to one owner may still be useful to someone else. AssetPass Marketplace provides a separate discovery experience for eligible assets. Disposal does not automatically publish a listing, and a listing alone does not transfer ownership or custody.</p>
      <a href="https://marketplace.assetpass.nexushubgroup.co.ke" className="release-inline-link">Explore AssetPass Marketplace ↗</a>
    </ContentSection>
  </PublicPage>;
}
