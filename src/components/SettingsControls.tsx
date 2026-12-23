import type { Mode, Settings } from "../lib/progress";
import { availableModes } from "../lib/question";
import { Segmented } from "./Segmented";
import { DECK_LABELS, LEVEL_LABELS, MODE_LABELS } from "./labels";

/** Only what the deck has at that level: its practice types (plus Hỗn hợp). */
const modesFor = (s: Settings): Mode[] => ["mixed", ...availableModes(s.deck, s.level)];
const LEVELS: Settings["level"][] = ["5", "4", "3", "both"];

export function SettingsControls({
  settings,
  onChange,
}: {
  settings: Settings;
  onChange: (p: Partial<Settings>) => void;
}) {
  return (
    // Phone (inside the sheet): stacked. From 640px: deck · level · sound on one row, practice types as a 4-column grid below.
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2">
      <Segmented
        label="Bộ thẻ"
        value={settings.deck}
        onChange={(deck) => onChange({ deck })}
        options={(["kanji", "vocab", "grammar", "reading"] as const).map((v) => ({
          value: v,
          text: DECK_LABELS[v].full,
        }))}
      />
      <Segmented
        label="Cấp độ"
        value={settings.level}
        onChange={(level) => onChange({ level })}
        options={LEVELS.map((v) => ({ value: v, text: LEVEL_LABELS[v] }))}
      />
      <div className="min-w-0 sm:order-last sm:basis-full">
        <Segmented
          label="Dạng bài"
          value={settings.mode}
          onChange={(mode) => onChange({ mode })}
          grid
          options={modesFor(settings).map((v) => ({ value: v, text: MODE_LABELS[v].vi }))}
        />
      </div>
    </div>
  );
}
