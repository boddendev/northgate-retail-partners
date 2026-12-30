"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  presentation?: boolean;
};

export function Reveal({ children, className = "", delay = 0, presentation = false }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof window.IntersectionObserver === "undefined"
    ) {
      setVisible(true);
      return;
    }

    let observer: IntersectionObserver | undefined;
    let frame = 0;
    let done = false;

    const cleanup = () => {
      done = true;
      observer?.disconnect();
      window.removeEventListener("scroll", scheduleCheck);
      window.removeEventListener("resize", scheduleCheck);
      node.removeEventListener("focusin", show);
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
    };

    function show() {
      setVisible(true);
      cleanup();
    }

    function check() {
      frame = 0;
      if (done || !node) return;
      const rect = node.getBoundingClientRect();
      // Include content skipped by fast scrolling or anchor navigation.
      if (rect.top < window.innerHeight - 8) {
        show();
      }
    }

    function scheduleCheck() {
      if (!done && !frame) frame = window.requestAnimationFrame(check);
    }

    try {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) show();
        },
        { threshold: 0.01, rootMargin: "0px 0px -8px 0px" },
      );
      observer.observe(node);
    } catch {
      setVisible(true);
      return;
    }

    window.addEventListener("scroll", scheduleCheck, { passive: true });
    window.addEventListener("resize", scheduleCheck);
    node.addEventListener("focusin", show);
    scheduleCheck();

    return cleanup;
  }, []);

  return (
    <div
      ref={ref}
      role={presentation ? "presentation" : undefined}
      data-visible={visible ? "true" : "false"}
      style={
        delay > 0
          ? ({ transitionDelay: delay + "ms", "--nrp-delay": delay + "ms" } as CSSProperties)
          : undefined
      }
      className={"nrp-reveal min-w-0 max-w-full " + className}
    >
      {children}
    </div>
  );
}
