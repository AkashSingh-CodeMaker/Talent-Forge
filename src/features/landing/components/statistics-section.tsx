"use client";

import { motion } from "framer-motion";
import { Container, Heading, Text } from "@/components/design-system";
import { platformStats } from "../data/landing-data";
import { fadeInUp, staggerContainer, viewportOnce } from "../lib/animations";

export function StatisticsSection() {
  return (
    <section className="relative overflow-hidden border-y border-border-subtle py-20">
      <div className="pointer-events-none absolute inset-0 bg-brand-subtle opacity-30" />
      <Container size="xl" className="relative">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeInUp}
          className="text-center"
        >
          <Heading size="lg">TalentForge by the numbers</Heading>
          <Text size="md" tone="muted" className="mt-3">
            Powering the future of enterprise contract work
          </Text>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="mt-14 grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6"
        >
          {platformStats.map((stat) => (
            <motion.div key={stat.label} variants={fadeInUp} className="text-center">
              <p className="text-display-sm font-bold text-gradient-brand">
                {stat.value}
              </p>
              <p className="mt-2 text-body-sm text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
