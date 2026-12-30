import type { Metadata } from "next";
import { Site } from "@/components/Site";

// Page-specific so the 404 page remains non-indexable and has no canonical URL.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

export default function Home() {
  return <Site />;
}
