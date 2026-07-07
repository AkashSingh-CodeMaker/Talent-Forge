"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { CheckCircle2, Circle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { StatusBadge } from "@/components/shared/status-badge";
import { formatCurrency, formatDate } from "@/lib/format";
import type { Contract } from "@/types";

interface ContractCardProps {
  contract: Contract;
  index?: number;
}

export function ContractCard({ contract, index = 0 }: ContractCardProps) {
  const progress = contract.progress ?? 0;
  const bothSigned = contract.signedByCompany && contract.signedByFreelancer;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
    >
      <Link href={`/contracts/${contract.id}`}>
        <Card className="glass-card group h-full hover-lift">
          <CardContent className="p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <h3 className="truncate text-heading-sm group-hover:text-brand-purple-400 transition-colors">
                  {contract.title}
                </h3>
                <p className="text-body-sm text-muted-foreground">
                  {contract.companyName} · {contract.freelancerName}
                </p>
              </div>
              <StatusBadge status={contract.status} />
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              <StatusBadge status={contract.type} />
              {contract.projectName && (
                <span className="text-caption text-muted-foreground">
                  {contract.projectName}
                </span>
              )}
            </div>

            <div className="mt-4">
              <div className="mb-1.5 flex items-center justify-between text-body-xs">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-medium">{progress}%</span>
              </div>
              <Progress value={progress} className="h-1.5" />
            </div>

            <div className="mt-4 flex items-center gap-4 text-body-xs">
              <span className="flex items-center gap-1.5">
                {contract.signedByCompany ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                ) : (
                  <Circle className="h-3.5 w-3.5 text-muted-foreground" />
                )}
                Company
              </span>
              <span className="flex items-center gap-1.5">
                {contract.signedByFreelancer ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                ) : (
                  <Circle className="h-3.5 w-3.5 text-muted-foreground" />
                )}
                Freelancer
              </span>
              {!bothSigned && (
                <span className="text-amber-600 dark:text-amber-400">
                  Signature pending
                </span>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-border-subtle pt-4">
              <div>
                <p className="text-caption text-muted-foreground">Value</p>
                <p className="text-body-sm font-semibold">
                  {formatCurrency(contract.amount)}
                </p>
              </div>
              <div className="text-right text-body-xs text-muted-foreground">
                {formatDate(contract.startDate)} — {formatDate(contract.endDate)}
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}
