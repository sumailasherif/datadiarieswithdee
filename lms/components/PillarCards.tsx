import type { PillarCardsData } from "../types/course";

export interface PillarCardsProps {
  data: PillarCardsData;
}

export function PillarCards({ data }: PillarCardsProps) {
  return (
    <section className="lms-pillars-section" id={data.id} aria-labelledby={`${data.id}-title`}>
      {data.sectionTitle && (
        <h2 className="lms-section-heading" id={`${data.id}-title`}>
          {data.sectionTitle}
        </h2>
      )}
      {data.intro && <p className="lms-section-intro">{data.intro}</p>}

      <div className="lms-pillars-grid">
        {data.items.map((item) => (
          <article className="lms-pillar-card" key={item.id}>
            <div className="lms-pillar-head">{item.heading}</div>
            <p className="lms-pillar-body">{item.body}</p>
            <div className="lms-pillar-question-wrap">
              <span className="lms-pillar-question-label">Question</span>
              <p className="lms-pillar-question">{item.question}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
