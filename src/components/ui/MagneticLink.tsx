"use client";

import { motion, useReducedMotion, useSpring } from "framer-motion";
import type { PointerEvent, ReactNode } from "react";

export default function MagneticLink({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: ReactNode;
}) {
  const reducedMotion = useReducedMotion();
  const x = useSpring(0, { stiffness: 230, damping: 20, mass: 0.4 });
  const y = useSpring(0, { stiffness: 230, damping: 20, mass: 0.4 });

  function reset() {
    x.set(0);
    y.set(0);
  }

  function followPointer(event: PointerEvent<HTMLSpanElement>) {
    if (
      reducedMotion ||
      event.pointerType !== "mouse" ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      reset();
      return;
    }

    // Measure the stationary hit area so movement never feeds back into itself.
    const bounds = event.currentTarget.getBoundingClientRect();
    const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
    const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;
    x.set(Math.max(-6, Math.min(6, horizontal * 12)));
    y.set(Math.max(-4, Math.min(4, vertical * 8)));
  }

  return (
    <span
      className="hero-magnetic-hitarea"
      onPointerMove={followPointer}
      onPointerLeave={reset}
      onPointerCancel={reset}
      onFocusCapture={reset}
      onBlurCapture={reset}
    >
      <motion.span
        className="hero-magnetic-motion"
        style={{ x: reducedMotion ? 0 : x, y: reducedMotion ? 0 : y }}
      >
        <a className={className} href={href}>
          {children}
        </a>
      </motion.span>
    </span>
  );
}
