import Button from "../components/Button";
import InfoBox from "../components/InfoBox";
import ScreenTitle from "../components/ScreenTitle";
import { useConsents } from "../context/ConsentContext";
import { ConsentId } from "../data/consents";
import { useLanguage } from "../i18n/LanguageContext";

export default function ConsentDetailScreen({
  consentId,
  onConsents,
  onChange,
}: {
  consentId: ConsentId;
  onConsents: () => void;
  onChange: () => void;
}) {
  const { statuses } = useConsents();
  const { t } = useLanguage();
  const enabled = statuses[consentId];
  const consent = t.consents[consentId];

  return (
    <main className="screen">
      <div className="screen__content">
        <ScreenTitle>{consent.name}</ScreenTitle>
        <p className="detail-status" aria-live="polite">
          {t.detail.statusLine(enabled ? t.status.on : t.status.off)}
        </p>
        <div className="info-stack info-stack--detail">
          <InfoBox listItem>
            {t.detail.usedFor} {consent.usedFor}
          </InfoBox>
          <InfoBox listItem>
            {t.detail.afterRevocation} {consent.afterRevocation}
          </InfoBox>
        </div>
      </div>
      <div className="screen__actions screen__actions--narrow">
        <Button onClick={onConsents}>{t.detail.myConsents}</Button>
        <div className="action-separator" aria-hidden="true" />
        <Button onClick={onChange}>
          {enabled ? t.detail.revoke : t.detail.agree}
        </Button>
      </div>
    </main>
  );
}
