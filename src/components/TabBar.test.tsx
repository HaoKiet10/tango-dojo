import { fireEvent, render, screen } from "@testing-library/react";
import { TabBar } from "./TabBar";

const bar = () => screen.getByRole("navigation", { name: "Thanh tab", hidden: true });

test("the tab bar hides while a text box has focus (the phone keyboard would push it up over the question)", () => {
  render(<><input aria-label="Trả lời" /><input type="checkbox" aria-label="hộp" /><TabBar route="practice" /></>);
  expect(bar()).not.toHaveClass("hidden");
  fireEvent.focusIn(screen.getByLabelText("Trả lời"));
  expect(bar()).toHaveClass("hidden");
  fireEvent.focusOut(screen.getByLabelText("Trả lời"));
  expect(bar()).not.toHaveClass("hidden");
  fireEvent.focusIn(screen.getByLabelText("hộp"));       // a checkbox brings up no keyboard
  expect(bar()).not.toHaveClass("hidden");
});
