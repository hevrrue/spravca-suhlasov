import { useLanguage } from "../i18n/LanguageContext";
import Button from "./Button";
import InfoBox from "./InfoBox";
import ScreenTitle from "./ScreenTitle";

export default function ErrorState({
  loading,
  onCancel,
  onRetry,
}: {
  loading: boolean;
  onCancel: () => void;
  onRetry: () => void;
}) {
  const { t } = useLanguage();

  return (
    <main className="screen">
      <div className="screen__content">
        <ScreenTitle>{t.error.title}</ScreenTitle>
        <div className="info-stack info-stack--confirm" role="alert">
          <InfoBox>{t.error.message}</InfoBox>
        </div>
      </div>
      <div className="screen__actions screen__actions--narrow">
        <Button variant="secondary" onClick={onCancel} disabled={loading}>
          {t.error.cancel}
        </Button>
        <div className="action-separator" aria-hidden="true" />
        <Button onClick={onRetry} loading={loading}>
          {t.error.retry}
        </Button>
      </div>
    </main>
  );
}
