import type { CaseStudyBlockData } from "../types/course";

export interface CaseStudyBlockProps {
  data: CaseStudyBlockData;
}

export function CaseStudyBlock({ data }: CaseStudyBlockProps) {
  return (
    <section className="lms-case-study" id={data.id} aria-labelledby={`${data.id}-title`}>
      {data.eyebrow && <span className="lms-case-eyebrow">{data.eyebrow}</span>}
      <h2 className="lms-case-title" id={`${data.id}-title`}>
        {data.title}
      </h2>
      <p className="lms-case-lead">{data.lead}</p>

      {data.bullets && data.bullets.length > 0 && (
        <ul className="lms-case-bullets">
          {data.bullets.map((bullet, idx) => (
            <li key={idx}>{bullet}</li>
          ))}
        </ul>
      )}

      {data.matrix && data.matrix.length > 0 && (
        <div className="lms-matrix-grid">
          {data.matrix.map((row, idx) => (
            <div className="lms-matrix-row" key={idx}>
              <span className="lms-matrix-term">{row.term}</span>
              <span className="lms-matrix-example">{row.example}</span>
              <span className="lms-matrix-guidance">{row.guidance}</span>
            </div>
          ))}
        </div>
      )}

      {data.comparison && (
        <div className="lms-comparison-grid">
          <div className="lms-comparison-card">
            <span className="lms-comparison-label">{data.comparison.leftLabel}</span>
            <p className="lms-comparison-body">{data.comparison.leftBody}</p>
            {data.comparison.leftNote && (
              <p className="lms-comparison-note">{data.comparison.leftNote}</p>
            )}
          </div>
          <div
            className="lms-comparison-card"
            data-tone={data.comparison.rightTone ?? "warning"}
          >
            <span className="lms-comparison-label">{data.comparison.rightLabel}</span>
            <p className="lms-comparison-body">{data.comparison.rightBody}</p>
            {data.comparison.rightNote && (
              <p className="lms-comparison-note">{data.comparison.rightNote}</p>
            )}
          </div>
        </div>
      )}

      <div className="lms-case-takeaway">
        <strong>Key Takeaway: </strong>
        {data.takeaway}
      </div>
    </section>
  );
}
