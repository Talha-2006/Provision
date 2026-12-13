"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Building2,
  FileCheck2,
  Landmark,
  LoaderCircle,
  Mail,
  MapPin,
  Plus,
  RefreshCw,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Answer, type ProvisionResponse } from "./answer";
import { Disclaimer } from "./disclaimer";

const examples = [
  {
    topic: "Incorporation",
    icon: Landmark,
    question: "How do federal and Ontario incorporation differ?",
  },
  {
    topic: "Hiring",
    icon: Users,
    question: "What do I need to do before hiring my first employee?",
  },
  {
    topic: "Privacy",
    icon: ShieldCheck,
    question: "Does PIPEDA apply if my startup collects customer emails?",
  },
  {
    topic: "Marketing",
    icon: Mail,
    question: "When do I need consent to email potential customers?",
  },
  {
    topic: "Registration",
    icon: Building2,
    question: "How do I register a business name in Ontario?",
  },
  {
    topic: "Annual filings",
    icon: FileCheck2,
    question: "When does a federal corporation file its annual return?",
  },
];

function Examples({ onSelect }: { onSelect: (question: string) => void }) {
  const [start, setStart] = useState(0);
  return (
    <section className="examples" aria-labelledby="examples-title">
      <div className="section-bar">
        <h2 id="examples-title">Example questions</h2>
        <button onClick={() => setStart((start + 3) % examples.length)}>
          <RefreshCw size={14} /> More examples
        </button>
      </div>
      <div className="example-list" aria-live="polite">
        {examples
          .slice(start, start + 3)
          .map(({ topic, question, icon: Icon }) => (
            <button key={topic} onClick={() => onSelect(question)}>
              <span>
                <Icon size={20} className="accent" />
                {topic}
                <ArrowUpRight size={18} />
              </span>
              {question}
            </button>
          ))}
      </div>
    </section>
  );
}

export default function Research({ sourceCount }: { sourceCount: number }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const accepted = useRef(false);
  const input = useRef<HTMLTextAreaElement>(null);
  const request = useRef<AbortController | null>(null);
  const [question, setQuestion] = useState("");
  const [submitted, setSubmitted] = useState("");
  const [response, setResponse] = useState<ProvisionResponse | null>(null);
  const [error, setError] = useState("");
  const loading = Boolean(submitted && !response && !error);

  useEffect(() => () => request.current?.abort(), []);

  function fillQuestion(text: string) {
    setQuestion(text);
    input.current?.focus();
  }

  function reset(draft = "") {
    request.current?.abort();
    setSubmitted("");
    setResponse(null);
    setError("");
    fillQuestion(draft);
    window.scrollTo(0, 0);
  }

  async function ask() {
    const query = question.trim();
    if (!query || loading) return;
    if (!accepted.current) {
      dialog.current?.showModal();
      return;
    }

    setSubmitted(query);
    setQuestion("");
    setError("");
    setResponse(null);
    input.current?.blur();
    window.scrollTo(0, 0);

    const controller = new AbortController();
    request.current = controller;
    try {
      const result = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: query, k: 5 }),
        signal: controller.signal,
      });
      const data = await result.json().catch(() => null);
      if (!result.ok) {
        throw new Error(
          typeof data?.detail === "string" && data.detail
            ? data.detail
            : "Please try again.",
        );
      }
      if (
        !data?.answer ||
        !Array.isArray(data.citations) ||
        !Array.isArray(data.checklist)
      ) {
        throw new Error("The response was incomplete. Please try again.");
      }
      if (!controller.signal.aborted) setResponse(data);
    } catch (err) {
      if (controller.signal.aborted) return;
      setError(err instanceof Error ? err.message : "Please try again.");
      setQuestion(query);
    }
  }

  return (
    <main className="research">
      {submitted ? (
        <section className="result">
          <div className="section-bar">
            <span className="eyebrow">Your question</span>
            <button onClick={() => reset()}>
              <Plus size={18} /> New question
            </button>
          </div>
          <h1>{submitted}</h1>
          <div aria-live="polite">
            {loading && (
              <div className="pending">
                <LoaderCircle className="spin accent" /> Reviewing sources…
                <button onClick={() => reset(submitted)}>Cancel</button>
              </div>
            )}
            {error && (
              <div role="alert" className="notice">
                <strong>We couldn’t retrieve an answer.</strong> {error}
              </div>
            )}
            {response && <Answer response={response} />}
          </div>
        </section>
      ) : (
        <section className="hero">
          <div className="engraving" aria-hidden="true" />
          <h1>
            Compliance research
            <br />
            for <em>Canadian startups</em>
            <span className="accent">.</span>
          </h1>
          <p>
            Ask a question and get a clear answer backed by official federal and
            Ontario sources.
          </p>
        </section>
      )}

      <form
        className="composer"
        onSubmit={(event) => {
          event.preventDefault();
          ask();
        }}
      >
        <textarea
          ref={input}
          aria-label="Your compliance question"
          name="question"
          rows={2}
          value={question}
          readOnly={loading}
          onChange={(event) => setQuestion(event.target.value)}
          onKeyDown={(event) => {
            if (
              event.key === "Enter" &&
              !event.shiftKey &&
              !event.nativeEvent.isComposing
            ) {
              event.preventDefault();
              ask();
            }
          }}
          placeholder={
            submitted
              ? "Ask another question…"
              : "Ask about incorporation, hiring, privacy, or permits…"
          }
        />
        <div className="composer-actions">
          <Link href="/sources">
            <BookOpen size={17} /> {sourceCount} sources
          </Link>
          <span className="scope">
            <MapPin size={16} /> Federal &amp; Ontario
          </span>
          <button className="primary" disabled={!question.trim() || loading}>
            Ask Provision <ArrowRight size={19} />
          </button>
        </div>
      </form>

      {!submitted && <Examples onSelect={fillQuestion} />}
      <Disclaimer
        dialogRef={dialog}
        onAccept={() => {
          accepted.current = true;
          ask();
        }}
      />
    </main>
  );
}
