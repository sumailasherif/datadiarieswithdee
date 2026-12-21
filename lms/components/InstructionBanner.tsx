export interface InstructionBannerProps {
  eyebrow?: string;
  title: string;
  subtitle: string;
  avatarText?: string;
  actionLabel?: string;
  href?: string;
  onClick?: () => void;
}

export function InstructionBanner({
  eyebrow = "Interactive Guide",
  title,
  subtitle,
  avatarText = "DD",
  actionLabel = "Jump to practice →",
  href,
  onClick,
}: InstructionBannerProps) {
  const inner = (
    <>
      <div className="lms-inst-avatar" aria-hidden="true">
        {avatarText}
      </div>
      <div className="lms-inst-copy">
        <span className="lms-inst-eyebrow">{eyebrow}</span>
        <strong className="lms-inst-title">{title}</strong>
        <span className="lms-inst-sub">{subtitle}</span>
      </div>
      <span className="lms-inst-cta" aria-hidden="true">
        {actionLabel}
      </span>
    </>
  );

  if (href) {
    return (
      <a className="lms-instruction-banner" href={href}>
        {inner}
      </a>
    );
  }

  return (
    <button type="button" className="lms-instruction-banner" onClick={onClick}>
      {inner}
    </button>
  );
}
