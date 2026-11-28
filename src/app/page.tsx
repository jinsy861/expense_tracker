"use client";

import { toast } from "sonner";
import { useBlockingMutation } from "@/lib/loading";

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default function Home() {
  const testSave = useBlockingMutation(
    {
      mutationFn: () => wait(1500),
      onSuccess: () => toast.success("It works!"),
    },
    { source: "mutation", label: "Saving" },
  );

  return (
    <main className="mx-auto max-w-xl p-6">
      <h1 className="text-2xl font-bold">Expense Tracker</h1>
      <p className="text-muted-foreground">Phase 1 check</p>
      <button
        onClick={() => testSave.mutate()}
        className="mt-4 rounded-md bg-primary px-4 py-2 text-primary-foreground"
      >
        Test loading + toast
      </button>
    </main>
  );
}