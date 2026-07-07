import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/lib/utils";

/* ─── App Shell ─── */

export function AppShell({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("bg-ambient min-h-screen", className)}>
      {children}
    </div>
  );
}

/* ─── Container ─── */

const containerVariants = cva("mx-auto w-full", {
  variants: {
    size: {
      sm: "max-w-container-sm",
      md: "max-w-container-md",
      lg: "max-w-container-lg",
      xl: "max-w-container-xl",
      "2xl": "max-w-container-2xl",
      full: "max-w-full",
    },
    padding: {
      none: "",
      sm: "px-4",
      md: "px-4 lg:px-6",
      lg: "px-6 lg:px-8",
    },
  },
  defaultVariants: {
    size: "2xl",
    padding: "md",
  },
});

export interface ContainerProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof containerVariants> {}

export function Container({
  className,
  size,
  padding,
  children,
  ...props
}: ContainerProps) {
  return (
    <div className={cn(containerVariants({ size, padding }), className)} {...props}>
      {children}
    </div>
  );
}

/* ─── Section ─── */

const sectionVariants = cva("", {
  variants: {
    padding: {
      none: "",
      sm: "py-8 lg:py-12",
      md: "py-12 lg:py-16",
      lg: "section-padding",
    },
    background: {
      default: "",
      muted: "bg-muted/30",
      surface: "bg-surface",
      gradient: "bg-brand-subtle",
      grid: "bg-grid",
    },
  },
  defaultVariants: {
    padding: "md",
    background: "default",
  },
});

export interface SectionProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof sectionVariants> {
  as?: "section" | "div" | "article";
}

export function Section({
  className,
  padding,
  background,
  as: Component = "section",
  children,
  ...props
}: SectionProps) {
  return (
    <Component
      className={cn(sectionVariants({ padding, background }), className)}
      {...props}
    >
      {children}
    </Component>
  );
}

/* ─── Stack ─── */

const stackVariants = cva("flex", {
  variants: {
    direction: {
      row: "flex-row",
      column: "flex-col",
    },
    gap: {
      none: "gap-0",
      xs: "gap-1",
      sm: "gap-2",
      md: "gap-4",
      lg: "gap-6",
      xl: "gap-8",
      "2xl": "gap-12",
    },
    align: {
      start: "items-start",
      center: "items-center",
      end: "items-end",
      stretch: "items-stretch",
    },
    justify: {
      start: "justify-start",
      center: "justify-center",
      end: "justify-end",
      between: "justify-between",
    },
  },
  defaultVariants: {
    direction: "column",
    gap: "md",
  },
});

export interface StackProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof stackVariants> {}

export function Stack({
  className,
  direction,
  gap,
  align,
  justify,
  children,
  ...props
}: StackProps) {
  return (
    <div
      className={cn(stackVariants({ direction, gap, align, justify }), className)}
      {...props}
    >
      {children}
    </div>
  );
}

/* ─── Grid ─── */

const gridVariants = cva("grid", {
  variants: {
    cols: {
      1: "grid-cols-1",
      2: "grid-cols-1 sm:grid-cols-2",
      3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
      4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
      auto: "grid-cols-[repeat(auto-fit,minmax(280px,1fr))]",
    },
    gap: {
      sm: "gap-3",
      md: "gap-4",
      lg: "gap-6",
      xl: "gap-8",
    },
  },
  defaultVariants: {
    cols: 3,
    gap: "md",
  },
});

export interface GridProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof gridVariants> {}

export function Grid({
  className,
  cols,
  gap,
  children,
  ...props
}: GridProps) {
  return (
    <div className={cn(gridVariants({ cols, gap }), className)} {...props}>
      {children}
    </div>
  );
}

/* ─── Panel (Glass) ─── */

const panelVariants = cva("rounded-xl transition-normal", {
  variants: {
    variant: {
      default: "bg-card border border-border elevation-sm",
      glass: "glass-card",
      elevated: "bg-surface-elevated border border-border-subtle elevation-md",
      ghost: "bg-transparent",
      gradient: "bg-brand-subtle border border-border-subtle",
    },
    padding: {
      none: "",
      sm: "p-4",
      md: "p-6",
      lg: "p-8",
    },
    glow: {
      none: "",
      purple: "elevation-glow-purple",
      blue: "elevation-glow-blue",
      brand: "elevation-glow-brand",
    },
  },
  defaultVariants: {
    variant: "default",
    padding: "md",
    glow: "none",
  },
});

export interface PanelProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof panelVariants> {}

export function Panel({
  className,
  variant,
  padding,
  glow,
  children,
  ...props
}: PanelProps) {
  return (
    <div
      className={cn(panelVariants({ variant, padding, glow }), className)}
      {...props}
    >
      {children}
    </div>
  );
}

/* ─── Divider ─── */

export function Divider({
  className,
  variant = "default",
}: {
  className?: string;
  variant?: "default" | "gradient";
}) {
  return (
    <div
      className={cn(
        variant === "gradient" ? "divider-gradient" : "divider",
        className
      )}
      role="separator"
    />
  );
}

/* ─── Page Header Layout ─── */

export function PageLayout({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("space-y-6 animate-fade-in", className)}>{children}</div>
  );
}

/* ─── Content Area (Dashboard main) ─── */

export function ContentArea({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className={cn(
        "flex-1 overflow-auto p-4 lg:p-6 animate-fade-in",
        className
      )}
    >
      {children}
    </main>
  );
}

/* ─── Sidebar Shell ─── */

export function SidebarShell({
  children,
  collapsed = false,
  className,
}: {
  children: React.ReactNode;
  collapsed?: boolean;
  className?: string;
}) {
  return (
    <aside
      className={cn(
        "hidden lg:flex flex-col border-r border-sidebar-border bg-sidebar/80 glass-subtle transition-all duration-normal",
        collapsed ? "w-sidebar-collapsed" : "w-sidebar",
        className
      )}
    >
      {children}
    </aside>
  );
}

/* ─── Header Shell ─── */

export function HeaderShell({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <header
      className={cn(
        "sticky top-0 z-40 flex h-header items-center gap-4 border-b border-border-subtle glass px-4 lg:px-6",
        className
      )}
    >
      {children}
    </header>
  );
}

export {
  containerVariants,
  sectionVariants,
  stackVariants,
  gridVariants,
  panelVariants,
};
