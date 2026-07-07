"use client";

import { Moon, Sun, Zap } from "lucide-react";
import Link from "next/link";
import { Container, Text } from "@/components/design-system";
import { Button } from "@/components/ui/button";
import { useThemeToggle } from "@/hooks/use-mounted";
import { APP_NAME } from "@/lib/constants";

const navLinks = [
  { href: "#freelancers", label: "Talent" },
  { href: "#categories", label: "Categories" },
  { href: "#features", label: "Features" },
  { href: "#ai-features", label: "AI Matching" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export function MarketingHeader() {
  const { toggleTheme, resolvedTheme, mounted } = useThemeToggle();

  return (
    <header className="sticky top-0 z-50 glass border-b border-border-subtle">
      <Container size="xl" padding="lg" className="flex h-header items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gradient elevation-glow-brand">
            <Zap className="h-4 w-4 text-white" />
          </div>
          <span className="text-heading-sm">{APP_NAME}</span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-body-sm text-muted-foreground transition-fast hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={toggleTheme}>
            {mounted && resolvedTheme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </Button>
          <Button variant="ghost" asChild className="hidden sm:inline-flex">
            <Link href="/login">Sign in</Link>
          </Button>
          <Button asChild>
            <Link href="/register">Get started</Link>
          </Button>
        </div>
      </Container>
    </header>
  );
}

/** @deprecated Use LandingFooter from features/landing instead */
export function MarketingFooter() {
  return null;
}
