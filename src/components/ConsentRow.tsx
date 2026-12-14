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
  return (
    <button className="consent-row" onClick={onClick}>
      <span>{name}</span>
      <span>{enabled ? "Zapnuté" : "Odvolané"} &gt;</span>
    </button>
  );
}
