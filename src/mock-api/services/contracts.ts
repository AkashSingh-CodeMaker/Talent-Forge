import {
  filterByQuery,
  MockApiError,
  paginate,
  simulateDelay,
} from "../client";
import { mockContracts } from "../data";
import {
  applySignatureUpdate,
  buildContractDetail,
  enrichContractWithDefaults,
  hasRichContractDetail,
} from "../data/contract-details";
import type {
  Contract,
  ContractDetail,
  ContractFilters,
  ContractStats,
  PaginationParams,
} from "@/types";

export async function getContracts(
  filters: ContractFilters & PaginationParams = {}
) {
  await simulateDelay();

  let results = [...mockContracts];

  results = filterByQuery(results, filters.query, [
    "title",
    "description",
    "companyName",
    "freelancerName",
  ]);

  if (filters.status) {
    results = results.filter((c) => c.status === filters.status);
  }

  if (filters.companyId) {
    results = results.filter((c) => c.companyId === filters.companyId);
  }

  if (filters.freelancerId) {
    results = results.filter((c) => c.freelancerId === filters.freelancerId);
  }

  if (filters.type) {
    results = results.filter((c) => c.type === filters.type);
  }

  results.sort(
    (a, b) =>
      new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );

  return paginate(results, filters.page, filters.limit);
}

export async function getContractById(id: string): Promise<Contract> {
  await simulateDelay();
  const contract = mockContracts.find((c) => c.id === id);
  if (!contract) throw new MockApiError("Contract not found", 404);
  return contract;
}

export async function getContractDetail(id: string): Promise<ContractDetail> {
  await simulateDelay();
  const contract = mockContracts.find((c) => c.id === id);
  if (!contract) throw new MockApiError("Contract not found", 404);

  if (hasRichContractDetail(contract.id)) {
    return buildContractDetail(contract);
  }
  return enrichContractWithDefaults(contract);
}

export async function getContractStats(
  filters: Pick<ContractFilters, "companyId" | "freelancerId"> = {}
): Promise<ContractStats> {
  await simulateDelay(100);

  let results = [...mockContracts];
  if (filters.companyId) {
    results = results.filter((c) => c.companyId === filters.companyId);
  }
  if (filters.freelancerId) {
    results = results.filter((c) => c.freelancerId === filters.freelancerId);
  }

  return {
    total: results.length,
    active: results.filter((c) => c.status === "active").length,
    pending: results.filter((c) => c.status === "pending").length,
    completed: results.filter((c) => c.status === "completed").length,
    totalValue: results.reduce((sum, c) => sum + c.amount, 0),
    awaitingSignature: results.filter(
      (c) =>
        c.status === "pending" ||
        c.status === "draft" ||
        !c.signedByCompany ||
        !c.signedByFreelancer
    ).length,
  };
}

export async function signContract(
  contractId: string,
  party: "company" | "freelancer",
  signatureData: string
): Promise<ContractDetail> {
  await simulateDelay(400);

  const contract = mockContracts.find((c) => c.id === contractId);
  if (!contract) throw new MockApiError("Contract not found", 404);

  if (party === "company") contract.signedByCompany = true;
  if (party === "freelancer") contract.signedByFreelancer = true;

  if (contract.signedByCompany && contract.signedByFreelancer) {
    contract.status = contract.status === "draft" ? "pending" : "active";
  }

  contract.updatedAt = new Date().toISOString();

  const signedAt = new Date().toISOString();
  const timelineEvent = {
    id: `ct-sign-${Date.now()}`,
    type: "signed" as const,
    title: `${party === "company" ? "Company" : "Freelancer"} signed`,
    description: `Contract signed by ${signatureData}.`,
    timestamp: signedAt,
    actor: signatureData,
  };

  applySignatureUpdate(
    contractId,
    party,
    { signedAt, signatureData, ipAddress: "127.0.0.1" },
    timelineEvent
  );

  return getContractDetail(contractId);
}

export async function getActiveContracts(limit = 5): Promise<Contract[]> {
  await simulateDelay(200);
  return mockContracts.filter((c) => c.status === "active").slice(0, limit);
}
