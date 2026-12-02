import Link from "next/link";
import { PublicPage, ContentSection } from "../components/public-page";

export default function SupportPage() {
  return <PublicPage eyebrow="SUPPORT & GUIDANCE" title="Find your way around AssetPass." description="Explore product information, learn about asset passports and use the published contact channels when you need assistance.">
    <ContentSection title="Common starting points"><div className="inner-grid">
      <article className="inner-card"><h3>Getting to know AssetPass</h3><p>Learn about the asset lifecycle ecosystem and its connected Core and Marketplace experiences.</p><Link href="/about" className="release-inline-link">About AssetPass →</Link></article>
      <article className="inner-card"><h3>Understanding the asset journey</h3><p>See how identity, custody, maintenance and lifecycle events connect to an asset passport.</p><Link href="/how-it-works" className="release-inline-link">How it works →</Link></article>
      <article className="inner-card"><h3>Using QR scanning</h3><p>Open the public scanner to scan an AssetPass QR code or enter a passport link.</p><Link href="/scan" className="release-inline-link">Open QR scanner →</Link></article>
      <article className="inner-card"><h3>Security and public passports</h3><p>Understand which information is intended to be visible in a public passport.</p><Link href="/security" className="release-inline-link">Security information →</Link></article>
      <article className="inner-card"><h3>Account access</h3><p>Existing users can continue to the authenticated AssetPass application.</p><a href="https://app.assetpass.nexushubgroup.co.ke" className="release-inline-link">Open AssetPass login →</a></article>
      <article className="inner-card"><h3>Contact the team</h3><p>Choose the appropriate email address or published phone channel for your enquiry.</p><Link href="/contact" className="release-inline-link">Contact AssetPass →</Link></article>
    </div></ContentSection>
    <ContentSection title="Support channel availability"><p>For assistance, use the contact details published on the Contact page. Dedicated ticketing and response-time commitments should only be described here if and when those services are formally introduced.</p></ContentSection>
  </PublicPage>;
}
