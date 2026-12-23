import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useSettings } from "../lib/useSettings";
import { SettingsPage } from "./SettingsPage";

function Harness() {
  const [s, set] = useSettings();
  return <SettingsPage settings={s} onSettings={set} />;
}
const stored = () => JSON.parse(localStorage.getItem("tango-dojo:settings") ?? "{}");

test("the goal and the sound switch are set here and saved", async () => {
  render(<Harness />);
  await userEvent.click(screen.getByRole("button", { name: "40 câu" }));
  expect(stored().goal).toBe(40);
  await userEvent.click(screen.getByRole("button", { name: "Tăng" }));
  expect(stored().goal).toBe(45);
  await userEvent.click(screen.getByRole("switch", { name: "Đọc tiếng Nhật khi trả lời" }));
  expect(stored().sound).toBe(false);
  expect(
    screen.getByText("Đổi mục tiêu không ảnh hưởng tới con dấu của những ngày trước."),
  ).toBeInTheDocument();
});

test("reset clears word progress but keeps stamps; cancel does nothing", async () => {
  localStorage.setItem(
    "tango-dojo:v1",
    JSON.stringify({
      version: 1,
      items: { "v:歴史": { right: 2, wrong: 1, lastSeen: 1 } },
      bestStreak: 2,
    }),
  );
  localStorage.setItem(
    "tango-dojo:days",
    JSON.stringify([{ day: "2026-11-29", answers: 20, kanji: [], stamp: "会" }]),
  );
  render(<Harness />);
  const confirm = vi.spyOn(window, "confirm").mockReturnValueOnce(false).mockReturnValueOnce(true);
  await userEvent.click(screen.getByRole("button", { name: "Xóa toàn bộ tiến độ" }));
  expect(JSON.parse(localStorage.getItem("tango-dojo:v1")!).items).toHaveProperty("v:歴史");
  await userEvent.click(screen.getByRole("button", { name: "Xóa toàn bộ tiến độ" }));
  expect(confirm).toHaveBeenLastCalledWith(
    "Xóa toàn bộ tiến độ đã lưu? (Con dấu và cấp được giữ lại.)",
  );
  expect(JSON.parse(localStorage.getItem("tango-dojo:v1")!).items).toEqual({});
  expect(JSON.parse(localStorage.getItem("tango-dojo:days")!)).toHaveLength(1);
  confirm.mockRestore();
});
