import {
  filterByQuery,
  MockApiError,
  paginate,
  simulateDelay,
} from "../client";
import { mockCompanies } from "../data";
import type { Company, CompanyFilters, PaginationParams } from "@/types";

export async function getCompanies(
  filters: CompanyFilters & PaginationParams = {}
) {
  await simulateDelay();

  let results = [...mockCompanies];

  results = filterByQuery(results, filters.query, [
    "name",
    "description",
    "industry",
    "location",
  ]);

  if (filters.industry) {
    results = results.filter((c) => c.industry === filters.industry);
  }

  if (filters.size) {
    results = results.filter((c) => c.size === filters.size);
  }

  if (filters.verified !== undefined) {
    results = results.filter((c) => c.verified === filters.verified);
  }

  return paginate(results, filters.page, filters.limit);
}

export async function getCompanyById(id: string): Promise<Company> {
  await simulateDelay();
  const company = mockCompanies.find((c) => c.id === id);
  if (!company) throw new MockApiError("Company not found", 404);
  return company;
}

export async function getCompanyBySlug(slug: string): Promise<Company> {
  await simulateDelay();
  const company = mockCompanies.find((c) => c.slug === slug);
  if (!company) throw new MockApiError("Company not found", 404);
  return company;
}

export async function getIndustries(): Promise<string[]> {
  await simulateDelay(100);
  return [...new Set(mockCompanies.map((c) => c.industry))].sort();
}
