import Link from "next/link";
import { PublicPage, ContentSection } from "../components/public-page";

export default function ResourcesPage() {
  return <PublicPage eyebrow="ASSETPASS RESOURCES" title="Explore asset identity, lifecycle and accountability." description="Use these public pages to understand the AssetPass product, the digital asset passport and the different ways people and organisations may manage assets.">
    <ContentSection title="Explore the product"><div className="inner-grid">
      <article className="inner-card"><h3>AssetPass Core</h3><p>Learn how persistent digital asset identities connect asset details, responsibility and lifecycle history.</p><Link href="/platform" className="release-inline-link">Explore Core →</Link></article>
      <article className="inner-card"><h3>How it works</h3><p>Follow the asset journey from registration and identification through care, transfer and retirement.</p><Link href="/how-it-works" className="release-inline-link">Read the asset journey →</Link></article>
      <article className="inner-card"><h3>For organisations</h3><p>Understand how structured records can support teams, departments, locations and asset portfolios.</p><Link href="/organizations" className="release-inline-link">Organisation overview →</Link></article>
      <article className="inner-card"><h3>Security and privacy</h3><p>Understand public passport boundaries, controlled access and responsible information disclosure.</p><Link href="/security" className="release-inline-link">Read security information →</Link></article>
    </div></ContentSection>
    <ContentSection title="The product's direction"><p>AssetPass is intended to evolve from persistent asset identity and lifecycle records toward integrated asset intelligence, financial and maintenance insight, predictive capabilities and broader identification technologies. These areas will be introduced progressively as they are designed, built and verified.</p></ContentSection>
    <ContentSection title="More resources"><p>Technical documentation, user guides, training materials and downloadable resources will be published as they are prepared and approved for public use. Internal architecture and implementation records are not substitutes for user-facing guidance.</p></ContentSection>
  </PublicPage>;
}
