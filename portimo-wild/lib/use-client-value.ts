"use client";
import { useSyncExternalStore } from "react";

const noop = () => () => {};

/**
 * A value that only exists in the browser (date, storage, media query).
 * Server render and hydration see `server`; the client then switches to `read()`
 * without a setState-in-effect cascade. `read` must return a stable primitive.
 */
export function useClientValue<T>(read: () => T, server: T, subscribe: (cb: () => void) => () => void = noop): T {
  return useSyncExternalStore(subscribe, read, () => server);
}
