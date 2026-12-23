import { useCallback, useEffect, useState } from "react";

export type Route = "practice" | "learn" | "mock" | "progress" | "settings";
export type LearnPart = "grammar" | "kana";
const ROUTES: readonly Route[] = ["practice", "learn", "mock", "progress", "settings"];

/**
 * `#/learn/kana` → learn + kana. The old `#/grammar` and `#/kana` links (from before Học) open their
 * part of Học; anything unknown opens practice.
 */
export function parseHash(hash: string): { route: Route; part?: LearnPart } {
  const [head, sub] = hash.replace(/^#\/?/, "").split("/");
  if (head === "grammar" || head === "kana") return { route: "learn", part: head };
  if (head === "learn")
    return { route: "learn", part: sub === "grammar" || sub === "kana" ? sub : undefined };
  return { route: ROUTES.includes(head as Route) ? (head as Route) : "practice" };
}

export function useHashRoute(): [Route, (r: Route) => void, LearnPart | undefined] {
  const [state, setState] = useState(() => parseHash(window.location.hash));
  useEffect(() => {
    const onChange = () => setState(parseHash(window.location.hash));
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  const go = useCallback((r: Route) => {
    window.location.hash = "#/" + r;
    setState({ route: r });
  }, []);
  return [state.route, go, state.part];
}
