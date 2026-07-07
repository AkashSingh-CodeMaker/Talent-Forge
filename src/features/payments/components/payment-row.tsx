"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { UserAvatar } from "@/components/shared/user-avatar";
import { StatusBadge } from "@/components/shared/status-badge";
import { formatCurrency, formatDate } from "@/lib/format";
import type { Payment } from "@/types";

interface PaymentRowProps {
  payment: Payment;
  index?: number;
}

export function PaymentRow({ payment, index = 0 }: PaymentRowProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.03, duration: 0.2 }}
    >
      <Link href={`/payments?id=${payment.id}`}>
        <Card className="transition-all hover:border-foreground/20 hover:shadow-sm">
          <CardContent className="flex items-center gap-4 p-4">
            <div className="hidden sm:block">
              <UserAvatar name={payment.freelancerName} size="sm" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="truncate font-medium">{payment.invoiceNumber}</p>
                <StatusBadge status={payment.status} />
              </div>
              <p className="truncate text-sm text-muted-foreground">
                {payment.contractTitle}
              </p>
            </div>
            <div className="hidden text-right md:block">
              <p className="text-sm text-muted-foreground">
                {payment.companyName}
              </p>
              <p className="text-xs text-muted-foreground">
                Due {formatDate(payment.dueDate)}
              </p>
            </div>
            <div className="text-right">
              <p className="font-semibold">{formatCurrency(payment.amount)}</p>
              <p className="text-xs text-muted-foreground capitalize">
                {payment.method.replace("_", " ")}
              </p>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}
