import Image from "next/image";
import Link from "next/link";
import { PublicNavigation } from "./components/public-navigation";

const MARKETPLACE_URL = "https://marketplace.assetpass.nexushubgroup.co.ke";

const lifecycle = [
  ["01", "Register", "Establish a structured asset record and digital identity."],
  ["02", "Identify", "Connect the physical asset to its QR-enabled passport."],
  ["03", "Use & manage", "Keep responsibility, condition and lifecycle activity connected."],
  ["04", "Maintain", "Record inspections and maintenance as part of the asset history."],
  ["05", "Circulate", "Discover opportunities for eligible assets through Marketplace."],
  ["06", "Recover or retire", "Keep important lifecycle decisions traceable."]
];

function BrandMark() {
  return (
    <Image
      src="/brand/AssetPass-Orbiting-Emblem.png"
      alt=""
      width={48}
      height={48}
      className="home-brand-mark"
    />
  );
}

export default function Home() {
  return <main className="home-page release-home">
    <header className="home-header"><div className="home-container home-nav">
      <Link href="/" className="home-brand" aria-label="AssetPass home"><BrandMark/><span>Asset<span>Pass</span></span></Link>
      <PublicNavigation />
    </div></header>

    <section className="release-hero">
      <div className="home-container release-hero-grid">
        <div className="release-hero-copy">
          <span className="release-eyebrow"><i /> THE ASSET ECOSYSTEM PLATFORM</span>
          <h1>Every asset has a story.<br/><em>Give it a passport.</em></h1>
          <p>AssetPass connects physical assets to persistent digital identities and the information that matters throughout their lifecycle—from acquisition and custody to maintenance, transfer and retirement.</p>
          <div className="release-actions"><Link href="/platform" className="home-primary-button">Explore AssetPass Core <span aria-hidden="true">→</span></Link><a href={MARKETPLACE_URL} className="home-secondary-button">Explore Marketplace ↗</a></div>
          <div className="release-assurance"><span>✓</span> One connected record for identity, responsibility and lifecycle history</div>
        </div>
        <div className="release-hero-panel" aria-label="Illustrative connected asset record">
          <div className="release-panel-top"><span>ASSET RECORD</span><span>ILLUSTRATIVE VIEW</span></div>
          <div className="release-panel-symbol"><Image src="/brand/AssetPass-Digital-Workspace-Dashboard.png" alt="Illustrative AssetPass digital workspace dashboard" width={1200} height={720} className="h-full w-full object-contain p-3" priority /></div>
          <div className="release-panel-title"><small>THE DIGITAL ASSET PASSPORT</small><strong>One asset. A persistent digital identity.</strong><p>Identity · Condition · Custody · History</p></div>
          <div className="release-panel-bottom"><span>QR-enabled identification</span><span>AssetPass Core</span></div>
        </div>
      </div>
      <div className="home-container release-trust-row"><span>TRACEABILITY</span><i/><span>LIFECYCLE VISIBILITY</span><i/><span>ACCOUNTABILITY</span><i/><span>ASSET CIRCULATION</span></div>
    </section>

    <section className="release-intro"><div className="home-container release-intro-grid"><div><small>ONE ECOSYSTEM. DISTINCT EXPERIENCES.</small><h2>Understand what you own.<br/>Account for what you manage.</h2></div><p>From a personal vehicle or laptop to equipment distributed across an organisation, AssetPass is designed to connect asset identity, ownership, custody, condition and lifecycle history in one structured ecosystem.</p></div></section>

    <section className="release-pillars"><div className="home-container">
      <div className="release-section-heading"><div><small>THE ASSETPASS ECOSYSTEM</small><h2>Two connected experiences.</h2></div><p>Core asset management and Marketplace discovery work alongside one another while retaining their distinct responsibilities.</p></div>
      <div className="release-pillar-grid">
        <article className="release-pillar release-core"><span className="release-index">01 / ASSETPASS CORE</span><div className="release-pillar-icon">◈</div><h3>Manage assets with clarity.</h3><p>Give each registered asset a persistent digital identity and connect the information that follows it throughout its useful life.</p><ul><li>Digital asset passports and structured records</li><li>Ownership, custody and assignment distinctions</li><li>Condition, inspection and maintenance history</li><li>Traceable transfers and lifecycle events</li></ul><Link href="/platform">Explore AssetPass Core <b>→</b></Link></article>
        <article className="release-pillar release-market"><span className="release-index">02 / ASSETPASS MARKETPLACE</span><div className="release-market-art"><div className="release-market-orbit"/><Image src="/brand/AssetPass-Marketplace-Logo.png" alt="" width={68} height={68} className="relative z-10 h-[68px] w-[68px] object-contain" /></div><h3>Discover new asset opportunities.</h3><p>Explore a separate experience for discovering eligible assets and connecting people or organisations with new opportunities.</p><ul><li>Dedicated Marketplace application</li><li>Asset discovery and enquiries</li><li>Owner-directed sale, donation and exchange pathways</li><li>Listings do not themselves transfer ownership or custody</li></ul><a href={MARKETPLACE_URL}>Enter AssetPass Marketplace <b>↗</b></a></article>
      </div>
    </div></section>

    <section className="release-lifecycle"><div className="home-container"><div className="release-section-heading"><div><small>THE ASSET LIFECYCLE</small><h2>From registration to the next chapter.</h2></div><p>From acquisition and registration through use, inspection, maintenance, transfer and eventual retirement, the passport is intended to preserve the asset's changing story.</p></div><div className="release-lifecycle-grid">{lifecycle.map(([n,t,d])=><article key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div></div></section>

    <section className="release-organization"><div className="home-container release-organization-grid"><div className="release-org-visual"><span>ORGANIZATION ASSET VIEW</span><div className="release-org-record"><small>ASSET PROFILE</small><strong>Equipment & resources</strong><div/><div/><div/><footer>Responsibility · Condition · History</footer></div><b>ACCOUNTABLE BY DESIGN</b></div><div><small className="release-kicker">FOR ORGANIZATIONS AND INDIVIDUALS</small><h2>Asset accountability belongs in everyday work.</h2><p>Individuals need a practical way to organise possessions. Organisations need a reliable view across departments, locations, teams and custodians. AssetPass is designed to support both without treating an individual experience as a miniature enterprise system.</p><ul><li>Build a structured view of personal or organisational assets.</li><li>Keep ownership, custody and assignment clearly distinguished.</li><li>Connect inspections, maintenance and important transitions.</li></ul><Link href="/organizations" className="home-primary-button">Explore organization use cases <span>→</span></Link></div></div></section>

    <section className="release-qr"><div className="home-container release-qr-layout"><div><small>PHYSICAL IDENTITY. DIGITAL CONTINUITY.</small><h2>Scan an asset. Reach its passport.</h2><p>QR codes and barcodes provide an accessible bridge between physical assets and their digital records. The longer-term product direction can accommodate additional methods such as NFC, RFID and supported scanning devices. Public passport views remain limited to approved information.</p><Link href="/scan" className="release-inline-link">Open QR scanner →</Link></div><div className="release-qr-card"><div className="release-qr-box">▦</div><div><strong>Digital asset passport</strong><small>Public information with privacy boundaries</small></div></div></div></section>

    <section className="release-intro"><div className="home-container release-intro-grid"><div><small>THE INTELLIGENCE ROADMAP</small><h2>Move beyond recording assets.</h2></div><p>As reliable lifecycle information grows, AssetPass is intended to develop deeper asset and organisational understanding—including classification integrity, maintenance and financial insight, predictive analysis and decision support. These capabilities are part of the product direction and will be introduced progressively as they are built and verified.</p></div></section>

    <section className="release-security"><div className="home-container release-security-grid"><div><small>SECURITY & GOVERNANCE</small><h2>Useful information.<br/>Appropriate access.</h2></div><div><p>AssetPass is designed around controlled access, clear application boundaries and responsible disclosure. A public identifier is not permission to view private records.</p><Link href="/security" className="release-inline-link">Read about security and privacy →</Link></div></div></section>

    <section className="release-final"><div className="home-container"><small>START WITH THE RIGHT EXPERIENCE</small><h2>Bring your assets into clearer view.</h2><p>Explore AssetPass Core, discover the separate Marketplace application or create an account to get started.</p><div className="release-actions"><a href="https://app.assetpass.nexushubgroup.co.ke/register" className="home-primary-button">Get started <span>→</span></a><a href={MARKETPLACE_URL} className="release-final-link">Go to Marketplace ↗</a></div></div></section>

    <footer className="home-footer"><div className="home-container"><div className="home-footer-main"><div><Link href="/" className="home-brand home-footer-brand"><BrandMark/><span>Asset<span>Pass</span></span></Link><p>Manage assets. Extend their value. Keep every transition accountable.</p></div><div className="home-footer-groups"><div className="home-footer-group"><strong>Explore</strong><Link href="/platform">Platform</Link><a href={MARKETPLACE_URL}>Marketplace ↗</a><Link href="/organizations">Organizations</Link><Link href="/how-it-works">How it works</Link></div><div className="home-footer-group"><strong>Company</strong><Link href="/about">About</Link><Link href="/developers">Developers</Link><Link href="/resources">Resources</Link></div><div className="home-footer-group"><strong>Help & information</strong><Link href="/support">Support</Link><Link href="/contact">Contact</Link><Link href="/legal">Legal</Link><Link href="/security">Security</Link><Link href="/scan">Scan QR</Link></div><div className="home-footer-group"><strong>Contact</strong><a href="mailto:assetpass@nexushubgroup.co.ke">General enquiries</a><a href="mailto:assetpass.support@nexushubgroup.co.ke">Customer support</a><a href="mailto:assetpass.security@nexushubgroup.co.ke">Security</a><a href="mailto:assetpass.privacy@nexushubgroup.co.ke">Privacy</a></div></div></div><div className="home-footer-bottom"><span>© 2026 AssetPass. All rights reserved.</span><span>Asset lifecycle management · Connected marketplace</span></div></div></footer>
  </main>;
}
