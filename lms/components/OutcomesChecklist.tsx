import type { OutcomesChecklistData } from "../types/course";

export interface OutcomesChecklistProps {
  data: OutcomesChecklistData;
}

function renderBold(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={idx}>{part.slice(2, -2)}</strong>
    ) : (
      part
    ),
  );
}

export function OutcomesChecklist({ data }: OutcomesChecklistProps) {
  return (
    <section className="lms-outcomes" id={data.id} aria-labelledby={`${data.id}-title`}>
      <h2 className="lms-section-heading" id={`${data.id}-title`}>
        {data.sectionTitle}
      </h2>
      {data.lead && <p className="lms-section-intro">{data.lead}</p>}
      <ol className="lms-outcomes-list">
        {data.items.map((item, idx) => (
          <li className="lms-outcomes-item" key={idx}>
            <span className="lms-outcome-badge lms-tabular" aria-hidden="true">
              {idx + 1}.
            </span>
            <span className="lms-outcome-text">{renderBold(item)}</span>
          </li>
        ))}
      </ol>
      {data.closingNote && <p className="lms-section-intro">{data.closingNote}</p>}
    </section>
  );
}
