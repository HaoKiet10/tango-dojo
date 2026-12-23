import { render } from "@testing-library/react";
import { MarkedText } from "./MarkedText";

test("each blank, including the ★ blank, stays on one line", () => {
  const { container } = render(
    <MarkedText text="この 写真を ＿＿ ＿＿ ＿★＿ ＿＿ 思い出します。" />,
  );
  const blanks = [...container.querySelectorAll(".whitespace-nowrap")].map((e) => e.textContent);
  expect(blanks).toEqual(["＿＿", "＿＿", "＿★＿", "＿＿"]);
});

test("［…］ is underlined", () => {
  const { container } = render(<MarkedText text="あしたは ［しけん］です。" />);
  expect(container.querySelector("u")?.textContent).toBe("しけん");
});
