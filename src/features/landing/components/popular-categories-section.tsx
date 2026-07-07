"use client";

import {
  Brain,
  Cloud,
  Code2,
  LayoutGrid,
  Palette,
  Shield,
  Smartphone,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Container, Grid, Heading, Text } from "@/components/design-system";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/format";
import { popularCategories } from "../data/landing-data";
import { fadeInUp, staggerContainer, viewportOnce } from "../lib/animations";

const iconMap: Record<string, LucideIcon> = {
  Code2,
  Palette,
  Cloud,
  Brain,
  Smartphone,
  Shield,
  TrendingUp,
  LayoutGrid,
};

export function PopularCategoriesSection() {
  return (
    <section id="categories" className="section-padding border-t border-border-subtle bg-surface/20">
      <Container size="xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeInUp}
          className="text-center"
        >
          <Text size="sm" tone="muted" className="text-label mb-2">
            EXPLORE BY CATEGORY
          </Text>
          <Heading size="lg">Popular hiring categories</Heading>
          <Text size="md" tone="muted" className="mx-auto mt-3 max-w-xl">
            Browse thousands of vetted professionals across every discipline
          </Text>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="mt-12"
        >
          <Grid cols={4} gap="md">
            {popularCategories.map((category) => {
              const Icon = iconMap[category.icon] ?? Code2;
              return (
                <motion.div key={category.id} variants={fadeInUp}>
                  <Link href={`/freelancers?skills=${category.skills[0]}`}>
                    <div className="glass-card group h-full p-5 hover-lift">
                      <div className="flex items-start justify-between">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-subtle">
                          <Icon className="h-5 w-5 text-brand-purple-400" />
                        </div>
                        {category.trending && (
                          <Badge variant="secondary" className="text-caption">
                            Trending
                          </Badge>
                        )}
                      </div>
                      <h3 className="mt-4 text-heading-sm group-hover:text-brand-purple-400 transition-colors">
                        {category.name}
                      </h3>
                      <p className="mt-1 text-body-sm text-muted-foreground">
                        {category.count.toLocaleString()} professionals
                      </p>
                      <p className="mt-2 text-body-xs text-muted-foreground">
                        Avg. {formatCurrency(category.avgRate)}/hr
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1">
                        {category.skills.slice(0, 3).map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md bg-muted px-2 py-0.5 text-caption text-muted-foreground"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </Grid>
        </motion.div>
      </Container>
    </section>
  );
}
