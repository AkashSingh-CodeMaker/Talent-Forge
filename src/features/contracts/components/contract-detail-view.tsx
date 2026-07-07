"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  Calendar,
  DollarSign,
  User,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { PageLoader, StatusBadge } from "@/components/shared";
import { useContractDetail } from "@/hooks/use-api";
import { useUser } from "@/stores/auth-store";
import { useFreelancerId } from "@/hooks/use-freelancer";
import { formatCurrency, formatDate } from "@/lib/format";
import { ContractMilestones } from "./contract-milestones";
import { ContractPayments } from "./contract-payments";
import { ContractTimeline } from "./contract-timeline";
import { ContractDeliverables } from "./contract-deliverables";
import { DigitalSignaturePanel } from "./digital-signature-panel";

interface ContractDetailViewProps {
  id: string;
}

export function ContractDetailView({ id }: ContractDetailViewProps) {
  const user = useUser();
  const freelancerId = useFreelancerId();
  const { data: contract, isLoading } = useContractDetail(id);

  if (isLoading) return <PageLoader />;
  if (!contract) return null;

  const canSignAs =
    user?.role === "company" &&
    !contract.signatures.find((s) => s.party === "company")?.signedAt
      ? "company"
      : user?.role === "freelancer" &&
          freelancerId === contract.freelancerId &&
          !contract.signatures.find((s) => s.party === "freelancer")?.signedAt
        ? "freelancer"
        : null;

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <Button variant="ghost" size="sm" asChild>
        <Link href="/contracts">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to contracts
        </Link>
      </Button>

      {/* Header */}
      <div className="glass-card overflow-hidden">
        <div className="border-b border-border-subtle bg-brand-subtle/20 p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="mb-2 flex flex-wrap gap-2">
                <StatusBadge status={contract.status} />
                <StatusBadge status={contract.type} />
              </div>
              <h1 className="text-heading-lg font-bold">{contract.title}</h1>
              <p className="mt-2 text-body-sm text-muted-foreground">
                {contract.description}
              </p>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-heading-lg font-bold">
                {formatCurrency(contract.amount)}
              </p>
              <p className="text-body-xs text-muted-foreground">
                Contract value
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-center gap-3 rounded-lg border border-border-subtle bg-surface/50 p-3">
              <Building2 className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-caption text-muted-foreground">Company</p>
                <p className="text-body-sm font-medium">{contract.companyName}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border border-border-subtle bg-surface/50 p-3">
              <User className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-caption text-muted-foreground">Freelancer</p>
                <p className="text-body-sm font-medium">
                  {contract.freelancerName}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border border-border-subtle bg-surface/50 p-3">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-caption text-muted-foreground">Duration</p>
                <p className="text-body-sm font-medium">
                  {formatDate(contract.startDate)} — {formatDate(contract.endDate)}
                </p>
              </div>
            </div>
            {contract.projectName && (
              <div className="flex items-center gap-3 rounded-lg border border-border-subtle bg-surface/50 p-3">
                <FileText className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-caption text-muted-foreground">Project</p>
                  <p className="text-body-sm font-medium">
                    {contract.projectName}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between text-body-sm">
              <span className="text-muted-foreground">Contract progress</span>
              <span className="font-semibold">{contract.progress ?? 0}%</span>
            </div>
            <Progress value={contract.progress ?? 0} className="h-2" />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="milestones" className="space-y-4">
        <TabsList className="glass-card h-auto flex-wrap justify-start gap-1 p-1">
          <TabsTrigger value="milestones">Milestones</TabsTrigger>
          <TabsTrigger value="payments">Payments</TabsTrigger>
          <TabsTrigger value="deliverables">Deliverables</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
          <TabsTrigger value="signatures">Signatures</TabsTrigger>
          <TabsTrigger value="terms">Terms</TabsTrigger>
        </TabsList>

        <TabsContent value="milestones">
          <Card variant="glass">
            <CardHeader>
              <CardTitle className="text-heading-sm">Milestones</CardTitle>
            </CardHeader>
            <CardContent>
              <ContractMilestones
                milestones={contract.milestones}
                progress={contract.progress ?? 0}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payments">
          <Card variant="glass">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-heading-sm">
                <DollarSign className="h-4 w-4" />
                Payment Tracking
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ContractPayments
                payments={contract.payments}
                amountPaid={contract.amountPaid}
                amountPending={contract.amountPending}
                amountProcessing={contract.amountProcessing}
                contractAmount={contract.amount}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="deliverables">
          <Card variant="glass">
            <CardHeader>
              <CardTitle className="text-heading-sm">Deliverables</CardTitle>
            </CardHeader>
            <CardContent>
              <ContractDeliverables deliverables={contract.deliverables} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="timeline">
          <Card variant="glass">
            <CardHeader>
              <CardTitle className="text-heading-sm">Activity Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <ContractTimeline events={contract.timeline} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="signatures">
          <Card variant="glass">
            <CardHeader>
              <CardTitle className="text-heading-sm">Digital Signatures</CardTitle>
            </CardHeader>
            <CardContent>
              <DigitalSignaturePanel
                contractId={contract.id}
                signatures={contract.signatures}
                canSignAs={canSignAs}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="terms">
          <Card variant="glass">
            <CardHeader>
              <CardTitle className="text-heading-sm">Contract Terms</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {contract.terms.map((term) => (
                <div
                  key={term.id}
                  className="rounded-lg border border-border-subtle p-4"
                >
                  <h4 className="text-body-sm font-semibold">{term.title}</h4>
                  <p className="mt-1 text-body-sm text-muted-foreground">
                    {term.description}
                  </p>
                </div>
              ))}
              {contract.type === "hourly" && contract.hourlyRate && (
                <div className="rounded-lg border border-border-subtle p-4">
                  <h4 className="text-body-sm font-semibold">Hourly Rate</h4>
                  <p className="mt-1 text-body-sm text-muted-foreground">
                    {formatCurrency(contract.hourlyRate)}/hr
                    {contract.estimatedHours &&
                      ` · Est. ${contract.estimatedHours} hours`}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
