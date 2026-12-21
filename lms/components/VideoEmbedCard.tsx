import type { VideoEmbedData } from "../types/course";

export interface VideoEmbedCardProps {
  video: VideoEmbedData;
}

export function VideoEmbedCard({ video }: VideoEmbedCardProps) {
  return (
    <section className="lms-video-card" id={video.id} aria-labelledby={`${video.id}-title`}>
      <div className="lms-video-header">
        <div className="lms-video-header-meta">
          {video.eyebrow && <span className="lms-video-eyebrow">{video.eyebrow}</span>}
          <h2 className="lms-video-title" id={`${video.id}-title`}>
            {video.title}
          </h2>
        </div>
        {video.durationLabel && (
          <span className="lms-video-duration lms-tabular">{video.durationLabel}</span>
        )}
      </div>

      {video.watchQuestions.length > 0 && (
        <div className="lms-video-prompts">
          <p className="lms-video-prompts-lead">
            {video.watchQuestionsLead || "As you watch, keep these questions in mind:"}
          </p>
          <ul className="lms-video-prompts-list">
            {video.watchQuestions.map((question, idx) => (
              <li key={`${video.id}-q-${idx}`}>{question}</li>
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
        <p className="lms-video-caption-text">{video.caption}</p>
        <a
          className="lms-video-fallback-link"
          href={video.fallbackUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {video.fallbackLabel || "Open video in new tab ↗"}
        </a>
      </div>
    </section>
  );
}
