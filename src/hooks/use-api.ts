import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  authApi,
  applicantsApi,
  companiesApi,
  contractsApi,
  dashboardApi,
  freelancerProfilesApi,
  freelancersApi,
  freelancerDashboardApi,
  freelancerApplicationsApi,
  messagesApi,
  paymentsApi,
  projectsApi,
  teamApi,
} from "@/mock-api";
import type { ProjectCreateFormData } from "@/lib/project-create-schema";
import type {
  ApplicantFilters,
  CompanyFilters,
  ContractFilters,
  ConversationFilters,
  EscrowFilters,
  FreelancerApplicationFilters,
  FreelancerFilters,
  InvoiceFilters,
  LoginCredentials,
  PaginationParams,
  PaymentFilters,
  ProjectFilters,
  RegisterData,
  TeamMemberFilters,
  WithdrawalFilters,
} from "@/types";
import { useEmployerCompanyId } from "./use-employer";
import {
  useFreelancerId,
  useIsFreelancer,
  useMessageParticipantId,
} from "./use-freelancer";
import { useUser } from "@/stores/auth-store";

export const queryKeys = {
  dashboard: {
    stats: (companyId?: string) => ["dashboard", "stats", companyId] as const,
    activity: (companyId?: string) =>
      ["dashboard", "activity", companyId] as const,
    spendChart: (companyId?: string) =>
      ["dashboard", "spend-chart", companyId] as const,
    hiringChart: (companyId?: string) =>
      ["dashboard", "hiring-chart", companyId] as const,
    projectsChart: (companyId?: string) =>
      ["dashboard", "projects-chart", companyId] as const,
  },
  freelancers: {
    all: (filters?: FreelancerFilters & PaginationParams) =>
      ["freelancers", filters] as const,
    detail: (id: string) => ["freelancers", id] as const,
    profile: (id: string) => ["freelancers", id, "profile"] as const,
    featured: ["freelancers", "featured"] as const,
    skills: ["freelancers", "skills"] as const,
    locations: ["freelancers", "locations"] as const,
    stats: ["freelancers", "stats"] as const,
  },
  companies: {
    all: (filters?: CompanyFilters & PaginationParams) =>
      ["companies", filters] as const,
    detail: (id: string) => ["companies", id] as const,
    industries: ["companies", "industries"] as const,
  },
  projects: {
    all: (filters?: ProjectFilters & PaginationParams) =>
      ["projects", filters] as const,
    detail: (id: string) => ["projects", id] as const,
    active: ["projects", "active"] as const,
    create: ["projects", "create"] as const,
  },
  contracts: {
    all: (filters?: ContractFilters & PaginationParams) =>
      ["contracts", filters] as const,
    detail: (id: string) => ["contracts", id] as const,
    fullDetail: (id: string) => ["contracts", id, "detail"] as const,
    stats: (scope?: string) => ["contracts", "stats", scope] as const,
    active: ["contracts", "active"] as const,
  },
  messages: {
    conversations: (filters?: ConversationFilters & PaginationParams) =>
      ["messages", "conversations", filters] as const,
    conversation: (id: string) => ["messages", "conversation", id] as const,
    messages: (conversationId: string) =>
      ["messages", conversationId] as const,
    unread: ["messages", "unread"] as const,
  },
  payments: {
    all: (filters?: PaymentFilters & PaginationParams) =>
      ["payments", filters] as const,
    detail: (id: string) => ["payments", id] as const,
    summary: (scope?: string) => ["payments", "summary", scope] as const,
    dashboard: (scope?: string) => ["payments", "dashboard", scope] as const,
    earningsChart: (scope?: string) => ["payments", "earnings-chart", scope] as const,
    breakdown: (scope?: string) => ["payments", "breakdown", scope] as const,
    withdrawals: (filters?: WithdrawalFilters & PaginationParams) =>
      ["payments", "withdrawals", filters] as const,
    escrow: (filters?: EscrowFilters & PaginationParams) =>
      ["payments", "escrow", filters] as const,
    invoices: (filters?: InvoiceFilters & PaginationParams) =>
      ["payments", "invoices", filters] as const,
    recent: ["payments", "recent"] as const,
  },
  applicants: {
    all: (filters?: ApplicantFilters & PaginationParams) =>
      ["applicants", filters] as const,
    detail: (id: string) => ["applicants", id] as const,
    stats: (companyId?: string) => ["applicants", "stats", companyId] as const,
  },
  team: {
    all: (filters?: TeamMemberFilters & PaginationParams) =>
      ["team", filters] as const,
    detail: (id: string) => ["team", id] as const,
    stats: (companyId?: string) => ["team", "stats", companyId] as const,
  },
  freelancerDashboard: {
    stats: (freelancerId?: string) =>
      ["freelancer-dashboard", "stats", freelancerId] as const,
    earningsChart: (freelancerId?: string) =>
      ["freelancer-dashboard", "earnings", freelancerId] as const,
    activityChart: (freelancerId?: string) =>
      ["freelancer-dashboard", "activity", freelancerId] as const,
    recentActivity: (freelancerId?: string) =>
      ["freelancer-dashboard", "activity-feed", freelancerId] as const,
    profileStrength: (freelancerId?: string) =>
      ["freelancer-dashboard", "profile-strength", freelancerId] as const,
  },
  freelancerApplications: {
    all: (filters?: FreelancerApplicationFilters & PaginationParams) =>
      ["freelancer-applications", filters] as const,
    stats: (freelancerId?: string) =>
      ["freelancer-applications", "stats", freelancerId] as const,
  },
};

