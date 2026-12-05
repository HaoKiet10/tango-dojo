import { useCallback, useState } from "react";
import { loadSettings, saveSettings, type Settings } from "./progress";
import { availableModes } from "./question";

/**
 * Keep settings to combinations that have content: a mode the deck (at that level) doesn't offer falls
 * back to mixed. Từ vựng at N5 offers only its JLPT types.
 */
function fit(s: Settings): Settings {
  const next = { ...s };
  if (next.mode !== "mixed" && !availableModes(next.deck, next.level).includes(next.mode)) next.mode = "mixed";
  return next;
}

/** Settings persisted to storage. */
export function useSettings(): [Settings, (patch: Partial<Settings>) => void] {
  const [settings, setSettings] = useState<Settings>(() => fit(loadSettings()));
  const update = useCallback((patch: Partial<Settings>) => {
    setSettings(prev => {
      const next = fit({ ...prev, ...patch });
      saveSettings(next);
      return next;
    });
  }, []);
  return [settings, update];
}
