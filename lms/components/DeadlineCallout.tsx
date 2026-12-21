export interface DeadlineCalloutProps {
  label?: string;
  rules: string[];
  footnote?: string;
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

export function DeadlineCallout({
  label = "Milestone & Completion Rules",
  rules,
  footnote,
}: DeadlineCalloutProps) {
  return (
    <aside className="lms-deadline-callout" aria-label={label}>
      <div className="lms-deadline-icon" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      </div>
      <div className="lms-deadline-content">
        <div className="lms-deadline-label">{label}</div>
        <ul className="lms-deadline-rules">
          {rules.map((rule, idx) => (
            <li key={idx}>{renderBold(rule)}</li>
          ))}
        </ul>
        {footnote && <p className="lms-deadline-footnote">{footnote}</p>}
      </div>
    </aside>
  );
}
