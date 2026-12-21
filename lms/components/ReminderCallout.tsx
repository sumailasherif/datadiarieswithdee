export interface ReminderCalloutProps {
  leadLabel?: string;
  body: string;
  metaStrip?: string;
}

function renderHighlighted(text: string) {
  const parts = text.split(/(\[\[[^\]]+\]\]|\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("[[") && part.endsWith("]]")) {
      return (
        <span className="lms-kw-chip" key={idx}>
          {part.slice(2, -2)}
        </span>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

export function ReminderCallout({
  leadLabel = "Remember!",
  body,
  metaStrip,
}: ReminderCalloutProps) {
  return (
    <div className="lms-reminder-wrap">
      <aside className="lms-reminder-card" role="note" aria-label={leadLabel}>
        <p>
          <strong className="lms-reminder-lead">{leadLabel} </strong>
          {renderHighlighted(body)}
        </p>
      </aside>
      {metaStrip && <p className="lms-reminder-meta">{metaStrip}</p>}
    </div>
  );
}
