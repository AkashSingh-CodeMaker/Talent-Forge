import { useUser } from "@/stores/auth-store";

const DEFAULT_FREELANCER_ID = "freelancer-1";

export function useFreelancerId(): string {
  const user = useUser();
  return user?.freelancerId ?? DEFAULT_FREELANCER_ID;
}

export function useIsFreelancer(): boolean {
  const user = useUser();
  return user?.role === "freelancer";
}

export function useIsEmployer(): boolean {
  const user = useUser();
  return user?.role === "company";
}

/** User id used for message participant filtering */
export function useMessageParticipantId(): string | undefined {
  const user = useUser();
  if (!user) return undefined;
  if (user.role === "freelancer") return user.id;
  if (user.role === "company") return user.id;
  return undefined;
}
