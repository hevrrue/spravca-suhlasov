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
  const status = enabled ? "Zapnuté" : "Odvolané";

  return (
    <li>
      <button
        className="consent-row"
        onClick={onClick}
        aria-label={`${name}: ${status}. Otvoriť detail súhlasu`}
      >
        <span>{name}</span>
        <span>
          {status} <span aria-hidden="true">&gt;</span>
        </span>
      </button>
    </li>
  );
}
