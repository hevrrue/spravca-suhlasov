import Button from "../components/Button";
import InfoBox from "../components/InfoBox";
import ScreenTitle from "../components/ScreenTitle";
import { useLanguage } from "../i18n/LanguageContext";

export default function LocationConsentScreen({
  onComplete,
}: {
  onComplete: (agreed: boolean) => void;
}) {
  const { t } = useLanguage();

  return (
    <main className="screen">
      <div className="screen__content">
        <ScreenTitle>{t.intro.title}</ScreenTitle>
        <div className="info-stack">
          <InfoBox listItem>{t.intro.purpose}</InfoBox>
          <InfoBox listItem>{t.intro.consequence}</InfoBox>
        </div>
      </div>
      <div className="screen__actions screen__actions--split">
        <Button onClick={() => onComplete(false)}>{t.intro.decline}</Button>
        <Button onClick={() => onComplete(true)}>{t.intro.agree}</Button>
      </div>
    </main>
  );
}
