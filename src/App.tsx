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
  return (
    <div className="min-h-dvh">
      <TopBar route={route} />
      <main className="mx-auto max-w-[720px] px-4 pb-[calc(56px+env(safe-area-inset-bottom)+var(--next-space,0px)+16px)] sm:px-6 sm:pb-10">
        {route === "practice" && <PracticePage settings={settings} onSettings={setSettings} />}
        {route === "learn" && <LearnPage key={part ?? "saved"} part={part} />}
        {route === "mock" && <MockPage goal={settings.goal} />}
        {route === "progress" && <ProgressPage />}
        {route === "settings" && <SettingsPage settings={settings} onSettings={setSettings} />}
      </main>
      <TabBar route={route} />
    </div>
  );
}
