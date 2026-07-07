import { useCallback, useEffect, useState } from "react";
import type { ProjectCreateFormData } from "@/lib/project-create-schema";
import { PROJECT_CREATE_DEFAULT_VALUES } from "@/lib/project-create-schema";

const DRAFT_STORAGE_KEY = "talentforge-project-create-draft";

export interface ProjectCreateDraft {
  data: Partial<ProjectCreateFormData>;
  step: number;
  savedAt: string;
}

function isBrowser() {
  return typeof window !== "undefined";
}

export function loadProjectDraft(): ProjectCreateDraft | null {
  if (!isBrowser()) return null;
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ProjectCreateDraft;
    if (!parsed?.data || typeof parsed.step !== "number") return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveProjectDraft(
  data: Partial<ProjectCreateFormData>,
  step: number
): void {
  if (!isBrowser()) return;
  const draft: ProjectCreateDraft = {
    data,
    step,
    savedAt: new Date().toISOString(),
  };
  localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
}

export function clearProjectDraft(): void {
  if (!isBrowser()) return;
  localStorage.removeItem(DRAFT_STORAGE_KEY);
}

export function useProjectDraft() {
  const [draftMeta, setDraftMeta] = useState<{
    savedAt: string | null;
    hasDraft: boolean;
  }>({ savedAt: null, hasDraft: false });

  useEffect(() => {
    const draft = loadProjectDraft();
    setDraftMeta({
      savedAt: draft?.savedAt ?? null,
      hasDraft: !!draft,
    });
  }, []);

  const persistDraft = useCallback(
    (data: Partial<ProjectCreateFormData>, step: number) => {
      saveProjectDraft(data, step);
      setDraftMeta({
        savedAt: new Date().toISOString(),
        hasDraft: true,
      });
    },
    []
  );

  const discardDraft = useCallback(() => {
    clearProjectDraft();
    setDraftMeta({ savedAt: null, hasDraft: false });
  }, []);

  const getInitialValues = useCallback((): {
    values: ProjectCreateFormData;
    step: number;
  } => {
    const draft = loadProjectDraft();
    if (draft) {
      return {
        values: {
          ...PROJECT_CREATE_DEFAULT_VALUES,
          ...draft.data,
        },
        step: Math.min(Math.max(draft.step, 0), 6),
      };
    }
    return { values: PROJECT_CREATE_DEFAULT_VALUES, step: 0 };
  }, []);

  return {
    persistDraft,
    discardDraft,
    draftSavedAt: draftMeta.savedAt,
    hasDraft: draftMeta.hasDraft,
    getInitialValues,
  };
}
