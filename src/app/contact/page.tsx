import { PublicPage, ContentSection } from "../components/public-page";

const phone = "+254728812649";

const emailContacts = [
  { title: "General enquiries", email: "assetpass@nexushubgroup.co.ke", description: "For general questions about AssetPass and its services." },
  { title: "Customer support", email: "assetpass.support@nexushubgroup.co.ke", description: "For help using AssetPass and assistance with your account." },
  { title: "Security", email: "assetpass.security@nexushubgroup.co.ke", description: "For responsible security disclosures and security-related concerns." },
  { title: "Privacy", email: "assetpass.privacy@nexushubgroup.co.ke", description: "For privacy questions and personal-data requests." },
];

export default function ContactPage() {
  return <PublicPage eyebrow="CONTACT ASSETPASS" title="Talk to the AssetPass team." description="Reach AssetPass by phone, WhatsApp or email. Choose the channel that works best for your enquiry.">
    <ContentSection title="Contact channels"><div className="inner-grid">
      <article className="inner-card"><h3>Call us</h3><p>Speak to us by phone during our available hours.</p><a className="release-inline-link" href={`tel:${phone}`}>Call +254 728 812 649 →</a></article>
      <article className="inner-card"><h3>WhatsApp</h3><p>Send a message to AssetPass on WhatsApp.</p><a className="release-inline-link" href="https://wa.me/254728812649" target="_blank" rel="noreferrer">Message us on WhatsApp →</a></article>
      {emailContacts.map((contact) => <article className="inner-card" key={contact.email}><h3>{contact.title}</h3><p>{contact.description}</p><a className="release-inline-link" href={`mailto:${contact.email}`}>{contact.email} →</a></article>)}
    </div></ContentSection>
    <ContentSection title="What to include"><p>To help us direct your enquiry, briefly describe what you need assistance with. Please do not send passwords, authentication codes, sensitive personal information or confidential asset records through public contact channels.</p></ContentSection>
  </PublicPage>;
}
