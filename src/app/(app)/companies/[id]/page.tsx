"use client";

import { use } from "react";
import { ArrowLeft, ExternalLink, MapPin } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageLoader } from "@/components/shared";
import { useCompany } from "@/hooks/use-api";
import { formatCurrency, formatCompactNumber } from "@/lib/format";

export default function CompanyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { data: company, isLoading } = useCompany(id);

  if (isLoading) return <PageLoader />;
  if (!company) return null;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Button variant="ghost" size="sm" asChild>
        <Link href="/companies">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to companies
        </Link>
      </Button>

      <div className="flex items-start gap-6">
        {company.logo && (
          <img src={company.logo} alt={company.name} className="h-16 w-16 rounded-xl" />
        )}
        <div className="flex-1">
          <h1 className="text-2xl font-bold">{company.name}</h1>
          <p className="text-muted-foreground">{company.industry}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <Badge variant="outline" className="capitalize">{company.size}</Badge>
            {company.verified && <Badge variant="success">Verified</Badge>}
          </div>
        </div>
        <Button variant="outline" asChild>
          <a href={company.website} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="mr-2 h-4 w-4" />
            Website
          </a>
        </Button>
      </div>

      <Card>
        <CardHeader><CardTitle>About</CardTitle></CardHeader>
        <CardContent>
          <p className="text-muted-foreground">{company.description}</p>
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold">{company.activeContracts}</p>
            <p className="text-sm text-muted-foreground">Active Contracts</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold">{formatCurrency(company.totalSpend)}</p>
            <p className="text-sm text-muted-foreground">Total Spend</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold">{formatCompactNumber(company.employeeCount)}</p>
            <p className="text-sm text-muted-foreground">Employees</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold">{company.rating}</p>
            <p className="text-sm text-muted-foreground">Rating</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Contact</CardTitle></CardHeader>
        <CardContent className="space-y-2 text-sm">
          <p><span className="text-muted-foreground">Contact:</span> {company.contactName}</p>
          <p><span className="text-muted-foreground">Email:</span> {company.contactEmail}</p>
          <p className="flex items-center gap-1">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            {company.location}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
