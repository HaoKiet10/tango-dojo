import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { GoalControl } from "./GoalControl";

function Harness({ start, seen }: { start: number; seen: number[] }) {
  const [goal, setGoal] = useState(start);
  return (
    <GoalControl
      goal={goal}
      onChange={(g) => {
        seen.push(g);
        setGoal(g);
      }}
    />
  );
}
const box = () => screen.getByRole("spinbutton", { name: "Số câu mỗi ngày" });

test("the preset chips set the goal and show which one is current", async () => {
  const seen: number[] = [];
  render(<Harness start={20} seen={seen} />);
  expect(screen.getByRole("button", { name: "20 câu" })).toHaveAttribute("aria-pressed", "true");
  await userEvent.click(screen.getByRole("button", { name: "40 câu" }));
  expect(seen).toEqual([40]);
  expect(box()).toHaveValue(40);
});

test("− and + step to the next multiple of 5 and stay within 5–200", async () => {
  const seen: number[] = [];
  const { unmount } = render(<Harness start={33} seen={seen} />);
  await userEvent.click(screen.getByRole("button", { name: "Tăng" }));
  expect(seen.at(-1)).toBe(35);
  await userEvent.click(screen.getByRole("button", { name: "Giảm" }));
  expect(seen.at(-1)).toBe(30);
  unmount();
  render(<Harness start={5} seen={seen} />);
  await userEvent.click(screen.getByRole("button", { name: "Giảm" }));
  expect(box()).toHaveValue(5);
});

test("a typed goal is applied on blur, clamped, and nonsense keeps the old goal", async () => {
  const seen: number[] = [];
  render(<Harness start={20} seen={seen} />);
  await userEvent.clear(box());
  await userEvent.type(box(), "33");
  fireEvent.blur(box());
  expect(seen.at(-1)).toBe(33);
  expect(screen.queryByRole("button", { pressed: true })).toBeNull();
  await userEvent.clear(box());
  await userEvent.type(box(), "999{Enter}");
  expect(seen.at(-1)).toBe(200);
  await userEvent.clear(box());
  fireEvent.blur(box());
  expect(box()).toHaveValue(200);
  expect(seen.at(-1)).toBe(200);
});

test("+ at 200 stays 200", async () => {
  const seen: number[] = [];
  render(<Harness start={200} seen={seen} />);
  await userEvent.click(screen.getByRole("button", { name: "Tăng" }));
  expect(box()).toHaveValue(200);
});

test("the mouse wheel over the focused goal box scrolls the page instead of changing the goal", async () => {
  const seen: number[] = [];
  render(<Harness start={20} seen={seen} />);
  box().focus();
  fireEvent.wheel(box(), { deltaY: -100 });
  expect(box()).not.toHaveFocus();
  expect(seen).toEqual([]);
  expect(box()).toHaveValue(20);
});

test("a half-typed goal is dropped, not saved, when the wheel leaves the box", async () => {
  const seen: number[] = [];
  render(<Harness start={20} seen={seen} />);
  await userEvent.clear(box());
  await userEvent.type(box(), "1");
  fireEvent.wheel(box(), { deltaY: 100 });
  expect(seen).toEqual([]);
  expect(box()).toHaveValue(20);
});
