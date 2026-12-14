import Button from "../components/Button";
import ConsentRow from "../components/ConsentRow";
import ScreenTitle from "../components/ScreenTitle";
import { useConsents } from "../context/ConsentContext";
import { ConsentId, consents } from "../data/consents";

export default function ConsentListScreen({
  onSelect,
  onRevokeAll,
  onAgreeAll,
  onBack,
}: {
  onSelect: (id: ConsentId) => void;
  onRevokeAll: () => void;
  onAgreeAll: () => void;
  onBack: () => void;
}) {
  const { statuses } = useConsents();
  const values = Object.values(statuses);
  // offer only the bulk actions that would change something
  const canRevokeAll = values.some((enabled) => enabled);
  const canAgreeAll = values.some((enabled) => !enabled);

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
        <div
          className={`bulk-actions${canRevokeAll && canAgreeAll ? " bulk-actions--both" : ""}`}
        >
          {canRevokeAll && (
            <Button variant="secondary" onClick={onRevokeAll}>
              Odvolať všetky súhlasy
            </Button>
          )}
          {canAgreeAll && (
            <Button variant="secondary" onClick={onAgreeAll}>
              Súhlasiť so všetkými
            </Button>
          )}
        </div>
        <Button className="button--wide" onClick={onBack}>
          Späť
        </Button>
      </div>
    </main>
  );
}
