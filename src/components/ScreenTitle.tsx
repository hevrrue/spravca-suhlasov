import { useEffect, useRef } from "react";
import { useLanguage } from "../i18n/LanguageContext";

// On the very first screen the browser starts at the top of the page by itself,
// so focus is moved only after the user has navigated to another screen.
let isFirstScreen = true;

export default function ScreenTitle({ children }: { children: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { lang, t } = useLanguage();
  const previousLang = useRef(lang);

  useEffect(() => {
    document.title = `${children} – ${t.appName}`;
    if (isFirstScreen) {
      isFirstScreen = false;
      return;
    }
    // Switching the language changes the title text too, but it is not a new
    // screen: keep the focus on the language switch.
    if (previousLang.current !== lang) {
      previousLang.current = lang;
      return;
    }
    // Move keyboard and screen reader focus to the new screen's title,
    // so the user knows that the screen has changed.
    ref.current?.focus();
  }, [children, lang, t.appName]);

  return (
    <h1 ref={ref} className="screen-title" tabIndex={-1}>
      {children}
    </h1>
  );
}
