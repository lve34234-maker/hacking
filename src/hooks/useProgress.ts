import { useState, useEffect, useCallback } from 'react';
import { LabId, UserProgress } from '../types';

const STORAGE_KEY = 'securepath_academy_progress_v1';

const INITIAL_PROGRESS: UserProgress = {
  completedLessons: [],
  completedLabs: [],
  checkedSetupItems: [],
  checkedReportItems: ['rep-1', 'rep-2'],
  bestQuizScore: null,
  solvedCtfPuzzles: [],
};

function loadProgress(): UserProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      completedLabs: Array.isArray(parsed.completedLabs) ? parsed.completedLabs : [],
      checkedSetupItems: Array.isArray(parsed.checkedSetupItems) ? parsed.checkedSetupItems : [],
      checkedReportItems: Array.isArray(parsed.checkedReportItems) ? parsed.checkedReportItems : [],
      bestQuizScore: typeof parsed.bestQuizScore === 'number' ? parsed.bestQuizScore : null,
      solvedCtfPuzzles: Array.isArray(parsed.solvedCtfPuzzles) ? parsed.solvedCtfPuzzles : [],
    };
  } catch {
    return INITIAL_PROGRESS;
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(loadProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota or privacy-mode restrictions
    }
  }, [progress]);

  const toggleLesson = useCallback((lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.completedLessons.includes(lessonId);
      return {
        ...prev,
        completedLessons: exists
          ? prev.completedLessons.filter((id) => id !== lessonId)
          : [...prev.completedLessons, lessonId],
      };
    });
  }, []);

  const markLabCompleted = useCallback((labId: LabId) => {
    setProgress((prev) => {
      if (prev.completedLabs.includes(labId)) return prev;
      return {
        ...prev,
        completedLabs: [...prev.completedLabs, labId],
      };
    });
  }, []);

  const toggleSetupItem = useCallback((itemId: string) => {
    setProgress((prev) => {
      const exists = prev.checkedSetupItems.includes(itemId);
      return {
        ...prev,
        checkedSetupItems: exists
          ? prev.checkedSetupItems.filter((id) => id !== itemId)
          : [...prev.checkedSetupItems, itemId],
      };
    });
  }, []);

  const toggleReportItem = useCallback((itemId: string) => {
    setProgress((prev) => {
      const exists = prev.checkedReportItems.includes(itemId);
      return {
        ...prev,
        checkedReportItems: exists
          ? prev.checkedReportItems.filter((id) => id !== itemId)
          : [...prev.checkedReportItems, itemId],
      };
    });
  }, []);

  const recordQuizScore = useCallback((score: number) => {
    setProgress((prev) => ({
      ...prev,
      bestQuizScore: prev.bestQuizScore === null ? score : Math.max(prev.bestQuizScore, score),
    }));
  }, []);

  const markCtfSolved = useCallback((puzzleId: string) => {
    setProgress((prev) => {
      if (prev.solvedCtfPuzzles.includes(puzzleId)) return prev;
      return {
        ...prev,
        solvedCtfPuzzles: [...prev.solvedCtfPuzzles, puzzleId],
      };
    });
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(INITIAL_PROGRESS);
  }, []);

  return {
    progress,
    toggleLesson,
    markLabCompleted,
    toggleSetupItem,
    toggleReportItem,
    recordQuizScore,
    markCtfSolved,
    resetProgress,
  };
}
