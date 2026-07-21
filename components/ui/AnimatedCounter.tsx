"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useMotionValue, animate } from "motion/react";

export function AnimatedCounter({
  value,
  suffix = "",
  className,
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const motionValue = useMotionValue(0);
  const decimals = value % 1 !== 0 ? 1 : 0;
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!isInView) return;

    const controls = animate(motionValue, value, {
      duration: 1.5,
      ease: "easeOut",
    });

    const unsubscribe = motionValue.on("change", (latest) => {
      setDisplay(latest.toFixed(decimals));
    });

    return () => {
      controls.stop();
      unsubscribe();
    };
  }, [isInView, motionValue, value, decimals]);

  return (
    <span ref={ref} className={className}>
      {display}
      {suffix}
    </span>
  );
}
