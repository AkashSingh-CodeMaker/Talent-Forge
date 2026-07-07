"use client";

import {
  BadgeCheck,
  BarChart3,
  FileSignature,
  Globe,
  Headphones,
  Lock,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import { Container, Grid, Heading, Text } from "@/components/design-system";
import { whyTalentForge } from "../data/landing-data";
import { fadeInUp, staggerContainer, viewportOnce } from "../lib/animations";

const iconMap: Record<string, LucideIcon> = {
  BadgeCheck,
  FileSignature,
  Lock,
  Globe,
  BarChart3,
  Headphones,
};

export function WhyTalentForgeSection() {
  return (
    <section id="features" className="section-padding">
      <Container size="xl">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeInUp}
          >
            <Text size="sm" tone="muted" className="text-label mb-2">
              WHY TALENTFORGE
            </Text>
            <Heading size="lg" balance>
              The platform built for{" "}
              <span className="text-gradient-brand">enterprise hiring</span>
            </Heading>
            <Text size="md" tone="muted" className="mt-4">
              Stop juggling spreadsheets, email threads, and payment chaos.
              TalentForge gives your team one place to find, hire, and manage
              contract talent at scale — with the security and compliance
              enterprise teams demand.
            </Text>
            <div className="mt-8 glass-card inline-flex items-center gap-4 p-4">
              <div className="text-heading-xl font-bold text-gradient-brand">98%</div>
              <Text size="sm" tone="muted">
                of enterprise clients renew after their first contract
              </Text>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={staggerContainer}
          >
            <Grid cols={2} gap="md">
              {whyTalentForge.map((item) => {
                const Icon = iconMap[item.icon] ?? BadgeCheck;
                return (
                  <motion.div key={item.title} variants={fadeInUp}>
                    <div className="glass-subtle h-full rounded-xl p-5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-subtle">
                        <Icon className="h-4 w-4 text-brand-purple-400" />
                      </div>
                      <h3 className="mt-3 text-heading-sm">{item.title}</h3>
                      <p className="mt-1.5 text-body-sm text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </Grid>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
