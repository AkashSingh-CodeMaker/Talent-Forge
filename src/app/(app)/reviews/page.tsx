"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Star } from "lucide-react";
import { motion } from "framer-motion";
import { PageHeader, PageLoader, EmptyState } from "@/components/shared";
import { UserAvatar } from "@/components/shared/user-avatar";
import { Card, CardContent } from "@/components/ui/card";
import { useFreelancerProfile } from "@/hooks/use-api";
import { useFreelancerId, useIsFreelancer } from "@/hooks/use-freelancer";
import { formatDate } from "@/lib/format";

export default function ReviewsPage() {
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
        title="Reviews"
        description={
          profile
            ? `${profile.reviewCount} client reviews · ${profile.rating} average rating`
            : "Client feedback on your work"
        }
      />

      {isLoading ? (
        <PageLoader />
      ) : !profile?.reviews.length ? (
        <EmptyState title="No reviews yet" icon={Star} />
      ) : (
        <div className="space-y-4">
          {profile.reviews.map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <Card variant="glass">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <UserAvatar
                      name={review.clientName}
                      src={review.companyLogo}
                      size="md"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="text-heading-sm font-medium">
                            {review.clientName}
                          </p>
                          <p className="text-body-xs text-muted-foreground">
                            {review.clientRole} · {review.company}
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          {Array.from({ length: 5 }).map((_, idx) => (
                            <Star
                              key={idx}
                              className={`h-4 w-4 ${
                                idx < review.rating
                                  ? "fill-amber-400 text-amber-400"
                                  : "text-muted-foreground/30"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="mt-3 text-body-sm leading-relaxed">
                        {review.comment}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-3 text-body-xs text-muted-foreground">
                        <span>{review.projectTitle}</span>
                        <span>·</span>
                        <span>{formatDate(review.date)}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