export function useDashboardStats() {
  const companyId = useEmployerCompanyId();
  const isFreelancer = useIsFreelancer();
  return useQuery({
    queryKey: queryKeys.dashboard.stats(companyId),
    queryFn: () => dashboardApi.getDashboardStats(companyId),
    enabled: !isFreelancer,
  });
}

export function useRecentActivity() {
  const companyId = useEmployerCompanyId();
  const isFreelancer = useIsFreelancer();
  return useQuery({
    queryKey: queryKeys.dashboard.activity(companyId),
    queryFn: () => dashboardApi.getRecentActivity(companyId),
    enabled: !isFreelancer,
  });
}

export function useSpendChartData() {
  const companyId = useEmployerCompanyId();
  const isFreelancer = useIsFreelancer();
  return useQuery({
    queryKey: queryKeys.dashboard.spendChart(companyId),
    queryFn: () => dashboardApi.getSpendChartData(companyId),
    enabled: !isFreelancer,
  });
}

export function useHiringChartData() {
  const companyId = useEmployerCompanyId();
  const isFreelancer = useIsFreelancer();
  return useQuery({
    queryKey: queryKeys.dashboard.hiringChart(companyId),
    queryFn: () => dashboardApi.getHiringChartData(companyId),
    enabled: !isFreelancer,
  });
}

export function useProjectsChartData() {
  const companyId = useEmployerCompanyId();
  const isFreelancer = useIsFreelancer();
  return useQuery({
    queryKey: queryKeys.dashboard.projectsChart(companyId),
    queryFn: () => dashboardApi.getProjectsChartData(companyId),
    enabled: !isFreelancer,
  });
}

export function useFreelancers(filters?: FreelancerFilters & PaginationParams) {
  return useQuery({
    queryKey: queryKeys.freelancers.all(filters),
    queryFn: () => freelancersApi.getFreelancers(filters),
  });
}

export function useFreelancerProfile(id: string) {
  return useQuery({
    queryKey: queryKeys.freelancers.profile(id),
    queryFn: () => freelancerProfilesApi.getFreelancerProfile(id),
    enabled: !!id,
  });
}

export function useFreelancer(id: string) {
  return useQuery({
    queryKey: queryKeys.freelancers.detail(id),
    queryFn: () => freelancersApi.getFreelancerById(id),
    enabled: !!id,
  });
}

export function useFreelancerSkills() {
  return useQuery({
    queryKey: queryKeys.freelancers.skills,
    queryFn: () => freelancersApi.getFreelancerSkills(),
  });
}

export function useFreelancerLocations() {
  return useQuery({
    queryKey: queryKeys.freelancers.locations,
    queryFn: () => freelancersApi.getFreelancerLocations(),
  });
}

export function useFreelancerStats() {
  return useQuery({
    queryKey: queryKeys.freelancers.stats,
    queryFn: () => freelancersApi.getFreelancerStats(),
  });
}

export function useFeaturedFreelancers() {
  return useQuery({
    queryKey: queryKeys.freelancers.featured,
    queryFn: () => freelancersApi.getFeaturedFreelancers(),
  });
}

