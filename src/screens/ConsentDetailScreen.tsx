import Button from "../components/Button";
import InfoBox from "../components/InfoBox";
import ScreenTitle from "../components/ScreenTitle";
import { useConsents } from "../context/ConsentContext";
import { Consent } from "../data/consents";

export default function ConsentDetailScreen({
  consent,
  onConsents,
  onChange,
}: {
  consent: Consent;
  onConsents: () => void;
  onChange: () => void;
}) {
  const { statuses } = useConsents();
  const enabled = statuses[consent.id];

  return (
    <main className="screen">
      <div className="screen__content">
        <ScreenTitle>{consent.name}</ScreenTitle>
        <p className="detail-status" aria-live="polite">
          Je {enabled ? "Zapnuté" : "Odvolané"}
        </p>
        <div className="info-stack info-stack--detail">
          <InfoBox listItem>Na čo sa používa: {consent.usedFor}</InfoBox>
          <InfoBox listItem>
            Čo sa stane po odvolaní: {consent.afterRevocation}
          </InfoBox>
        </div>
      </div>
      <div className="screen__actions screen__actions--narrow">
        <Button onClick={onConsents}>Moje súhlasy</Button>
        <div className="action-separator" aria-hidden="true" />
        <Button onClick={onChange}>
          {enabled ? "Odvolať súhlas" : "Súhlasiť"}
        </Button>
      </div>
    </main>
  );
}
