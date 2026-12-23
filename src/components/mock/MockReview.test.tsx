import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { fixturePaper } from "../../test/mockFixture";
import { MockReview } from "./MockReview";

const items = () => within(screen.getByTestId("mock-review")).queryAllByTestId("review-item");

test("the filter shows only wrong and unanswered questions, then all again", async () => {
  render(<MockReview paper={fixturePaper()} answers={{ t1: 0, t2: 0, t4: 1 }} onBack={() => {}} />);
  const filter = screen.getByRole("group", { name: "Lọc câu" });
  expect(within(filter).getByRole("button", { name: "Tất cả" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  expect(items()).toHaveLength(4);
  await userEvent.click(within(filter).getByRole("button", { name: "Câu sai" }));
  expect(items().map((i) => i.textContent)).toEqual([
    expect.stringContaining("Câu 2"),
    expect.stringContaining("Câu 3"),
  ]);
  await userEvent.click(within(filter).getByRole("button", { name: "Tất cả" }));
  expect(items()).toHaveLength(4);
});

test("with nothing wrong, the filter says so", async () => {
  render(
    <MockReview
      paper={fixturePaper()}
      answers={{ t1: 0, t2: 1, t3: 0, t4: 1 }}
      onBack={() => {}}
    />,
  );
  await userEvent.click(screen.getByRole("button", { name: "Câu sai" }));
  expect(items()).toHaveLength(0);
  expect(screen.getByTestId("mock-review")).toHaveTextContent("Không có câu sai nào");
});