export function useCompanies(filters?: CompanyFilters & PaginationParams) {
  return useQuery({
    queryKey: queryKeys.companies.all(filters),
    queryFn: () => companiesApi.getCompanies(filters),
  });
}

export function useCompany(id: string) {
  return useQuery({
    queryKey: queryKeys.companies.detail(id),
    queryFn: () => companiesApi.getCompanyById(id),
    enabled: !!id,
  });
}

export function useProjects(filters?: ProjectFilters & PaginationParams) {
  const companyId = useEmployerCompanyId();
  const scoped = { ...filters, companyId };
  return useQuery({
    queryKey: queryKeys.projects.all(scoped),
    queryFn: () => projectsApi.getProjects(scoped),
  });
}

export function useProject(id: string) {
  return useQuery({
    queryKey: queryKeys.projects.detail(id),
    queryFn: () => projectsApi.getProjectById(id),
    enabled: !!id,
  });
}

export function useCreateProject() {
  const queryClient = useQueryClient();
  const companyId = useEmployerCompanyId();
  return useMutation({
    mutationFn: (data: ProjectCreateFormData) =>
      projectsApi.createProject(data, companyId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
  });
}

export function useContracts(filters?: ContractFilters & PaginationParams) {
  const user = useUser();
  const companyId = useEmployerCompanyId();
  const freelancerId = useFreelancerId();
  const scoped =
    user?.role === "freelancer"
      ? { ...filters, freelancerId, companyId: undefined }
      : { ...filters, companyId, freelancerId: undefined };
  return useQuery({
    queryKey: queryKeys.contracts.all(scoped),
    queryFn: () => contractsApi.getContracts(scoped),
  });
}

export function useContract(id: string) {
  return useQuery({
    queryKey: queryKeys.contracts.detail(id),
    queryFn: () => contractsApi.getContractById(id),
    enabled: !!id,
  });
}

export function useContractDetail(id: string) {
  return useQuery({
    queryKey: queryKeys.contracts.fullDetail(id),
    queryFn: () => contractsApi.getContractDetail(id),
    enabled: !!id,
  });
}

export function useContractStats() {
  const user = useUser();
  const companyId = useEmployerCompanyId();
  const freelancerId = useFreelancerId();
  const scope =
    user?.role === "freelancer" ? `f-${freelancerId}` : `c-${companyId}`;
  return useQuery({
    queryKey: queryKeys.contracts.stats(scope),
    queryFn: () =>
      contractsApi.getContractStats(
        user?.role === "freelancer"
          ? { freelancerId }
          : { companyId }
      ),
  });
}

export function useSignContract() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      contractId,
      party,
      signatureData,
    }: {
      contractId: string;
      party: "company" | "freelancer";
      signatureData: string;
    }) => contractsApi.signContract(contractId, party, signatureData),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.contracts.fullDetail(variables.contractId),
      });
      queryClient.invalidateQueries({
        queryKey: queryKeys.contracts.detail(variables.contractId),
      });
      queryClient.invalidateQueries({ queryKey: ["contracts"] });
    },
  });
}

export function useActiveContracts(limit = 5) {
  const user = useUser();
  const companyId = useEmployerCompanyId();
  const freelancerId = useFreelancerId();
  return useQuery({
    queryKey: [...queryKeys.contracts.active, user?.role, companyId, freelancerId],
    queryFn: async () => {
      const all = await contractsApi.getActiveContracts(limit * 2);
      const filtered =
        user?.role === "freelancer"
          ? all.filter((c) => c.freelancerId === freelancerId)
          : all.filter((c) => c.companyId === companyId);
      return filtered.slice(0, limit);
    },
  });
}

export function useConversations(
  filters?: ConversationFilters & PaginationParams
) {
  const user = useUser();
  const companyId = useEmployerCompanyId();
  const participantId = useMessageParticipantId();
  const scoped =
    user?.role === "freelancer"
      ? { ...filters, participantId, companyId: undefined }
      : { ...filters, companyId, participantId: undefined };
  return useQuery({
    queryKey: queryKeys.messages.conversations(scoped),
    queryFn: () => messagesApi.getConversations(scoped),
  });
}

