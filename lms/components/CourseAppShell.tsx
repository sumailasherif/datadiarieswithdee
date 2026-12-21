import type { CourseModule, CourseTrackMeta, LessonAnchor, LessonStatus } from "../types/course";

export interface CourseAppShellProps {
  track: CourseTrackMeta;
  modules: CourseModule[];
  activeLessonId: string;
  completedLessonIds: string[];
  progressPercent: number;
  earnedXp: number;
  totalXp: number;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: (open: boolean) => void;
  onSelectLesson: (lessonId: string, anchor: LessonAnchor) => void;
  children: unknown;
}

export function resolveLessonStatus(
  lessonId: string,
  activeLessonId: string,
  completedLessonIds: string[],
): LessonStatus {
  if (lessonId === activeLessonId) return "active";
  if (completedLessonIds.includes(lessonId)) return "completed";
  return "upcoming";
}

export function CourseAppShell({
  track,
  modules,
  activeLessonId,
  completedLessonIds,
  progressPercent,
  earnedXp,
  totalXp,
  mobileMenuOpen,
  onToggleMobileMenu,
  onSelectLesson,
  children,
}: CourseAppShellProps) {
  return (
    <>
      <header className="lms-topbar" role="banner">
        <div className="lms-topbar-inner">
          <div className="lms-topbar-left">
            <button
              type="button"
              className="lms-mobile-toggle"
              aria-label="Toggle course navigation"
              aria-expanded={mobileMenuOpen}
              onClick={() => onToggleMobileMenu(!mobileMenuOpen)}
            >
              ☰
            </button>
            <div className="lms-brand-block">
              <div className="lms-track-eyebrow">
                <a href={track.portalHref}>← Portal</a>
                <span>·</span>
                <span>{track.trackEyebrow}</span>
              </div>
              <div className="lms-course-title-row">
                <span className="lms-course-title">{track.courseTitle}</span>
                <span className="lms-status-pill">{track.badgeLabel}</span>
              </div>
            </div>
          </div>

          <div className="lms-topbar-progress" aria-label="Module completion progress">
            <div className="lms-progress-meta lms-tabular">
              <span>Your Progress: {progressPercent}%</span>
              <span className="lms-progress-target">100%</span>
            </div>
            <div className="lms-progress-track">
              <div className="lms-progress-fill" style={{ width: `${progressPercent}%` }} />
            </div>
          </div>

          <div className="lms-topbar-right">
            <span className="lms-xp-badge lms-tabular">
              <span className="lms-xp-dot" aria-hidden="true" />
              {earnedXp} / {totalXp} XP
            </span>
            <a id="dd-nav" className="lms-auth-link" href="/login">
              Sign in
            </a>
          </div>
        </div>
      </header>

      <div
        className="lms-backdrop"
        data-open={mobileMenuOpen ? "true" : "false"}
        onClick={() => onToggleMobileMenu(false)}
      />

      <div className="lms-shell">
        <aside
          className="lms-sidebar"
          data-mobile-open={mobileMenuOpen ? "true" : "false"}
          aria-label="Course modules and lessons"
        >
          <div className="lms-sidebar-heading">
            <span>Course Curriculum</span>
            <button
              type="button"
              className="lms-sidebar-close"
              aria-label="Close navigation"
              onClick={() => onToggleMobileMenu(false)}
            >
              ×
            </button>
          </div>

          {modules.map((mod) => {
            const hasActive = mod.lessons.some((l) => l.id === activeLessonId);
            return (
              <div
                className="lms-module-group"
                key={mod.id}
                data-open={hasActive || mod.isCurrentPage ? "true" : "false"}
              >
                <button type="button" className="lms-module-trigger">
                  <span className="lms-module-trigger-meta">
                    <span className="lms-module-code">{mod.code}</span>
                    <span className="lms-module-name">{mod.title}</span>
                  </span>
                  <span className="lms-module-chevron" aria-hidden="true">
                    ▾
                  </span>
                </button>
                <ul className="lms-lesson-list">
                  {mod.lessons.length > 0 ? (
                    mod.lessons.map((lesson) => {
                      const status = resolveLessonStatus(
                        lesson.id,
                        activeLessonId,
                        completedLessonIds,
                      );
                      return (
                        <li key={lesson.id}>
                          <button
                            type="button"
                            className="lms-lesson-item"
                            data-status={status}
                            aria-current={status === "active" ? "page" : undefined}
                            onClick={() => onSelectLesson(lesson.id, lesson.anchor)}
                          >
                            <span className="lms-lesson-state-icon" aria-hidden="true">
                              {status === "completed" ? "✓" : status === "active" ? "•" : ""}
                            </span>
                            <span className="lms-lesson-item-text">
                              <span>{lesson.title}</span>
                              <span className="lms-lesson-item-meta lms-tabular">
                                {lesson.code} · {lesson.estimatedMinutes} min
                              </span>
                            </span>
                          </button>
                        </li>
                      );
                    })
                  ) : (
                    <li>
                      <a className="lms-module-ext-link" href={mod.href}>
                        <span>{mod.isLocked ? "Open module (Account)" : "Open module"}</span>
                        <span>→</span>
                      </a>
                    </li>
                  )}
                </ul>
              </div>
            );
          })}
        </aside>

        <main className="lms-main">
          <div className="lms-reading-column">{children as any}</div>
        </main>
      </div>
    </>
  );
}
