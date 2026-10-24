"use client";
import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

/* Like Motion's useReducedMotion, but hydration-safe: the server can't know
   the visitor's preference, so the first client render must assume "motion on"
   to match the server HTML. The real preference applies one frame later. */
export function useReduce(): boolean {
  const prefers = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted ? !!prefers : false;
}
