import Button from "../components/Button";
import ScreenTitle from "../components/ScreenTitle";

export default function ConsentSavedScreen({
  onConsents,
}: {
  onConsents: () => void;
}) {
  return (
    <main className="screen">
      <div className="screen__content">
        <ScreenTitle>Súhlas uložený</ScreenTitle>
        <p className="saved-message">
          Svoje rozhodnutie
          <br />
          môžeš kedykoľvek zmeniť
          <br />v časti Moje súhlasy.
        </p>
      </div>
      <div className="screen__actions screen__actions--narrow">
        <Button onClick={onConsents}>Moje súhlasy</Button>
        <div className="action-separator" aria-hidden="true" />
        <Button onClick={onConsents}>Pokračovať</Button>
      </div>
    </main>
  );
}
