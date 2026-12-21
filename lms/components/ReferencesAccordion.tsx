import type { ReferencesData } from "../types/course";

export interface ReferencesAccordionProps {
  references: ReferencesData;
  isOpen: boolean;
  onToggle: () => void;
}

export function ReferencesAccordion({
  references,
  isOpen,
  onToggle,
}: ReferencesAccordionProps) {
  const triggerId = `${references.id}-trigger`;
  const panelId = `${references.id}-panel`;

  return (
    <section className="lms-references-drawer" id={references.id} data-open={isOpen ? "true" : "false"}>
      <button
        type="button"
        id={triggerId}
        className="lms-references-trigger"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
      >
        <span className="lms-references-trigger-left">
          <span className="lms-references-title">{references.title || "References"}</span>
          <span className="lms-references-count lms-tabular">
            {references.items.length} {references.items.length === 1 ? "source" : "sources"}
          </span>
        </span>
        <span className="lms-references-icon" aria-hidden="true">
          {isOpen ? "−" : "+"}
        </span>
      </button>

      <div
        id={panelId}
        className="lms-references-panel"
        role="region"
        aria-labelledby={triggerId}
        hidden={!isOpen}
      >
        <ol className="lms-references-list">
          {references.items.map((item) => (
            <li key={item.id} className="lms-reference-item">
              <div className="lms-reference-head">
                <a
                  className="lms-reference-link"
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.title} ↗
                </a>
                <span className="lms-reference-source">{item.source}</span>
              </div>
              {item.note && <p className="lms-reference-note">{item.note}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
