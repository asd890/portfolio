"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

/* Reduced motion, read after hydration.
 *
 * The server cannot know the visitor's setting, so it always renders the hidden
 * starting state of a reveal. Branching on useReducedMotion() in the first client
 * render would leave that hidden state in place with nothing to undo it. */
export function useReducedMotionSafe() {
  const prefers = useReducedMotion();
  const [reduced, setReduced] = useState(false);
  useEffect(() => setReduced(Boolean(prefers)), [prefers]);
  return reduced;
}
