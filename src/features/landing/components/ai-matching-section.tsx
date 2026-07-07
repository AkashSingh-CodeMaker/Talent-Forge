"use client";

import {
  Calculator,
  MessageSquareText,
  Sparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import { Container, Heading, Text } from "@/components/design-system";
import { Badge } from "@/components/ui/badge";
import { aiFeatures } from "../data/landing-data";
import { fadeInUp, staggerContainer, viewportOnce } from "../lib/animations";

const iconMap: Record<string, LucideIcon> = {
  Sparkles,
  MessageSquareText,
  Calculator,
  Workflow,
};

export function AiMatchingSection() {
  return (
    <section
      id="ai-features"
      className="section-padding relative overflow-hidden border-y border-border-subtle"
    >
      <div className="pointer-events-none absolute inset-0 bg-brand-subtle opacity-50" />
      <motion.div
        className="pointer-events-none absolute left-1/2 top-0 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-brand-purple-500/50 to-transparent"
        animate={{ opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      <Container size="xl" className="relative">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeInUp}
          className="mx-auto max-w-2xl text-center"
        >
          <Badge variant="secondary" className="glass-subtle mb-4 gap-1">
            <Sparkles className="h-3 w-3 text-brand-purple-400" />
            AI-Powered
          </Badge>
          <Heading size="lg" balance>
            Hire smarter with{" "}
            <span className="text-gradient-brand">intelligent matching</span>
          </Heading>
          <Text size="md" tone="muted" className="mt-4">
            Our AI engine processes millions of data points to connect you with
            the perfect freelancer — faster and more accurately than any
            recruiter.
          </Text>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="mt-16 grid gap-6 sm:grid-cols-2"
        >
          {aiFeatures.map((feature, i) => {
            const Icon = iconMap[feature.icon] ?? Sparkles;
            return (
              <motion.div
                key={feature.title}
                variants={fadeInUp}
                custom={i}
                className="glass-card group relative overflow-hidden p-6 hover-lift"
              >
                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-brand-purple-500/5 blur-2xl transition-all group-hover:bg-brand-purple-500/10" />
                <div className="relative">
                  <div className="flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gradient elevation-glow-brand">
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <Badge variant="outline" className="text-caption border-brand-purple-500/30 text-brand-purple-400">
                      {feature.metric}
                    </Badge>
                  </div>
                  <h3 className="mt-5 text-heading-md">{feature.title}</h3>
                  <p className="mt-2 text-body-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
