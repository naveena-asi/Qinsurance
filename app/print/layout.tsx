import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Qinsurance · Report",
  description: "Printable report of the Qinsurance Atlas.",
};

export default function PrintLayout({ children }: { children: React.ReactNode }) {
  return <div className="bg-white">{children}</div>;
}
