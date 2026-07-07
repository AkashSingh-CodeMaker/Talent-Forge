import { MOCK_API_DELAY_MS } from "@/lib/constants";
import type { PaginatedResponse } from "@/types";

export async function simulateDelay(ms = MOCK_API_DELAY_MS): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

export function paginate<T>(
  items: T[],
  page = 1,
  limit = 10
): PaginatedResponse<T> {
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * limit;
  const data = items.slice(start, start + limit);

  return { data, total, page: safePage, limit, totalPages };
}

export function filterByQuery<T>(
  items: T[],
  query: string | undefined,
  fields: (keyof T)[]
): T[] {
  if (!query?.trim()) return items;
  const q = query.toLowerCase();
  return items.filter((item) =>
    fields.some((field) => {
      const value = item[field];
      return typeof value === "string" && value.toLowerCase().includes(q);
    })
  );
}

export class MockApiError extends Error {
  constructor(
    message: string,
    public statusCode = 400
  ) {
    super(message);
    this.name = "MockApiError";
  }
}
