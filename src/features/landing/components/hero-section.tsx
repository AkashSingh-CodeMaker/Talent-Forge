"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, Search, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Container, Display, Text } from "@/components/design-system";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { heroSearchSuggestions } from "../data/landing-data";
import { fadeInUp } from "../lib/animations";

function AnimatedBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -left-32 top-0 h-[500px] w-[500px] rounded-full bg-brand-purple-500/20 blur-[120px]"
        animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-32 top-20 h-[400px] w-[400px] rounded-full bg-brand-blue-500/15 blur-[100px]"
        animate={{ x: [0, -25, 0], y: [0, 30, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 left-1/2 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-brand-purple-600/10 blur-[80px]"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-0 bg-dot-pattern opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
    </div>
  );
}

export function HeroSection() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/freelancers?query=${encodeURIComponent(q)}` : "/freelancers");
  };

  return (
    <section className="relative overflow-hidden pb-20 pt-16 lg:pb-32 lg:pt-24">
      <AnimatedBackground />
      <Container size="lg" className="relative">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          className="mx-auto max-w-4xl text-center"
        >
          <motion.div variants={fadeInUp} custom={0}>
            <Badge variant="secondary" className="glass-subtle mb-6 gap-1.5 px-4 py-1.5">
              <Sparkles className="h-3.5 w-3.5 text-brand-purple-400" />
              AI-powered talent matching · 12,400+ vetted professionals
            </Badge>
          </motion.div>

          <motion.div variants={fadeInUp} custom={1}>
            <Display size="lg" balance className="sm:text-display-xl lg:text-[4.5rem]">
              Hire world-class talent
              <br />
              <span className="text-gradient-brand">in 48 hours, not 48 days</span>
            </Display>
          </motion.div>

          <motion.div variants={fadeInUp} custom={2}>
            <Text size="lg" tone="muted" className="mx-auto mt-6 max-w-2xl text-pretty">
              The enterprise freelance marketplace trusted by Stripe, Linear, and
              Notion. Find, hire, and manage contract professionals with AI
              matching and secure payments.
            </Text>
          </motion.div>

          <motion.div variants={fadeInUp} custom={3} className="mx-auto mt-10 max-w-2xl">
            <form onSubmit={handleSearch} className="relative">
              <div className="glass-card flex items-center gap-2 p-2 elevation-glow-brand">
                <Search className="ml-3 h-5 w-5 shrink-0 text-muted-foreground" />
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by role, skill, or keyword..."
                  className="border-0 bg-transparent shadow-none focus-visible:ring-0 text-body-md h-12"
                />
                <Button type="submit" size="lg" className="shrink-0">
                  Find Talent
                </Button>
              </div>
            </form>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <span className="text-body-xs text-muted-foreground">Popular:</span>
              {heroSearchSuggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setQuery(s)}
                  className="rounded-full border border-border-subtle bg-surface/50 px-3 py-1 text-body-xs text-muted-foreground transition-fast hover:border-brand-purple-500/30 hover:text-foreground"
                >
                  {s}
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            custom={4}
            className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Button size="lg" asChild>
              <Link href="/register">
                Start hiring free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="glass gap-2" asChild>
              <Link href="#ai-features">
                <Play className="h-4 w-4" />
                See how it works
              </Link>
            </Button>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            custom={5}
            className="mt-12 flex flex-wrap items-center justify-center gap-6 text-body-sm text-muted-foreground"
          >
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-success" />
              No credit card required
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-success" />
              14-day free trial
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-success" />
              Cancel anytime
            </span>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
