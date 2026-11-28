"use client";

import { useMutation, type UseMutationOptions, type UseMutationResult } from "@tanstack/react-query";
import { useBlockingLoadingStore } from "./store";
import type { BlockingLoadOptions } from "./types";

type BlockingMutationOptions<TData, TError, TVariables> = Omit<
  UseMutationOptions<TData, TError, TVariables>,
  "mutationFn"
> & {
  mutationFn: (variables: TVariables) => Promise<TData>;
};

export function useBlockingMutation<TData = unknown, TError = Error, TVariables = void>(
  options: BlockingMutationOptions<TData, TError, TVariables>,
  loadingOptions: BlockingLoadOptions,
): UseMutationResult<TData, TError, TVariables> {
  const { mutationFn, ...rest } = options;
  return useMutation<TData, TError, TVariables>({
    ...rest,
    mutationFn: (variables) =>
      useBlockingLoadingStore.getState().trackPromise(mutationFn(variables), loadingOptions),
  });
}