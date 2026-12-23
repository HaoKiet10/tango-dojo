import { useEffect, useRef } from "react";
import { TabBar } from "./components/TabBar";
import { TopBar } from "./components/TopBar";
import { useHashRoute } from "./lib/useHashRoute";
import { useSettings } from "./lib/useSettings";
import { LearnPage } from "./pages/LearnPage";
import { MockPage } from "./pages/MockPage";
import { PracticePage } from "./pages/PracticePage";
import { ProgressPage } from "./pages/ProgressPage";
import { SettingsPage } from "./pages/SettingsPage";

export default function App() {
  const [route, , part] = useHashRoute();
  const [settings, setSettings] = useSettings();
  const scroller = useRef<HTMLDivElement>(null);
  // Each tab starts at the top (the phone's scrolling area is kept across tabs).
  useEffect(() => {
    if (scroller.current) scroller.current.scrollTop = 0;
    window.scrollTo?.(0, 0);
  }, [route]);
  return (
    // Phone: one screen-tall frame (top bar · scrolling middle · Tiếp row · tab bar). The bars are rows of
    // the layout, not floating, so the keyboard can't lift them over the question. From 640px: a normal page.
    <div className="flex h-dvh flex-col sm:block sm:h-auto sm:min-h-dvh">
      <TopBar route={route} />
      <div
        ref={scroller}
        data-testid="scroller"
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain sm:overflow-visible"
      >
        <main className="mx-auto max-w-[720px] px-4 pb-6 sm:px-6 sm:pb-10">
          {route === "practice" && <PracticePage settings={settings} onSettings={setSettings} />}
          {route === "learn" && <LearnPage part={part} />}
          {route === "mock" && <MockPage goal={settings.goal} />}
          {route === "progress" && <ProgressPage />}
          {route === "settings" && <SettingsPage settings={settings} onSettings={setSettings} />}
        </main>
      </div>
      <div id="next-slot" className="shrink-0 sm:hidden" />
      <TabBar route={route} />
    </div>
  );
}
