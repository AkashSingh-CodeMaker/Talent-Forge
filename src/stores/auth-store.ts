import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AuthSession, User } from "@/types";

interface AuthState {
  session: AuthSession | null;
  isAuthenticated: boolean;
  setSession: (session: AuthSession) => void;
  clearSession: () => void;
  updateUser: (user: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      session: null,
      isAuthenticated: false,
      setSession: (session) =>
        set({ session, isAuthenticated: true }),
      clearSession: () =>
        set({ session: null, isAuthenticated: false }),
      updateUser: (userData) =>
        set((state) => {
          if (!state.session) return state;
          return {
            session: {
              ...state.session,
              user: { ...state.session.user, ...userData },
            },
          };
        }),
    }),
    {
      name: "talentforge-auth",
      partialize: (state) => ({
        session: state.session,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

export const useUser = () => useAuthStore((s) => s.session?.user ?? null);
