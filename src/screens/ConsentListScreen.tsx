import Button from "../components/Button";
import ConsentRow from "../components/ConsentRow";
import ScreenTitle from "../components/ScreenTitle";
import { useConsents } from "../context/ConsentContext";
import { ConsentId, consentIds } from "../data/consents";
import { useLanguage } from "../i18n/LanguageContext";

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
  const { t } = useLanguage();
  const values = Object.values(statuses);
  // offer only the bulk actions that would change something
  const canRevokeAll = values.some((enabled) => enabled);
  const canAgreeAll = values.some((enabled) => !enabled);

  return (
    <main className="screen">
      <div className="screen__content">
        <ScreenTitle>{t.list.title}</ScreenTitle>
        <ul className="consent-list" aria-label={t.list.listLabel}>
          {consentIds.map((id) => (
            <ConsentRow
              key={id}
              name={t.consents[id].name}
              enabled={statuses[id]}
              onClick={() => onSelect(id)}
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
              {t.list.revokeAll}
            </Button>
          )}
          {canAgreeAll && (
            <Button variant="secondary" onClick={onAgreeAll}>
              {t.list.agreeAll}
            </Button>
          )}
        </div>
        <Button className="button--wide" onClick={onBack}>
          {t.list.back}
        </Button>
      </div>
    </main>
  );
}
