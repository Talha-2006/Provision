"use client";

import { useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import type { Source } from "@/lib/sources";

function label(value: string) {
  return value
    .replaceAll("_", " ")
    .replace(/\bai\b/g, "AI")
    .replace(/^./, (first) => first.toUpperCase());
}

export default function Library({ sources }: { sources: Source[] }) {
  const [query, setQuery] = useState("");
  const [jurisdiction, setJurisdiction] = useState("");
  const [topic, setTopic] = useState("");
  const results = sources.filter((source) => {
    const text = [
      source.title,
      source.topic,
      source.source_type,
      source.url,
      source.jurisdiction,
    ]
      .map(label)
      .join(" ")
      .toLowerCase();
    return (
      (!jurisdiction || jurisdiction === source.jurisdiction) &&
      (!topic || topic === source.topic) &&
      text.includes(query.trim().toLowerCase())
    );
  });

  return (
    <section aria-label="Browse sources">
      <div className="filters">
        <label>
          <Search size={19} />
          <input
            type="search"
            aria-label="Search sources"
            placeholder="Search sources…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <select
          aria-label="Jurisdiction"
          value={jurisdiction}
          onChange={(event) => setJurisdiction(event.target.value)}
        >
          <option value="">All jurisdictions</option>
          {[...new Set(sources.map((source) => source.jurisdiction))].map(
            (value) => (
              <option value={value} key={value}>
                {label(value)}
              </option>
            ),
          )}
        </select>
        <select
          aria-label="Topic"
          value={topic}
          onChange={(event) => setTopic(event.target.value)}
        >
          <option value="">All topics</option>
          {[...new Set(sources.map((source) => source.topic))]
            .sort()
            .map((value) => (
              <option value={value} key={value}>
                {label(value)}
              </option>
            ))}
        </select>
      </div>
      <div className="section-bar">
        <span role="status">
          {results.length} {results.length === 1 ? "source" : "sources"}
        </span>
        {(query || topic || jurisdiction) && (
          <button
            onClick={() => {
              setQuery("");
              setJurisdiction("");
              setTopic("");
            }}
          >
            Clear filters
          </button>
        )}
      </div>
      {!results.length && (
        <p>No matching sources. Try a different topic or search term.</p>
      )}
      {results.map((source) => (
        <a
          key={source.id}
          className="source"
          href={source.url}
          target="_blank"
          rel="noreferrer"
        >
          <div>
            <h2>{source.title}</h2>
            <small>{new URL(source.url).hostname.replace(/^www\./, "")}</small>
          </div>
          <span>{label(source.jurisdiction)}</span>
          <span>{label(source.topic)}</span>
          <span>{label(source.source_type)}</span>
          <ArrowUpRight size={20} />
        </a>
      ))}
    </section>
  );
}
