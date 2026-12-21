import type { LessonPagerRef } from "../types/course";

export interface LessonPagerProps {
  prevLesson?: LessonPagerRef;
  nextLesson?: LessonPagerRef;
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (ref: LessonPagerRef) => void;
}

export function LessonPager({
  prevLesson,
  nextLesson,
  isCompleted,
  onToggleComplete,
  onNavigate,
}: LessonPagerProps) {
  return (
    <nav className="lms-pager" aria-label="Lesson navigation">
      {nextLesson && (
        <div className="lms-next-preview">
          <div className="lms-next-preview-meta">
            <span className="lms-next-preview-eyebrow">Up Next</span>
            <span className="lms-next-preview-title">{nextLesson.title}</span>
          </div>
          <button
            type="button"
            className="lms-btn lms-btn-primary"
            onClick={() => onNavigate(nextLesson)}
          >
            Continue →
          </button>
        </div>
      )}

      <div className="lms-footer-ribbon" aria-hidden="true" />

      <div className="lms-pager-controls">
        <button
          type="button"
          className="lms-btn lms-btn-back"
          disabled={!prevLesson}
          onClick={() => prevLesson && onNavigate(prevLesson)}
        >
          « Back
        </button>

        <div className="lms-pager-right-actions">
          <button
            type="button"
            className="lms-btn lms-btn-complete-crimson"
            data-completed={isCompleted ? "true" : "false"}
            aria-pressed={isCompleted}
            onClick={onToggleComplete}
          >
            {isCompleted ? "✓ Completed" : "✓ Mark as complete"}
          </button>

          <button
            type="button"
            className="lms-btn lms-btn-next"
            disabled={!nextLesson}
            onClick={() => nextLesson && onNavigate(nextLesson)}
          >
            Next »
          </button>
        </div>
      </div>
    </nav>
  );
}
