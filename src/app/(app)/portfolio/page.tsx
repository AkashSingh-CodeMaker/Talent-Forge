"use client";

import { motion } from "framer-motion";
import { ExternalLink, FolderOpen } from "lucide-react";
import Link from "next/link";
import { PageHeader, PageLoader, EmptyState } from "@/components/shared";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useFreelancerProfile } from "@/hooks/use-api";
import { useFreelancerId, useIsFreelancer } from "@/hooks/use-freelancer";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function PortfolioPage() {
  const freelancerId = useFreelancerId();
  const isFreelancer = useIsFreelancer();
  const router = useRouter();
  const { data: profile, isLoading } = useFreelancerProfile(freelancerId);

  useEffect(() => {
    if (!isFreelancer) router.replace("/dashboard");
  }, [isFreelancer, router]);

  if (!isFreelancer) return <PageLoader />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Portfolio"
        description="Showcase your best work to attract top clients"
      >
        <Button size="sm" variant="secondary" asChild>
          <Link href="/profile">Edit on Profile</Link>
        </Button>
      </PageHeader>

      {isLoading ? (
        <PageLoader />
      ) : !profile?.portfolio.length ? (
        <EmptyState
          title="No portfolio items yet"
          description="Add projects to your profile to stand out"
          icon={FolderOpen}
        />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {profile.portfolio.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card variant="glass" className="group h-full overflow-hidden">
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  />
                  <div className="absolute right-2 top-2">
                    <Badge variant="secondary">{item.year}</Badge>
                  </div>
                </div>
                <CardContent className="p-5">
                  <h3 className="text-heading-sm font-semibold">{item.title}</h3>
                  <p className="mt-2 line-clamp-3 text-body-sm text-muted-foreground">
                    {item.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-caption">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  {item.url && (
                    <Button variant="link" size="sm" className="mt-3 h-auto p-0" asChild>
                      <a href={item.url} target="_blank" rel="noopener noreferrer">
                        View project
                        <ExternalLink className="ml-1 h-3 w-3" />
                      </a>
                    </Button>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
