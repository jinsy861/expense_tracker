import { create } from "zustand";
import type { BlockingLoadEntry, BlockingLoadOptions } from "./types";

type BlockingLoadingState = {
  entries: BlockingLoadEntry[];
  begin: (options: BlockingLoadOptions) => string;
  end: (id: string) => void;
  trackPromise: <T>(promise: Promise<T>, options: BlockingLoadOptions) => Promise<T>;
};

export const useBlockingLoadingStore = create<BlockingLoadingState>((set, get) => ({
  entries: [],
  begin: (options) => {
    const id = crypto.randomUUID();
    set((state) => ({ entries: [...state.entries, { ...options, id, startedAt: Date.now() }] }));
    return id;
  },
  end: (id) => set((state) => ({ entries: state.entries.filter((e) => e.id !== id) })),
  trackPromise: async (promise, options) => {
    const id = get().begin(options);
    try {
      return await promise;
    } finally {
      get().end(id);
    }
  },
}));