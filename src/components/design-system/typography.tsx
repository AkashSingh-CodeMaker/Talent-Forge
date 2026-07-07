import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/lib/utils";

const typographyVariants = cva("", {
  variants: {
    variant: {
      "display-xl": "text-display-xl",
      "display-lg": "text-display-lg",
      "display-md": "text-display-md",
      "display-sm": "text-display-sm",
      "heading-xl": "text-heading-xl",
      "heading-lg": "text-heading-lg",
      "heading-md": "text-heading-md",
      "heading-sm": "text-heading-sm",
      "body-lg": "text-body-lg",
      "body-md": "text-body-md",
      "body-sm": "text-body-sm",
      "body-xs": "text-body-xs",
      label: "text-label",
      caption: "text-caption",
    },
    tone: {
      default: "text-foreground",
      muted: "text-muted-foreground",
      primary: "text-primary",
      gradient: "text-gradient-brand",
      "gradient-muted": "text-gradient-muted",
      success: "text-success",
      warning: "text-warning",
      destructive: "text-destructive",
    },
    weight: {
      normal: "font-normal",
      medium: "font-medium",
      semibold: "font-semibold",
      bold: "font-bold",
    },
    align: {
      left: "text-left",
      center: "text-center",
      right: "text-right",
    },
  },
  defaultVariants: {
    variant: "body-md",
    tone: "default",
  },
});

type TypographyElement =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6"
  | "p"
  | "span"
  | "div"
  | "label";

const defaultElements: Record<
  NonNullable<VariantProps<typeof typographyVariants>["variant"]>,
  TypographyElement
> = {
  "display-xl": "h1",
  "display-lg": "h1",
  "display-md": "h1",
  "display-sm": "h2",
  "heading-xl": "h2",
  "heading-lg": "h3",
  "heading-md": "h4",
  "heading-sm": "h5",
  "body-lg": "p",
  "body-md": "p",
  "body-sm": "p",
  "body-xs": "p",
  label: "label",
  caption: "span",
};

export interface TypographyProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof typographyVariants> {
  as?: TypographyElement;
  balance?: boolean;
}

export function Typography({
  className,
  variant = "body-md",
  tone,
  weight,
  align,
  as,
  balance,
  children,
  ...props
}: TypographyProps) {
  const Component = as ?? defaultElements[variant ?? "body-md"];

  return React.createElement(
    Component,
    {
      className: cn(
        typographyVariants({ variant, tone, weight, align }),
        balance && "text-balance",
        className
      ),
      ...props,
    },
    children
  );
}

export function Display({
  size = "md",
  ...props
}: Omit<TypographyProps, "variant"> & {
  size?: "xl" | "lg" | "md" | "sm";
}) {
  return (
    <Typography variant={`display-${size}` as TypographyProps["variant"]} {...props} />
  );
}

export function Heading({
  size = "md",
  ...props
}: Omit<TypographyProps, "variant"> & {
  size?: "xl" | "lg" | "md" | "sm";
}) {
  return (
    <Typography variant={`heading-${size}` as TypographyProps["variant"]} {...props} />
  );
}

export function Text({
  size = "md",
  ...props
}: Omit<TypographyProps, "variant"> & {
  size?: "lg" | "md" | "sm" | "xs";
}) {
  return (
    <Typography variant={`body-${size}` as TypographyProps["variant"]} {...props} />
  );
}

export function LabelText({ className, ...props }: TypographyProps) {
  return (
    <Typography
      variant="label"
      tone="muted"
      className={cn("block", className)}
      {...props}
    />
  );
}

export function Caption({ className, ...props }: TypographyProps) {
  return (
    <Typography
      variant="caption"
      tone="muted"
      className={className}
      {...props}
    />
  );
}

export { typographyVariants };
