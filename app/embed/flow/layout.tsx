import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Policy lifecycle · Qinsurance",
  description: "Animated 8-stage policy lifecycle — interactive, embed-ready.",
  openGraph: {
    title: "Qinsurance · Policy lifecycle",
    description: "Animated 8-stage policy lifecycle — interactive, embed-ready.",
    url: "/embed/flow",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Qinsurance · Policy lifecycle",
    description: "Animated 8-stage policy lifecycle — interactive, embed-ready.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
