import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prof. Ashwini Rathi | Academic & Research Portfolio",
  description:
    "Academic portfolio of Prof. Ashwini Rathi — research in FinTech, digital finance, investor behaviour, AI and communication development.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Prof. Ashwini Rathi | Academic & Research Portfolio",
    description: "Research, publications, teaching and academic engagement.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body style={{ backgroundColor: "yellow" }}>{children}</body>
    </html>
  );
}