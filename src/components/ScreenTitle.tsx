import { useEffect, useRef } from "react";

// On the very first screen the browser starts at the top of the page by itself,
// so focus is moved only after the user has navigated to another screen.
let isFirstScreen = true;

export default function ScreenTitle({ children }: { children: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    document.title = `${children} – Správa súhlasov`;
    if (isFirstScreen) {
      isFirstScreen = false;
      return;
    }
    // Move keyboard and screen reader focus to the new screen's title,
    // so the user knows that the screen has changed.
    ref.current?.focus();
  }, [children]);

  return (
    <h1 ref={ref} className="screen-title" tabIndex={-1}>
      {children}
    </h1>
  );
}
