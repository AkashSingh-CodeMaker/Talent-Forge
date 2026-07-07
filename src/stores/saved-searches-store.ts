import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { FreelancerFilters, SavedSearch } from "@/types";

interface SavedSearchesState {
  searches: SavedSearch[];
  addSearch: (name: string, filters: FreelancerFilters) => void;
  removeSearch: (id: string) => void;
  renameSearch: (id: string, name: string) => void;
}

export const useSavedSearchesStore = create<SavedSearchesState>()(
  persist(
    (set) => ({
      searches: [
        {
          id: "default-1",
          name: "Senior React Developers",
          filters: {
            skills: ["React"],
            minExperience: 5,
            verificationLevel: "verified",
            sortBy: "talent_score",
          },
          createdAt: "2025-01-15T10:00:00Z",
        },
        {
          id: "default-2",
          name: "Available Now — SF",
          filters: {
            location: "San Francisco, CA",
            availability: "available",
            sortBy: "rating",
          },
          createdAt: "2025-02-01T10:00:00Z",
        },
      ],
      addSearch: (name, filters) =>
        set((state) => ({
          searches: [
            {
              id: `search-${Date.now()}`,
              name,
              filters,
              createdAt: new Date().toISOString(),
            },
            ...state.searches,
          ],
        })),
      removeSearch: (id) =>
        set((state) => ({
          searches: state.searches.filter((s) => s.id !== id),
        })),
      renameSearch: (id, name) =>
        set((state) => ({
          searches: state.searches.map((s) =>
            s.id === id ? { ...s, name } : s
          ),
        })),
    }),
    { name: "talentforge-saved-searches" }
  )
);
