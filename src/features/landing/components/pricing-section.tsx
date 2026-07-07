"use client";

import { Check } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Container, Heading, Text } from "@/components/design-system";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { pricingPlans } from "../data/landing-data";
import { fadeInUp, staggerContainer, viewportOnce } from "../lib/animations";

export function PricingSection() {
  return (
    <section id="pricing" className="section-padding">
      <Container size="xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeInUp}
          className="mx-auto max-w-2xl text-center"
        >
          <Text size="sm" tone="muted" className="text-label mb-2">
            PRICING
          </Text>
          <Heading size="lg">Simple, transparent pricing</Heading>
          <Text size="md" tone="muted" className="mt-3">
            Start free, scale as you grow. No hidden fees — ever.
          </Text>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="mt-14 grid gap-6 lg:grid-cols-3"
        >
          {pricingPlans.map((plan) => (
            <motion.div
              key={plan.id}
              variants={fadeInUp}
              className={cn(
                "relative flex flex-col rounded-2xl p-6 transition-normal",
                plan.highlighted
                  ? "glass-card border-brand-purple-500/30 elevation-glow-brand scale-[1.02]"
                  : "glass-subtle border border-border-subtle"
              )}
            >
              {plan.highlighted && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-gradient border-0 text-white">
                  Most Popular
                </Badge>
              )}
              <div>
                <h3 className="text-heading-md">{plan.name}</h3>
                <p className="mt-1 text-body-sm text-muted-foreground">
                  {plan.description}
                </p>
              </div>
              <div className="mt-6">
                <span className="text-display-sm font-bold">{plan.price}</span>
                {plan.period && (
                  <span className="text-body-sm text-muted-foreground">
                    {plan.period}
                  </span>
                )}
                <p className="mt-1 text-body-sm text-muted-foreground">
                  + {plan.fee} {plan.feeLabel}
                </p>
              </div>
              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-body-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-purple-400" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                className="mt-8 w-full"
                variant={plan.highlighted ? "default" : "outline"}
                asChild
              >
                <Link href={plan.id === "enterprise" ? "#contact" : "/register"}>
                  {plan.cta}
                </Link>
              </Button>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
