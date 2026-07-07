import type { Contract } from "@/types";
import { mockContracts as generatedContracts } from "./generated/contracts.data";
import { demoContractsById } from "./demo-seed";

export const mockContracts: Contract[] = generatedContracts.map(
  (contract) => demoContractsById[contract.id] ?? contract
);
