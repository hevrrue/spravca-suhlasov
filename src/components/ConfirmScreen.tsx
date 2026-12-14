import Button from "./Button";
import InfoBox from "./InfoBox";
import ScreenTitle from "./ScreenTitle";

type ConfirmScreenProps = {
  title: string;
  body: string[];
  confirmLabel: string;
  loading: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

export default function ConfirmScreen({
  title,
  body,
  confirmLabel,
  loading,
  onCancel,
  onConfirm,
}: ConfirmScreenProps) {
  return (
    <main className="screen">
      <div className="screen__content">
        <ScreenTitle>{title}</ScreenTitle>
        <div className="info-stack info-stack--confirm">
          {body.map((text) => (
            <InfoBox key={text}>{text}</InfoBox>
          ))}
        </div>
      </div>
      <div className="screen__actions screen__actions--narrow">
        <Button variant="secondary" onClick={onCancel} disabled={loading}>
          Zrušiť
        </Button>
        <div className="action-separator" aria-hidden="true" />
        <Button onClick={onConfirm} loading={loading}>
          {confirmLabel}
        </Button>
      </div>
    </main>
  );
}
