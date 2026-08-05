"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useMotionValue, useSpring } from "framer-motion";

/**
 * Animates a number from 0 to `value` once the element scrolls into view.
 * Used for the animated stat counters.
 */
export function useCounter(value: number, duration = 1.4) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { duration: duration * 1000, bounce: 0 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (isInView) motionValue.set(value);
  }, [isInView, value, motionValue]);

  useEffect(() => {
    const unsub = spring.on("change", (latest) => setDisplay(Math.round(latest)));
    return () => unsub();
  }, [spring]);

  return { ref, display };
}
