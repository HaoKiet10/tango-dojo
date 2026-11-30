import { useLayoutEffect, useState } from "react";
import type { Route } from "../lib/useHashRoute";
import { NAV, NavIcon } from "./nav";

/** Inputs that bring up the phone keyboard (not checkboxes, radios or buttons). */
const NO_KEYBOARD = new Set(["checkbox", "radio", "button", "submit", "reset", "range", "color", "file", "image"]);
const typesText = (el: EventTarget | null) =>
  el instanceof HTMLTextAreaElement || (el instanceof HTMLInputElement && !NO_KEYBOARD.has(el.type));

/** True while a text box has focus: on a phone the keyboard is up then. */
function useTyping(): boolean {
  const [typing, setTyping] = useState(() => typesText(document.activeElement));
  // A layout effect: it listens before an answer box focuses itself in its own (passive) effect.
  useLayoutEffect(() => {
    const onIn = (e: FocusEvent) => setTyping(typesText(e.target));
    const onOut = (e: FocusEvent) => setTyping(typesText(e.relatedTarget));
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => { document.removeEventListener("focusin", onIn); document.removeEventListener("focusout", onOut); };
  }, []);
  return typing;
}

/**
 * Phone-only bottom tab bar (hidden from 640px, where the links sit in the top bar).
 * Hidden while typing: iOS lifts a fixed bar above the keyboard, where it would cover the question.
 */
export function TabBar({ route }: { route: Route }) {
  const typing = useTyping();
  return (
    <nav aria-label="Thanh tab"
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] sm:hidden ${typing ? "hidden" : ""}`}>
      <div className="grid h-14 grid-cols-5">
        {NAV.map(n => {
          const on = route === n.route;
          return (
            <a key={n.route} href={`#/${n.route}`} aria-current={on ? "page" : undefined}
              className={`flex flex-col items-center justify-center gap-0.5 border-t-2 text-xs no-underline ${on ? "border-ink text-ink" : "border-transparent text-muted"}`}>
              <NavIcon route={n.route} />
              {n.label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
