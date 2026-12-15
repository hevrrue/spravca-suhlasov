import { useState } from "react";
import ConfirmScreen from "../components/ConfirmScreen";
import ErrorState from "../components/ErrorState";
import { useConsents } from "../context/ConsentContext";
import LanguageSwitch from "../components/LanguageSwitch";
import { ConsentId } from "../data/consents";
import { useLanguage } from "../i18n/LanguageContext";
import ConsentDetailScreen from "./ConsentDetailScreen";
import ConsentListScreen from "./ConsentListScreen";
import ConsentSavedScreen from "./ConsentSavedScreen";
import LocationConsentScreen from "./LocationConsentScreen";

type Screen = "intro" | "saved" | "list" | "detail" | "confirm" | "error";
type PendingAction = "revoke" | "agree" | "revokeAll" | "agreeAll";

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
  const { t } = useLanguage();
  const selected = t.consents[selectedId];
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
        setAnnouncement(t.announcements.allRevoked);
      } else if (pendingAction === "agreeAll") {
        agreeAll();
        setAnnouncement(t.announcements.allOn);
      } else {
        const enabled = pendingAction === "agree";
        setConsent(selectedId, enabled);
        setAnnouncement(
          t.announcements.single(
            selected.name,
            enabled ? t.status.on : t.status.off,
          ),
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
        onRevokeAll={() => {
          setPendingAction("revokeAll");
          setScreen("confirm");
        }}
        onAgreeAll={() => {
          setPendingAction("agreeAll");
          setScreen("confirm");
        }}
        onBack={() => setScreen("saved")}
      />
    );
  } else if (screen === "detail") {
    content = (
      <ConsentDetailScreen
        consentId={selectedId}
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
            ? t.confirm.revokeAllTitle
            : pendingAction === "agreeAll"
              ? t.confirm.agreeAllTitle
              : pendingAction === "agree"
                ? t.confirm.agreementTitles[selectedId]
                : t.confirm.revokeTitles[selectedId]
        }
        body={
          pendingAction === "agreeAll"
            ? t.confirm.agreeAllBody
            : pendingAction === "agree"
              ? [selected.agreementExplanation]
              : t.confirm.revokeBody
        }
        confirmLabel={isAgreement ? t.confirm.agree : t.confirm.revoke}
        loading={loading}
        onCancel={() => setScreen(bulk ? "list" : "detail")}
        onConfirm={performAction}
      />
    );
  }

  return (
    <div className="app-shell">
      <div className="app-column">
        <LanguageSwitch />
        {content}
        <footer className="simulation-footer">
          <label>
            <input
              type="checkbox"
              checked={simulateError}
              onChange={(event) => setSimulateError(event.target.checked)}
            />
            <span>{t.footer.simulateError}</span>
          </label>
        </footer>
        <p className="sr-only" aria-live="polite">
          {announcement}
        </p>
      </div>
    </div>
  );
}
