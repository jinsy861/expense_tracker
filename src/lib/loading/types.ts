export type BlockingLoadSource = "auth" | "route" | "mutation" | "upload" | "custom";

export type BlockingLoadOptions = {
  source: BlockingLoadSource;
  label?: string;
};

export type BlockingLoadEntry = BlockingLoadOptions & {
  id: string;
  startedAt: number;
};