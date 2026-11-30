import { useEffect, useState } from "react";
import { PageTitle } from "../components/PageTitle";
import { Segmented } from "../components/Segmented";
import { SettingsSheet } from "../components/SettingsSheet";
import { SheetButton } from "../components/SettingsSummary";
import type { LearnPart } from "../lib/useHashRoute";
import { GrammarPage } from "./GrammarPage";
import { KanaPage } from "./KanaPage";

const KEY = "tango-dojo:learn";
const PARTS: { value: LearnPart; text: string }[] = [{ value: "grammar", text: "Ngữ pháp 文法" }, { value: "kana", text: "Kana かな" }];
const saved = (): LearnPart => {
  try { return localStorage.getItem(KEY) === "kana" ? "kana" : "grammar"; } catch { return "grammar"; }
};

/** Học: the grammar reference and the kana drills, one tab, a switch between them. Remembers the last part. */
export function LearnPage({ part }: { part?: LearnPart }) {
  const [chosen, setChosen] = useState<LearnPart>(() => part ?? saved());
  // A part from the link (#/kana, #/learn/kana) counts as used: adopt it, so tapping Học keeps it.
  if (part && part !== chosen) setChosen(part);
  const shown = part ?? chosen;
  useEffect(() => {
    try { localStorage.setItem(KEY, shown); } catch { /* storage blocked: just don't remember */ }
  }, [shown]);
  const [sheetOpen, setSheetOpen] = useState(false);
  const pick = (p: LearnPart) => {
    setChosen(p);
    setSheetOpen(false);
    window.location.hash = "#/learn/" + p;
  };
  return (
    <>
      <PageTitle>Học 学習</PageTitle>
      {/* The same picker as Luyện tập: a summary button and bottom sheet on a phone, the chips inline from 640px. */}
      <SheetButton testId="learn-summary" onOpen={() => setSheetOpen(true)} text={PARTS.find(p => p.value === shown)!.text} />
      <SettingsSheet open={sheetOpen} onClose={() => setSheetOpen(false)} title="Phần 部分" label="Phần">
        <Segmented label="Phần" value={shown} onChange={pick} options={PARTS} />
      </SettingsSheet>
      <div className="hidden sm:block"><Segmented label="Phần" value={shown} onChange={pick} options={PARTS} /></div>
      <div className="mt-2">{shown === "grammar" ? <GrammarPage embedded /> : <KanaPage embedded />}</div>
    </>
  );
}
