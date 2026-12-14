import Button from "../components/Button";
import InfoBox from "../components/InfoBox";
import ScreenTitle from "../components/ScreenTitle";

export default function LocationConsentScreen({
  onComplete,
}: {
  onComplete: (agreed: boolean) => void;
}) {
  return (
    <main className="screen">
      <div className="screen__content">
        <ScreenTitle>Súhlas s polohou</ScreenTitle>
        <div className="info-stack">
          <InfoBox listItem>
            Účel: Ukážeme ti ponuky a akcie v tvojom okolí.
          </InfoBox>
          <InfoBox listItem>
            Dôsledok: Aplikácia bude vidieť, kde sa práve nachádzaš.
          </InfoBox>
        </div>
      </div>
      <div className="screen__actions screen__actions--split">
        <Button onClick={() => onComplete(false)}>Odmietnuť</Button>
        <Button onClick={() => onComplete(true)}>Súhlasím</Button>
      </div>
    </main>
  );
}
