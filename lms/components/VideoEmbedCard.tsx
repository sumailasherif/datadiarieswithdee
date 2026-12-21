import type { CourseVideoEmbed, VideoEmbedData } from "../types/course";

export interface VideoEmbedCardProps {
  video: VideoEmbedData | CourseVideoEmbed;
}

export function VideoEmbedCard({ video }: VideoEmbedCardProps) {
  const cardId = "id" in video && video.id ? video.id : `video-${video.videoId || "lesson"}`;
  const eyebrow =
    "eyebrow" in video && video.eyebrow
      ? video.eyebrow
      : video.channelTitle
        ? `Guided Video · ${video.channelTitle}`
        : "Guided Video";
  const durationLabel =
    "durationLabel" in video && video.durationLabel
      ? video.durationLabel
      : typeof video.durationMinutes === "number"
        ? `${video.durationMinutes} min`
        : undefined;
  const questions =
    "guidingQuestions" in video && Array.isArray(video.guidingQuestions) && video.guidingQuestions.length
      ? video.guidingQuestions
      : "watchQuestions" in video && Array.isArray(video.watchQuestions)
        ? video.watchQuestions
        : [];
  const watchQuestionsLead =
    "watchQuestionsLead" in video && video.watchQuestionsLead
      ? video.watchQuestionsLead
      : "As you watch, keep these questions in mind:";
  const watchUrl =
    ("watchUrl" in video && video.watchUrl) ||
    ("fallbackUrl" in video && video.fallbackUrl) ||
    "";
  const fallbackLabel =
    ("fallbackLabel" in video && video.fallbackLabel) || "Watch on YouTube (low-bandwidth fallback) ↗";
  const caption =
    ("caption" in video && video.caption) ||
    (video.channelTitle
      ? `Video by ${video.channelTitle}. Having trouble loading the embedded player?`
      : "Having trouble loading the embedded player?");

  return (
    <section className="lms-video-card" id={cardId} aria-labelledby={`${cardId}-title`}>
      <div className="lms-video-header">
        <div className="lms-video-header-meta">
          {eyebrow && <span className="lms-video-eyebrow">{eyebrow}</span>}
          <h2 className="lms-video-title" id={`${cardId}-title`}>
            {video.title}
          </h2>
        </div>
        {durationLabel && (
          <span className="lms-video-duration lms-tabular">{durationLabel}</span>
        )}
      </div>

      {questions.length > 0 && (
        <div className="lms-video-prompts">
          <p className="lms-video-prompts-lead">{watchQuestionsLead}</p>
          <ul className="lms-video-prompts-list">
            {questions.map((question, idx) => (
              <li key={`${cardId}-q-${idx}`}>{question}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="lms-video-frame aspect-video rounded-lg overflow-hidden">
        <iframe
          src={video.embedUrl}
          title={video.title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>

      <div className="lms-video-caption">
        <p className="lms-video-caption-text">{caption}</p>
        {watchUrl && (
          <a
            className="lms-video-fallback-link"
            href={watchUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {fallbackLabel}
          </a>
        )}
      </div>
    </section>
  );
}
