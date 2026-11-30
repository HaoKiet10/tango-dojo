import { useState } from "react";
import { PageTitle } from "../components/PageTitle";
import { Segmented } from "../components/Segmented";
import type { LearnPart } from "../lib/useHashRoute";
import { GrammarPage } from "./GrammarPage";
import { KanaPage } from "./KanaPage";

const KEY = "tango-dojo:learn";
const saved = (): LearnPart => {
  try { return localStorage.getItem(KEY) === "kana" ? "kana" : "grammar"; } catch { return "grammar"; }
};

/** Học: the grammar reference and the kana drills, one tab, a switch between them. Remembers the last part. */
export function LearnPage({ part }: { part?: LearnPart }) {
  const [chosen, setChosen] = useState<LearnPart>(() => part ?? saved());
  const shown = part ?? chosen;
  const pick = (p: LearnPart) => {
    setChosen(p);
    try { localStorage.setItem(KEY, p); } catch { /* storage blocked: just don't remember */ }
    window.location.hash = "#/learn/" + p;
  };
  return (
    <>
      <PageTitle>Học 学習</PageTitle>
      <Segmented label="Phần" value={shown} onChange={pick} tall
        options={[{ value: "grammar", text: "Ngữ pháp 文法" }, { value: "kana", text: "Kana かな" }]} />
      <div className="mt-2">{shown === "grammar" ? <GrammarPage embedded /> : <KanaPage embedded />}</div>
    </>
  );
}
