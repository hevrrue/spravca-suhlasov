import Button from "../components/Button";
import ScreenTitle from "../components/ScreenTitle";
import { useLanguage } from "../i18n/LanguageContext";

export default function ConsentSavedScreen({
  onConsents,
}: {
  onConsents: () => void;
}) {
  const { t } = useLanguage();
  const [line1, line2, line3] = t.saved.lines;

  return (
    <main className="screen">
      <div className="screen__content">
        <ScreenTitle>{t.saved.title}</ScreenTitle>
        <p className="saved-message">
          {line1}
          <br />
          {line2}
          <br />
          {line3}
        </p>
      </div>
      <div className="screen__actions screen__actions--narrow">
        <Button onClick={onConsents}>{t.saved.myConsents}</Button>
        <div className="action-separator" aria-hidden="true" />
        <Button onClick={onConsents}>{t.saved.continue}</Button>
      </div>
    </main>
  );
}
