/**
 * Japanese text where ［…］ marks the underlined part (as in the exam). Line breaks are kept, and each
 * answer blank (＿＿, ＿★＿) stays on one line: Japanese may wrap between any two characters.
 */
export function MarkedText({ text, className = "" }: { text: string; className?: string }) {
  const parts = text.split(/(［[^］]*］|＿★＿|＿＿)/);
  return (
    <span className={`whitespace-pre-line font-jp ${className}`}>
      {parts.map((p, i) =>
        p.startsWith("［") ? (
          <u key={i} className="underline-offset-4">
            {p.slice(1, -1)}
          </u>
        ) : p === "＿＿" || p === "＿★＿" ? (
          <span key={i} className="whitespace-nowrap">
            {p}
          </span>
        ) : (
          p
        ),
      )}
    </span>
  );
}
