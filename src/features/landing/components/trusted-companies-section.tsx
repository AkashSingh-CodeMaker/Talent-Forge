"use client";

import { motion } from "framer-motion";
import { Container, Text } from "@/components/design-system";
import { trustedCompanies } from "../data/landing-data";
import { fadeInUp, viewportOnce } from "../lib/animations";

export function TrustedCompaniesSection() {
  return (
    <section className="border-y border-border-subtle bg-surface/30 py-12">
      <Container size="xl">
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeInUp}
          className="mb-8 text-center text-label text-muted-foreground"
        >
          TRUSTED BY LEADING COMPANIES WORLDWIDE
        </motion.p>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
          className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8"
        >
          {trustedCompanies.map((company, i) => (
            <motion.div
              key={company.name}
              variants={fadeInUp}
              custom={i}
              className="group flex flex-col items-center gap-2 opacity-60 transition-opacity hover:opacity-100"
            >
              <img
                src={company.logo}
                alt={company.name}
                className="h-10 w-10 rounded-lg grayscale transition-all group-hover:grayscale-0"
              />
              <Text size="xs" tone="muted" className="font-medium">
                {company.name}
              </Text>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
