export interface HookIntroProps {
  paragraphs: string[];
  pullQuote?: string;
}

function renderBold(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={idx}>{part.slice(1, -1)}</em>;
    }
    return part;
  });
}

export function HookIntro({ paragraphs, pullQuote }: HookIntroProps) {
  return (
    <section className="lms-hook-intro" aria-label="Lesson introduction">
      {paragraphs.map((para, idx) => (
        <p key={idx}>{renderBold(para)}</p>
      ))}
      {pullQuote && <blockquote className="lms-pull-quote">{pullQuote}</blockquote>}
    </section>
  );
}
