"use client";

import { motion } from "framer-motion";
import { MapPin, Users } from "lucide-react";
import Link from "next/link";
import { OptimizedImage } from "@/components/shared";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency, formatCompactNumber } from "@/lib/format";
import type { Company } from "@/types";

interface CompanyCardProps {
  company: Company;
  index?: number;
}

export function CompanyCard({ company, index = 0 }: CompanyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
    >
      <Link href={`/companies/${company.id}`} className="block h-full">
        <Card className="group h-full transition-all hover:border-foreground/20 hover:shadow-md">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              {company.logo && (
                <OptimizedImage
                  src={company.logo}
                  alt={`${company.name} logo`}
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-lg object-cover"
                />
              )}
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold group-hover:underline">
                  {company.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {company.industry}
                </p>
              </div>
              <Badge variant="outline" className="capitalize shrink-0">
                {company.size}
              </Badge>
            </div>

            <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">
              {company.description}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
                {company.location}
              </span>
              <span className="flex items-center gap-1">
                <Users className="h-3.5 w-3.5 shrink-0" aria-hidden />
                {formatCompactNumber(company.employeeCount)}
              </span>
            </div>

            <div className="mt-4 flex items-center justify-between border-t pt-4">
              <div>
                <p className="text-xs text-muted-foreground">Total Spend</p>
                <p className="font-semibold">
                  {formatCurrency(company.totalSpend)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">
                  Active Contracts
                </p>
                <p className="font-semibold">{company.activeContracts}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}
