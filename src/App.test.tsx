import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

const h1 = () => screen.getByRole("heading", { level: 1 });
const tabs = () => within(screen.getByRole("navigation", { name: "Thanh tab" }));

test("renders the product name and an h1", () => {
  render(<App />);
  expect(screen.getByText("Tango Dojo")).toBeInTheDocument();
  expect(h1()).toBeInTheDocument();
});

test("defaults to the practice page", () => {
  render(<App />);
  expect(h1()).toHaveTextContent("Luyện tập 練習");
});

test("tab click changes route and h1", async () => {
  render(<App />);
  await userEvent.click(tabs().getByRole("link", { name: "Tiến độ" }));
  expect(window.location.hash).toBe("#/progress");
  expect(h1()).toHaveTextContent("Tiến độ 進捗");
  await userEvent.click(tabs().getByRole("link", { name: "Học" }));
  expect(h1()).toHaveTextContent("Học 学習");
  expect(tabs().getByRole("link", { name: "Học" })).toHaveAttribute("aria-current", "page");
});

test("unknown hash falls back to practice", () => {
  window.location.hash = "#/nope";
  render(<App />);
  expect(h1()).toHaveTextContent("Luyện tập 練習");
});

test("hash change from outside switches page", () => {
  render(<App />);
  act(() => {
    window.location.hash = "#/progress";
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  });
  expect(h1()).toHaveTextContent("Tiến độ 進捗");
});

test("the Thi thử tab opens the mock tests", async () => {
  render(<App />);
  await userEvent.click(tabs().getByRole("link", { name: "Thi thử" }));
  expect(h1()).toHaveTextContent("Thi thử 模擬試験");
  expect(screen.getByTestId("mock-list")).toBeInTheDocument();
});

describe("tabs: Học and Cài đặt", () => {
  const go = (hash: string) =>
    act(() => {
      window.location.hash = hash;
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    });

  test("the five tabs", () => {
    render(<App />);
    expect(
      tabs()
        .getAllByRole("link")
        .map((a) => a.textContent),
    ).toEqual(["Luyện tập", "Học", "Thi thử", "Tiến độ", "Cài đặt"]);
  });

  test("old #/kana and #/grammar links open their part of Học", () => {
    render(<App />);
    go("#/kana");
    expect(h1()).toHaveTextContent("Học 学習");
    expect(
      within(screen.getByRole("group", { name: "Phần" })).getByRole("button", {
        name: "Kana かな",
      }),
    ).toHaveAttribute("aria-pressed", "true");
    expect(tabs().getByRole("link", { name: "Học" })).toHaveAttribute("aria-current", "page");
    go("#/grammar");
    expect(
      within(screen.getByRole("group", { name: "Phần" })).getByRole("button", {
        name: "Ngữ pháp 文法",
      }),
    ).toHaveAttribute("aria-pressed", "true");
    expect(screen.getAllByTestId("grammar-row").length).toBeGreaterThan(0);
  });

  test("#/settings opens Cài đặt", () => {
    render(<App />);
    go("#/settings");
    expect(h1()).toHaveTextContent("Cài đặt 設定");
  });
});
