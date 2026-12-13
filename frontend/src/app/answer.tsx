import { ArrowUpRight, Scale } from "lucide-react";

type Citation = {
  title: string;
  url: string;
  chunk_id: string;
  topic: string;
  jurisdiction: string;
  province: string;
};

export type ProvisionResponse = {
  answer: string;
  checklist: string[];
  citations: Citation[];
  risk_level: "low" | "medium" | "high";
  professional_help_recommended: boolean;
  insufficient_context: boolean;
};

// Only link exact chunk references that the backend matched to trusted sources.
function withCitations(text: string, sources: Citation[]) {
  return text.split(/(\[[^\]\n]+\])/g).map((part, i) => {
    const index = sources.findIndex(
      (source) => part === `[${source.chunk_id}]`,
    );
    if (index < 0) return part;
    const source = sources[index];
    return (
      <a
        key={i}
        className="reference"
        href={source.url}
        target="_blank"
        rel="noreferrer"
        aria-label={`Source ${index + 1}, ${source.title}`}
        title={source.title}
      >
        [{index + 1}]
      </a>
    );
  });
}

export function Answer({ response }: { response: ProvisionResponse }) {
  const { citations, checklist, risk_level } = response;
  return (
    <article className="answer">
      <div>
        <div className="section-bar">
          <h2>Answer</h2>
          {(citations.length > 0 || risk_level !== "low") && (
            <span className="risk">Risk level · {risk_level}</span>
          )}
        </div>
        {response.insufficient_context && (
          <p className="notice">
            The available sources are insufficient for a complete answer.
          </p>
        )}
        <div className="answer-text">
          {withCitations(response.answer, citations)}
        </div>
        {(response.professional_help_recommended || risk_level === "high") && (
          <p className="notice">
            <Scale size={20} />
            Consult a qualified lawyer or accountant before acting on this
            information.
          </p>
        )}
        {checklist.length > 0 && (
          <section className="checklist">
            <h2>Next steps</h2>
            {checklist.map((item, index) => (
              <label key={index}>
                <input type="checkbox" />
                <span>{withCitations(item, citations)}</span>
              </label>
            ))}
          </section>
        )}
      </div>
      <aside>
        <h2>Sources ({citations.length})</h2>
        {!citations.length && <p>No sources were cited for this response.</p>}
        {citations.map((citation, index) => (
          <a
            className="citation"
            key={citation.chunk_id}
            href={citation.url}
            target="_blank"
            rel="noreferrer"
            title={citation.chunk_id}
          >
            <span className="accent">[{index + 1}]</span>
            <div>
              {citation.title}
              <small>
                {[
                  citation.jurisdiction,
                  citation.province,
                  citation.topic.replaceAll("_", " "),
                ]
                  .filter(
                    (value, i, all) =>
                      value &&
                      value !== "Not available" &&
                      all.indexOf(value) === i,
                  )
                  .join(" · ")}
              </small>
            </div>
            <ArrowUpRight size={16} />
          </a>
        ))}
      </aside>
    </article>
  );
}
