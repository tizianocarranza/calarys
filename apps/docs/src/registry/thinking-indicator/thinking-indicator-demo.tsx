"use client";

import {
  ThinkingIndicator,
  type ThinkingIndicatorProps,
  type ThinkingIndicatorStatus,
} from "@calarys/ui";
import { useEffect, useState } from "react";

import styles from "./thinking-indicator-demo.module.css";

type ThinkingIndicatorDemoProps = Omit<
  ThinkingIndicatorProps,
  "label" | "onStop"
> & {
  simulate?: boolean;
};

const labels: Record<ThinkingIndicatorStatus, string | undefined> = {
  thinking: "Understanding the question",
  searching: "Searching 4 sources",
  comparing: "Comparing 3 results",
  done: undefined,
};

// A short run of a real request: think, search, compare, answer, repeat.
const timeline: Array<{ at: number; status: ThinkingIndicatorStatus }> = [
  { at: 0, status: "thinking" },
  { at: 4, status: "searching" },
  { at: 10, status: "comparing" },
  { at: 16, status: "done" },
];

const LOOP_SECONDS = 24;

function useSimulatedStatus(enabled: boolean) {
  const [second, setSecond] = useState(0);

  useEffect(() => {
    if (!enabled) return;

    const startedAt = Date.now();
    const timer = window.setInterval(() => {
      setSecond(((Date.now() - startedAt) / 1000) % LOOP_SECONDS);
    }, 250);

    return () => window.clearInterval(timer);
  }, [enabled]);

  return [...timeline].reverse().find((step) => second >= step.at)!.status;
}

export function ThinkingIndicatorDemo({
  simulate = true,
  status = "thinking",
  ...props
}: ThinkingIndicatorDemoProps) {
  const simulated = useSimulatedStatus(simulate);
  const current = simulate ? simulated : status;

  return (
    <div className={styles.stage}>
      <ThinkingIndicator {...props} status={current} label={labels[current]} />
    </div>
  );
}
