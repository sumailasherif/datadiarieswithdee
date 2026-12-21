import type { CourseProgressAdapter, LessonAnchor, ProgressSnapshot } from "../types/course";

const STORAGE_PREFIX = "ddd_lms_progress_v2";

function buildKey(courseId: string, moduleId: string): string {
  return `${STORAGE_PREFIX}:${courseId}:${moduleId}`;
}

/**
 * LocalStorage implementation of CourseProgressAdapter.
 * Swap this adapter for a Supabase-backed implementation once user auth is active.
 */
export class LocalStorageProgressAdapter implements CourseProgressAdapter {
  load(courseId: string, moduleId: string): ProgressSnapshot | null {
    if (typeof window === "undefined") return null;
    try {
      const raw = window.localStorage.getItem(buildKey(courseId, moduleId));
      if (!raw) return null;
      const parsed = JSON.parse(raw) as Partial<ProgressSnapshot>;
      return {
        completedLessonIds: Array.isArray(parsed.completedLessonIds)
          ? parsed.completedLessonIds
          : [],
        lastVisitedAnchor: (parsed.lastVisitedAnchor as LessonAnchor) || "#l1",
        notesByLessonId:
          parsed.notesByLessonId && typeof parsed.notesByLessonId === "object"
            ? parsed.notesByLessonId
            : {},
        updatedAt: parsed.updatedAt || new Date().toISOString(),
      };
    } catch {
      return null;
    }
  }

  save(courseId: string, moduleId: string, snapshot: ProgressSnapshot): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(
        buildKey(courseId, moduleId),
        JSON.stringify({
          ...snapshot,
          updatedAt: new Date().toISOString(),
        }),
      );
    } catch {
      // Ignore storage quota or private-mode errors gracefully
    }
  }
}

export function createProgressController(
  courseId: string,
  moduleId: string,
  lessonIds: string[],
  adapter: CourseProgressAdapter = new LocalStorageProgressAdapter(),
) {
  const initial = adapter.load(courseId, moduleId) ?? {
    completedLessonIds: [],
    lastVisitedAnchor: "#l1" as LessonAnchor,
    notesByLessonId: {},
    updatedAt: new Date().toISOString(),
  };

  let state: ProgressSnapshot = initial;

  function persist() {
    adapter.save(courseId, moduleId, state);
  }

  return {
    getSnapshot(): ProgressSnapshot {
      return state;
    },
    markCompleted(lessonId: string): ProgressSnapshot {
      if (!state.completedLessonIds.includes(lessonId)) {
        state = {
          ...state,
          completedLessonIds: [...state.completedLessonIds, lessonId],
        };
        persist();
      }
      return state;
    },
    toggleCompleted(lessonId: string): ProgressSnapshot {
      const exists = state.completedLessonIds.includes(lessonId);
      state = {
        ...state,
        completedLessonIds: exists
          ? state.completedLessonIds.filter((id) => id !== lessonId)
          : [...state.completedLessonIds, lessonId],
      };
      persist();
      return state;
    },
    setLastVisitedAnchor(anchor: LessonAnchor): ProgressSnapshot {
      state = { ...state, lastVisitedAnchor: anchor };
      persist();
      return state;
    },
    saveNote(lessonId: string, note: string): ProgressSnapshot {
      state = {
        ...state,
        notesByLessonId: {
          ...state.notesByLessonId,
          [lessonId]: note,
        },
      };
      persist();
      return state;
    },
    getCompletionPercent(): number {
      if (!lessonIds.length) return 0;
      const validDone = state.completedLessonIds.filter((id) => lessonIds.includes(id)).length;
      return Math.round((validDone / lessonIds.length) * 100);
    },
  };
}
