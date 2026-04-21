/**
 * @fileoverview Protected call library for typescript (index.ts)
 * @version 1.1.0 
 * @author Rui Reogo (@rcr21) <ruingl@proton.me>
 * @license MIT
 */

import type { Result } from "@/types";

/**
 * Calls async functions protected.
 * @param fn - Async function to call.
 * @param args - Arguments for the function.
 * @returns - Result of the function called.
 */
export async function pcall<
  T extends (...args: any[]) => Promise<any>
>(fn: T, ...args: Parameters<T>): Promise<Result<Awaited<ReturnType<T>>>> {
  try {
    const ret = await fn(...args);
    return {
      ok: true,
      ret,
    };
  } catch (err) {
    return {
      ok: false,
      err: err instanceof Error ? err : new Error(String(err)),
    };
  };
};

/**
 * Calls functions protected.
 * @param fn - Function to call.
 * @param args - Arguments for the function.
 * @returns - Result of the function called.
 */
export function pcallSync<
  T extends (...args: any[]) => any
>(fn: T, ...args: Parameters<T>): Result<ReturnType<T>> {
  try {
    const ret = fn(...args);
    return {
      ok: true,
      ret,
    };
  } catch (err) {
    return {
      ok: false,
      err: err instanceof Error ? err : new Error(String(err)),
    };
  };
};
