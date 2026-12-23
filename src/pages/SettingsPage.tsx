import { GoalControl } from "../components/GoalControl";
import { PageTitle } from "../components/PageTitle";
import { emptyProgress, saveProgress, type Settings } from "../lib/progress";

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mt-4 rounded-card border border-line bg-surface p-4">
    <h2 className="m-0 mb-3 text-base font-semibold">{title}</h2>
    {children}
  </section>
);

/** Cài đặt: settings that apply to the whole app — the daily goal, sound, and resetting progress. */
export function SettingsPage({
  settings,
  onSettings,
}: {
  settings: Settings;
  onSettings: (p: Partial<Settings>) => void;
}) {
  const reset = () => {
    if (!window.confirm("Xóa toàn bộ tiến độ đã lưu? (Con dấu và cấp được giữ lại.)")) return;
    saveProgress(emptyProgress()); // word progress only; the day log (stamps, rank) is kept on purpose
  };
  return (
    <>
      <PageTitle>Cài đặt 設定</PageTitle>
      <Section title="Mục tiêu mỗi ngày · 一日の目標">
        <GoalControl goal={settings.goal} onChange={(goal) => onSettings({ goal })} />
        <p className="m-0 mt-3 text-xs text-muted">
          Đổi mục tiêu không ảnh hưởng tới con dấu của những ngày trước.
        </p>
      </Section>
      <Section title="Âm thanh · 音">
        <label className="flex min-h-11 items-center gap-3 text-sm">
          {/* A 44px hit area around the 24px track. */}
          <button
            type="button"
            role="switch"
            aria-checked={settings.sound}
            aria-label="Đọc tiếng Nhật khi trả lời"
            onClick={() => onSettings({ sound: !settings.sound })}
            className="flex min-h-11 min-w-11 items-center"
          >
            <span
              aria-hidden="true"
              className={`relative block h-6 w-10 rounded-full transition-colors ${settings.sound ? "bg-primary" : "bg-control"}`}
            >
              <span
                className={`absolute left-0 top-1 h-4 w-4 rounded-full bg-on-primary transition-transform ${settings.sound ? "translate-x-5" : "translate-x-1"}`}
              />
            </span>
          </button>
          <span aria-hidden="true">Đọc tiếng Nhật khi trả lời</span>
        </label>
      </Section>
      <Section title="Dữ liệu · データ">
        <p className="m-0 text-sm text-muted">
          Xóa kết quả học từng chữ. Con dấu, chuỗi ngày và cấp võ đường được giữ lại.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-3 min-h-11 rounded-control border border-line px-4 text-sm"
        >
          Xóa toàn bộ tiến độ
        </button>
      </Section>
    </>
  );
}
