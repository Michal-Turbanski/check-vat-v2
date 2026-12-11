import { useSyncExternalStore } from "react";
import { todayIsoDate } from "./date";

const subscribe = () => () => {};

/**
 * Today's date as YYYY-MM-DD, resolved in the browser. During prerendering
 * it returns an empty string, so the static HTML never bakes in the build date.
 */
export function useToday(): string {
  return useSyncExternalStore(subscribe, todayIsoDate, () => "");
}
