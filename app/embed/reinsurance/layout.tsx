import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reinsurance simulator · Qinsurance",
  description: "Cession simulator — move the ceded-% slider, watch surplus relief and combined ratio react live.",
  openGraph: {
    title: "Qinsurance · Reinsurance simulator",
    description: "Cession simulator — move the ceded-% slider, watch surplus relief and combined ratio react live.",
    url: "/embed/reinsurance",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Qinsurance · Reinsurance simulator",
    description: "Cession simulator — move the ceded-% slider, watch surplus relief and combined ratio react live.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
