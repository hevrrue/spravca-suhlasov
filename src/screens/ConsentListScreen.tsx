import Button from "../components/Button";
import ConsentRow from "../components/ConsentRow";
import ScreenTitle from "../components/ScreenTitle";
import { useConsents } from "../context/ConsentContext";
import { ConsentId, consents } from "../data/consents";

export default function ConsentListScreen({
  onSelect,
  allRevoked,
  onChangeAll,
  onBack,
}: {
  onSelect: (id: ConsentId) => void;
  allRevoked: boolean;
  onChangeAll: () => void;
  onBack: () => void;
}) {
  const { statuses } = useConsents();

  return (
    <main className="screen">
      <div className="screen__content">
        <ScreenTitle>Moje súhlasy</ScreenTitle>
        <ul className="consent-list" aria-label="Zoznam súhlasov">
          {consents.map((consent) => (
            <ConsentRow
              key={consent.id}
              name={consent.name}
              enabled={statuses[consent.id]}
              onClick={() => onSelect(consent.id)}
            />
          ))}
        </ul>
      </div>
      <div className="screen__actions">
        <Button
          variant="secondary"
          className="button--fit"
          onClick={onChangeAll}
        >
          {allRevoked ? "Súhlasiť so všetkými" : "Odvolať všetky súhlasy"}
        </Button>
        <Button className="button--wide" onClick={onBack}>
          Späť
        </Button>
      </div>
    </main>
  );
}
