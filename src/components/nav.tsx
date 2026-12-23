import type { Route } from "../lib/useHashRoute";

export const NAV: { route: Route; label: string; title: string }[] = [
  { route: "practice", label: "Luyện tập", title: "Luyện tập 練習" },
  { route: "learn", label: "Học", title: "Học 学習" },
  { route: "mock", label: "Thi thử", title: "Thi thử 模擬試験" },
  { route: "progress", label: "Tiến độ", title: "Tiến độ 進捗" },
  { route: "settings", label: "Cài đặt", title: "Cài đặt 設定" },
];

/** 20px outline icons, 1.5px stroke. */
export function NavIcon({ route }: { route: Route }) {
  const common = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (route === "practice")
    return (
      <svg {...common}>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </svg>
    );
  if (route === "settings")
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" />
      </svg>
    );
  if (route === "learn")
    return (
      <svg {...common}>
        <path d="M12 6c-2-1.5-5-2-8-1.5v14c3-.5 6 0 8 1.5M12 6c2-1.5 5-2 8-1.5v14c-3-.5-6 0-8 1.5M12 6v14" />
      </svg>
    );
  if (route === "mock")
    return (
      <svg {...common}>
        <circle cx="12" cy="13" r="8" />
        <path d="M12 9v4l2.5 2.5M10 2h4M12 2v3" />
      </svg>
    );
  if (route === "progress")
    return (
      <svg {...common}>
        <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
      </svg>
    );
  return (
    <svg {...common}>
      <path d="M5 7h9M9.5 4v3M7 7c0 5 4 9 9 10M13 7c-1 5-5 9-8 10" />
      <path d="M15 21l3-8 3 8M16 18h4" />
    </svg>
  );
}
