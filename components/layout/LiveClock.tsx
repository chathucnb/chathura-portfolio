"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

function formatTime(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: site.timezone,
  }).format(date);
}

function subscribe(callback: () => void) {
  const interval = setInterval(callback, 1000 * 30);
  return () => clearInterval(interval);
}

function getSnapshot() {
  return formatTime(new Date());
}

function getServerSnapshot() {
  return null;
}

export function LiveClock({ light = false }: { light?: boolean }) {
  const time = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <span
      className={cn(
        "hidden items-center gap-2 text-[11px] font-medium tracking-[0.12em] uppercase transition-colors duration-300 md:flex",
        light ? "text-paper/70" : "text-ink/50",
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
      {time ?? "--:--"} local time
    </span>
  );
}
