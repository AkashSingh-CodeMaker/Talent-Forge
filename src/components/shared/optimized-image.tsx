"use client";

import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";

type OptimizedImageProps = Omit<ImageProps, "src"> & {
  src: string;
  fallbackClassName?: string;
};

const EXTERNAL_HOSTS = [
  "api.dicebear.com",
  "picsum.photos",
  "images.unsplash.com",
];

function isOptimizable(src: string): boolean {
  if (src.startsWith("/")) return true;
  try {
    const host = new URL(src).hostname;
    return EXTERNAL_HOSTS.some((h) => host === h || host.endsWith(`.${h}`));
  } catch {
    return false;
  }
}

/** next/image wrapper with lazy loading and external URL support. */
export function OptimizedImage({
  src,
  alt,
  className,
  fallbackClassName,
  width,
  height,
  fill,
  sizes,
  priority,
  ...rest
}: OptimizedImageProps) {
  if (!src) return null;

  if (!isOptimizable(src)) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        className={cn(className, fallbackClassName)}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        {...rest}
      />
    );
  }

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes ?? "(max-width: 768px) 100vw, 50vw"}
        className={className}
        priority={priority}
        {...rest}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width ?? 48}
      height={height ?? 48}
      sizes={sizes}
      className={className}
      priority={priority}
      loading={priority ? undefined : "lazy"}
      {...rest}
    />
  );
}
