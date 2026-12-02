import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { PublicNavigation } from "./public-navigation";

const MARKETPLACE_URL = "https://marketplace.assetpass.nexushubgroup.co.ke";

function Mark() {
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

export function PublicPage({ eyebrow, title, description, children, primaryHref, primaryLabel, secondaryHref, secondaryLabel }: { eyebrow: string; title: string; description: string; children: ReactNode; primaryHref?: string; primaryLabel?: string; secondaryHref?: string; secondaryLabel?: string }) {
  return <main className="home-page public-inner-page">
    <header className="home-header"><div className="home-container home-nav">
      <Link href="/" className="home-brand" aria-label="AssetPass home"><Mark/><span>Asset<span>Pass</span></span></Link>
      <PublicNavigation />
    </div></header>
    <section className="inner-hero"><div className="home-container"><small>{eyebrow}</small><h1>{title}</h1><p>{description}</p><div className="inner-hero-actions"><Link href={primaryHref ?? "https://app.assetpass.nexushubgroup.co.ke/register"} className="home-primary-button">{primaryLabel ?? "Get started"} <span aria-hidden="true">→</span></Link><Link href={secondaryHref ?? "/scan"} className="home-secondary-button">{secondaryLabel ?? "Scan an asset"}</Link></div></div></section>
    <div className="inner-content"><div className="home-container">{children}</div></div>
    <footer className="home-footer"><div className="home-container">
      <div className="home-footer-main">
        <div><Link href="/" className="home-brand home-footer-brand"><Mark/><span>Asset<span>Pass</span></span></Link><p>Manage assets. Extend their value. Keep every transition accountable.</p></div>
        <div className="home-footer-groups">
          <div className="home-footer-group"><strong>Explore</strong><Link href="/platform">Platform</Link><a href={MARKETPLACE_URL}>Marketplace ↗</a><Link href="/organizations">Organizations</Link><Link href="/how-it-works">How it works</Link></div>
          <div className="home-footer-group"><strong>Company</strong><Link href="/about">About</Link><Link href="/developers">Developers</Link><Link href="/resources">Resources</Link></div>
          <div className="home-footer-group"><strong>Help & information</strong><Link href="/support">Support</Link><Link href="/contact">Contact</Link><Link href="/legal">Legal</Link><Link href="/security">Security</Link><Link href="/scan">Scan QR</Link></div>
          <div className="home-footer-group"><strong>Contact</strong><a href="mailto:assetpass@nexushubgroup.co.ke">General enquiries</a><a href="mailto:assetpass.support@nexushubgroup.co.ke">Customer support</a><a href="mailto:assetpass.security@nexushubgroup.co.ke">Security</a><a href="mailto:assetpass.privacy@nexushubgroup.co.ke">Privacy</a></div>
        </div>
      </div>
      <div className="home-footer-bottom"><span>© 2026 AssetPass. All rights reserved.</span><span>Asset lifecycle management · Connected marketplace</span></div>
    </div></footer>
  </main>;
}

export function ContentSection({ title, children }: { title: string; children: ReactNode }) {
  return <section className="inner-section"><h2>{title}</h2>{children}</section>;
}
