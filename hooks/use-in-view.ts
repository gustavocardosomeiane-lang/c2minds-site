"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";

/**
 * Thin wrapper around Framer Motion's useInView with sensible
 * defaults for one-time scroll reveals used across the site.
 */
export function useRevealInView(amount: number = 0.3) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount });
  return { ref, isInView };
}
