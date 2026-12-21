export interface ReflectionCalloutProps {
  lessonId: string;
  prompts: string[];
  actionPrompt?: {
    eyebrow: string;
    body: string;
  };
  noteValue: string;
  onNoteChange: (nextValue: string) => void;
}

export function ReflectionCallout({
  lessonId,
  prompts,
  actionPrompt,
  noteValue,
  onNoteChange,
}: ReflectionCalloutProps) {
  return (
    <section className="lms-reflection" aria-labelledby={`reflection-${lessonId}`}>
      <h2 className="lms-reflection-title" id={`reflection-${lessonId}`}>
        Ask Yourself
      </h2>

      <ul className="lms-reflection-list">
        {prompts.map((prompt, idx) => (
          <li key={idx}>{prompt.replace(/\*\*/g, "")}</li>
        ))}
      </ul>

      {actionPrompt && (
        <div className="lms-action-strip">
          <span className="lms-action-strip-label">{actionPrompt.eyebrow}</span>
          {actionPrompt.body}
        </div>
      )}

      <div className="lms-note-box">
        <label className="lms-note-label" htmlFor={`note-${lessonId}`}>
          <span>Your Lesson Notes</span>
          <span className="lms-note-saved">Saved automatically</span>
        </label>
        <textarea
          id={`note-${lessonId}`}
          className="lms-note-textarea"
          placeholder="Jot down your takeaway, clarifying questions, or scope line..."
          value={noteValue}
          onChange={(e) => onNoteChange(e.target.value)}
        />
      </div>
    </section>
  );
}
