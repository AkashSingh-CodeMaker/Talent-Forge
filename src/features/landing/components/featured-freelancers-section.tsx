"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, Heading, Text } from "@/components/design-system";
import { Button } from "@/components/ui/button";
import { FreelancerCard } from "@/features/freelancers/components/freelancer-card";
import { useFeaturedFreelancers } from "@/hooks/use-api";
import { Skeleton } from "@/components/ui/skeleton";
import { fadeInUp, viewportOnce } from "../lib/animations";

export function FeaturedFreelancersSection() {
  const { data: freelancers, isLoading } = useFeaturedFreelancers();

  return (
    <section id="freelancers" className="section-padding">
      <Container size="xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeInUp}
          className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <Text size="sm" tone="muted" className="text-label mb-2">
              TOP TALENT
            </Text>
            <Heading size="lg">Featured professionals</Heading>
            <Text size="md" tone="muted" className="mt-2 max-w-lg">
              Pre-vetted experts with proven track records at top companies.
              Available to start within 48 hours.
            </Text>
          </div>
          <Button variant="outline" className="glass shrink-0" asChild>
            <Link href="/freelancers">
              Browse all talent
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {isLoading
            ? Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-72 rounded-xl" />
              ))
            : freelancers?.map((freelancer, i) => (
                <FreelancerCard
                  key={freelancer.id}
                  freelancer={freelancer}
                  index={i}
                />
              ))}
        </div>
      </Container>
    </section>
  );
}
