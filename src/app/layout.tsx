import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "AssetPass | Intelligent Asset Lifecycle Management",
    template: "%s | AssetPass",
  },
  description:
    "Give every asset a persistent digital identity. Connect asset passports, custody, condition and lifecycle history for individuals and organisations.",
  applicationName: "AssetPass",
  icons: { icon: [{ url: "/brand/AssetPass-Orbiting-Emblem.png", type: "image/png" }] },
  keywords: [
    "asset management",
    "asset lifecycle management",
    "asset custody",
    "QR asset identification",
    "digital asset passport",
    "asset maintenance history",
    "organizational asset management",
    "personal asset management",
  ],
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
