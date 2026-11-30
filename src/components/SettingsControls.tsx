import type { Mode, Settings } from "../lib/progress";
import { availableModes } from "../lib/question";
import { GOAL_CHOICES } from "../lib/tuning";
import { Segmented } from "./Segmented";
import { DECK_LABELS, LEVEL_LABELS, MODE_LABELS } from "./labels";

/** Only what the deck has: its practice types (plus Hỗn hợp), and no N5 for vocab yet. */
const modesFor = (deck: Settings["deck"]): Mode[] => ["mixed", ...availableModes(deck)];
const levelsFor = (deck: Settings["deck"]): Settings["level"][] =>
  deck === "vocab" || deck === "reading" ? ["4", "3", "both"] : ["5", "4", "3", "both"];

export function SettingsControls({ settings, onChange }: { settings: Settings; onChange: (p: Partial<Settings>) => void }) {
  return (
    // Phone (inside the sheet): stacked. From 640px: deck · level · sound on one row, practice types as a 4-column grid below.
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2">
      <Segmented label="Bộ thẻ" value={settings.deck} onChange={deck => onChange({ deck })}
        options={(["kanji", "vocab", "grammar", "reading"] as const).map(v => ({ value: v, text: DECK_LABELS[v].full }))} />
      <Segmented label="Cấp độ" value={settings.level} onChange={level => onChange({ level })}
        options={levelsFor(settings.deck).map(v => ({ value: v, text: LEVEL_LABELS[v] }))} />
      <Segmented label="Mục tiêu mỗi ngày" value={String(settings.goal)} onChange={g => onChange({ goal: Number(g) })}
        options={GOAL_CHOICES.map(g => ({ value: String(g), text: `${g} câu` }))} />
      <div className="min-w-0 sm:order-last sm:basis-full">
        <Segmented label="Dạng bài" value={settings.mode} onChange={mode => onChange({ mode })} grid
          options={modesFor(settings.deck).map(v => ({ value: v, text: MODE_LABELS[v].vi }))} />
      </div>
      <label className="flex min-h-11 items-center gap-3 text-sm sm:ml-2">
        <button type="button" role="switch" aria-checked={settings.sound} aria-label="Âm thanh 音"
          onClick={() => onChange({ sound: !settings.sound })}
          className={`relative h-6 w-10 rounded-full transition-colors ${settings.sound ? "bg-primary" : "bg-control"}`}>
          <span className={`absolute top-1 h-4 w-4 rounded-full bg-on-primary transition-transform ${settings.sound ? "translate-x-5" : "translate-x-1"} left-0`} />
        </button>
        <span aria-hidden="true">Âm thanh 音</span>
      </label>
    </div>
  );
}
