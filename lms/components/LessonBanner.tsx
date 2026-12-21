import type { LessonBannerData } from "../types/course";

export interface LessonBannerProps {
  banner: LessonBannerData;
  estimatedMinutes: number;
  xpValue: number;
}

export function LessonBanner({ banner, estimatedMinutes, xpValue }: LessonBannerProps) {
  const variant = banner.variant ?? "dark-geometric";
  return (
    <header className="lms-banner" data-variant={variant}>
      {variant === "dark-geometric" && (
        <svg className="lms-banner-geo" viewBox="0 0 260 220" aria-hidden="true">
          <circle cx="210" cy="40" r="88" fill="none" stroke="#14b8a6" strokeWidth="1.5" />
          <circle cx="210" cy="40" r="56" fill="none" stroke="#5eead4" strokeWidth="1" />
          <path d="M120 210 L250 80 M155 210 L250 115 M190 210 L250 150" stroke="#14b8a6" strokeWidth="1.2" />
        </svg>
      )}
      <div className="lms-banner-inner">
        <div className="lms-banner-top">
          <span className="lms-banner-eyebrow">{banner.eyebrow}</span>
          <span className="lms-banner-meta lms-tabular">
            {estimatedMinutes} min · +{xpValue} XP
          </span>
        </div>
        <h1 className="lms-banner-title">{banner.title}</h1>
        <p className="lms-banner-subtitle">{banner.subtitle}</p>
      </div>
    </header>
  );
}