export function useConversation(id: string) {
  return useQuery({
    queryKey: queryKeys.messages.conversation(id),
    queryFn: () => messagesApi.getConversationById(id),
    enabled: !!id,
  });
}

export function useMessages(conversationId: string) {
  return useQuery({
    queryKey: queryKeys.messages.messages(conversationId),
    queryFn: () => messagesApi.getMessages(conversationId),
    enabled: !!conversationId,
    refetchInterval: 15000,
  });
}

export function useMarkConversationRead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      conversationId,
      readerId,
    }: {
      conversationId: string;
      readerId: string;
    }) => messagesApi.markConversationRead(conversationId, readerId),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.messages.conversation(variables.conversationId),
      });
      queryClient.invalidateQueries({
        queryKey: queryKeys.messages.conversations(),
      });
      queryClient.invalidateQueries({
        queryKey: queryKeys.messages.unread,
      });
    },
  });
}

export function useSendMessage() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      conversationId,
      ...payload
    }: {
      conversationId: string;
    } & import("@/types").SendMessagePayload) =>
      messagesApi.sendMessage(conversationId, payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.messages.messages(variables.conversationId),
      });
      queryClient.invalidateQueries({
        queryKey: queryKeys.messages.conversations(),
      });
    },
  });
}

export function usePayments(filters?: PaymentFilters & PaginationParams) {
  const user = useUser();
  const companyId = useEmployerCompanyId();
  const freelancerId = useFreelancerId();
  const scoped =
    user?.role === "freelancer"
      ? { ...filters, freelancerId, companyId: undefined }
      : { ...filters, companyId, freelancerId: undefined };
  return useQuery({
    queryKey: queryKeys.payments.all(scoped),
    queryFn: () => paymentsApi.getPayments(scoped),
  });
}

export function usePayment(id: string) {
  return useQuery({
    queryKey: queryKeys.payments.detail(id),
    queryFn: () => paymentsApi.getPaymentById(id),
    enabled: !!id,
  });
}

export function usePaymentSummary() {
  const user = useUser();
  const companyId = useEmployerCompanyId();
  const freelancerId = useFreelancerId();
  const isFreelancer = user?.role === "freelancer";
  const scope = isFreelancer ? `f-${freelancerId}` : `c-${companyId}`;
  return useQuery({
    queryKey: queryKeys.payments.summary(scope),
    queryFn: () =>
      paymentsApi.getPaymentSummary(
        isFreelancer ? undefined : companyId,
        isFreelancer ? freelancerId : undefined
      ),
  });
}

function usePaymentScope() {
  const user = useUser();
  const companyId = useEmployerCompanyId();
  const freelancerId = useFreelancerId();
  const isFreelancer = user?.role === "freelancer";
  return {
    isFreelancer,
    companyId: isFreelancer ? undefined : companyId,
    freelancerId: isFreelancer ? freelancerId : undefined,
    scope: isFreelancer ? `f-${freelancerId}` : `c-${companyId}`,
  };
}

export function usePaymentDashboardStats() {
  const { companyId, freelancerId, scope } = usePaymentScope();
  return useQuery({
    queryKey: queryKeys.payments.dashboard(scope),
    queryFn: () => paymentsApi.getPaymentDashboardStats(companyId, freelancerId),
  });
}

export function usePaymentEarningsChart() {
  const { companyId, freelancerId, scope } = usePaymentScope();
  return useQuery({
    queryKey: queryKeys.payments.earningsChart(scope),
    queryFn: () => paymentsApi.getEarningsChart(companyId, freelancerId),
  });
}

export function usePaymentBreakdown() {
  const { companyId, freelancerId, scope } = usePaymentScope();
  return useQuery({
    queryKey: queryKeys.payments.breakdown(scope),
    queryFn: () => paymentsApi.getTransactionBreakdown(companyId, freelancerId),
  });
}

export function useWithdrawals(filters?: WithdrawalFilters & PaginationParams) {
  const { freelancerId, scope } = usePaymentScope();
  const scoped = { ...filters, freelancerId };
  return useQuery({
    queryKey: [...queryKeys.payments.withdrawals(scoped), scope],
    queryFn: () => paymentsApi.getWithdrawals(scoped),
    enabled: !!freelancerId,
  });
}

