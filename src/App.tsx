import { ConsentProvider } from "./context/ConsentContext";
import PrivacyConsentApp from "./screens/PrivacyConsentApp";

export default function App() {
  return (
    <ConsentProvider>
      <PrivacyConsentApp />
    </ConsentProvider>
  );
}
