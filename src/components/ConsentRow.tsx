import { useLanguage } from "../i18n/LanguageContext";

type ConsentRowProps = {
  name: string;
  enabled: boolean;
  onClick: () => void;
};

export default function ConsentRow({
  name,
  enabled,
  onClick,
}: ConsentRowProps) {
  const { t } = useLanguage();
  const status = enabled ? t.status.on : t.status.off;

  return (
    <li>
      <button
        className="consent-row"
        onClick={onClick}
        aria-label={t.list.rowLabel(name, status)}
      >
        <span>{name}</span>
        <span>
          {status} <span aria-hidden="true">&gt;</span>
        </span>
      </button>
    </li>
  );
}
