import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { EmptyState } from "./loading-spinner";
import { TableSkeleton } from "./skeletons";
import { Inbox } from "lucide-react";

type Breakpoint = "sm" | "md" | "lg";

const hideClasses: Record<Breakpoint, string> = {
  sm: "hidden sm:table-cell",
  md: "hidden md:table-cell",
  lg: "hidden lg:table-cell",
};

export interface DataTableColumn<T> {
  key: string;
  header: string;
  cell: (row: T) => ReactNode;
  className?: string;
  headerClassName?: string;
  hideBelow?: Breakpoint;
}

interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  data: T[];
  getRowKey: (row: T) => string;
  isLoading?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  className?: string;
}

export function DataTable<T>({
  columns,
  data,
  getRowKey,
  isLoading = false,
  emptyTitle = "No results found",
  emptyDescription,
  className,
}: DataTableProps<T>) {
  if (isLoading) {
    return <TableSkeleton columns={columns.length} />;
  }

  if (data.length === 0) {
    return (
      <EmptyState
        title={emptyTitle}
        description={emptyDescription}
        icon={Inbox}
      />
    );
  }

  return (
    <div
      className={cn(
        "overflow-x-auto rounded-xl border border-border-subtle",
        className
      )}
    >
      <table className="w-full text-body-sm">
        <thead>
          <tr className="border-b border-border-subtle bg-muted/20 text-left text-caption text-muted-foreground">
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className={cn(
                  "px-4 py-3 font-medium",
                  col.hideBelow && hideClasses[col.hideBelow],
                  col.headerClassName
                )}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr
              key={getRowKey(row)}
              className="border-b border-border-subtle/50 hover:bg-muted/10"
            >
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={cn(
                    "px-4 py-3",
                    col.hideBelow && hideClasses[col.hideBelow],
                    col.className
                  )}
                >
                  {col.cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
