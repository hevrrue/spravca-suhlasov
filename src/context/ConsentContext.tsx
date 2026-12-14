import { createContext, ReactNode, useContext, useMemo, useState } from "react";
import { ConsentId, consents } from "../data/consents";

type ConsentStatus = Record<ConsentId, boolean>;

type ConsentContextValue = {
  statuses: ConsentStatus;
  simulateError: boolean;
  setSimulateError: (value: boolean) => void;
  setConsent: (id: ConsentId, enabled: boolean) => void;
  revokeAll: () => void;
  agreeAll: () => void;
};

const initialStatuses = Object.fromEntries(
  consents.map(({ id }) => [id, true]),
) as ConsentStatus;

const ConsentContext = createContext<ConsentContextValue | null>(null);

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [statuses, setStatuses] = useState<ConsentStatus>(initialStatuses);
  const [simulateError, setSimulateError] = useState(false);

  const value = useMemo(
    () => ({
      statuses,
      simulateError,
      setSimulateError,
      setConsent: (id: ConsentId, enabled: boolean) =>
        setStatuses((current) => ({ ...current, [id]: enabled })),
      revokeAll: () =>
        setStatuses({
          location: false,
          advertising: false,
          analytics: false,
        }),
      agreeAll: () =>
        setStatuses({
          location: true,
          advertising: true,
          analytics: true,
        }),
    }),
    [simulateError, statuses],
  );

  return (
    <ConsentContext.Provider value={value}>
      {children}
    </ConsentContext.Provider>
  );
}

export function useConsents() {
  const context = useContext(ConsentContext);
  if (!context) {
    throw new Error("useConsents must be used within ConsentProvider");
  }
  return context;
}
