"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Container, Heading, Text } from "@/components/design-system";
import { Badge } from "@/components/ui/badge";
import { successStories } from "../data/landing-data";
import { fadeInUp, staggerContainer, viewportOnce } from "../lib/animations";

export function SuccessStoriesSection() {
  return (
    <section id="stories" className="section-padding">
      <Container size="xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeInUp}
          className="text-center"
        >
          <Text size="sm" tone="muted" className="text-label mb-2">
            SUCCESS STORIES
          </Text>
          <Heading size="lg">Real results from real companies</Heading>
          <Text size="md" tone="muted" className="mx-auto mt-3 max-w-xl">
            See how leading companies use TalentForge to build world-class
            teams on demand
          </Text>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="mt-12 grid gap-6 lg:grid-cols-3"
        >
          {successStories.map((story) => (
            <motion.article
              key={story.id}
              variants={fadeInUp}
              className="glass-card group flex flex-col overflow-hidden hover-lift"
            >
              <div className="border-b border-border-subtle p-6">
                <div className="flex items-center gap-3">
                  <img
                    src={story.logo}
                    alt={story.company}
                    className="h-10 w-10 rounded-lg"
                  />
                  <div>
                    <p className="text-body-sm font-medium">{story.company}</p>
                    <p className="text-body-xs text-muted-foreground">
                      {story.duration} engagement
                    </p>
                  </div>
                </div>
                <h3 className="mt-4 text-heading-sm group-hover:text-brand-purple-400 transition-colors">
                  {story.title}
                </h3>
                <p className="mt-2 text-body-sm text-muted-foreground">
                  {story.description}
                </p>
              </div>
              <div className="mt-auto flex items-end justify-between p-6">
                <div>
                  <p className="text-heading-lg font-bold text-gradient-brand">
                    {story.metric}
                  </p>
                  <p className="text-body-xs text-muted-foreground">
                    {story.metricLabel}
                  </p>
                </div>
                <div className="text-right">
                  <Badge variant="secondary" className="text-caption">
                    {story.freelancer}
                  </Badge>
                  <p className="mt-1 text-body-xs text-muted-foreground">
                    {story.role}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeInUp}
          className="mt-10 text-center"
        >
          <Link
            href="/register"
            className="inline-flex items-center gap-1 text-body-sm font-medium text-brand-purple-400 hover:underline"
          >
            Read more case studies
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </Container>
    </section>
  );
}
