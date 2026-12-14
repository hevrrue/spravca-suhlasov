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
  return (
    <main className="screen" aria-live="assertive">
      <div className="screen__content">
        <ScreenTitle>Nepodarilo sa odvolať</ScreenTitle>
        <div className="info-stack info-stack--confirm">
          <InfoBox>Chyba pripojenia. Súhlas zatiaľ platí.</InfoBox>
        </div>
      </div>
      <div className="screen__actions screen__actions--narrow">
        <Button variant="secondary" onClick={onCancel} disabled={loading}>
          Zrušiť
        </Button>
        <div className="action-separator" aria-hidden="true" />
        <Button onClick={onRetry} loading={loading}>
          Skúsiť znova
        </Button>
      </div>
    </main>
  );
}
