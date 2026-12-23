/** Words that can both be right in the same blank, so Điền chỗ trống never offers one as a wrong answer for the other. */
export const NEAR_SYNONYMS: readonly (readonly string[])[] = [
  ["支度", "用意", "準備"], ["妻", "家内"], ["夫", "ご主人"], ["講義", "授業"], ["辞典", "辞書"],
  ["終わり", "最後"], ["初め", "最初"], ["小鳥", "鳥"], ["赤ちゃん", "赤ん坊"], ["自動車", "車"],
  ["飛行場", "空港"], ["会場", "場所"], ["贈り物", "お祝い", "お土産"], ["急行", "特急"],
  ["産業", "工業"], ["森", "林"], ["警官", "警察"],
  ["大事", "大切"], ["結構", "大丈夫"], ["嫌", "嫌い"],
  ["最も", "一番"], ["絶対に", "決して"], ["別に", "特に"], ["急に", "突然"],
  ["大分", "随分", "非常に", "少し", "本当に"],
  ["済む", "終わる"], ["尋ねる", "聞く", "伺う"], ["眠る", "寝る"],
  ["向かう", "行く", "参る", "伺う", "来る"], ["召し上がる", "食べる", "飲む", "頂く"],
  ["申し上げる", "言う", "話す"], ["差し上げる", "渡す", "与える", "送る"], ["払う", "支払う"],
  ["死ぬ", "亡くなる"], ["移る", "引っ越す"],
];

/** The words that share a group with this one (never the word itself). */
export const nearSynonyms = (word: string): ReadonlySet<string> =>
  new Set(NEAR_SYNONYMS.filter(g => g.includes(word)).flat().filter(w => w !== word));
