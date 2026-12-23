import type { Settings } from "../lib/progress";
import { DECK_LABELS, LEVEL_LABELS, MODE_LABELS } from "./labels";

/** Phone only: one button that names the current settings and opens the sheet. */
export function SettingsSummary({ settings, onOpen }: { settings: Settings; onOpen: () => void }) {
  return (
    <SheetButton
      testId="settings-summary"
      onOpen={onOpen}
      text={`${DECK_LABELS[settings.deck].short} · ${LEVEL_LABELS[settings.level]} · ${MODE_LABELS[settings.mode].vi}`}
    />
  );
}

/** Phone only: a full-width button showing the current choice, which opens a bottom sheet. */
export function SheetButton({
  text,
  onOpen,
  testId,
}: {
  text: string;
  onOpen: () => void;
  testId: string;
}) {
  return (
    <button
      type="button"
      data-testid={testId}
      onClick={onOpen}
      aria-haspopup="dialog"
      className="flex min-h-11 w-full items-center justify-between rounded-card border border-line bg-surface px-4 text-left text-sm sm:hidden"
    >
      <span className="min-w-0 truncate">{text}</span>
      <span aria-hidden="true" className="ml-2 shrink-0 text-muted">
        ▾
      </span>
    </button>
  );
}
