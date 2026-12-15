import { ConsentProvider } from "./context/ConsentContext";
import { LanguageProvider } from "./i18n/LanguageContext";
import PrivacyConsentApp from "./screens/PrivacyConsentApp";

export default function App() {
  return (
    <LanguageProvider>
      <ConsentProvider>
        <PrivacyConsentApp />
      </ConsentProvider>
    </LanguageProvider>
  );
}
