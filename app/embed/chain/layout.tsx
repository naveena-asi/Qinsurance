import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Value chain · Qinsurance",
  description: "The 11-component value chain — interactive, embed-ready.",
  openGraph: {
    title: "Qinsurance · Value chain",
    description: "The 11-component value chain — interactive, embed-ready.",
    url: "/embed/chain",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Qinsurance · Value chain",
    description: "The 11-component value chain — interactive, embed-ready.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
