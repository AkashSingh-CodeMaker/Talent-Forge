"use client";

import { useMemo } from "react";
import {
  EMPLOYER_NAV_ITEMS,
  FREELANCER_NAV_ITEMS,
} from "@/lib/constants";
import { useUser } from "@/stores/auth-store";

export function useNavItems() {
  const user = useUser();

  return useMemo(() => {
    if (user?.role === "freelancer") return FREELANCER_NAV_ITEMS;
    return EMPLOYER_NAV_ITEMS;
  }, [user?.role]);
}
