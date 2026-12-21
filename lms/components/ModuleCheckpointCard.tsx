import type { AvatarMotionState, ModuleCheckpointData } from "../types/course";

export interface ModuleCheckpointCardProps {
  checkpoint: ModuleCheckpointData;
}

const STATE_BADGE_LABELS: Record<AvatarMotionState, string> = {
  idle: "Checkpoint Ready",
  encouraging: "Keep Going · Almost There",
  celebrate: "Checkpoint Cleared!",
};

const STATE_AVATAR_ICONS: Record<AvatarMotionState, string> = {
  idle: "🧭",
  encouraging: "✨",
  celebrate: "🎉",
};

export function ModuleCheckpointCard({ checkpoint }: ModuleCheckpointCardProps) {
  const stateLabel = STATE_BADGE_LABELS[checkpoint.avatarState];
  const avatarIcon = STATE_AVATAR_ICONS[checkpoint.avatarState];

  return (
    <section
      className="lms-checkpoint-card"
      id={checkpoint.id}
      data-avatar-state={checkpoint.avatarState}
      aria-labelledby={`${checkpoint.id}-title`}
    >
      <div className="lms-checkpoint-header">
        <img
          className="lms-checkpoint-header-img"
          src={checkpoint.headerImageUrl}
          alt=""
          loading="lazy"
        />
        <div className="lms-checkpoint-header-scrim" aria-hidden="true" />
        <div className="lms-checkpoint-header-content">
          <div
            className="lms-checkpoint-avatar"
            data-avatar-state={checkpoint.avatarState}
            aria-hidden="true"
          >
            <span className="lms-checkpoint-avatar-glyph">{avatarIcon}</span>
          </div>
          <span className="lms-checkpoint-state-pill">{stateLabel}</span>
        </div>
      </div>

      <div className="lms-checkpoint-body">
        <div className="lms-checkpoint-copy">
          <h2 className="lms-checkpoint-title" id={`${checkpoint.id}-title`}>
            {checkpoint.title}
          </h2>
          <p className="lms-checkpoint-subtitle">{checkpoint.subtitle}</p>
        </div>

        <a className="lms-btn lms-btn-primary lms-checkpoint-cta" href={checkpoint.nextHref}>
          {checkpoint.nextActionLabel}
        </a>
      </div>

      {checkpoint.footerImageUrl && (
        <div className="lms-checkpoint-footer-media">
          <img
            className="lms-checkpoint-footer-img"
            src={checkpoint.footerImageUrl}
            alt=""
            loading="lazy"
          />
        </div>
      )}
    </section>
  );
}
