import type { Metadata } from "next";
import "./globals.css";
import { SessionHydrator } from "@/components/app/SessionHydrator";

export const metadata: Metadata = {
  title: "Qinsurance — The Visual Operating Picture for US Insurance",
  description:
    "An interactive, persona-aware map of the US insurance industry: value chain, policy lifecycle, reinsurance, and the insurtech overlay.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Qinsurance — The Visual Operating Picture for US Insurance",
    description:
      "Value chain, policy lifecycle, reinsurance, and the insurtech overlay — one interactive map.",
    type: "website",
    siteName: "Qinsurance",
  },
  twitter: {
    card: "summary_large_image",
    title: "Qinsurance — The Visual Operating Picture for US Insurance",
    description:
      "Value chain, policy lifecycle, reinsurance, and the insurtech overlay — one interactive map.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400;6..72,700;6..72,800&family=Work+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SessionHydrator />
        {children}
      </body>
    </html>
  );
}
