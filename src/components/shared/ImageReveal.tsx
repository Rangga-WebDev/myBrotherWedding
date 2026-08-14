/** @format */

"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface ImageRevealProps extends Omit<ImageProps, "className"> {
  className?: string;
  wrapperClassName?: string;
}

/** Image that scales and fades into view when scrolled into the viewport. */
export function ImageReveal({
  className,
  wrapperClassName,
  alt,
  ...imageProps
}: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={cn("overflow-hidden", wrapperClassName)}>
      <Image
        alt={alt}
        className={cn(
          "transition-all duration-1000 ease-out motion-reduce:transition-none",
          visible ? "scale-100 opacity-100" : "scale-105 opacity-0",
          className,
        )}
        {...imageProps}
      />
    </div>
  );
}
