"use client";

import { ArrowRight, Globe, Rss, Share2, Zap } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Container, Heading, Text } from "@/components/design-system";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { APP_NAME } from "@/lib/constants";
import { fadeInUp, viewportOnce } from "../lib/animations";

const footerLinks = {
  Product: [
    { label: "Find Talent", href: "/freelancers" },
    { label: "For Companies", href: "/companies" },
    { label: "AI Matching", href: "#ai-features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Enterprise", href: "/register" },
  ],
  Resources: [
    { label: "Documentation", href: "#" },
    { label: "API Reference", href: "#" },
    { label: "Case Studies", href: "#stories" },
    { label: "Blog", href: "#" },
    { label: "Help Center", href: "#faq" },
  ],
  Company: [
    { label: "About", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Press", href: "#" },
    { label: "Contact", href: "#contact" },
    { label: "Partners", href: "#" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
    { label: "Security", href: "#" },
    { label: "GDPR", href: "#" },
  ],
};

export function LandingFooter() {
  return (
    <footer id="contact" className="border-t border-border-subtle bg-surface/50">
      {/* CTA Banner */}
      <div className="border-b border-border-subtle">
        <Container size="xl" className="py-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeInUp}
            className="glass-card relative overflow-hidden p-8 text-center lg:p-12"
          >
            <div className="pointer-events-none absolute inset-0 bg-brand-subtle opacity-50" />
            <div className="relative">
              <Heading size="lg" balance>
                Ready to build your dream team?
              </Heading>
              <Text size="md" tone="muted" className="mx-auto mt-3 max-w-lg">
                Join 850+ companies hiring world-class talent on TalentForge.
                Start free — no credit card required.
              </Text>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button size="lg" asChild>
                  <Link href="/register">
                    Get started free
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="glass" asChild>
                  <Link href="/login">Talk to sales</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        </Container>
      </div>

      {/* Newsletter + Links */}
      <Container size="xl" className="py-12">
        <div className="grid gap-12 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gradient">
                <Zap className="h-4 w-4 text-white" />
              </div>
              <span className="text-heading-sm">{APP_NAME}</span>
            </Link>
            <Text size="sm" tone="muted" className="mt-4 max-w-xs">
              The premium freelance marketplace for enterprise teams. Hire
              vetted professionals with AI matching and secure payments.
            </Text>
            <div className="mt-6 flex gap-3">
              {[Share2, Globe, Rss].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle text-muted-foreground transition-fast hover:border-brand-purple-500/30 hover:text-foreground"
                  aria-label="Social link"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-label text-foreground">{title}</h4>
              <ul className="mt-4 space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-body-sm text-muted-foreground transition-fast hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-12 flex flex-col gap-4 border-t border-border-subtle pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-body-sm font-medium">Stay in the loop</p>
            <p className="text-body-xs text-muted-foreground">
              Product updates, hiring tips, and industry insights.
            </p>
          </div>
          <form
            className="flex gap-2"
            onSubmit={(e) => e.preventDefault()}
          >
            <Input
              type="email"
              placeholder="Enter your email"
              className="w-full sm:w-64 glass-subtle"
            />
            <Button type="submit" variant="secondary">
              Subscribe
            </Button>
          </form>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <Text size="sm" tone="muted">
            © {new Date().getFullYear()} {APP_NAME}. All rights reserved.
          </Text>
          <div className="flex gap-6 text-body-xs text-muted-foreground">
            <span>SOC2 Type II Certified</span>
            <span>GDPR Compliant</span>
            <span>ISO 27001</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