export function useEscrowRecords(filters?: EscrowFilters & PaginationParams) {
  const { companyId, freelancerId, scope } = usePaymentScope();
  const scoped = { ...filters, companyId, freelancerId };
  return useQuery({
    queryKey: [...queryKeys.payments.escrow(scoped), scope],
    queryFn: () => paymentsApi.getEscrowRecords(scoped),
  });
}

export function useInvoices(filters?: InvoiceFilters & PaginationParams) {
  const { companyId, freelancerId, scope } = usePaymentScope();
  const scoped = { ...filters, companyId, freelancerId };
  return useQuery({
    queryKey: [...queryKeys.payments.invoices(scoped), scope],
    queryFn: () => paymentsApi.getInvoices(scoped),
  });
}

export function useApplicants(filters?: ApplicantFilters & PaginationParams) {
  const companyId = useEmployerCompanyId();
  return useQuery({
    queryKey: queryKeys.applicants.all({ ...filters, companyId }),
    queryFn: () => applicantsApi.getApplicants({ ...filters, companyId }),
  });
}

export function useApplicantStats() {
  const companyId = useEmployerCompanyId();
  return useQuery({
    queryKey: queryKeys.applicants.stats(companyId),
    queryFn: () => applicantsApi.getApplicantStats(companyId),
  });
}

export function useTeamMembers(filters?: TeamMemberFilters & PaginationParams) {
  const companyId = useEmployerCompanyId();
  return useQuery({
    queryKey: queryKeys.team.all({ ...filters, companyId }),
    queryFn: () => teamApi.getTeamMembers({ ...filters, companyId }),
  });
}

export function useTeamStats() {
  const companyId = useEmployerCompanyId();
  const isFreelancer = useIsFreelancer();
  return useQuery({
    queryKey: queryKeys.team.stats(companyId),
    queryFn: () => teamApi.getTeamStats(companyId),
    enabled: !isFreelancer,
  });
}

export function useFreelancerDashboardStats() {
  const freelancerId = useFreelancerId();
  return useQuery({
    queryKey: queryKeys.freelancerDashboard.stats(freelancerId),
    queryFn: () => freelancerDashboardApi.getFreelancerDashboardStats(freelancerId),
  });
}

export function useFreelancerEarningsChart() {
  const freelancerId = useFreelancerId();
  return useQuery({
    queryKey: queryKeys.freelancerDashboard.earningsChart(freelancerId),
    queryFn: () => freelancerDashboardApi.getFreelancerEarningsChart(freelancerId),
  });
}

export function useFreelancerActivityChart() {
  const freelancerId = useFreelancerId();
  return useQuery({
    queryKey: queryKeys.freelancerDashboard.activityChart(freelancerId),
    queryFn: () => freelancerDashboardApi.getFreelancerActivityChart(freelancerId),
  });
}

export function useFreelancerRecentActivity() {
  const freelancerId = useFreelancerId();
  return useQuery({
    queryKey: queryKeys.freelancerDashboard.recentActivity(freelancerId),
    queryFn: () => freelancerDashboardApi.getFreelancerRecentActivity(freelancerId),
  });
}

export function useProfileStrengthBreakdown() {
  const freelancerId = useFreelancerId();
  return useQuery({
    queryKey: queryKeys.freelancerDashboard.profileStrength(freelancerId),
    queryFn: () => freelancerDashboardApi.getProfileStrengthBreakdown(freelancerId),
  });
}

export function useFreelancerApplications(
  filters?: FreelancerApplicationFilters & PaginationParams
) {
  const freelancerId = useFreelancerId();
  return useQuery({
    queryKey: queryKeys.freelancerApplications.all({ ...filters, freelancerId }),
    queryFn: () =>
      freelancerApplicationsApi.getFreelancerApplications({
        ...filters,
        freelancerId,
      }),
  });
}

export function useFreelancerApplicationStats() {
  const freelancerId = useFreelancerId();
  return useQuery({
    queryKey: queryKeys.freelancerApplications.stats(freelancerId),
    queryFn: () =>
      freelancerApplicationsApi.getFreelancerApplicationStats(freelancerId),
  });
}

export function useLogin() {
  return useMutation({
    mutationFn: (credentials: LoginCredentials) => authApi.login(credentials),
  });
}

export function useRegister() {
  return useMutation({
    mutationFn: (data: RegisterData) => authApi.register(data),
  });
}
