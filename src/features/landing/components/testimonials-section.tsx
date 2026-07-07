"use client";

import { Star } from "lucide-react";
import { motion } from "framer-motion";
import { Container, Grid, Heading, Text } from "@/components/design-system";
import { UserAvatar } from "@/components/shared/user-avatar";
import { testimonials } from "../data/landing-data";
import { fadeInUp, staggerContainer, viewportOnce } from "../lib/animations";

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="section-padding bg-surface/20">
      <Container size="xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeInUp}
          className="text-center"
        >
          <Text size="sm" tone="muted" className="text-label mb-2">
            TESTIMONIALS
          </Text>
          <Heading size="lg">Loved by teams everywhere</Heading>
          <Text size="md" tone="muted" className="mx-auto mt-3 max-w-xl">
            Hear from the leaders who trust TalentForge to build their teams
          </Text>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="mt-12"
        >
          <Grid cols={2} gap="md">
            {testimonials.map((t) => (
              <motion.blockquote
                key={t.id}
                variants={fadeInUp}
                className="glass-card flex flex-col p-6 hover-lift"
              >
                <div className="flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <p className="mt-4 flex-1 text-body-md text-foreground/90">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="mt-6 flex items-center gap-3 border-t border-border-subtle pt-4">
                  <UserAvatar name={t.author} src={t.avatar} size="md" />
                  <div>
                    <p className="text-body-sm font-medium">{t.author}</p>
                    <p className="text-body-xs text-muted-foreground">
                      {t.role} · {t.company}
                    </p>
                  </div>
                </footer>
              </motion.blockquote>
            ))}
          </Grid>
        </motion.div>
      </Container>
    </section>
  );
}
