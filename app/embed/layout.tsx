import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Qinsurance · Embed",
  description: "Embedded view of the Qinsurance Atlas.",
};

export default function EmbedLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] bg-white">
      {children}
    </div>
  );
}
