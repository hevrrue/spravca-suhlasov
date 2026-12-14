import { useState } from "react";
import ConfirmScreen from "../components/ConfirmScreen";
import ErrorState from "../components/ErrorState";
import { useConsents } from "../context/ConsentContext";
import { ConsentId, consents } from "../data/consents";
import ConsentDetailScreen from "./ConsentDetailScreen";
import ConsentListScreen from "./ConsentListScreen";
import ConsentSavedScreen from "./ConsentSavedScreen";
import LocationConsentScreen from "./LocationConsentScreen";

type Screen = "intro" | "saved" | "list" | "detail" | "confirm" | "error";
type PendingAction = "revoke" | "agree" | "revokeAll" | "agreeAll";

const revokeTitles: Record<ConsentId, string> = {
  location: "Naozaj odvolať s polohou?",
  advertising: "Odvolať súhlas s reklamou?",
  analytics: "Odvolať súhlas s analytikou?",
};

const agreementTitles: Record<ConsentId, string> = {
  location: "Naozaj súhlasiť s polohou?",
  advertising: "Naozaj súhlasiť s reklamou?",
  analytics: "Naozaj súhlasiť s analytikou?",
};

export default function PrivacyConsentApp() {
  const [screen, setScreen] = useState<Screen>("intro");
  const [selectedId, setSelectedId] = useState<ConsentId>("location");
  const [pendingAction, setPendingAction] =
    useState<PendingAction>("revoke");
  const [loading, setLoading] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const {
    statuses,
    setConsent,
    revokeAll,
    agreeAll,
    simulateError,
    setSimulateError,
  } = useConsents();
  const selected = consents.find(({ id }) => id === selectedId)!;
  const allRevoked = Object.values(statuses).every((enabled) => !enabled);
  const isAgreement = pendingAction === "agree" || pendingAction === "agreeAll";

  const openDetail = (id: ConsentId) => {
    setSelectedId(id);
    setScreen("detail");
  };

  const openChangeConfirmation = () => {
    setPendingAction(statuses[selectedId] ? "revoke" : "agree");
    setScreen("confirm");
  };

  const performAction = () => {
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      if (simulateError && !isAgreement) {
        setScreen("error");
        return;
      }

      if (pendingAction === "revokeAll") {
        revokeAll();
        setAnnouncement("Všetky súhlasy boli odvolané.");
      } else if (pendingAction === "agreeAll") {
        agreeAll();
        setAnnouncement("Všetky súhlasy boli zapnuté.");
      } else {
        const enabled = pendingAction === "agree";
        setConsent(selectedId, enabled);
        setAnnouncement(
          `${selected.name}: ${enabled ? "Zapnuté" : "Odvolané"}.`,
        );
      }
      setScreen("list");
    }, 1000);
  };

  let content;
  if (screen === "intro") {
    content = (
      <LocationConsentScreen
        onComplete={(agreed) => {
          setConsent("location", agreed);
          setScreen("saved");
        }}
      />
    );
  } else if (screen === "saved") {
    content = <ConsentSavedScreen onConsents={() => setScreen("list")} />;
  } else if (screen === "list") {
    content = (
      <ConsentListScreen
        onSelect={openDetail}
        allRevoked={allRevoked}
        onChangeAll={() => {
          setPendingAction(allRevoked ? "agreeAll" : "revokeAll");
          setScreen("confirm");
        }}
        onBack={() => setScreen("saved")}
      />
    );
  } else if (screen === "detail") {
    content = (
      <ConsentDetailScreen
        consent={selected}
        onConsents={() => setScreen("list")}
        onChange={openChangeConfirmation}
      />
    );
  } else if (screen === "error") {
    content = (
      <ErrorState
        loading={loading}
        onCancel={() => setScreen("list")}
        onRetry={performAction}
      />
    );
  } else {
    const bulk = pendingAction === "revokeAll" || pendingAction === "agreeAll";
    content = (
      <ConfirmScreen
        title={
          pendingAction === "revokeAll"
            ? "Naozaj odvolať všetko?"
            : pendingAction === "agreeAll"
              ? "Naozaj súhlasiť so všetkým?"
              : pendingAction === "agree"
                ? agreementTitles[selectedId]
                : revokeTitles[selectedId]
        }
        body={
          pendingAction === "agreeAll"
            ? [
                "Zapnú sa: poloha, reklama aj analytika.",
                "Súhlasy môžeš kedykoľvek zmeniť v časti Moje súhlasy.",
              ]
            : pendingAction === "agree"
              ? [selected.agreementExplanation]
              : [
                  "Vymaže sa: tvoja uložená poloha.",
                  "Zostane: ostatné súhlasy a tvoj účet.",
                ]
        }
        confirmLabel={isAgreement ? "Súhlasiť" : "Odvolať súhlas"}
        loading={loading}
        onCancel={() => setScreen(bulk ? "list" : "detail")}
        onConfirm={performAction}
      />
    );
  }

  return (
    <div className="app-shell">
      <div className="app-column">
        {content}
        <footer className="simulation-footer">
          <label>
            <input
              type="checkbox"
              checked={simulateError}
              onChange={(event) => setSimulateError(event.target.checked)}
            />
            <span>Simulovať chybu pripojenia</span>
          </label>
        </footer>
        <p className="sr-only" aria-live="polite">
          {announcement}
        </p>
      </div>
    </div>
  );
}
