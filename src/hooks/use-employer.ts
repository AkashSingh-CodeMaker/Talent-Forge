import { useUser } from "@/stores/auth-store";

const DEFAULT_COMPANY_ID = "company-1";

export function useEmployerCompanyId(): string {
  const user = useUser();
  return user?.companyId ?? DEFAULT_COMPANY_ID;
}
