"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Check, X } from "lucide-react";
import { PageLoader } from "@/components/shared";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import {
  AdminFilters,
  AdminModuleShell,
} from "@/features/admin/components/admin-module-shell";
import {
  useUpdateVerification,
  useVerificationRequests,
} from "@/hooks/use-admin-api";
import { useDebounce } from "@/hooks/use-mounted";
import { formatRelativeTime } from "@/lib/format";

export default function AdminVerificationsPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [type, setType] = useState("all");
  const debouncedSearch = useDebounce(search);
  const { data, isLoading } = useVerificationRequests({
    query: debouncedSearch || undefined,
    status: status !== "all" ? status : undefined,
    type: type !== "all" ? type : undefined,
    limit: 50,
  });
  const updateVerification = useUpdateVerification();

  const handleReview = (id: string, decision: "approved" | "rejected") => {
    updateVerification.mutate(
      { id, status: decision },
      {
        onSuccess: () =>
          toast.success(`Verification ${decision}`),
        onError: () => toast.error("Failed to update verification"),
      }
    );
  };

  return (
    <AdminModuleShell
      title="Verification Requests"
      description="Review identity, business, and payment verification submissions"
    >
      <AdminFilters
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search verifications…"
        filters={[
          {
            value: status,
            onChange: setStatus,
            options: [
              { value: "all", label: "All statuses" },
              { value: "pending", label: "Pending" },
              { value: "in_review", label: "In Review" },
              { value: "approved", label: "Approved" },
              { value: "rejected", label: "Rejected" },
            ],
          },
          {
            value: type,
            onChange: setType,
            options: [
              { value: "all", label: "All types" },
              { value: "identity", label: "Identity" },
              { value: "business", label: "Business" },
              { value: "payment_method", label: "Payment Method" },
              { value: "portfolio", label: "Portfolio" },
              { value: "background_check", label: "Background Check" },
            ],
            width: "w-full sm:w-[180px]",
          },
        ]}
      />
      {isLoading ? (
        <PageLoader />
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border-subtle">
          <table className="w-full text-body-sm">
            <thead>
              <tr className="border-b border-border-subtle bg-muted/20 text-left text-caption text-muted-foreground">
                <th className="px-4 py-3 font-medium">Submitter</th>
                <th className="px-4 py-3 font-medium">Type</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="hidden px-4 py-3 font-medium md:table-cell">Docs</th>
                <th className="hidden px-4 py-3 font-medium sm:table-cell">Submitted</th>
                <th className="px-4 py-3 font-medium">Priority</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data?.data.map((v) => (
                <tr key={v.id} className="border-b border-border-subtle/50 hover:bg-muted/10">
                  <td className="px-4 py-3">
                    <p className="font-medium">{v.submitterName}</p>
                    <p className="text-caption text-muted-foreground">{v.submitterEmail}</p>
                  </td>
                  <td className="px-4 py-3 capitalize">
                    {v.type.replace(/_/g, " ")}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={v.status} />
                  </td>
                  <td className="hidden px-4 py-3 md:table-cell">
                    {v.documentsSubmitted}
                  </td>
                  <td className="hidden px-4 py-3 text-muted-foreground sm:table-cell">
                    {formatRelativeTime(v.submittedAt)}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={v.priority} />
                  </td>
                  <td className="px-4 py-3 text-right">
                    {(v.status === "pending" || v.status === "in_review") && (
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-emerald-500 hover:text-emerald-600"
                          onClick={() => handleReview(v.id, "approved")}
                          disabled={updateVerification.isPending}
                        >
                          <Check className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-destructive hover:text-destructive"
                          onClick={() => handleReview(v.id, "rejected")}
                          disabled={updateVerification.isPending}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AdminModuleShell>
  );
}
