import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Limitations } from "../disclaimer";

export const metadata: Metadata = {
  title: "About | Provision",
  description: "How Provision supports Canadian startup compliance research.",
};

const topics = [
  "Incorporation and corporate governance",
  "Registration, licences, and permits",
  "Privacy, PIPEDA, and breach response",
  "Employment standards and workplace safety",
  "CASL and marketing practices",
  "Trademarks, patents, and intellectual property",
  "Cybersecurity for small organizations",
  "Consumer protection and accessibility",
  "Imports and exports",
  "Startup funding and financing",
];

export default function AboutPage() {
  return (
    <main className="wrap publication">
      <header className="page-intro">
        <h1>
          About Provision<span className="accent">.</span>
        </h1>
        <p>
          Provision helps Canadian founders find the rules that apply to their
          business and check the original sources.
        </p>
      </header>

      <section className="chapter">
        <h2>How it works</h2>
        <div>
          <p>
            Start with a specific question. Include your province, business
            structure, and the decision you’re facing. Leave out sensitive
            information.
          </p>
          <p>
            Provision searches its library for relevant passages and uses them
            to draft an answer. Open the numbered citations to check the wording
            and context. Where the sources support practical next steps, you’ll
            also see a checklist.
          </p>
          <Link href="/">
            Ask a question <ArrowRight size={17} />
          </Link>
        </div>
      </section>
      <section className="chapter">
        <h2>Research coverage</h2>
        <div>
          <p>
            The library focuses on federal and Ontario sources. Coverage varies
            by topic. Provision flags questions when it lacks enough information
            to give a complete answer.
          </p>
          <ul>
            {topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
          <Link href="/sources">
            Browse the source library <ArrowRight size={17} />
          </Link>
        </div>
      </section>
      <section className="chapter" id="limitations">
        <h2>Disclaimer</h2>
        <div>
          <Limitations />
        </div>
      </section>
      <section className="chapter">
        <h2>Technology</h2>
        <p>
          Provision uses LangChain, ChromaDB, and OpenAI to retrieve source
          passages and generate answers. A Python API built with FastAPI serves
          the Next.js and React interface. LangSmith supports tracing and
          evaluation.
        </p>
      </section>
    </main>
  );
}
