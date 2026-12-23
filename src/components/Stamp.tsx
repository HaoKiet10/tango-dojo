/** A hanko-style stamp: a kanji in a vermilion circle (the seal colour means "mark"). */
export function Stamp({
  kanji,
  size = "sm",
  press = false,
}: {
  kanji: string;
  size?: "sm" | "lg";
  press?: boolean;
}) {
  return (
    <span
      data-testid="stamp"
      role="img"
      aria-label={`Con dấu ${kanji}`}
      className={`inline-flex shrink-0 items-center justify-center rounded-full border-2 border-seal font-jp font-semibold leading-none text-seal ${
        size === "lg" ? "h-14 w-14 text-3xl" : "h-8 w-8 text-lg"
      } ${press ? "stamp-in" : ""}`}
    >
      {kanji}
    </span>
  );
}
