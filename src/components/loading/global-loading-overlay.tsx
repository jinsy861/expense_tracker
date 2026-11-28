"use client";

import { Loader2 } from "lucide-react";
import { useBlockingLoadingStore } from "@/lib/loading";

export function GlobalLoadingOverlay() {
  const entries = useBlockingLoadingStore((state) => state.entries);
  if (entries.length === 0) return null;

  const label = entries[entries.length - 1].label ?? "Please wait";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/60 backdrop-blur-sm">
      <div className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 shadow">
        <Loader2 className="size-5 animate-spin text-primary" />
        <span className="text-sm">{label}…</span>
      </div>
    </div>
  );
}