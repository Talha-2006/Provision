import type { Metadata } from "next";
import { getEnabledSources } from "@/lib/sources";
import Library from "./library";

export const metadata: Metadata = {
  title: "Sources | Provision",
  description:
    "Browse the legislation, government guides, and regulator resources used by Provision.",
};

export default function SourcesPage() {
  return (
    <main className="wrap publication">
      <header className="page-intro">
        <h1>
          Source library<span className="accent">.</span>
        </h1>
        <p>
          Explore the legislation, government guides, and regulatory guidance
          behind Provision’s answers.
        </p>
      </header>
      <Library sources={getEnabledSources()} />
    </main>
  );
}
