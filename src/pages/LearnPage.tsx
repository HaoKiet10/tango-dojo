import { useEffect, useState } from "react";
import { PageTitle } from "../components/PageTitle";
import { Segmented } from "../components/Segmented";
import { SettingsSheet } from "../components/SettingsSheet";
import { SheetButton } from "../components/SettingsSummary";
import type { LearnPart } from "../lib/useHashRoute";
import { LEVEL_LABELS } from "../components/labels";
import type { LevelFilter } from "../lib/progress";
import {
  GrammarLevelControls,
  GrammarPage,
  loadGrammarLevel,
  saveGrammarLevel,
} from "./GrammarPage";
import {
  KanaControls,
  KanaPage,
  kanaSummary,
  loadKanaSettings,
  saveKanaSettings,
  type KanaSettings,
} from "./KanaPage";

const KEY = "tango-dojo:learn";
const PARTS: { value: LearnPart; text: string }[] = [
  { value: "grammar", text: "Ngữ pháp 文法" },
  { value: "kana", text: "Kana かな" },
];
const saved = (): LearnPart => {
  try {
    return localStorage.getItem(KEY) === "kana" ? "kana" : "grammar";
  } catch {
    return "grammar";
  }
};

/** Học: the grammar reference and the kana drills, one tab, a switch between them. Remembers the last part. */
export function LearnPage({ part }: { part?: LearnPart }) {
  const [chosen, setChosen] = useState<LearnPart>(() => part ?? saved());
  // A part from the link (#/kana, #/learn/kana) counts as used: adopt it, so tapping Học keeps it.
  if (part && part !== chosen) setChosen(part);
  const shown = part ?? chosen;
  useEffect(() => {
    try {
      localStorage.setItem(KEY, shown);
    } catch {
      /* storage blocked: just don't remember */
    }
  }, [shown]);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [kana, setKana] = useState<KanaSettings>(loadKanaSettings);
  const changeKana = (p: Partial<KanaSettings>) =>
    setKana((k) => {
      const n = { ...k, ...p };
      saveKanaSettings(n);
      return n;
    });
  const [grammarLevel, setGrammarLevel] = useState<LevelFilter>(loadGrammarLevel);
  const changeGrammarLevel = (l: LevelFilter) => {
    setGrammarLevel(l);
    saveGrammarLevel(l);
  };
  const pick = (p: LearnPart) => {
    setChosen(p);
    window.location.hash = "#/learn/" + p;
  };
  // Every Học choice in one place: the part, then that part's own choices (Ngữ pháp's level too; only its search stays with the list).
  const controls = (
    <div className="flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2">
      <Segmented label="Phần" value={shown} onChange={pick} options={PARTS} />
      {shown === "grammar" && (
        <GrammarLevelControls level={grammarLevel} onChange={changeGrammarLevel} />
      )}
      {shown === "kana" && <KanaControls settings={kana} onChange={changeKana} />}
    </div>
  );
  return (
    <>
      <PageTitle>Học 学習</PageTitle>
      {/* The same picker as Luyện tập: a summary button and bottom sheet on a phone, the chips inline from 640px. */}
      <SheetButton
        testId="learn-summary"
        onOpen={() => setSheetOpen(true)}
        text={
          shown === "grammar"
            ? `Ngữ pháp 文法 · ${LEVEL_LABELS[grammarLevel]}`
            : `Kana · ${kanaSummary(kana)}`
        }
      />
      <SettingsSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title="Học 学習"
        label="Học"
      >
        {controls}
      </SettingsSheet>
      <div className="hidden sm:block">{controls}</div>
      <div className="mt-3">
        {shown === "grammar" ? (
          <GrammarPage embedded level={grammarLevel} />
        ) : (
          <KanaPage embedded settings={kana} onSettings={changeKana} />
        )}
      </div>
    </>
  );
}
